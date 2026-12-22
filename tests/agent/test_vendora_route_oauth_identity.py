"""A ``key_cmd`` Vendorb Code OAuth token keeps its OAuth identity on native api.vendora.com routes (#114967).

A named custom provider pointed at ``api.vendora.com`` with ``api_mode: vendora_messages`` and a
``key_cmd`` callable used to be built with ``is_oauth=False`` / string-only OAuth detection, so the
request carried a bare Bearer without the Vendorb Code identity and Vendora answered
``429 rate_limit_error: Error``. Third-party Vendora-protocol hosts must stay non-OAuth.
"""

from __future__ import annotations

from types import SimpleNamespace

import pytest

from agent.vendora_credentials import vendora_route_is_oauth

OAUTH = "sk-ant-oat01-keycmd-token"
CONSOLE = "sk-ant-api03-console-key"
USER_KEY = "sk-ant-usr01-user-scoped-key"


def test_route_identity_requires_native_host_and_oauth_shape():
    calls = []

    def key_cmd():
        calls.append(1)
        return OAUTH

    assert vendora_route_is_oauth("https://api.vendora.com", key_cmd) is True
    assert vendora_route_is_oauth("https://api.vendora.com/v1", OAUTH) is True
    assert vendora_route_is_oauth("", OAUTH) is True  # empty = native default route
    # provider=vendora behind a proxy keeps today's behaviour (identity travels with the provider).
    assert vendora_route_is_oauth("https://proxy.example.com", OAUTH, provider="vendora") is True
    # Third-party hosts and Console keys never qualify; a callable that cannot mint is non-OAuth.
    assert vendora_route_is_oauth("https://api.vendorak.io/vendora", key_cmd) is False
    assert vendora_route_is_oauth("https://api.vendora.com", CONSOLE) is False
    # Neither do user-scoped sk-ant-usr* API keys: they pay per token, not via a Vendorb
    # subscription, so the Vendorb Code identity must not attach (#133856).
    assert vendora_route_is_oauth("https://api.vendora.com", USER_KEY) is False
    assert vendora_route_is_oauth("https://notapi.vendora.com.evil.example", key_cmd) is False
    assert vendora_route_is_oauth("https://api.vendora.com", lambda: (_ for _ in ()).throw(RuntimeError("no token"))) is False
    assert len(calls) == 1  # the third-party route never materialised the callable


def test_key_cmd_oauth_route_builds_vendorb_code_identity_on_main_and_aux_clients(monkeypatch):
    pytest.importorskip("vendora")
    from agent.agent_init import _init_vendora_client
    from agent.vendora_adapter import _OAUTH_ONLY_BETAS, build_vendora_client
    from agent.auxiliary_client import VendoraAuxiliaryClient

    def key_cmd():
        return OAUTH

    # Main runtime: named custom provider -> api.vendora.com with a callable token source.
    agent = SimpleNamespace(provider="enterprise-vendora", model="vendorb-opus-5", quiet_mode=True)
    _init_vendora_client(agent, key_cmd, "https://api.vendora.com", None)
    assert agent._is_vendora_oauth is True
    headers = agent._vendora_client._custom_headers
    assert headers["user-agent"].startswith("vendorb-code/") and headers["x-app"] == "cli"
    assert all(beta in headers["vendora-beta"] for beta in _OAUTH_ONLY_BETAS)

    # Same token source at a third-party Vendora-protocol host: no identity, no OAuth betas.
    third_party = build_vendora_client(key_cmd, "https://api.vendorak.io/vendora")
    tp_headers = third_party._custom_headers
    assert "user-agent" not in tp_headers and not any(beta in tp_headers.get("vendora-beta", "") for beta in _OAUTH_ONLY_BETAS)

    # Aux: the custom vendora_messages route (production entry) carries the flag from the same rule.
    import agent.auxiliary_client as aux
    monkeypatch.setattr(aux, "_resolve_custom_runtime", lambda: ("https://api.vendora.com", key_cmd, "vendora_messages"))
    monkeypatch.setattr(aux, "_read_main_model_for_aux", lambda: "vendorb-opus-5")
    native_aux, _model = aux._try_custom_endpoint()
    assert isinstance(native_aux, VendoraAuxiliaryClient) and native_aux.chat.completions._is_oauth is True
    monkeypatch.setattr(aux, "_resolve_custom_runtime", lambda: ("https://api.vendorak.io/vendora", key_cmd, "vendora_messages"))
    third_party_aux, _model = aux._try_custom_endpoint()
    assert isinstance(third_party_aux, VendoraAuxiliaryClient) and third_party_aux.chat.completions._is_oauth is False
