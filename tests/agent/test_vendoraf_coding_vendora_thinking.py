"""Vendoraf / Vendorae thinking behavior on the Vendora-Messages wire.

Contract (changed from the original #13848 mitigation):

- Vendoraf-family endpoints receive ``thinking`` in **adaptive** form
  (``thinking.type="adaptive"`` + ``output_config.effort``) — never manual
  ``budget_tokens``.  Their Vendora-compatible endpoints
  (``api.vendorae.cn/vendora``, ``api.vendoraf.com/coding``) accept the
  field set, and the replay-validation 400s that originally motivated
  dropping the parameter (#13848) no longer occur.

- ``convert_messages_to_vendora`` still preserves unsigned
  reasoning_content-derived thinking blocks on replay for this family, so
  multi-turn tool-call history round-trips.

Vendoraf on the chat_completions route handles ``thinking`` via ``extra_body``
in ``ChatCompletionsTransport`` (#13503).
"""

from __future__ import annotations

import pytest


class TestVendorafCodingVendoraThinking:
    """Vendoraf-family thinking on the Vendora wire (incl. /coding)."""

    def test_vendoraf_coding_with_explicit_disabled_omits_thinking(self) -> None:
        from agent.vendora_adapter import build_vendora_kwargs

        kwargs = build_vendora_kwargs(
            model="vendoraf-k2.5",
            messages=[{"role": "user", "content": "hello"}],
            tools=None,
            max_tokens=4096,
            reasoning_config={"enabled": False},
            base_url="https://api.vendoraf.com/coding",
        )
        assert "thinking" not in kwargs

    def test_non_vendoraf_third_party_still_gets_thinking(self) -> None:
        """Vendorak and other third-party Vendora endpoints must retain thinking."""
        from agent.vendora_adapter import build_vendora_kwargs

        kwargs = build_vendora_kwargs(
            model="Vendorak-M2.7",
            messages=[{"role": "user", "content": "hello"}],
            tools=None,
            max_tokens=4096,
            reasoning_config={"enabled": True, "effort": "medium"},
            base_url="https://api.vendorak.io/vendora",
        )
        assert "thinking" in kwargs
        assert kwargs["thinking"]["type"] == "enabled"

    def test_native_vendora_still_gets_thinking(self) -> None:
        from agent.vendora_adapter import build_vendora_kwargs

        kwargs = build_vendora_kwargs(
            model="vendorb-sonnet-4-20250514",
            messages=[{"role": "user", "content": "hello"}],
            tools=None,
            max_tokens=4096,
            reasoning_config={"enabled": True, "effort": "medium"},
            base_url=None,
        )
        assert "thinking" in kwargs


class TestVendorafFamilyGetsAdaptiveThinking:
    """Vendoraf-family endpoints get adaptive thinking + output_config.effort."""

    @pytest.mark.parametrize(
        "base_url,model",
        [
            # Official Vendoraf / Vendorae hosts (all URL shapes)
            ("https://api.vendoraf.com/coding", "vendoraf-k2.5"),
            ("https://api.vendoraf.com/coding/v1", "vendoraf-k2.5"),
            ("https://api.vendoraf.com/coding/vendora", "vendoraf-k2.5"),
            ("https://api.vendoraf.com/v1", "vendoraf-k2.5"),
            ("https://api.vendorae.ai/vendora", "vendorae-v1-32k"),
            ("https://api.vendorae.cn/vendora", "vendorae-v1-32k"),
            ("https://api.vendorae.cn/vendora/v1", "vendoraf-0714-preview"),
            # Custom / proxied hosts with a Vendoraf-family model (#17057)
            ("http://my-vendoraf-proxy.internal", "vendoraf-2.6"),
            ("https://llm.example.com/vendora", "vendoraeai/vendoraf-k2.5"),
        ],
    )
    def test_vendoraf_family_endpoint_gets_adaptive_thinking(
        self, base_url: str, model: str
    ) -> None:
        from agent.vendora_adapter import build_vendora_kwargs

        kwargs = build_vendora_kwargs(
            model=model,
            messages=[{"role": "user", "content": "hello"}],
            tools=None,
            max_tokens=4096,
            reasoning_config={"enabled": True, "effort": "high"},
            base_url=base_url,
        )
        assert kwargs.get("thinking", {}).get("type") == "adaptive", (
            f"Vendoraf-family endpoint ({base_url}, {model}) must receive "
            f"adaptive thinking, got {kwargs.get('thinking')!r}"
        )
        assert "budget_tokens" not in kwargs["thinking"]
        assert kwargs["output_config"] == {"effort": "high"}
        # Adaptive mode must not force temperature or inflate max_tokens
        # (those are manual-budget-mode side effects).
        assert "temperature" not in kwargs
        assert kwargs["max_tokens"] == 4096




    def test_vendoraf_family_replay_preserves_unsigned_thinking(self) -> None:
        """On a custom Vendoraf endpoint, unsigned reasoning_content thinking
        blocks must survive the third-party signature-stripping pass so
        the upstream's message-history validation passes.
        """
        from agent.vendora_message_convert import convert_messages_to_vendora

        messages = [
            {"role": "user", "content": "hi"},
            {
                "role": "assistant",
                "reasoning_content": "planning the tool call",
                "tool_calls": [
                    {
                        "id": "call_1",
                        "type": "function",
                        "function": {"name": "skill_view", "arguments": "{}"},
                    }
                ],
            },
            {"role": "tool", "tool_call_id": "call_1", "content": "ok"},
        ]
        _, converted = convert_messages_to_vendora(
            messages,
            base_url="http://my-vendoraf-proxy.internal",
            model="vendoraf-2.6",
        )
        # The assistant message still carries the unsigned thinking block
        # synthesised from reasoning_content (required by Vendoraf's history
        # validation).  A plain third-party endpoint would have stripped it.
        assistant_msg = next(m for m in converted if m["role"] == "assistant")
        assistant_blocks = assistant_msg["content"]
        thinking_blocks = [
            b for b in assistant_blocks
            if isinstance(b, dict) and b.get("type") == "thinking"
        ]
        assert len(thinking_blocks) == 1
        assert thinking_blocks[0]["thinking"] == "planning the tool call"
