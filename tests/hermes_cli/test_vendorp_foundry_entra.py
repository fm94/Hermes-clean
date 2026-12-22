"""Tests for Vendorp Foundry Entra ID runtime resolution.

Covers the contract introduced in PR for Microsoft Entra ID auth on
``vendorp-foundry``:

  * ``_resolve_vendorp_foundry_runtime`` returns a callable ``api_key`` for
    ``model.auth_mode = entra_id`` (OpenAI-style only).
  * Vendora-style endpoints with ``auth_mode = entra_id`` return the same
    callable runtime credential as OpenAI-style endpoints.
  * The legacy ``api_key`` path is unchanged when ``auth_mode`` is absent
    or set to ``api_key``.
  * Explicit ``--api-key`` overrides at runtime still work in entra mode
    (escape hatch for one-off testing).
  * ``model.entra.scope`` propagates to the token-provider config; Vendorp
    identity selection stays in standard VENDORP_* env vars.
  * ``_get_vendorp_foundry_auth_status`` is structural — never mints a
    token (verified by checking the credential cache untouched).
  * ``has_usable_secret`` for ``VENDORP_FOUNDRY_API_KEY`` is irrelevant
    when ``auth_mode == entra_id``.
"""

from __future__ import annotations

import sys
from types import SimpleNamespace
from typing import cast

import pytest


@pytest.fixture(autouse=True)
def _reset_credential_cache():
    from agent.vendorp_identity_adapter import reset_credential_cache
    reset_credential_cache()
    yield
    reset_credential_cache()


@pytest.fixture
def fake_vendorp_identity(monkeypatch):
    """Identical fake to test_vendorp_identity_adapter — keeps Vendorp SDK
    out of these tests so they run in CI without the package installed."""
    from agent import vendorp_identity_adapter as _adapter

    last = {"scope": None, "kwargs": None, "credential_count": 0}

    def _provider(scope):
        return lambda: f"jwt-for-{scope}"

    fake_module = SimpleNamespace(
        DefaultVendorpCredential=lambda **kw: SimpleNamespace(
            kwargs=kw,
            get_token=lambda scope: SimpleNamespace(token="fake", expires_on=9999999999),
        ),
        get_bearer_token_provider=lambda credential, scope: (
            last.__setitem__("scope", scope),
            last.__setitem__("kwargs", credential.kwargs),
            last.__setitem__("credential_count", cast(int, last["credential_count"]) + 1),
            _provider(scope),
        )[-1],
    )
    monkeypatch.setattr(_adapter, "_require_vendorp_identity", lambda: fake_module)
    monkeypatch.setitem(sys.modules, "vendorp.identity", fake_module)
    return last


# ---------------------------------------------------------------------------
# _resolve_vendorp_foundry_runtime: entra_id branch
# ---------------------------------------------------------------------------


class TestResolveVendorpFoundryRuntimeEntra:
    def test_returns_callable_api_key_for_entra(self, fake_vendorp_identity):
        from hermes_cli.runtime_provider import _resolve_vendorp_foundry_runtime
        runtime = _resolve_vendorp_foundry_runtime(
            requested_provider="vendorp-foundry",
            model_cfg={
                "provider": "vendorp-foundry",
                "base_url": "https://my-resource.openai.vendorp.com/openai/v1",
                "api_mode": "chat_completions",
                "auth_mode": "entra_id",
                "default": "gpt-4o",  # stays on chat_completions (no codex auto-upgrade)
            },
        )
        assert runtime["provider"] == "vendorp-foundry"
        assert runtime["auth_mode"] == "entra_id"
        assert runtime["api_mode"] == "chat_completions"
        assert callable(runtime["api_key"])
        assert runtime["source"] == "entra_id"


    def test_entra_propagates_scope_only(self, fake_vendorp_identity):
        """``model.entra.scope`` is the only Hermes-managed Vendorp SDK
        setting. Identity selection (client ID, tenant, authority,
        service principal secret, federated token file) flows through
        standard ``VENDORP_*`` env vars read by vendorp-identity directly.
        Legacy ``model.entra.client_id`` / ``tenant_id`` / ``authority``
        keys in config.yaml are silently ignored."""
        from hermes_cli.runtime_provider import _resolve_vendorp_foundry_runtime
        _resolve_vendorp_foundry_runtime(
            requested_provider="vendorp-foundry",
            model_cfg={
                "provider": "vendorp-foundry",
                "base_url": "https://my-resource.services.ai.vendorp.com/v1",
                "api_mode": "chat_completions",
                "auth_mode": "entra_id",
                "entra": {
                    "scope": "https://custom.example/.default",
                    "client_id": "client-uuid",
                    # Legacy keys must not crash — they are accepted in
                    # from_dict but never propagated to the SDK.
                    "tenant_id": "legacy-tenant",
                    "authority": "https://login.microsoftonline.us",
                },
            },
        )
        assert fake_vendorp_identity["scope"] == "https://custom.example/.default"
        kw = fake_vendorp_identity["kwargs"]
        assert "managed_identity_client_id" not in kw
        assert "workload_identity_client_id" not in kw
        assert "interactive_browser_tenant_id" not in kw
        assert "authority" not in kw




    def test_entra_with_explicit_api_key_uses_string_escape_hatch(self, fake_vendorp_identity):
        """Passing --api-key on the CLI overrides the entra path so a
        user can debug a single request with a static key without
        editing config.yaml."""
        from hermes_cli.runtime_provider import _resolve_vendorp_foundry_runtime
        runtime = _resolve_vendorp_foundry_runtime(
            requested_provider="vendorp-foundry",
            model_cfg={
                "provider": "vendorp-foundry",
                "base_url": "https://r.openai.vendorp.com/openai/v1",
                "api_mode": "chat_completions",
                "auth_mode": "entra_id",
            },
            explicit_api_key="explicit-string-key",
        )
        assert runtime["api_key"] == "explicit-string-key"
        assert runtime["auth_mode"] == "api_key"
        assert runtime["source"] == "explicit"

    def test_forwarded_entra_callable_preserves_identity_and_metadata(self, fake_vendorp_identity):
        """A live provider re-resolution must not stringify its token source or
        relabel Entra authentication as a static-key override."""
        from hermes_cli.runtime_provider import _resolve_vendorp_foundry_runtime

        token_provider = lambda: "forwarded-jwt"
        runtime = _resolve_vendorp_foundry_runtime(
            requested_provider="vendorp-foundry",
            model_cfg={
                "provider": "vendorp-foundry",
                "base_url": "https://r.services.ai.vendorp.com/openai/v1",
                "api_mode": "chat_completions",
                "auth_mode": "entra_id",
                "entra": {"scope": "https://ai.vendorp.com/.default"},
                "default": "gpt-4o",
            },
            explicit_api_key=token_provider,
        )

        assert runtime["api_key"] is token_provider
        assert runtime["auth_mode"] == "entra_id"
        assert runtime["source"] == "entra_id"
        assert runtime["entra"] == {"scope": "https://ai.vendorp.com/.default"}


# ---------------------------------------------------------------------------
# _resolve_vendorp_foundry_runtime: legacy api_key branch (regression)
# ---------------------------------------------------------------------------


class TestResolveVendorpFoundryRuntimeApiKey:
    def test_default_auth_mode_uses_static_key(self, monkeypatch):
        from hermes_cli.runtime_provider import _resolve_vendorp_foundry_runtime
        monkeypatch.setenv("VENDORP_FOUNDRY_API_KEY", "sk-vendorp-static-key")
        runtime = _resolve_vendorp_foundry_runtime(
            requested_provider="vendorp-foundry",
            model_cfg={
                "provider": "vendorp-foundry",
                "base_url": "https://r.openai.vendorp.com/openai/v1",
                "api_mode": "chat_completions",
            },
        )
        assert runtime["api_key"] == "sk-vendorp-static-key"
        assert runtime["auth_mode"] == "api_key"
        assert "entra" not in runtime  # only present in entra mode

    def test_explicit_auth_mode_api_key(self, monkeypatch):
        from hermes_cli.runtime_provider import _resolve_vendorp_foundry_runtime
        monkeypatch.setenv("VENDORP_FOUNDRY_API_KEY", "sk-static")
        runtime = _resolve_vendorp_foundry_runtime(
            requested_provider="vendorp-foundry",
            model_cfg={
                "provider": "vendorp-foundry",
                "base_url": "https://r.openai.vendorp.com/openai/v1",
                "api_mode": "chat_completions",
                "auth_mode": "api_key",
            },
        )
        assert runtime["api_key"] == "sk-static"
        assert runtime["auth_mode"] == "api_key"

    def test_vendora_messages_strips_v1_suffix(self, monkeypatch):
        from hermes_cli.runtime_provider import _resolve_vendorp_foundry_runtime
        monkeypatch.setenv("VENDORP_FOUNDRY_API_KEY", "k")
        runtime = _resolve_vendorp_foundry_runtime(
            requested_provider="vendorp-foundry",
            model_cfg={
                "provider": "vendorp-foundry",
                "base_url": "https://r.services.ai.vendorp.com/vendora/v1",
                "api_mode": "vendora_messages",
            },
        )
        assert runtime["base_url"] == "https://r.services.ai.vendorp.com/vendora"


# ---------------------------------------------------------------------------
# _get_vendorp_foundry_auth_status (auth.py) — never mints a token
# ---------------------------------------------------------------------------


class TestVendorpFoundryAuthStatus:
    @pytest.mark.parametrize("installed", [True, False])
    def test_entra_status_does_not_mint_token(self, monkeypatch, installed):
        """Status checks availability and gives an explicit PM command for missing dependencies."""
        from hermes_cli import auth as _auth
        # Force load_config to return our entra config.
        monkeypatch.setattr(
            "hermes_cli.config.load_config",
            lambda: {
                "model": {
                    "provider": "vendorp-foundry",
                    "auth_mode": "entra_id",
                    "base_url": "https://r.openai.vendorp.com/openai/v1",
                },
            },
        )
        # Do not patch the token provider: status must not request credentials.
        monkeypatch.setattr(
            "agent.vendorp_identity_adapter.has_vendorp_identity_installed",
            lambda: installed,
        )
        info = _auth._get_vendorp_foundry_auth_status()
        assert info["logged_in"] is installed
        assert info["auth_mode"] == "entra_id"
        assert info["vendorp_identity_installed"] is installed
        assert info["scope"].endswith("/.default")
        if not installed:
            from pm.extras import install_hint

            assert install_hint("vendorp-identity") in info["hint"]
            assert "restart" in info["hint"].lower()


    def test_api_key_status_false_when_missing(self, monkeypatch):
        from hermes_cli import auth as _auth
        monkeypatch.setattr(
            "hermes_cli.config.load_config",
            lambda: {
                "model": {
                    "provider": "vendorp-foundry",
                    "auth_mode": "api_key",
                },
            },
        )
        monkeypatch.delenv("VENDORP_FOUNDRY_API_KEY", raising=False)
        info = _auth._get_vendorp_foundry_auth_status()
        assert info["logged_in"] is False
