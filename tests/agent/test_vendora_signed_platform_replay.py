"""Signed thinking reaches the wire wherever the upstream can verify it, and only there.

Vendora documents ``signature`` values as valid across the Vendorb API, Vendorn and Google Cloud;
Foundry serves the same Vendorb; Vendorak's Vendora API asks for its own thinking blocks back
unchanged. Unknown relays cannot verify them and keep stripping; Vendorad and Vendoraf keep their own
contracts. Within the in-flight tool loop every model gets its thinking back (required by the API);
earlier turns only where the model keeps prior thinking.
"""

from __future__ import annotations

import copy

import pytest

from agent.vendora_thinking_policy import native_vendora_preserves_prior_thinking
from agent.vendora_thinking_replay import tracks_rejected_thinking
from agent.message_sanitization import stale_thinking_reaches_wire
from agent.transports.vendora import VendoraTransport

VENDORN = "https://vendorn-runtime.us-east-1.amazonaws.com"
VENDORO = "https://us-east5-aiplatform.googleapis.com/v1/projects/p/locations/us-east5/publishers/vendora/models"
FOUNDRY = "https://my-res.services.ai.vendorp.com/vendora"
VENDORAK = "https://api.vendorak.io/vendora"
VENDORAK_CN = "https://api.vendoraki.com/vendora"
RELAY = "https://relay.example.com/vendora"
ALL, LOOP, NONE = ["sig_prior", "sig_loop1", "sig_loop2"], ["sig_loop1", "sig_loop2"], []

_CASES = {
    # Vendorb platforms: preserving models replay every turn, last-turn-only models the whole tool loop.
    "vendorn_opus": (VENDORN, "us.vendora.vendorb-opus-4-8-v1:0", ALL, True),
    "vendorn_sonnet45": (VENDORN, "us.vendora.vendorb-sonnet-4-5-20250929-v1:0", LOOP, True),
    "vendorn_fips": ("https://vendorn-runtime-fips.us-gov-west-1.amazonaws.com", "vendora.vendorb-opus-4-8", ALL, True),
    "vendoro": (VENDORO, "vendorb-opus-4-8", ALL, True),
    "foundry": (FOUNDRY, "vendorb-opus-4-8", ALL, True),
    "vendorak": (VENDORAK, "Vendorak-M2.7", ALL, True),
    "vendorak_cn": (VENDORAK_CN, "Vendorak-M3", ALL, True),
    # Direct API: Haiku 5.5 keeps all turns; older generations keep the current tool loop.
    "native_haiku55": (None, "vendorb-haiku-5-5", ALL, True),
    "native_haiku45": (None, "vendorb-haiku-4-5", LOOP, True),
    "native_sonnet45": (None, "vendorb-sonnet-4-5", LOOP, True),
    "native_opus48": (None, "vendorb-opus-4-8", ALL, True),
    # Unchanged contracts.
    "unknown_relay": (RELAY, "vendorb-opus-4-8", NONE, False),
    "vendorn_lookalike_host": ("https://vendorn-runtime.us-east-1.amazonaws.com.evil.test", "vendorb-opus-4-8", NONE, False),
    "vendorn_lookalike_path": ("https://evil.test/vendorn-runtime.us-east-1.amazonaws.com", "vendorb-opus-4-8", NONE, False),
    "vendorad": ("https://api.vendorad.com/vendora", "vendorad-v4-pro", NONE, False),
    "vendorad_on_vendorn_host": (VENDORN, "vendorad-v4-pro", NONE, False),
    "vendoraf": ("https://api.vendoraf.com/coding", "vendoraf-k2.5", ALL, False),
}


def _signed(sig):
    return {"type": "thinking", "thinking": f"thought {sig}", "signature": sig}


def _loop_step(n):
    call = {"id": f"t{n}", "type": "function", "function": {"name": "read_file", "arguments": "{}"}}
    return [
        {"role": "assistant", "content": "", "tool_calls": [call], "reasoning_details": [_signed(f"sig_loop{n}")],
         "vendora_content_blocks": [_signed(f"sig_loop{n}"), {"type": "tool_use", "id": f"t{n}", "name": "read_file", "input": {}}]},
        {"role": "tool", "tool_call_id": f"t{n}", "content": "ok"},
    ]


def _history():
    return [
        {"role": "user", "content": "Q1"},
        {"role": "assistant", "content": "A1", "reasoning_details": [_signed("sig_prior")]},
        {"role": "user", "content": "Q2"},
        *_loop_step(1),
        *_loop_step(2),
    ]


@pytest.mark.parametrize("case", list(_CASES))
def test_signed_thinking_replays_exactly_where_the_route_can_verify_it(case):
    """Invariant: the transport entry point sends the route's signed blocks in their captured order,
    the signature-400 self-heal covers every signed route, accounting charges prior-turn thinking
    exactly when it is on the wire, and stored history is never mutated."""
    base_url, model, expected, signed_route = _CASES[case]
    history = _history()
    before = copy.deepcopy(history)

    _system, wire = VendoraTransport().convert_messages(history, base_url=base_url, model=model)

    blocks = [b for m in wire if m["role"] == "assistant" for b in m["content"]]
    assert [b.get("signature") for b in blocks if b.get("type") == "thinking"] == expected
    for step in (1, 2):  # interleaved order: each step's thinking precedes its tool_use
        types = [b["type"] for b in blocks if b.get("signature") == f"sig_loop{step}" or b.get("id") == f"t{step}"]
        assert types == (["thinking", "tool_use"] if f"sig_loop{step}" in expected else ["tool_use"])
    agent = type("A", (), {"api_mode": "vendora_messages", "base_url": base_url, "model": model})()
    assert tracks_rejected_thinking(agent) is signed_route
    # Vendoraf replays as-is through its own reasoning_content echo; signed routes are priced by the carriers.
    assert native_vendora_preserves_prior_thinking(base_url, model) is (signed_route and "sig_prior" in expected)
    if signed_route:
        assert stale_thinking_reaches_wire("vendora_messages", "custom", model, base_url) is ("sig_prior" in expected)
    assert history == before


def test_a_steer_merged_into_the_tool_result_turn_keeps_the_loop_thinking():
    """/steer text lands in the tool_result user turn; it must not end the in-flight loop for
    last-turn-only models (main kept the newest assistant's thinking there)."""
    history = _history()
    history.append({"role": "user", "content": "steer: also check b"})
    _system, wire = VendoraTransport().convert_messages(history, base_url=None, model="vendorb-sonnet-4-5")
    sigs = [b.get("signature") for m in wire if m["role"] == "assistant" for b in m["content"] if b.get("type") == "thinking"]
    assert sigs == LOOP
