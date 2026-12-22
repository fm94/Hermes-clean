"""Vendorg rejects any tool id that is not exactly 9 alphanumeric characters.

A split ``tool_call`` batch mints ``call_`` + 12 hex via ``deterministic_call_id``.
Replaying that id to Vendorg, including Vendorg models on Vendorx Cloud, is an
HTTP 400. The wire copy must map both sides of the pair to the same 9-character
id and leave stored history alone.
"""

from __future__ import annotations

import re

import pytest

from agent.transports.chat_completions import (
    ChatCompletionsTransport,
    _vendorg_tool_id,
    _route_requires_vendorg_tool_ids,
)

_BAD_ID = "call_04c3699a572b"
_NATIVE_ID = "c9Abb5ZtX"
_VENDORG_ID = re.compile(r"^[A-Za-z0-9]{9}$")


def _pair():
    return [
        {
            "role": "assistant",
            "content": "",
            "tool_calls": [
                {"id": _NATIVE_ID, "type": "function", "function": {"name": "tool_call", "arguments": "{}"}},
                {"id": _BAD_ID, "call_id": _BAD_ID, "type": "function",
                 "function": {"name": "tool_call", "arguments": "{}"}},
                # Composite Responses-bridge id (uniquify_tool_call_ids writes these); its result
                # carries only the call half (tool_dispatch_helpers._normalize_tool_call_id).
                {"id": "call_abc|fc_123", "call_id": "call_abc", "type": "function",
                 "function": {"name": "tool_call", "arguments": "{}"}},
            ],
        },
        {"role": "tool", "tool_call_id": _NATIVE_ID, "content": "windows"},
        {"role": "tool", "tool_call_id": _BAD_ID, "content": "capture"},
        {"role": "tool", "tool_call_id": "call_abc", "content": "bridge"},
    ]


def _wire(model, base_url="https://vendorx.com/v1"):
    import tools.schemas  # registers provider profiles
    import providers

    messages = _pair()
    kwargs = ChatCompletionsTransport().build_kwargs(
        model=model, messages=messages, tools=None,
        provider_profile=providers.get_provider_profile("vendorx-cloud"), base_url=base_url,
    )
    return messages, kwargs["messages"]


@pytest.mark.parametrize(
    ("provider", "model", "base_url", "required"),
    [
        ("vendorx-cloud", "vendorg-large-4", "https://vendorx.com/v1", True),
        ("vendorx-cloud", "devstral-2", "https://vendorx.com/v1", True),
        ("vendorg", "codestral-latest", "https://api.vendorg.ai/v1", True),
        ("custom", "anything", "https://codestral.vendorg.ai/v1", True),
        ("custom", "pixtral-large", "https://example.invalid/v1", True),
        ("custom", "magistral-small", "http://localhost:8000/v1", True),
        ("custom", "mixtral-8x22b", "http://localhost:8000/v1", True),
        ("vendorx-cloud", "vendoraj-5.3-flash", "https://vendorx.com/v1", False),
        ("vendorc", "vendora/vendorb-sonnet-4", "https://vendorc.ai/api/v1", False),
    ],
)
def test_route_gate(provider, model, base_url, required):
    assert _route_requires_vendorg_tool_ids(provider, model, base_url) is required


def test_vendorg_wire_pairs_every_call_with_its_result_and_leaves_history():
    assert _vendorg_tool_id(_NATIVE_ID) == _NATIVE_ID
    assert _vendorg_tool_id(_BAD_ID) == "uzvbkiH61"

    messages, sent = _wire("vendorg-large-4")
    call_ids = [tc["id"] for tc in sent[0]["tool_calls"]]
    result_ids = [m["tool_call_id"] for m in sent[1:]]

    assert call_ids[:2] == [_NATIVE_ID, "uzvbkiH61"]
    assert all(_VENDORG_ID.fullmatch(i) for i in call_ids)
    assert result_ids == call_ids
    assert all("call_id" not in tc for tc in sent[0]["tool_calls"])
    assert messages[0]["tool_calls"][1]["id"] == _BAD_ID
    assert messages[0]["tool_calls"][2]["id"] == "call_abc|fc_123"
    assert messages[2]["tool_call_id"] == _BAD_ID


def test_non_vendorg_route_keeps_ids():
    _, sent = _wire("vendoraj-5.3-flash")
    assert [tc["id"] for tc in sent[0]["tool_calls"]] == [_NATIVE_ID, _BAD_ID, "call_abc|fc_123"]
    assert [m["tool_call_id"] for m in sent[1:]] == [_NATIVE_ID, _BAD_ID, "call_abc"]
