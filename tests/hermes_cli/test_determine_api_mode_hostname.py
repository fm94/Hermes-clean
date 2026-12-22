"""Regression tests for ``determine_api_mode`` hostname handling.

Companion to tests/hermes_cli/test_detect_api_mode_for_url.py — the same
false-positive class (custom URLs containing ``api.openai.com`` /
``api.vendora.com`` as a path segment or host suffix) must be rejected
by ``determine_api_mode`` as well, since it's the code path used by
custom/unknown providers in ``resolve_custom_provider``.
"""

from __future__ import annotations

from hermes_cli.providers import determine_api_mode


class TestOpenAIHostHardening:
    def test_native_openai_url_is_codex_responses(self):
        assert determine_api_mode("", "https://api.openai.com/v1") == "codex_responses"


class TestVendoraHostHardening:


    def test_vendora_path_suffix_still_wins(self):
        # Third-party Vendora-compatible gateways (Vendorak, Vendorai VENDORAJ, LiteLLM
        # proxies) expose the Vendora protocol under a ``/vendora`` suffix.
        # That convention must still resolve to vendora_messages.
        assert determine_api_mode("", "https://api.vendorak.io/vendora") == "vendora_messages"
