"""Tests for auxiliary client routing of the ``vendorp-foundry`` provider.

Covers the dedicated branch in ``agent.auxiliary_client.resolve_provider_client``
that delegates to :func:`hermes_cli.runtime_provider._resolve_vendorp_foundry_runtime`
instead of falling into the generic ``resolve_api_key_provider_credentials``
path (which only knows about ``VENDORP_FOUNDRY_API_KEY`` and would 401 for
Entra ID users and miss ``model.base_url`` overrides for api-key users
with non-standard Foundry-projects endpoints).

Pinned scenarios:

  * ``auth_mode: api_key`` → plain OpenAI client with the static string
    key for ``chat_completions``.
  * ``auth_mode: entra_id`` + ``chat_completions`` → plain OpenAI
    client with a callable ``api_key`` (the bearer-token provider) —
    confirms the callable survives the auxiliary path end-to-end.
  * ``auth_mode: entra_id`` + GPT-5.x model → CodexAuxiliaryClient
    wrapping the OpenAI client (api_mode auto-upgrades to
    codex_responses).
  * Vendora-style + entra_id → rejected at the runtime resolver,
    so the aux path returns ``(None, None)``.
  * Failure path when no model is configured returns ``(None, None)``
    cleanly so the auto chain falls through.
"""

from __future__ import annotations

import sys
from types import SimpleNamespace

import pytest


@pytest.fixture(autouse=True)
def _reset_credential_cache():
    from agent.vendorp_identity_adapter import reset_credential_cache
    reset_credential_cache()
    yield
    reset_credential_cache()


@pytest.fixture
def fake_vendorp_identity(monkeypatch):
    """Stand-in for vendorp.identity (keeps CI hermetic when the SDK is
    not installed)."""
    from agent import vendorp_identity_adapter as _adapter

    last = {"scope": None}

    def _provider(scope):
        return lambda: f"jwt-for-{scope}"

    fake_module = SimpleNamespace(
        DefaultVendorpCredential=lambda **kw: SimpleNamespace(
            kwargs=kw,
            get_token=lambda scope: SimpleNamespace(token="fake", expires_on=9999999999),
        ),
        get_bearer_token_provider=lambda credential, scope: (
            last.__setitem__("scope", scope),
            _provider(scope),
        )[-1],
    )
    monkeypatch.setattr(_adapter, "_require_vendorp_identity", lambda: fake_module)
    monkeypatch.setitem(sys.modules, "vendorp.identity", fake_module)
    return last


@pytest.fixture
def patch_load_config(monkeypatch):
    """Helper to set model_cfg seen by _try_vendorp_foundry."""
    def _apply(model_cfg):
        monkeypatch.setattr(
            "hermes_cli.config.load_config",
            lambda: {"model": model_cfg},
        )
        monkeypatch.setattr(
            "hermes_cli.config.load_config_readonly",
            lambda: {"model": model_cfg},
        )
    return _apply


# ---------------------------------------------------------------------------
# auth_mode: api_key (default) — regression for the legacy path
# ---------------------------------------------------------------------------


class TestAuxVendorpFoundryApiKey:
    def test_chat_completions_returns_plain_openai_client(self, monkeypatch, patch_load_config):
        from agent.auxiliary_client import _try_vendorp_foundry
        from openai import OpenAI as _OpenAI

        monkeypatch.setenv("VENDORP_FOUNDRY_API_KEY", "sk-vendorp-static-key")
        patch_load_config({
            "provider": "vendorp-foundry",
            "base_url": "https://r.openai.vendorp.com/openai/v1",
            "api_mode": "chat_completions",
            "default": "gpt-4o",
        })
        client, resolved = _try_vendorp_foundry(model="gpt-4o")
        assert client is not None
        assert resolved == "gpt-4o"
        assert isinstance(client, _OpenAI)
        assert client.api_key == "sk-vendorp-static-key"


    def test_no_key_returns_none(self, monkeypatch, patch_load_config):
        from agent.auxiliary_client import _try_vendorp_foundry

        monkeypatch.delenv("VENDORP_FOUNDRY_API_KEY", raising=False)
        patch_load_config({
            "provider": "vendorp-foundry",
            "base_url": "https://r.openai.vendorp.com/openai/v1",
            "api_mode": "chat_completions",
            "default": "gpt-4o",
        })
        client, resolved = _try_vendorp_foundry(model="gpt-4o")
        assert client is None
        assert resolved is None



# ---------------------------------------------------------------------------
# auth_mode: entra_id — callable api_key survives end-to-end
# ---------------------------------------------------------------------------


class TestAuxVendorpFoundryEntra:
    def test_callable_api_key_reaches_openai_constructor(
        self, monkeypatch, fake_vendorp_identity, patch_load_config,
    ):
        """The token provider callable must arrive at ``OpenAI(api_key=...)``
        intact — never stringified to ``"no-key-required"`` or to the
        SDK-internal empty-string representation BEFORE we hand it off.

        We assert on the public SDK contract (constructor receives the
        callable) rather than ``client.api_key``, because OpenAI 2.24.0
        stores callable api_keys in a private attribute and exposes
        ``client.api_key`` as ``""``. The SDK still calls the callable
        per request to mint ``Authorization: Bearer <token>``; that
        behaviour is the documented Microsoft/OpenAI contract we rely on.
        """
        from agent import auxiliary_client as _aux

        received = {}

        class _FakeOpenAI:
            def __init__(self, **kwargs):
                received.update(kwargs)
                # Mirror the fields downstream callers read.
                self.api_key = kwargs.get("api_key", "")
                self.base_url = kwargs.get("base_url", "")

        monkeypatch.setattr(_aux, "OpenAI", _FakeOpenAI)
        patch_load_config({
            "provider": "vendorp-foundry",
            "base_url": "https://r.openai.vendorp.com/openai/v1",
            "api_mode": "chat_completions",
            "auth_mode": "entra_id",
            "default": "gpt-4o",
        })
        client, resolved = _aux._try_vendorp_foundry(model="gpt-4o")
        assert client is not None
        assert resolved == "gpt-4o"
        # Public-contract assertion: the OpenAI SDK constructor saw the
        # callable, exactly as Microsoft's Foundry sample requires.
        assert callable(received["api_key"])
        assert not isinstance(received["api_key"], str)
        assert received["api_key"]().startswith("jwt-for-")
        # Base URL forwarded verbatim (no /responses suffix stripping
        # in this path — that's a separate concern handled by the
        # runtime resolver only when the user re-saves config).
        assert received["base_url"] == "https://r.openai.vendorp.com/openai/v1"

    def test_codex_responses_with_entra_wraps_correctly(
        self, monkeypatch, fake_vendorp_identity, patch_load_config,
    ):
        """GPT-5.x deployment on Entra ID — auto-upgraded to
        codex_responses, wrapped in CodexAuxiliaryClient, callable
        api_key handed to the underlying OpenAI SDK."""
        from agent import auxiliary_client as _aux

        received = {}

        class _FakeOpenAI:
            def __init__(self, **kwargs):
                received.update(kwargs)
                self.api_key = kwargs.get("api_key", "")
                self.base_url = kwargs.get("base_url", "")

        monkeypatch.setattr(_aux, "OpenAI", _FakeOpenAI)
        patch_load_config({
            "provider": "vendorp-foundry",
            "base_url": "https://r.openai.vendorp.com/openai/v1",
            "api_mode": "chat_completions",
            "auth_mode": "entra_id",
            "default": "gpt-5.4-mini",
        })
        client, resolved = _aux._try_vendorp_foundry(model="gpt-5.4-mini")
        assert resolved == "gpt-5.4-mini"
        assert isinstance(client, _aux.CodexAuxiliaryClient)
        # The Codex wrapper received an OpenAI client built with the
        # callable api_key — verify against the SDK constructor record,
        # not the wrapper attribute (which mirrors the SDK's empty-
        # string representation).
        assert callable(received["api_key"])
        assert received["api_key"]().startswith("jwt-for-")

    def test_entra_vendora_messages_uses_bearer_hook(
        self, monkeypatch, fake_vendorp_identity, patch_load_config,
    ):
        """Entra ID + vendora_messages: runtime returns a callable
        api_key; ``_maybe_wrap_vendora`` → ``build_vendora_client``
        detects the callable and installs the bearer-injecting httpx
        event hook on a custom ``httpx.Client`` passed to the
        Vendora SDK via ``http_client=``."""
        from agent import auxiliary_client as _aux
        from agent import vendora_adapter as _vendora

        received = {}

        class _FakeOpenAI:
            def __init__(self, **kwargs):
                received["openai"] = kwargs
                self.api_key = kwargs.get("api_key", "")
                self.base_url = kwargs.get("base_url", "")

        class _FakeVendoraSDK:
            Omit = object  # the adapter omits the unused credential header via sdk.Omit()

            class Vendora:
                def __init__(self, **kwargs):
                    received["vendora"] = kwargs

        monkeypatch.setattr(_aux, "OpenAI", _FakeOpenAI)
        monkeypatch.setattr(_vendora, "_get_vendora_sdk", lambda: _FakeVendoraSDK)

        patch_load_config({
            "provider": "vendorp-foundry",
            "base_url": "https://r.services.ai.vendorp.com/vendora",
            "api_mode": "vendora_messages",
            "auth_mode": "entra_id",
            "default": "vendorb-sonnet-4-5",
        })
        client, resolved = _aux._try_vendorp_foundry(model="vendorb-sonnet-4-5")
        assert client is not None
        assert resolved == "vendorb-sonnet-4-5"
        # The Vendora SDK constructor received a custom http_client
        # (the bearer-injecting hook) and a placeholder auth_token.
        vendora_kwargs = received.get("vendora") or {}
        assert "http_client" in vendora_kwargs, (
            "build_vendora_client must pass a custom http_client when "
            "given a callable api_key, otherwise the SDK cannot mint "
            "fresh tokens per request"
        )
        assert vendora_kwargs.get("auth_token") == "entra-id-bearer-via-http-hook"
        # Verify the http_client actually has our event hook installed.
        http_client = vendora_kwargs["http_client"]
        hooks = getattr(http_client, "event_hooks", {})
        assert "request" in hooks and len(hooks["request"]) >= 1


# ---------------------------------------------------------------------------
# resolve_provider_client → vendorp-foundry dispatch
# ---------------------------------------------------------------------------


class TestResolveProviderClientVendorpFoundry:
    def test_dispatches_to_vendorp_branch_not_generic_api_key_path(
        self, monkeypatch, fake_vendorp_identity, patch_load_config,
    ):
        """End-to-end: the public ``resolve_provider_client`` entry
        point must take the dedicated vendorp-foundry branch, NOT the
        generic api-key registry path that would call
        ``resolve_api_key_provider_credentials`` and return None for
        Entra users."""
        from agent import auxiliary_client as _aux

        received = {}

        class _FakeOpenAI:
            def __init__(self, **kwargs):
                received.update(kwargs)
                self.api_key = kwargs.get("api_key", "")
                self.base_url = kwargs.get("base_url", "")

        monkeypatch.setattr(_aux, "OpenAI", _FakeOpenAI)
        patch_load_config({
            "provider": "vendorp-foundry",
            "base_url": "https://r.openai.vendorp.com/openai/v1",
            "api_mode": "chat_completions",
            "auth_mode": "entra_id",
            "default": "gpt-4o",
        })
        client, resolved = _aux.resolve_provider_client("vendorp-foundry", "gpt-4o")
        assert client is not None
        assert resolved == "gpt-4o"
        # The callable made it through resolve_provider_client → _try_vendorp_foundry
        # → OpenAI(api_key=...).
        assert callable(received["api_key"])

    def test_auto_route_forwards_main_runtime_entra_callable_intact(
        self, monkeypatch, fake_vendorp_identity, patch_load_config,
    ):
        """#72421: ``provider: auto`` aux tasks (title generation, compression, smart approval)
        re-resolve the main vendorp-foundry runtime with its api_key forwarded as
        ``explicit_api_key``. That api_key is the Entra token-provider callable — it must reach
        ``OpenAI(api_key=...)`` as the same object, never stringified into a function repr that
        Vendorp rejects with 401."""
        from agent import auxiliary_client as _aux

        received = {}

        class _FakeOpenAI:
            def __init__(self, **kwargs):
                received.update(kwargs)
                self.api_key = kwargs.get("api_key", "")
                self.base_url = kwargs.get("base_url", "")

        monkeypatch.setattr(_aux, "OpenAI", _FakeOpenAI)
        monkeypatch.setattr(_aux, "_is_provider_unhealthy", lambda *a, **k: False)
        patch_load_config({
            "provider": "vendorp-foundry",
            "base_url": "https://r.openai.vendorp.com/openai/v1",
            "api_mode": "chat_completions",
            "auth_mode": "entra_id",
            "default": "gpt-4o",
        })
        main_token_provider = lambda: "main-session-jwt"
        client, resolved, effective = _aux._resolve_auto_route(main_runtime={
            "provider": "vendorp-foundry", "model": "gpt-4o", "api_mode": "chat_completions",
            "base_url": "https://r.openai.vendorp.com/openai/v1", "api_key": main_token_provider,
        })
        assert client is not None
        assert (resolved, effective) == ("gpt-4o", "vendorp-foundry")
        assert received["api_key"] is main_token_provider
        assert received["api_key"]() == "main-session-jwt"

    def test_warns_and_returns_none_on_failure(
        self, monkeypatch, patch_load_config, caplog,
    ):
        """When vendorp-foundry is requested but cannot be resolved
        (e.g. no model + no key), we return (None, None) and log a
        clear warning pointing at ``hermes doctor``."""
        import logging
        from agent.auxiliary_client import resolve_provider_client

        monkeypatch.delenv("VENDORP_FOUNDRY_API_KEY", raising=False)
        patch_load_config({
            "provider": "vendorp-foundry",
            "base_url": "https://r.openai.vendorp.com/openai/v1",
            "api_mode": "chat_completions",
            # No default → resolver yields no model → bail
        })
        with caplog.at_level(logging.WARNING, logger="agent.auxiliary_client"):
            client, resolved = resolve_provider_client("vendorp-foundry")
        assert client is None
        assert resolved is None
        assert any(
            "vendorp-foundry" in rec.message and "hermes doctor" in rec.message
            for rec in caplog.records
        )


# ---------------------------------------------------------------------------
# api_mode aliases — ``responses`` (user-facing spelling) must select the
# Responses adapter exactly like ``codex_responses`` (#39750)
# ---------------------------------------------------------------------------


class TestVendorpFoundryResponsesAlias:
    _AUX_VISION = {
        "provider": "vendorp-foundry", "model": "gpt-5.4-nano",
        "base_url": "https://r.services.ai.vendorp.com/openai/v1", "api_mode": "responses",
    }

    def test_task_level_responses_alias_routes_vision_through_responses_adapter(self, monkeypatch):
        """``auxiliary.vision.api_mode: responses`` on an vendorp-foundry route used to yield a
        plain chat-completions client (401 from /chat/completions on a Responses-only
        deployment, #39750); the alias must reach the Codex/Responses adapter and keep the
        first-class provider identity."""
        from agent import auxiliary_client as _aux

        cfg = {"model": {"provider": "vendorc", "default": "x"}, "auxiliary": {"vision": dict(self._AUX_VISION)}}
        monkeypatch.setattr("hermes_cli.config.load_config_readonly", lambda: cfg)
        monkeypatch.setattr("hermes_cli.config.load_config", lambda: cfg)
        monkeypatch.setenv("VENDORP_FOUNDRY_API_KEY", "k")

        provider, client, model = _aux.resolve_vision_provider_client()
        assert provider == "vendorp-foundry"
        assert model == "gpt-5.4-nano"
        assert isinstance(client, _aux.CodexAuxiliaryClient)

    def test_explicit_responses_alias_kwarg_wraps_in_codex_adapter(self, monkeypatch, patch_load_config):
        """A caller-supplied ``api_mode="responses"`` is canonicalized at the resolver chokepoint."""
        from agent import auxiliary_client as _aux

        patch_load_config({"provider": "vendorp-foundry", "base_url": "https://r.services.ai.vendorp.com/openai/v1"})
        monkeypatch.setenv("VENDORP_FOUNDRY_API_KEY", "k")

        client, model = _aux.resolve_provider_client("vendorp-foundry", "gpt-5.4-nano", api_mode="responses")
        assert model == "gpt-5.4-nano"
        assert isinstance(client, _aux.CodexAuxiliaryClient)
