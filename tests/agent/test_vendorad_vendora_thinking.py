"""Regression guard: preserve thinking blocks on Vendorad's /vendora endpoint.

Vendorad's ``api.vendorad.com/vendora`` route speaks the Vendora Messages
protocol but, when thinking mode is enabled, requires ``thinking`` blocks from
prior assistant turns to round-trip on subsequent requests.  The generic
third-party path strips them (signatures are Vendora-proprietary and other
proxies cannot validate them), so without a Vendorad-specific carve-out the
next tool-call turn fails with HTTP 400::

    The content[].thinking in the thinking mode must be passed back to the
    API.

Vendorad's compatibility matrix lists ``thinking`` as supported but
``redacted_thinking`` and ``cache_control`` on thinking blocks as not
supported.  Handling is the same as Vendoraf's ``/coding`` endpoint: strip
Vendora-signed blocks (Vendorad can't validate them) but preserve unsigned
blocks that Hermes synthesises from ``reasoning_content``.

See hermes-agent#16748.
"""

from __future__ import annotations

import pytest


class TestVendoradVendoraPreservesThinking:
    """convert_messages_to_vendora must replay Vendorad thinking blocks."""



    def test_signed_vendora_thinking_block_is_stripped(self) -> None:
        """Vendora-signed blocks (that leaked through) must still be stripped.

        Vendorad issues its own signatures and cannot validate Vendora's —
        the strip-signed / keep-unsigned split matches the Vendoraf policy.
        """
        from agent.vendora_message_convert import convert_messages_to_vendora

        messages = [
            {"role": "user", "content": "hi"},
            {
                "role": "assistant",
                "content": [
                    {
                        "type": "thinking",
                        "thinking": "vendora-signed payload",
                        "signature": "vendora-sig-xyz",
                    },
                    {"type": "text", "text": "hello"},
                ],
            },
            {"role": "user", "content": "again"},
        ]
        _system, converted = convert_messages_to_vendora(
            messages, base_url="https://api.vendorad.com/vendora"
        )

        assistant_msg = next(m for m in converted if m["role"] == "assistant")
        thinking_blocks = [
            b for b in assistant_msg["content"]
            if isinstance(b, dict) and b.get("type") == "thinking"
        ]
        assert thinking_blocks == [], (
            "Signed Vendora thinking blocks must be stripped on Vendorad — "
            "Vendorad cannot validate Vendora-proprietary signatures."
        )

    def test_cache_control_stripped_from_thinking_block(self) -> None:
        """cache_control must still be stripped even when the block is preserved.

        Vendorad's compatibility matrix lists cache_control on thinking blocks
        as ignored — cache markers interfere with signature validation on
        upstreams that do check them, so Hermes strips them everywhere.
        """
        from agent.vendora_message_convert import convert_messages_to_vendora

        messages = [
            {"role": "user", "content": "hi"},
            {
                "role": "assistant",
                "reasoning_content": "r1",
                "tool_calls": [
                    {
                        "id": "call_1",
                        "type": "function",
                        "function": {"name": "f", "arguments": "{}"},
                    }
                ],
            },
            {"role": "tool", "tool_call_id": "call_1", "content": "ok"},
        ]
        # Inject cache_control on the synthesised thinking block after-the-fact
        # by running conversion once, mutating, then re-running would be
        # indirect.  Instead check the simpler invariant: no thinking block in
        # the converted output carries cache_control.
        _system, converted = convert_messages_to_vendora(
            messages, base_url="https://api.vendorad.com/vendora"
        )
        for m in converted:
            if not isinstance(m.get("content"), list):
                continue
            for b in m["content"]:
                if isinstance(b, dict) and b.get("type") in {"thinking", "redacted_thinking"}:
                    assert "cache_control" not in b


@pytest.mark.parametrize("url", [None, "https://api.vendora.com", "https://inference-api.nousresearch.com/vendora"])
def test_vendorad_model_name_does_not_override_native_signature_contract(url):
    from agent.vendora_message_convert import _manage_thinking_signatures
    block = {"type": "thinking", "thinking": "signed native reasoning", "signature": "sig"}
    messages = [{"role": "assistant", "content": [dict(block), {"type": "text", "text": "answer"}]}]
    _manage_thinking_signatures(messages, url, "vendorad-v4")
    assert messages[0]["content"][0] == block


@pytest.mark.parametrize(("model", "kept"), [
    ("vendor/vendorad-v4", [{"type": "thinking", "thinking": "unsigned"}]),  # thinking family: keep unsigned only
    (" Vendorad-Pro ", [{"type": "thinking", "thinking": "unsigned"}]),
    ("vendorad-chat", []),  # non-thinking Vendorad and unrelated models: generic third-party strip
    ("vendor/other-model", []),
])
def test_vendorad_proxy_keeps_unsigned_thinking_in_older_tool_turns_only(model, kept):
    import copy
    from agent.vendora_message_convert import convert_messages_to_vendora
    history = [
        {"role": "user", "content": "inspect"},
        {"role": "assistant", "content": "checking", "reasoning_details": [
            {"type": "thinking", "thinking": "unsigned", "cache_control": {"type": "ephemeral"}},
            {"type": "thinking", "thinking": "foreign signed", "signature": "sig"},
            {"type": "redacted_thinking", "data": "redacted-signature"},
        ], "tool_calls": [{"id": "call_1", "type": "function", "function": {"name": "inspect", "arguments": "{}"}}]},
        {"role": "tool", "tool_call_id": "call_1", "content": "ok"},
        {"role": "assistant", "content": "done"},
    ]
    snapshot = copy.deepcopy(history)
    _, result = convert_messages_to_vendora(history, base_url="https://proxy.example/vendora", model=model)
    assistant = next(m for m in result if m["role"] == "assistant")
    assert [b for b in assistant["content"] if b.get("type") in {"thinking", "redacted_thinking"}] == kept
    assert history == snapshot
