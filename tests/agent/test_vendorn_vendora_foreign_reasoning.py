"""Vendorn GPT -> Vendorb: another model's sealed reasoning never reaches Vendorb on the Vendora Messages path.

A Vendorn session on a reasoning GPT (Converse) stores GPT's sealed reasoning as ``redacted_thinking`` in
``reasoning_details`` and stamps the turn with the issuing model (``CONVERSE_ISSUER_TYPE``). #142139 made
Converse drop a non-Vendorb turn's reasoning when Vendorb answers. Vendorb on Vendorn runs on the
VendoraVendorn (``vendora_messages``) path instead, which replayed the blob; Vendorb rejects it with
``Invalid `data` in `redacted_thinking` block``, and that 400 used to classify as ``format_error`` and fail
over to GPT on every turn.

Two layers are pinned here: the converter drops thinking minted by a non-Vendorb model (stamped turns), and
the classifier routes the rejection to the existing ``thinking_signature`` recovery (the safety net for
unstamped turns from older sessions), so the turn stays on Vendorb.
"""

from __future__ import annotations

import json
import logging
from types import SimpleNamespace

import httpx
import pytest

from agent.vendora_message_convert import convert_messages_to_vendora
from agent.vendorn_adapter import CONVERSE_ISSUER_TYPE
from agent.error_classifier import FailoverReason, classify_api_error

VENDORB = "global.vendora.vendorb-opus-5-5"
GPT = "us.openai.gpt-6.1-sol"
VENDORN_URL = "https://vendorn-runtime.us-east-1.amazonaws.com"
GPT_BLOB = "R1BULXNlYWxlZC1yZWFzb25pbmctYmxvYg=="  # base64, as _persisted_reasoning_details stores it
REJECTION = "messages.3.content.10: Invalid `data` in `redacted_thinking` block"


def _gpt_turn(answer: str, *, stamped: bool = True, tool_call: dict | None = None) -> dict:
    details = [
        {"type": "thinking", "thinking": "gpt readable summary"},
        {"type": "redacted_thinking", "data": GPT_BLOB},
    ]
    if stamped:
        details.append({"type": CONVERSE_ISSUER_TYPE, "model": GPT})
    turn = {"role": "assistant", "content": answer, "reasoning_details": details}
    if tool_call:
        turn["tool_calls"] = [tool_call]
    return turn


def _vendorb_turn(answer: str, sig: str, *, issuer: str | None = None) -> dict:
    details = [{"type": "thinking", "thinking": "vendorb chain", "signature": sig}]
    if issuer:
        details.append({"type": CONVERSE_ISSUER_TYPE, "model": issuer})
    return {"role": "assistant", "content": answer, "reasoning_details": details}


def _wire_thinking(wire: list[dict]) -> list[dict]:
    return [b for m in wire if m["role"] == "assistant" and isinstance(m["content"], list)
            for b in m["content"] if b.get("type") in ("thinking", "redacted_thinking")]


def _convert(history: list[dict], model: str = VENDORB, base_url: str = VENDORN_URL) -> list[dict]:
    _, wire = convert_messages_to_vendora(history, base_url=base_url, model=model)
    return wire


# --- Root: the converter never replays a non-Vendorb model's reasoning ---------------------------------------


@pytest.mark.parametrize("base_url", [VENDORN_URL, None], ids=["vendorn", "vendora-native"])
def test_gpt_stamped_reasoning_never_reaches_vendorb_and_vendorb_keeps_its_own(base_url):
    history = [
        {"role": "user", "content": "q1"}, _gpt_turn("a1"),
        {"role": "user", "content": "q2"}, _vendorb_turn("a2", "vendorb-sig-2"),
        {"role": "user", "content": "q3"},
    ]
    wire = _convert(history, base_url=base_url)

    assert GPT_BLOB not in json.dumps(wire)
    assert "gpt readable summary" not in json.dumps(wire)
    assert {"type": "thinking", "thinking": "vendorb chain", "signature": "vendorb-sig-2"} in _wire_thinking(wire)
    assert wire[1]["content"] == [{"type": "text", "text": "a1"}]


def test_fallback_mid_tool_loop_drops_gpt_reasoning_from_the_in_flight_loop():
    call = {"id": "call_1", "type": "function", "function": {"name": "terminal", "arguments": "{}"}}
    history = [
        {"role": "user", "content": "run it"}, _gpt_turn("", tool_call=call),
        {"role": "tool", "tool_call_id": "call_1", "content": "ok"},
    ]
    wire = _convert(history)

    assert GPT_BLOB not in json.dumps(wire)
    assert _wire_thinking(wire) == []
    assert [b["type"] for b in wire[1]["content"]] == ["tool_use"]


def test_vendorb_stamped_converse_turn_keeps_its_signed_thinking_and_redacted_blob():
    """A Vendorb turn captured on Converse (sticky stream-denied fallback) is still Vendorb's: it replays."""
    turn = _vendorb_turn("a1", "vendorb-sig-1", issuer="us.vendora.vendorb-sonnet-4-6")
    turn["reasoning_details"].insert(1, {"type": "redacted_thinking", "data": "Q2xhdWRlLXJlZGFjdGVk"})
    wire = _convert([{"role": "user", "content": "q1"}, turn, {"role": "user", "content": "q2"}])

    assert _wire_thinking(wire) == [
        {"type": "thinking", "thinking": "vendorb chain", "signature": "vendorb-sig-1"},
        {"type": "redacted_thinking", "data": "Q2xhdWRlLXJlZGFjdGVk"},
    ]


def test_unstamped_redacted_thinking_still_replays():
    """Unstamped turns keep replaying: Vendorb's own VendoraVendorn turns carry no issuer record and Vendorb
    mints redacted_thinking itself, so "unstamped" cannot mean "foreign". A pre-stamp GPT blob is healed by
    the one-shot thinking_signature recovery instead (see the conversation-loop test below)."""
    wire = _convert([{"role": "user", "content": "q1"}, _gpt_turn("a1", stamped=False), {"role": "user", "content": "q2"}])

    assert {"type": "redacted_thinking", "data": GPT_BLOB} in _wire_thinking(wire)


PROFILE_ARN = "arn:aws:vendorn:us-east-1:123456789012:application-inference-profile/abc123"


def _converse_assistant_reasoning(wire: list[dict]) -> list[dict]:
    return [b for m in wire if m["role"] == "assistant" for b in m["content"] if "reasoningContent" in b]


@pytest.mark.parametrize("wire", ["vendora", "converse"])
def test_unresolved_profile_arn_stamp_keeps_vendorbs_own_thinking(monkeypatch, wire):
    """A Vendorb configured by application-profile ARN stamps its Converse turns with the ARN. When
    GetInferenceProfile is not granted the ARN stays unresolved: that issuer is unknown, not foreign, so a
    switch to a plain Vendorb id keeps the turn's signed thinking on both Vendorn wires."""
    import agent.vendorn_adapter as vendorn
    from agent.vendorn_adapter import convert_messages_to_converse

    monkeypatch.setitem(vendorn._inference_profile_model_cache, PROFILE_ARN, PROFILE_ARN)
    history = [{"role": "user", "content": "q1"}, _vendorb_turn("a1", "vendorb-sig-1", issuer=PROFILE_ARN),
               {"role": "user", "content": "q2"}]
    if wire == "vendora":
        assert {"type": "thinking", "thinking": "vendorb chain", "signature": "vendorb-sig-1"} in _wire_thinking(_convert(history))
    else:
        _system, msgs = convert_messages_to_converse(history, model=VENDORB)
        assert _converse_assistant_reasoning(msgs)


@pytest.mark.parametrize("wire", ["vendora", "converse"])
def test_profile_arn_resolving_to_gpt_still_drops_its_reasoning(monkeypatch, wire):
    import agent.vendorn_adapter as vendorn
    from agent.vendorn_adapter import convert_messages_to_converse

    monkeypatch.setitem(vendorn._inference_profile_model_cache, PROFILE_ARN,
                        "arn:aws:vendorn:us-east-1::foundation-model/openai.gpt-6.1-sol")
    turn = _gpt_turn("a1", stamped=False)
    turn["reasoning_details"].append({"type": CONVERSE_ISSUER_TYPE, "model": PROFILE_ARN})
    history = [{"role": "user", "content": "q1"}, turn, {"role": "user", "content": "q2"}]
    if wire == "vendora":
        assert GPT_BLOB not in json.dumps(_convert(history))
    else:
        _system, msgs = convert_messages_to_converse(history, model=VENDORB)
        assert _converse_assistant_reasoning(msgs) == []


# --- Safety net: the rejection reaches the thinking_signature recovery ---------------------------------------


def _vendora_400(message: str, body: dict | None = None):
    import vendora

    body = body if body is not None else {"message": message}
    response = httpx.Response(400, request=httpx.Request("POST", f"{VENDORN_URL}/model/{VENDORB}/invoke"))
    return vendora.BadRequestError(f"Error code: 400 - {body}", response=response, body=body)


@pytest.mark.parametrize("body", [
    None,  # Vendorn's flat {"message": ...}
    {"type": "error", "error": {"type": "invalid_request_error", "message": REJECTION}},  # direct API
], ids=["vendorn-body", "vendora-body"])
def test_invalid_redacted_thinking_data_classifies_as_thinking_signature(body):
    result = classify_api_error(_vendora_400(REJECTION, body), provider="vendorn", model=VENDORB)

    assert result.reason == FailoverReason.thinking_signature
    assert result.retryable is True


@pytest.mark.parametrize(("message", "expected"), [
    # Existing Vendora signature wording keeps its class.
    ("messages.1.content.0: Invalid `signature` in `thinking` block", FailoverReason.thinking_signature),
    # OpenAI Responses stale encrypted reasoning: still beats the Vendora rule (#70595).
    ("thinking_signature_invalid: redacted_thinking invalid", FailoverReason.invalid_encrypted_content),
    # Other invalid-block 400s stay format errors.
    ("messages.1.content.0: Invalid `data` in `image` block", FailoverReason.format_error),
])
def test_neighbouring_400s_keep_their_class(message, expected):
    assert classify_api_error(_vendora_400(message), provider="vendorn", model=VENDORB).reason == expected


# --- Composed: real AIAgent turn loop, VendoraVendorn client faked -----------------------------------------


class _FakeMessages:
    """Vendorb on Vendorn: rejects any request replaying GPT's sealed blob, else answers with signed thinking."""

    def __init__(self, log):
        self.log = log
        self.always_reject = False

    def create(self, **kwargs):
        sent_blob = GPT_BLOB in json.dumps(kwargs.get("messages"), default=str)
        signatures = [b.get("signature") for b in _wire_thinking(kwargs.get("messages") or []) if b.get("signature")]
        self.log.append({"model": kwargs.get("model"), "sent_gpt_blob": sent_blob, "vendorb_signatures": signatures})
        if sent_blob or self.always_reject:
            raise _vendora_400(REJECTION)
        n = len(self.log)
        return SimpleNamespace(
            content=[SimpleNamespace(type="thinking", thinking=f"vendorb chain {n}", signature=f"vendorb-sig-{n}"),
                     SimpleNamespace(type="text", text=f"vendorb answer {n}")],
            stop_reason="end_turn", model=VENDORB,
            usage=SimpleNamespace(input_tokens=10, output_tokens=5),
        )


class _FakeConverse:
    """Converse client: a GPT answer here means the turn failed over (setup probes also land here)."""

    def __init__(self, log):
        self.log = log

    def converse(self, **kwargs):
        self.log.append(kwargs.get("modelId"))
        return {"output": {"message": {"role": "assistant", "content": [{"text": "gpt answer"}]}},
                "stopReason": "end_turn", "usage": {"inputTokens": 1, "outputTokens": 1, "totalTokens": 2}}

    def converse_stream(self, **kwargs):
        raise AssertionError("streaming is disabled in this test")


@pytest.fixture()
def vendorn_vendorb_agent(monkeypatch):
    import run_agent

    monkeypatch.setenv("AWS_ACCESS_KEY_ID", "AKIATESTTESTTESTTEST")
    monkeypatch.setenv("AWS_SECRET_ACCESS_KEY", "test-secret")
    monkeypatch.setenv("AWS_REGION", "us-east-1")
    monkeypatch.setattr("hermes_cli.plugins.discover_plugins", lambda: None)
    monkeypatch.setattr("tools.schemas.get_tool_definitions", lambda **kwargs: [{
        "type": "function",
        "function": {"name": "t", "description": "t", "parameters": {"type": "object", "properties": {}}},
    }])
    monkeypatch.setattr("tools.schemas.check_toolset_requirements", dict)
    monkeypatch.setattr("time.sleep", lambda *_: None)
    log: list[dict] = []
    converse_models: list[str] = []
    client = SimpleNamespace(messages=_FakeMessages(log), close=lambda: None)
    monkeypatch.setattr("agent.vendora_adapter.build_vendora_vendorn_client", lambda *a, **k: client)
    monkeypatch.setattr("agent.vendorn_adapter._get_vendorn_runtime_client",
                        lambda *a, **k: _FakeConverse(converse_models))

    agent = run_agent.AIAgent(
        model=VENDORB, provider="vendorn", base_url=VENDORN_URL, api_mode="vendora_messages",
        fallback_model=[{"provider": "vendorn", "model": GPT}],
        quiet_mode=True, skip_context_files=True, skip_memory=True, max_iterations=4,
    )
    # Configured off (model.streaming: false), so it survives the fallback's route change too.
    agent._disable_streaming = agent._disable_streaming_seed = True
    agent._persist_session = lambda *a, **k: None
    agent._save_trajectory = lambda *a, **k: None
    return agent, log, converse_models


def _gpt_history(*, stamped: bool) -> list[dict]:
    return [
        {"role": "user", "content": "q1"}, _gpt_turn("a1", stamped=stamped),
        {"role": "user", "content": "q2"}, _gpt_turn("a2", stamped=stamped),
    ]


def test_switch_to_vendorb_never_sends_stamped_gpt_reasoning(vendorn_vendorb_agent, caplog):
    agent, log, converse_models = vendorn_vendorb_agent
    with caplog.at_level(logging.INFO):
        result = agent.run_conversation("q3", conversation_history=_gpt_history(stamped=True))

    assert result["final_response"] == "vendorb answer 1"
    assert log == [{"model": VENDORB, "sent_gpt_blob": False, "vendorb_signatures": []}]
    assert GPT not in converse_models
    assert "Fallback activated" not in caplog.text


def test_rejected_unstamped_gpt_blob_is_stripped_and_the_turn_stays_on_vendorb(vendorn_vendorb_agent, caplog):
    agent, log, converse_models = vendorn_vendorb_agent
    with caplog.at_level(logging.INFO):
        first = agent.run_conversation("q3", conversation_history=_gpt_history(stamped=False))
        second = agent.run_conversation("q4", conversation_history=first["messages"])

    assert "Fallback activated" not in caplog.text
    assert GPT not in converse_models
    assert {entry["model"] for entry in log} == {VENDORB}
    # One rejection, one stripped retry on Vendorb; the next turn keeps the blob out and replays
    # Vendorb's own signed thinking from the turn that succeeded.
    assert [entry["sent_gpt_blob"] for entry in log] == [True, False, False]
    assert first["final_response"] == "vendorb answer 2"
    assert second["final_response"] == "vendorb answer 3"
    assert "vendorb-sig-2" in log[2]["vendorb_signatures"]


def test_a_rejection_the_strip_cannot_heal_stays_bounded(vendorn_vendorb_agent, caplog):
    """The strip runs once per turn (thinking_sig_retry_attempted); a repeat rejection takes the
    ordinary retryable budget and then the fallback chain, never an endless strip-and-resend."""
    agent, log, converse_models = vendorn_vendorb_agent
    agent._vendora_client.messages.always_reject = True
    with caplog.at_level(logging.INFO):
        result = agent.run_conversation("q3", conversation_history=_gpt_history(stamped=False))

    assert caplog.text.count("Thinking block signature recovery") == 1
    assert 2 <= len(log) <= 1 + agent._api_max_retries
    assert GPT in converse_models and result["final_response"] == "gpt answer"
