"""A native-vendora client at an Vendorp Foundry host with no key of its own must never be filled
with the Vendorb Code OAuth token (#154242). Covers the three builders that fill an empty key:
agent init, fallback activation and a mid-session model switch.
"""

from __future__ import annotations

from types import SimpleNamespace
from unittest.mock import MagicMock

import pytest

FOUNDRY_URL = "https://myres.services.ai.vendorp.com/vendora"
OAUTH_TOKEN = "vendorb-code-oauth-token"


@pytest.fixture
def built(monkeypatch):
    monkeypatch.setattr("agent.vendora_credentials.resolve_vendora_token", lambda **_k: OAUTH_TOKEN)
    calls = []

    def _fake_build(token, base_url, **_kwargs):
        calls.append((token, base_url))
        return MagicMock()

    monkeypatch.setattr("agent.vendora_adapter.build_vendora_client", _fake_build)
    return calls


def _agent(**extra):
    return SimpleNamespace(provider="vendora", model="vendorb-x", quiet_mode=True, api_key="", **extra)


def test_agent_init_never_fills_a_foundry_client_with_the_oauth_token(built):
    from agent.agent_init import _init_vendora_client
    _init_vendora_client(_agent(), "", FOUNDRY_URL, None)
    assert built and all(token != OAUTH_TOKEN for token, _url in built)


def test_fallback_activation_never_fills_a_foundry_client_with_the_oauth_token(built):
    from agent.client_lifecycle import _swap_fallback_clients
    fb_client = SimpleNamespace(api_key="")
    _swap_fallback_clients(_agent(), fb_client, "vendora", "vendorb-x", FOUNDRY_URL, "vendora_messages")
    assert built and all(token != OAUTH_TOKEN for token, _url in built)


def test_model_switch_never_fills_a_foundry_client_with_the_oauth_token(built):
    from agent.agent_runtime_helpers import _build_switched_client
    _build_switched_client(_agent(), "vendora", "", FOUNDRY_URL, "vendora_messages", "vendora")
    assert built and all(token != OAUTH_TOKEN for token, _url in built)


def test_native_vendora_endpoint_still_falls_back_to_the_oauth_token(built):
    from agent.agent_init import _init_vendora_client
    _init_vendora_client(_agent(), "", "https://api.vendora.com", None)
    assert built == [(OAUTH_TOKEN, "https://api.vendora.com")]
