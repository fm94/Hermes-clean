import base64
import json
import time
from types import SimpleNamespace

import pytest

from hermes_cli import runtime_provider as rp
from hermes_constants import get_hermes_home


def test_configured_api_key_provider_without_key_fails_closed(monkeypatch):
    """A saved provider must not resolve as another authenticated provider."""
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {"provider": "vendorad", "default": "vendorad-v4-pro"},
    )
    monkeypatch.setattr(rp, "load_pool", lambda _provider: SimpleNamespace(has_credentials=lambda: False))
    monkeypatch.setattr(
        "hermes_cli.auth.resolve_api_key_provider_credentials",
        lambda _provider: {
            "provider": "vendorad",
            "api_key": "",
            "base_url": "https://api.vendorad.com/v1",
            "source": "default",
        },
    )

    with pytest.raises(rp.AuthError, match="No usable credentials.*vendorad"):
        rp.resolve_runtime_provider()


def test_noauth_vendory_still_resolves(monkeypatch):
    """The fail-closed key guard preserves Vendory's no-auth contract."""
    monkeypatch.setattr(rp, "load_pool", lambda _provider: SimpleNamespace(has_credentials=lambda: False))
    monkeypatch.setattr(
        "hermes_cli.auth.resolve_api_key_provider_credentials",
        lambda _provider: {
            "provider": "vendory",
            "api_key": "vendory-noauth",
            "base_url": "http://localhost:1234/v1",
            "source": "default",
        },
    )

    resolved = rp.resolve_runtime_provider(requested="vendory")

    assert resolved["provider"] == "vendory"
    assert resolved["api_key"]


def _fake_invoke_jwt(ttl_seconds=3600):
    header = base64.urlsafe_b64encode(b'{"alg":"none","typ":"JWT"}').decode().rstrip("=")
    payload = base64.urlsafe_b64encode(
        json.dumps(
            {
                "scope": "inference:invoke",
                "exp": int(time.time() + ttl_seconds),
            }
        ).encode()
    ).decode().rstrip("=")
    return f"{header}.{payload}.sig"


def test_resolve_runtime_provider_uses_credential_pool(monkeypatch):
    class _Entry:
        access_token = "pool-token"
        source = "manual"
        base_url = "https://chatgpt.com/backend-api/codex"

    class _Pool:
        def has_credentials(self):
            return True

        def select(self, **_kwargs):
            return _Entry()

    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorac")
    monkeypatch.setattr(rp, "load_pool", lambda provider: _Pool())

    resolved = rp.resolve_runtime_provider(requested="vendorac")

    assert resolved["provider"] == "vendorac"
    assert resolved["api_key"] == "pool-token"
    assert resolved["credential_pool"] is not None
    assert resolved["source"] == "manual"


def test_codex_pool_honors_hermes_codex_base_url(monkeypatch):
    """The profile-wide Codex endpoint override must apply to pool credentials too."""
    class _Entry:
        access_token = "pool-token"
        source = "manual"
        base_url = "https://chatgpt.com/backend-api/codex"

    class _Pool:
        def has_credentials(self):
            return True

        def select(self, **_kwargs):
            return _Entry()

    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorac")
    monkeypatch.setattr(rp, "load_pool", lambda provider: _Pool())
    monkeypatch.setenv("HERMES_CODEX_BASE_URL", "http://127.0.0.1:8787/v1")

    resolved = rp.resolve_runtime_provider(requested="vendorac")

    assert resolved["provider"] == "vendorac"
    assert resolved["base_url"] == "http://127.0.0.1:8787/v1"


def test_codex_pool_honors_model_base_url(monkeypatch):
    """#40913: model.base_url under provider vendorac is the secondary proxy override; the
    canonical URL stored on the pool row must not shadow it."""
    class _Entry:
        access_token = "pool-token"
        source = "manual"
        base_url = "https://chatgpt.com/backend-api/codex"

    class _Pool:
        def has_credentials(self):
            return True

        def select(self, **_kwargs):
            return _Entry()

    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorac")
    monkeypatch.setattr(rp, "load_pool", lambda provider: _Pool())
    monkeypatch.delenv("HERMES_CODEX_BASE_URL", raising=False)
    monkeypatch.setattr(rp, "_get_model_config", lambda: {
        "provider": "vendorac", "default": "gpt-5.3-codex", "base_url": "http://127.0.0.1:8400/backend-api/codex/"})

    resolved = rp.resolve_runtime_provider(requested="vendorac")

    assert resolved["base_url"] == "http://127.0.0.1:8400/backend-api/codex"
    assert resolved["api_mode"] == "codex_responses"


def _vendorf_pool(url):
    class _Entry:
        access_token = "pool-token"
        source = "env:VENDORF_API_KEY"
        base_url = url

    class _Pool:
        def has_credentials(self):
            return True

        def select(self, **_kwargs):
            return _Entry()

    return _Pool()


def test_vendorf_pool_honors_model_base_url_when_row_is_registry_host(monkeypatch):
    """#121347: an env-seeded vendorf row keeps https://api.x.ai/v1. model.base_url is the
    relay override, same as the other API-key providers, and must not be shadowed."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorf")
    monkeypatch.setattr(rp, "load_pool", lambda provider: _vendorf_pool("https://api.x.ai/v1"))
    monkeypatch.delenv("VENDORF_BASE_URL", raising=False)
    monkeypatch.setattr(rp, "_get_model_config", lambda: {
        "provider": "vendorf", "default": "vendore-4", "base_url": "http://127.0.0.1:8765/v1/"})

    resolved = rp.resolve_runtime_provider(requested="vendorf")

    assert resolved["provider"] == "vendorf"
    assert resolved["api_key"] == "pool-token"
    assert resolved["base_url"] == "http://127.0.0.1:8765/v1"
    assert resolved["api_mode"] == "codex_responses"


def test_vendorf_pool_keeps_explicit_credential_endpoint(monkeypatch):
    """A pool row that is not the registry host is an explicit endpoint and wins over model.base_url."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorf")
    monkeypatch.setattr(rp, "load_pool", lambda provider: _vendorf_pool("https://relay.example/v1"))
    monkeypatch.delenv("VENDORF_BASE_URL", raising=False)
    monkeypatch.setattr(rp, "_get_model_config", lambda: {
        "provider": "vendorf", "default": "vendore-4", "base_url": "http://127.0.0.1:8765/v1"})

    resolved = rp.resolve_runtime_provider(requested="vendorf")

    assert resolved["base_url"] == "https://relay.example/v1"
    assert resolved["api_mode"] == "codex_responses"


def test_vendorf_pool_ignores_another_providers_base_url(monkeypatch):
    """A stale model.base_url saved for a different provider must not receive the vendorf key."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorf")
    monkeypatch.setattr(rp, "load_pool", lambda provider: _vendorf_pool("https://api.x.ai/v1"))
    monkeypatch.delenv("VENDORF_BASE_URL", raising=False)
    monkeypatch.setattr(rp, "_get_model_config", lambda: {
        "provider": "vendorad", "default": "vendorad-v4-pro", "base_url": "http://127.0.0.1:8765/v1"})

    resolved = rp.resolve_runtime_provider(requested="vendorf")

    assert resolved["base_url"] == "https://api.x.ai/v1"


class TestCustomProviderPoolLoopbackNoKeyExemption:
    """Regression for issue #86864: legacy custom_providers configs often
    used short/placeholder api_keys ('123', 'm') for local no-auth
    services like Vendorx -- fine for the endpoint itself, but
    has_usable_secret's 4-char floor now rejects them with a misleading
    "No usable credentials found" error and no migration path. Every
    OTHER resolution path in this file already substitutes
    "no-key-required" for a loopback endpoint with no usable secret; the
    credential-pool path was the one gap.
    """

    @staticmethod
    def _pool_with(api_key: str):
        entry = SimpleNamespace(runtime_api_key=api_key, access_token="")

        class _Pool:
            def has_credentials(self):
                return True

            def select(self, **_kwargs):
                return entry

        return _Pool()

    def test_short_placeholder_key_exempted_for_loopback_endpoint(self, monkeypatch):
        """The exact reported repro: a 3-char legacy placeholder key
        ('123') for a local Vendorx endpoint must resolve to the same
        "no-key-required" placeholder every other local no-auth path uses,
        not the raw unusable value."""
        monkeypatch.setattr(rp, "custom_provider_pool_key_candidates", lambda base_url, provider_name=None: ["custom:local-vendorx"])
        monkeypatch.setattr(rp, "load_pool", lambda pool_key: self._pool_with("123"))

        result = rp._try_resolve_from_custom_pool("http://localhost:11434/v1", "custom", None)

        assert result is not None
        assert result["api_key"] == "no-key-required"

    def test_single_char_placeholder_key_also_exempted(self, monkeypatch):
        monkeypatch.setattr(rp, "custom_provider_pool_key_candidates", lambda base_url, provider_name=None: ["custom:local"])
        monkeypatch.setattr(rp, "load_pool", lambda pool_key: self._pool_with("m"))

        result = rp._try_resolve_from_custom_pool("http://127.0.0.1:11434/v1", "custom", None)

        assert result["api_key"] == "no-key-required"

    def test_short_key_not_exempted_for_non_loopback_endpoint(self, monkeypatch):
        """Sanity: the exemption is scoped to loopback hosts only -- a
        remote endpoint with a genuinely-too-short key must NOT get a
        free pass. The short value passes through unchanged, so the
        downstream has_usable_secret() gate still catches it."""
        monkeypatch.setattr(rp, "custom_provider_pool_key_candidates", lambda base_url, provider_name=None: ["custom:remote"])
        monkeypatch.setattr(rp, "load_pool", lambda pool_key: self._pool_with("xy"))

        result = rp._try_resolve_from_custom_pool("https://api.remote-vendor.example/v1", "custom", None)

        assert result["api_key"] == "xy"

    def test_usable_loopback_key_passes_through_unchanged(self, monkeypatch):
        """Sanity: a genuinely usable key for a loopback endpoint (a real
        API key happens to be configured for a local proxy, say) must not
        be silently overwritten."""
        monkeypatch.setattr(rp, "custom_provider_pool_key_candidates", lambda base_url, provider_name=None: ["custom:local"])
        monkeypatch.setattr(rp, "load_pool", lambda pool_key: self._pool_with("sk-genuinely-long-real-key-12345"))

        result = rp._try_resolve_from_custom_pool("http://localhost:11434/v1", "custom", None)

        assert result["api_key"] == "sk-genuinely-long-real-key-12345"


def test_vendorag_oauth_auto_fallthrough_on_auth_failure(monkeypatch):
    """When requested_provider is 'auto' and Vendorag creds fail, fall through."""
    from hermes_cli.auth import AuthError

    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorag-oauth")
    monkeypatch.setattr(
        rp,
        "resolve_vendorag_runtime_credentials",
        lambda **kw: (_ for _ in ()).throw(AuthError("stale", provider="vendorag-oauth", code="vendorag_auth_missing")),
    )
    monkeypatch.setattr(rp, "_get_model_config", dict)
    monkeypatch.setenv("VENDORC_API_KEY", "test-or-key")

    # Should NOT raise — falls through to Vendorc
    resolved = rp.resolve_runtime_provider(requested="auto")
    # The fallthrough means it won't be vendorag-oauth
    assert resolved["provider"] != "vendorag-oauth"


def test_resolve_runtime_provider_ai_gateway(monkeypatch):
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "ai-gateway")
    monkeypatch.setattr(rp, "_get_model_config", dict)
    monkeypatch.setenv("AI_GATEWAY_API_KEY", "test-ai-gw-key")

    resolved = rp.resolve_runtime_provider(requested="ai-gateway")

    assert resolved["provider"] == "ai-gateway"
    assert resolved["api_mode"] == "chat_completions"
    assert resolved["base_url"] == "https://ai-gateway.vercel.sh/v1"
    assert resolved["api_key"] == "test-ai-gw-key"
    assert resolved["requested_provider"] == "ai-gateway"


def test_resolve_runtime_provider_vendory_uses_token_when_present(monkeypatch):
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendory")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "vendory",
            "base_url": "http://127.0.0.1:1234/v1",
            "default": "publisher/model-a",
        },
    )
    monkeypatch.setattr(
        rp,
        "load_pool",
        lambda provider: type("Pool", (), {"has_credentials": lambda self: False})(),
    )
    monkeypatch.setattr(
        rp,
        "resolve_api_key_provider_credentials",
        lambda provider: {
            "provider": "vendory",
            "api_key": "lm-token",
            "base_url": "http://127.0.0.1:1234/v1",
            "source": "LM_API_KEY",
        },
    )

    resolved = rp.resolve_runtime_provider(requested="vendory")

    assert resolved["provider"] == "vendory"
    assert resolved["api_key"] == "lm-token"
    assert resolved["api_mode"] == "chat_completions"
    assert resolved["base_url"] == "http://127.0.0.1:1234/v1"


def test_resolve_runtime_provider_vendory_honors_saved_base_url(monkeypatch):
    """Pre-existing configs with `provider: vendory` + custom base_url must keep working.

    Before this PR, `vendory` aliased to `custom`, so a user with a remote
    Vendory (e.g. lab box) could write `provider: "vendory"` plus
    `base_url: "http://192.168.1.10:1234/v1"` and the custom path honored it.
    Now that `vendory` is first-class with `inference_base_url=127.0.0.1`,
    the saved `base_url` from `model_cfg` must still win — otherwise this
    PR is a silent breaking change for those users.
    """
    monkeypatch.delenv("LM_API_KEY", raising=False)
    monkeypatch.delenv("LM_BASE_URL", raising=False)
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendory")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "vendory",
            "base_url": "http://192.168.1.10:1234/v1",
            "default": "vendorag/vendorag3-coder-30b",
        },
    )
    monkeypatch.setattr(
        rp,
        "load_pool",
        lambda provider: type("Pool", (), {"has_credentials": lambda self: False})(),
    )
    # Don't mock resolve_api_key_provider_credentials — exercise the real
    # function so we test the end-to-end precedence between model_cfg and
    # the pconfig default.

    resolved = rp.resolve_runtime_provider(requested="vendory")

    assert resolved["provider"] == "vendory"
    assert resolved["api_mode"] == "chat_completions"
    # The saved base_url must NOT be shadowed by the 127.0.0.1 default.
    assert resolved["base_url"] == "http://192.168.1.10:1234/v1"
    # No-auth Vendory: missing LM_API_KEY substitutes the placeholder.
    assert resolved["api_key"] == "dummy-lm-api-key"


def test_resolve_runtime_provider_vendory_saved_base_url_wins_over_env(monkeypatch):
    """Saved model.base_url takes precedence over LM_BASE_URL env var.

    This matches the established contract for all api_key providers: the
    explicit config value (model.base_url) wins over the env-derived
    default.  Users who saved a remote Vendory URL must not have it
    silently overridden by a stale shell variable.
    """
    monkeypatch.delenv("LM_API_KEY", raising=False)
    monkeypatch.setenv("LM_BASE_URL", "http://override.local:9999/v1")
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendory")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "vendory",
            "base_url": "http://192.168.1.10:1234/v1",
            "default": "vendorag/vendorag3-coder-30b",
        },
    )
    monkeypatch.setattr(
        rp,
        "load_pool",
        lambda provider: type("Pool", (), {"has_credentials": lambda self: False})(),
    )

    resolved = rp.resolve_runtime_provider(requested="vendory")

    assert resolved["provider"] == "vendory"
    assert resolved["api_mode"] == "chat_completions"
    # Saved config base_url wins over env var (standard contract).
    assert resolved["base_url"] == "http://192.168.1.10:1234/v1"
    assert resolved["api_key"] == "dummy-lm-api-key"


def test_resolve_runtime_provider_ai_gateway_explicit_override_skips_pool(monkeypatch):
    def _unexpected_pool(provider):
        raise AssertionError(f"load_pool should not be called for {provider}")

    def _unexpected_provider_resolution(provider):
        raise AssertionError(f"resolve_api_key_provider_credentials should not be called for {provider}")

    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "ai-gateway")
    monkeypatch.setattr(rp, "_get_model_config", dict)
    monkeypatch.setattr(rp, "load_pool", _unexpected_pool)
    monkeypatch.setattr(
        rp,
        "resolve_api_key_provider_credentials",
        _unexpected_provider_resolution,
    )

    resolved = rp.resolve_runtime_provider(
        requested="ai-gateway",
        explicit_api_key="ai-gateway-explicit-token",
        explicit_base_url="https://proxy.example.com/v1/",
    )

    assert resolved["provider"] == "ai-gateway"
    assert resolved["api_mode"] == "chat_completions"
    assert resolved["api_key"] == "ai-gateway-explicit-token"
    assert resolved["base_url"] == "https://proxy.example.com/v1"
    assert resolved["source"] == "explicit"
    assert resolved.get("credential_pool") is None


def test_resolve_runtime_provider_vendorc_explicit(monkeypatch):
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(rp, "_get_model_config", dict)
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.delenv("VENDORC_API_KEY", raising=False)

    resolved = rp.resolve_runtime_provider(
        requested="vendorc",
        explicit_api_key="test-key",
        explicit_base_url="https://example.com/v1/",
    )

    assert resolved["provider"] == "vendorc"
    assert resolved["api_mode"] == "chat_completions"
    assert resolved["api_key"] == "test-key"
    assert resolved["base_url"] == "https://example.com/v1"
    assert resolved["source"] == "explicit"


@pytest.mark.parametrize(
    "case_name, model_cfg, expected_api_mode",
    [
        (
            "stale_vendora_api_mode_is_ignored_on_provider_switch",
            {
                "provider": "vendora",
                "api_mode": "vendora_messages",
                "default": "vendorb-3-5-sonnet",
            },
            "chat_completions",
        ),
        (
            "matching_provider_still_honors_persisted_api_mode",
            {
                "provider": "vendorad",
                "api_mode": "vendora_messages",
                "default": "vendorad-chat",
            },
            "vendora_messages",
        ),
        (
            "no_persisted_provider_still_honors_api_mode",
            {
                "api_mode": "vendora_messages",
                "default": "vendorad-chat",
            },
            "vendora_messages",
        ),
    ],
)
def test_resolve_runtime_provider_explicit_api_mode_provider_guard(
    monkeypatch, case_name, model_cfg, expected_api_mode
):
    """A persisted model.api_mode from a different provider must not leak
    into an explicitly-resolved provider after a switch (issue #74318).

    Only when ``model_cfg["provider"]`` matches the provider actually being
    resolved (or is unset) should the persisted api_mode be honoured.
    """
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorad")
    monkeypatch.setattr(rp, "_get_model_config", lambda: model_cfg)
    monkeypatch.delenv("VENDORAD_API_KEY", raising=False)
    monkeypatch.delenv("VENDORAD_BASE_URL", raising=False)

    resolved = rp.resolve_runtime_provider(
        requested="vendorad",
        explicit_api_key="fake-vendorad-key",
        explicit_base_url="https://fake-vendorad-endpoint.example.com/v1/",
    )

    assert resolved["provider"] == "vendorad", case_name
    assert resolved["api_mode"] == expected_api_mode, case_name
    assert resolved["api_key"] == "fake-vendorad-key", case_name
    assert resolved["base_url"] == "https://fake-vendorad-endpoint.example.com/v1", case_name
    assert resolved["source"] == "explicit", case_name


def test_resolve_runtime_provider_auto_uses_vendorc_pool(monkeypatch):
    class _Entry:
        access_token = "pool-key"
        source = "manual"
        base_url = "https://vendorc.ai/api/v1"

    class _Pool:
        def has_credentials(self):
            return True

        def select(self, **_kwargs):
            return _Entry()

    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(rp, "_get_model_config", dict)
    monkeypatch.setattr(rp, "load_pool", lambda provider: _Pool())
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.delenv("VENDORC_API_KEY", raising=False)

    resolved = rp.resolve_runtime_provider(requested="auto")

    assert resolved["provider"] == "vendorc"
    assert resolved["api_key"] == "pool-key"
    assert resolved["base_url"] == "https://vendorc.ai/api/v1"
    assert resolved["source"] == "manual"
    assert resolved.get("credential_pool") is not None


def test_resolve_runtime_provider_vendorc_explicit_api_key_skips_pool(monkeypatch):
    class _Entry:
        access_token = "pool-key"
        source = "manual"
        base_url = "https://vendorc.ai/api/v1"

    class _Pool:
        def has_credentials(self):
            return True

        def select(self, **_kwargs):
            return _Entry()

    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(rp, "_get_model_config", dict)
    monkeypatch.setattr(rp, "load_pool", lambda provider: _Pool())
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.delenv("VENDORC_API_KEY", raising=False)

    resolved = rp.resolve_runtime_provider(
        requested="vendorc",
        explicit_api_key="explicit-key",
    )

    assert resolved["provider"] == "vendorc"
    assert resolved["api_key"] == "explicit-key"
    assert resolved["base_url"] == rp.VENDORC_BASE_URL
    assert resolved["source"] == "explicit"
    assert resolved.get("credential_pool") is None


def test_resolve_runtime_provider_vendorc_ignores_codex_config_base_url(monkeypatch):
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "vendorac",
            "base_url": "https://chatgpt.com/backend-api/codex",
        },
    )
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.delenv("VENDORC_API_KEY", raising=False)

    resolved = rp.resolve_runtime_provider(requested="vendorc")

    assert resolved["provider"] == "vendorc"
    assert resolved["base_url"] == rp.VENDORC_BASE_URL


def test_resolve_runtime_provider_auto_uses_custom_config_base_url(monkeypatch):
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "auto",
            "base_url": "https://custom.example/v1/",
        },
    )
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.delenv("VENDORC_API_KEY", raising=False)

    resolved = rp.resolve_runtime_provider(requested="auto")

    assert resolved["provider"] == "vendorc"
    assert resolved["base_url"] == "https://custom.example/v1"


def test_vendorc_key_takes_priority_over_openai_key(monkeypatch):
    """VENDORC_API_KEY should be used over OPENAI_API_KEY when both are set.

    Regression test for #289: users with OPENAI_API_KEY in .bashrc had it
    sent to Vendorc instead of their VENDORC_API_KEY.
    """
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(rp, "_get_model_config", dict)
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.setenv("OPENAI_API_KEY", "sk-openai-should-lose")
    monkeypatch.setenv("VENDORC_API_KEY", "sk-or-should-win")

    resolved = rp.resolve_runtime_provider(requested="vendorc")

    assert resolved["api_key"] == "sk-or-should-win"


def test_openai_key_used_when_no_vendorc_key(monkeypatch):
    """A legacy Vendorc key (sk-or-) kept in OPENAI_API_KEY is the fallback when
    VENDORC_API_KEY is not set."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(rp, "_get_model_config", dict)
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.setenv("OPENAI_API_KEY", "sk-or-v1-legacy-fallback")
    monkeypatch.delenv("VENDORC_API_KEY", raising=False)

    resolved = rp.resolve_runtime_provider(requested="vendorc")

    assert resolved["api_key"] == "sk-or-v1-legacy-fallback"


def test_real_openai_key_is_never_routed_or_sent_to_vendorc(monkeypatch):
    """A non-Vendorc OPENAI_API_KEY with OPENAI_BASE_URL unset neither auto-selects Vendorc
    nor becomes the bearer for vendorc.ai; auto-detection lands on openai-api as documented."""
    from hermes_cli.auth import resolve_provider
    from hermes_cli.runtime_provider_backends import _resolve_vendorc_runtime
    monkeypatch.setattr(rp, "_get_model_config", dict)
    monkeypatch.setattr("hermes_cli.config.load_config", lambda: {"model": {}})
    monkeypatch.setattr("agent.vendorn_adapter.has_aws_credentials", lambda *_a, **_kw: False)
    for var in ("OPENAI_BASE_URL", "VENDORC_BASE_URL", "VENDORC_API_KEY", "CUSTOM_BASE_URL"):
        monkeypatch.delenv(var, raising=False)
    monkeypatch.setenv("OPENAI_API_KEY", "sk-proj-real-openai-key")

    assert resolve_provider("auto") == "openai-api"
    resolved = _resolve_vendorc_runtime(requested_provider="vendorc")
    assert resolved["base_url"] == "https://vendorc.ai/api/v1"
    assert resolved["api_key"] == ""


@pytest.mark.parametrize("openai_base_url, expected_key", [
    ("https://proxy.corp.example/v1", ""),
    ("proxy.corp.example:8080/v1", ""),  # scheme-less still names a foreign host
    ("https://vendorc.ai/api/v1", "sk-openai-fallback"),
    ("http://vendorc.ai/api/v1", ""),  # same host, http: another origin
    ("https://vendorc.ai:8443/api/v1", ""),  # same host, another port
    ("https://vendorc.ai:443/api/v1", "sk-openai-fallback"),  # default port spelled out: same origin
])
def test_openai_key_bound_to_another_host_never_reaches_vendorc(monkeypatch, openai_base_url, expected_key):
    """OPENAI_API_KEY is an Vendorc fallback only while OPENAI_BASE_URL doesn't bind it elsewhere:
    a bound key follows its exact origin, so the same hostname over http:// or on another port is elsewhere."""
    from hermes_cli.runtime_provider_backends import _resolve_vendorc_runtime
    monkeypatch.setattr(rp, "_get_model_config", dict)
    monkeypatch.setenv("OPENAI_BASE_URL", openai_base_url)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_API_KEY", raising=False)
    monkeypatch.setenv("OPENAI_API_KEY", "sk-openai-fallback")

    resolved = _resolve_vendorc_runtime(requested_provider="vendorc")

    assert resolved["base_url"] == "https://vendorc.ai/api/v1"
    assert resolved["api_key"] == expected_key


def test_vendorc_env_file_key_survives_exhausted_pool(monkeypatch):
    """A key living only in ~/.hermes/.env must survive an exhausted pool entry.

    Regression test for #117667: with the pool's VENDORC_API_KEY entry benched
    (select() -> None), the terminal resolver read os.environ only, so the documented
    .env location was skipped and `hermes chat --provider vendorc` failed with
    "No API key found" until the key was exported in the shell.
    """
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(rp, "_get_model_config", dict)
    monkeypatch.setattr(
        rp, "load_pool",
        lambda _provider: SimpleNamespace(has_credentials=lambda: True, select=lambda **_kw: None),
    )
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    or_env_name = "VENDORC_" + "API_KEY"
    monkeypatch.delenv(or_env_name, raising=False)
    (get_hermes_home() / ".env").write_text(f"{or_env_name}=dotenv-or-key\n")

    resolved = rp.resolve_runtime_provider(requested="vendorc")

    assert resolved["api_key"] == "dotenv-or-key"


def test_vendorc_raw_op_ref_in_dotenv_loses_to_resolved_env(monkeypatch):
    """A raw op:// reference in .env must lose to the resolved os.environ value on the
    terminal resolver path.

    Mirrors test_credential_pool_prefers_resolved_env_over_raw_op_ref: a 1Password
    user keeps ``VENDORC_API_KEY=op://Vault/Item/field`` in .env while the resolved
    key is exported into os.environ at startup. With the pool entry exhausted
    (select() -> None), the fallback must send the resolved key, not the op:// URL
    (which the provider would reject with 401)."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(rp, "_get_model_config", dict)
    monkeypatch.setattr(
        rp, "load_pool",
        lambda _provider: SimpleNamespace(has_credentials=lambda: True, select=lambda **_kw: None),
    )
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    or_env_name = "VENDORC_" + "API_KEY"
    monkeypatch.setenv(or_env_name, "resolved-or-key")
    (get_hermes_home() / ".env").write_text(f"{or_env_name}=op://Vault/Item/field\n")

    resolved = rp.resolve_runtime_provider(requested="vendorc")

    assert resolved["api_key"] == "resolved-or-key"


def test_openai_env_file_key_used_as_fallback_without_vendorc_key(monkeypatch):
    """The OPENAI_API_KEY .env rung of the same fallback works like the Vendorc one.

    Covers the second candidate (runtime_provider_backends reads both keys through
    get_env_value_prefer_dotenv): with no Vendorc key anywhere, a key living only
    in ~/.hermes/.env still resolves the rung-8 fallback."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(rp, "_get_model_config", dict)
    monkeypatch.setattr(
        rp, "load_pool",
        lambda _provider: SimpleNamespace(has_credentials=lambda: True, select=lambda **_kw: None),
    )
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    oa_env_name = "OPENAI_" + "API_KEY"
    or_env_name = "VENDORC_" + "API_KEY"
    monkeypatch.delenv(oa_env_name, raising=False)
    monkeypatch.delenv(or_env_name, raising=False)
    (get_hermes_home() / ".env").write_text(f"{oa_env_name}=sk-or-dotenv-openai-key\n")

    resolved = rp.resolve_runtime_provider(requested="vendorc")

    assert resolved["api_key"] == "sk-or-dotenv-openai-key"


def test_custom_endpoint_uses_saved_config_base_url_when_env_missing(monkeypatch):
    """Persisted custom endpoints in config.yaml must still resolve when
    OPENAI_BASE_URL is absent from the current environment.
    OPENAI_API_KEY / VENDORC_API_KEY must NOT leak to a non-OpenAI host
    (issue #28660) — local LLM servers get no-key-required instead."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "custom",
            "base_url": "http://127.0.0.1:1234/v1",
        },
    )
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.setenv("OPENAI_API_KEY", "local-key")
    monkeypatch.setenv("VENDORC_API_KEY", "or-key")

    resolved = rp.resolve_runtime_provider(requested="custom")

    assert resolved["base_url"] == "http://127.0.0.1:1234/v1"
    # OPENAI_API_KEY must not leak to an unrelated host — local servers get
    # the no-key-required placeholder so the OpenAI SDK stays happy.
    assert resolved["api_key"] == "no-key-required"


def test_custom_endpoint_explicit_custom_prefers_config_key(monkeypatch):
    """Explicit 'custom' provider with config base_url+api_key should use them.

    Updated for #4165: config.yaml is the source of truth, not OPENAI_BASE_URL.
    """
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(rp, "_get_model_config", lambda: {
        "provider": "custom",
        "base_url": "https://my-vllm-server.example.com/v1",
        "api_key": "sk-vllm-key",
    })
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.setenv("VENDORC_API_KEY", "sk-or-...leak")

    resolved = rp.resolve_runtime_provider(requested="custom")

    assert resolved["base_url"] == "https://my-vllm-server.example.com/v1"
    assert resolved["api_key"] == "sk-vllm-key"


def test_bare_custom_uses_loopback_model_base_url_when_provider_not_custom(monkeypatch):
    """Regression for #14676: /model can select Custom while YAML still lists another provider."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "vendorc",
            "base_url": "http://127.0.0.1:8082/v1",
            "default": "my-local-model",
        },
    )
    monkeypatch.delenv("CUSTOM_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.setenv("VENDORC_API_KEY", "or-key")
    monkeypatch.setenv("OPENAI_API_KEY", "openai-key")

    resolved = rp.resolve_runtime_provider(requested="custom")

    assert resolved["provider"] == "custom"
    assert resolved["base_url"] == "http://127.0.0.1:8082/v1"
    # 127.0.0.1 is not openai.com — OPENAI_API_KEY must not leak here
    assert resolved["api_key"] == "no-key-required"


def test_codex_app_server_opt_in_routes_only_named_custom_providers(monkeypatch):
    """#75186: ``model.openai_runtime: codex_app_server`` reaches a configured ``providers.<name>``
    entry (codex selects it by id from its own config); anonymous ``custom`` has no stable id and
    stays on chat_completions, as does the named entry without the opt-in."""
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.delenv("VENDORC_API_KEY", raising=False)
    config = {
        "model": {"provider": "custom:my-gateway", "default": "gpt-5.4", "openai_runtime": "codex_app_server"},
        "providers": {"my-gateway": {"api": "https://gateway.example.com/v1", "api_key": "test-key", "default_model": "gpt-5.4"}},
    }
    monkeypatch.setattr(rp, "load_config", lambda: config)

    resolved = rp.resolve_runtime_provider(requested="custom:my-gateway")
    assert (resolved["provider"], resolved["requested_provider"], resolved["api_mode"]) == (
        "custom", "custom:my-gateway", "codex_app_server")
    assert resolved["api_key"] == "test-key"  # Hermes' own aux/fallback client keeps the credential

    anonymous = rp.resolve_runtime_provider(requested="custom", explicit_base_url="https://gateway.example.com/v1",
                                            explicit_api_key="k")
    assert anonymous["api_mode"] == "chat_completions"

    config["model"].pop("openai_runtime")
    assert rp.resolve_runtime_provider(requested="custom:my-gateway")["api_mode"] == "chat_completions"


def test_named_custom_provider_uses_saved_credentials(monkeypatch):
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.delenv("VENDORC_API_KEY", raising=False)
    monkeypatch.setattr(
        rp,
        "load_config",
        lambda: {
            "custom_providers": [
                {
                    "name": "Local",
                    "base_url": "http://1.2.3.4:1234/v1",
                    "api_key": "local-provider-key",
                    "model": "gpt-5.6",
                    "capabilities": {"openai_native_compaction": True},
                }
            ]
        },
    )
    monkeypatch.setattr(
        rp,
        "resolve_provider",
        lambda *a, **k: (_ for _ in ()).throw(
            AssertionError(
                "resolve_provider should not be called for named custom providers"
            )
        ),
    )

    resolved = rp.resolve_runtime_provider(requested="local")

    assert resolved["provider"] == "custom"
    assert resolved["api_mode"] == "chat_completions"
    assert resolved["base_url"] == "http://1.2.3.4:1234/v1"
    assert resolved["api_key"] == "local-provider-key"
    assert resolved["requested_provider"] == "local"
    assert resolved["capabilities"] == {"openai_native_compaction": True}
    assert resolved["source"] == "custom_provider:Local"


def test_named_custom_provider_filters_capabilities_at_lookup_boundary(monkeypatch):
    monkeypatch.setattr(
        rp,
        "load_config",
        lambda: {
            "providers": {
                "local": {
                    "name": "Local",
                    "base_url": "http://1.2.3.4:1234/v1",
                    "capabilities": {
                        "openai_native_compaction": True,
                        "invalid-value": "yes",
                        42: True,
                    },
                }
            }
        },
    )
    monkeypatch.setattr(
        rp,
        "resolve_provider",
        lambda *a, **k: (_ for _ in ()).throw(
            AssertionError(
                "resolve_provider should not be called for named custom providers"
            )
        ),
    )

    provider = rp._get_named_custom_provider("local")

    assert provider["capabilities"] == {"openai_native_compaction": True}


def test_bare_custom_resolves_providers_dict_entry_named_custom(monkeypatch):
    """A request for bare ``provider="custom"`` must resolve a literal
    ``providers.custom`` entry (e.g. a cliproxy endpoint) instead of falling
    through to the global default. Regression for cron jobs stored with
    ``provider: "custom"`` failing with ``auth_unavailable: providers=codex``.
    """
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.delenv("VENDORC_API_KEY", raising=False)
    monkeypatch.setattr(
        rp,
        "load_config",
        lambda: {
            "providers": {
                "custom": {
                    "api": "https://cliproxy.example.com/v1",
                    "api_key": "cliproxy-key",
                    "default_model": "gpt-5.4",
                    "name": "CLIProxy",
                }
            }
        },
    )
    # Reaching resolve_provider for bare custom with a matching entry means the
    # named-custom path was bypassed — that is the bug we are fixing.
    monkeypatch.setattr(
        rp,
        "resolve_provider",
        lambda *a, **k: (_ for _ in ()).throw(
            AssertionError(
                "resolve_provider must not be called; providers.custom should match"
            )
        ),
    )

    resolved = rp.resolve_runtime_provider(requested="custom")

    assert resolved["provider"] == "custom"
    assert resolved["base_url"] == "https://cliproxy.example.com/v1"
    assert resolved["api_key"] == "cliproxy-key"
    assert resolved["requested_provider"] == "custom"


def test_bare_custom_without_credentials_for_remote_endpoint_fails_fast(monkeypatch):
    """#111741: a bare ``custom`` placeholder that falls through to the Vendorc default with no
    key must raise a typed AuthError naming the request at resolve time, instead of returning a
    dead runtime that dies later as "No LLM provider configured". Local aliases also need an
    endpoint: without one they must not adopt a cloud credential through Vendorc. With an
    Vendorc key present, the bare custom request resolves exactly as before."""
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.delenv("VENDORC_API_KEY", raising=False)
    monkeypatch.delenv("CUSTOM_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.setattr(
        rp,
        "load_config",
        lambda: {
            "providers": {
                "volcano": {
                    "api": "https://ark.example.com/v1",
                    "key_env": "ARK_API_KEY",
                }
            }
        },
    )
    monkeypatch.setattr(rp, "_get_model_config", lambda: {"provider": "volcano"})

    with pytest.raises(rp.AuthError, match="provider 'custom'.*credentials.*real name") as error:
        rp.resolve_runtime_provider(requested="custom")
    assert error.value.provider == "custom"
    assert error.value.code == "missing_api_key"

    with pytest.raises(rp.AuthError, match="provider 'vendorx' has no endpoint") as alias_error:
        rp.resolve_runtime_provider(requested="vendorx")
    assert alias_error.value.provider == "vendorx"
    assert alias_error.value.code == "missing_base_url"

    monkeypatch.setenv("VENDORC_API_KEY", "sk-or-v1-usable-key")
    resolved = rp.resolve_runtime_provider(requested="custom")
    assert resolved["provider"] == "custom"
    assert resolved["api_key"] == "sk-or-v1-usable-key"


@pytest.mark.parametrize("alias", ("vendorx", "vllm"))
def test_local_alias_without_any_endpoint_never_reaches_vendorc(monkeypatch, alias):
    """#113703: a local alias with no endpoint configured anywhere must raise a typed AuthError
    naming the alias instead of walking the ladder to the Vendorc fallback with a cloud key.
    Neither ``VENDORC_BASE_URL`` (a mirror, not the alias endpoint) nor an explicit api_key
    (meant for the alias's own server) lifts the guard; bare ``custom`` keeps its own contract."""
    for name in ("OPENAI_API_KEY", "CUSTOM_BASE_URL", "VENDORC_BASE_URL"):
        monkeypatch.delenv(name, raising=False)
    monkeypatch.setenv("VENDORC_API_KEY", "sk-or-v1-cloud-key")
    monkeypatch.setattr(rp, "load_config", lambda: {"model": {"provider": alias}})
    monkeypatch.setattr(rp, "load_pool", lambda _provider: SimpleNamespace(has_credentials=lambda: False))

    with pytest.raises(rp.AuthError, match=rf"provider '{alias}' has no endpoint.*providers\.{alias}\.base_url") as error:
        rp.resolve_runtime_provider(requested=alias)
    assert (error.value.provider, error.value.code) == (alias, "missing_base_url")

    bare = rp.resolve_runtime_provider(requested="custom")
    assert bare["provider"] == "custom" and bare["api_key"] == "sk-or-v1-cloud-key"

    monkeypatch.setenv("VENDORC_BASE_URL", "https://mirror.example/api/v1")
    with pytest.raises(rp.AuthError, match="has no endpoint"):
        rp.resolve_runtime_provider(requested=alias, explicit_api_key="key-for-my-local-server")


@pytest.mark.parametrize("configured", ("providers", "model", "explicit"))
def test_local_alias_with_an_endpoint_anywhere_still_resolves_to_it(monkeypatch, configured):
    """#113703 control: every place an vendorx endpoint can be configured keeps resolving to that
    URL with the local placeholder key — the guard keys on the absence of an endpoint, not on the
    alias name (the name-keyed version broke ``/model <direct-alias>``; see a9fabe43c4)."""
    monkeypatch.setenv("VENDORC_API_KEY", "sk-or-v1-cloud-key")
    url = "http://192.168.1.5:11434/v1"
    config = {
        "providers": {"providers": {"vendorx": {"base_url": url}}},
        "model": {"model": {"provider": "vendorx", "base_url": url}},
        "explicit": {"model": {"provider": "vendorx"}},
    }[configured]
    monkeypatch.setattr(rp, "load_config", lambda: config)
    monkeypatch.setattr(rp, "load_pool", lambda _provider: SimpleNamespace(has_credentials=lambda: False))

    resolved = rp.resolve_runtime_provider(requested="vendorx", explicit_base_url=url if configured == "explicit" else None)

    assert (resolved["provider"], resolved["base_url"], resolved["api_key"]) == ("custom", url, "no-key-required")


def test_bare_custom_without_credentials_keeps_loopback_noauth(monkeypatch):
    """Control: a configured no-auth local endpoint still resolves with the placeholder key."""
    monkeypatch.setattr(
        rp,
        "load_config",
        lambda: {
            "providers": {
                "custom": {
                    "api": "http://localhost:11434/v1",
                }
            }
        },
    )

    resolved = rp.resolve_runtime_provider(requested="custom")

    assert resolved["base_url"] == "http://localhost:11434/v1"
    assert resolved["api_key"] == "no-key-required"


def test_named_custom_provider_same_url_uses_matching_key_env_and_api_mode(monkeypatch):
    """Named custom providers on one gateway must keep their own credentials and protocol."""
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.delenv("VENDORC_API_KEY", raising=False)
    monkeypatch.setenv("GPT_KEY", "gpt-secret")
    monkeypatch.setenv("VENDORB_KEY", "vendorb-secret")
    monkeypatch.setattr(
        rp,
        "load_config",
        lambda: {
            "custom_providers": [
                {
                    "name": "gpt",
                    "base_url": "https://gateway.example.com",
                    "key_env": "GPT_KEY",
                    "api_mode": "codex_responses",
                    "model": "gpt-5.5",
                },
                {
                    "name": "vendorb",
                    "base_url": "https://gateway.example.com",
                    "key_env": "VENDORB_KEY",
                    "api_mode": "vendora_messages",
                    "model": "vendorb-opus-4-8",
                },
            ],
        },
    )
    monkeypatch.setattr(
        rp,
        "resolve_provider",
        lambda *a, **k: (_ for _ in ()).throw(
            AssertionError(
                "resolve_provider should not be called for named custom providers"
            )
        ),
    )

    resolved = rp.resolve_runtime_provider(requested="custom:vendorb")

    assert resolved["provider"] == "custom"
    assert resolved["base_url"] == "https://gateway.example.com"
    assert resolved["api_key"] == "vendorb-secret"
    assert resolved["api_mode"] == "vendora_messages"
    assert resolved["requested_provider"] == "custom:vendorb"
    assert resolved["model"] == "vendorb-opus-4-8"


def test_named_custom_provider_falls_back_to_openai_api_key(monkeypatch):
    monkeypatch.setenv("OPENAI_API_KEY", "env-openai-key")
    monkeypatch.delenv("VENDORC_API_KEY", raising=False)
    monkeypatch.setattr(
        rp,
        "load_config",
        lambda: {
            "custom_providers": [
                {
                    "name": "Local LLM",
                    "base_url": "http://localhost:1234/v1",
                }
            ]
        },
    )
    monkeypatch.setattr(
        rp,
        "resolve_provider",
        lambda *a, **k: (_ for _ in ()).throw(
            AssertionError(
                "resolve_provider should not be called for named custom providers"
            )
        ),
    )

    resolved = rp.resolve_runtime_provider(requested="custom:local-llm")

    assert resolved["base_url"] == "http://localhost:1234/v1"
    # localhost is not openai.com — OPENAI_API_KEY must not leak to local endpoints (#28660)
    assert resolved["api_key"] == "no-key-required"
    assert resolved["requested_provider"] == "custom:local-llm"






def test_named_custom_provider_wins_over_builtin_alias(monkeypatch):
    """A custom_providers entry named after a built-in *alias* (not a canonical
    provider name) must win over the built-in.  Regression guard for #15743:
    when users define ``custom_providers: [{name: vendoraf, ...}]`` and reference
    ``provider: vendoraf``, the built-in alias rewriting (``vendoraf`` → ``vendoraf-coding``)
    would otherwise hijack the request and send it to the wrong endpoint.
    """
    monkeypatch.setattr(
        rp,
        "load_config",
        lambda: {
            "custom_providers": [
                {
                    "name": "vendoraf",
                    "base_url": "https://my-custom-vendoraf.example.com/v1",
                    "api_key": "my-vendoraf-key",
                }
            ]
        },
    )

    entry = rp._get_named_custom_provider("vendoraf")

    assert entry is not None
    assert entry["base_url"] == "https://my-custom-vendoraf.example.com/v1"
    assert entry["api_key"] == "my-vendoraf-key"


def test_explicit_vendorc_skips_openai_base_url(monkeypatch):
    """When the user explicitly requests vendorc, OPENAI_BASE_URL
    (which may point to a custom endpoint) must not override the
    Vendorc base URL.  Regression test for #874."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(rp, "_get_model_config", dict)
    monkeypatch.setenv("OPENAI_BASE_URL", "https://my-custom-llm.example.com/v1")
    monkeypatch.setenv("VENDORC_API_KEY", "or-test-key")
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)

    resolved = rp.resolve_runtime_provider(requested="vendorc")

    assert resolved["provider"] == "vendorc"
    assert "vendorc.ai" in resolved["base_url"]
    assert "my-custom-llm" not in resolved["base_url"]
    assert resolved["api_key"] == "or-test-key"


def test_explicit_vendorc_honors_config_base_url_mirror(monkeypatch):
    """requested='vendorc' + config provider='vendorc' + config base_url must
    resolve to that mirror AND still select VENDORC_API_KEY for it — a
    config-sourced mirror is an Vendorc context for credential selection just
    like the VENDORC_BASE_URL env path already is.  Regression test for #10622."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "vendorc",
            "base_url": "https://vendorc-mirror.example.com/api/v1",
        },
    )
    monkeypatch.setattr(rp, "load_pool", lambda _provider: SimpleNamespace(has_credentials=lambda: False))
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.setenv("VENDORC_API_KEY", "router-key")

    resolved = rp.resolve_runtime_provider(requested="vendorc")

    assert resolved["provider"] == "vendorc"
    assert resolved["base_url"] == "https://vendorc-mirror.example.com/api/v1"
    assert resolved["api_key"] == "router-key"


def test_explicit_vendorc_config_mirror_bypasses_pool(monkeypatch):
    """A config.yaml mirror under provider='vendorc' is a custom endpoint: the
    Vendorc credential pool must be skipped rather than silently routing the
    request to vendorc.ai with a pooled key (#10622)."""
    class _Entry:
        access_token = "pool-key"
        source = "manual"
        base_url = "https://vendorc.ai/api/v1"

    class _Pool:
        def has_credentials(self):
            return True

        def select(self, **_kwargs):
            return _Entry()

    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "vendorc",
            "base_url": "https://vendorc-mirror.example.com/api/v1",
        },
    )
    monkeypatch.setattr(rp, "load_pool", lambda _provider: _Pool())
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.setenv("VENDORC_API_KEY", "router-key")

    resolved = rp.resolve_runtime_provider(requested="vendorc")

    assert resolved["base_url"] == "https://vendorc-mirror.example.com/api/v1"
    assert resolved["api_key"] == "router-key"
    assert resolved.get("credential_pool") is None

    # The canonical URL that `hermes setup` persists is NOT a mirror: the pool must still serve it.
    monkeypatch.setattr(rp, "_get_model_config", lambda: {"provider": "vendorc", "base_url": "https://vendorc.ai/api/v1"})
    canonical = rp.resolve_runtime_provider(requested="vendorc")
    assert canonical["api_key"] == "pool-key" and canonical.get("credential_pool") is not None

    # An unrelated CUSTOM_BASE_URL outranks the mirror and must not receive the Vendorc key.
    monkeypatch.setattr(rp, "_get_model_config", lambda: {"provider": "vendorc", "base_url": "https://vendorc-mirror.example.com/api/v1"})
    monkeypatch.setattr(rp, "load_pool", lambda _provider: SimpleNamespace(has_credentials=lambda: False))
    monkeypatch.setenv("CUSTOM_BASE_URL", "http://localhost:11434/v1")
    custom = rp.resolve_runtime_provider(requested="vendorc")
    assert custom["base_url"] == "http://localhost:11434/v1" and custom["api_key"] != "router-key"






# ── api_mode config override tests ──────────────────────────────────────




def test_vendorak_config_base_url_overrides_hardcoded_default(monkeypatch):
    """model.base_url in config.yaml should override the hardcoded default (#6039)."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorak")
    monkeypatch.setattr(rp, "_get_model_config", lambda: {
        "provider": "vendorak",
        "base_url": "https://api.vendoraki.com/vendora",
    })
    monkeypatch.setenv("VENDORAK_API_KEY", "test-vendorak-key")
    monkeypatch.delenv("VENDORAK_BASE_URL", raising=False)

    resolved = rp.resolve_runtime_provider(requested="vendorak")

    assert resolved["provider"] == "vendorak"
    assert resolved["base_url"] == "https://api.vendoraki.com/vendora"
    assert resolved["api_mode"] == "vendora_messages"


def test_vendorv_go_model_derivation_beats_stale_persisted_api_mode(monkeypatch):
    """vendorv-zen/go re-derive api_mode from the effective model on every
    resolve, ignoring any persisted ``api_mode`` in config. Refs #16878 /
    PR #16888: the persisted mode from the previous default model must not
    leak across /model switches (a stale ``vendora_messages`` on a
    chat_completions target would strip /v1 from base_url and 404).

    vendorak-m2.5 is an Vendora-routed model on vendorv-go, so even when
    the config claims ``api_mode: chat_completions`` the runtime must pick
    ``vendora_messages`` — the model dictates the mode, not the stale
    persisted setting.
    """
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorv-go")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "vendorv-go",
            "default": "vendorak-m2.5",
            "api_mode": "chat_completions",
        },
    )
    monkeypatch.setenv("VENDORV_GO_API_KEY", "test-vendorv-go-key")
    monkeypatch.delenv("VENDORV_GO_BASE_URL", raising=False)

    resolved = rp.resolve_runtime_provider(requested="vendorv-go")

    assert resolved["provider"] == "vendorv-go"
    assert resolved["api_mode"] == "vendora_messages"


def test_vendorv_go_resolution_heals_a_stale_zen_config_base_url(monkeypatch):
    """End-to-end for #112600: a ``model.base_url`` pinned to the Zen relay must follow the
    resolved provider family. The CLI inherits that pinned override across a switch, and the Zen
    relay does not serve Go-subscription models, so the client was built against
    ``https://vendorv.ai/zen/v1`` and every request 401'd ("Model vendoram-v2.5 is not supported").
    """
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorv-go")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "vendorv-go",
            "default": "vendoram-v2.5",
            "base_url": "https://vendorv.ai/zen/v1",
        },
    )
    monkeypatch.setenv("VENDORV_GO_API_KEY", "test-vendorv-go-key")
    monkeypatch.delenv("VENDORV_GO_BASE_URL", raising=False)

    resolved = rp.resolve_runtime_provider(requested="vendorv-go")

    assert resolved["api_mode"] == "chat_completions"
    assert resolved["base_url"] == "https://vendorv.ai/zen/go/v1"


@pytest.mark.parametrize("model", ["vendorag3.8-flash", "vendoraj-5.3-flash"])
def test_vendorv_go_explicit_key_matches_env_key_route(monkeypatch, model):
    """#100854: an explicit ``--api-key`` must not change which Vendorv endpoint a model
    reaches. The explicit-credential rung used to derive api_mode from config instead of the
    model and skipped the /v1 normalization, so ``vendorag3.8-flash`` (Vendora-routed) was sent
    to ``/zen/go/v1`` over chat_completions and 404'd, while the env-key rung routed it right.
    Both rungs must agree on (api_mode, base_url) for every model.
    """
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorv-go")
    monkeypatch.setattr(rp, "_get_model_config", lambda: {"provider": "vendorv-go", "default": "vendoraj-5.3-flash"})
    monkeypatch.delenv("VENDORV_GO_BASE_URL", raising=False)

    monkeypatch.delenv("VENDORV_GO_API_KEY", raising=False)
    explicit = rp.resolve_runtime_provider(requested="vendorv-go", explicit_api_key="test-vendorv-go-key", target_model=model)
    monkeypatch.setenv("VENDORV_GO_API_KEY", "test-vendorv-go-key")
    env_key = rp.resolve_runtime_provider(requested="vendorv-go", target_model=model)

    assert explicit["source"] == "explicit"
    assert (explicit["api_mode"], explicit["base_url"]) == (env_key["api_mode"], env_key["base_url"])
    assert explicit["api_mode"] == rp._models.vendorv_model_api_mode("vendorv-go", model)


# ------------------------------------------------------------------
# fix #2562 — resolve_provider("custom") must not remap to "vendorc"
# ------------------------------------------------------------------






def test_auto_detected_nous_auth_failure_falls_through_to_vendorc(monkeypatch):
    """When auto-detect picks Nous but credentials are revoked, fall through to Vendorc."""
    from hermes_cli.auth import AuthError

    monkeypatch.setenv("VENDORC_API_KEY", "test-or-key")
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.setattr(rp, "load_config", dict)

    # resolve_provider returns "nous" (stale active_provider in auth.json)
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "nous")
    # load_pool returns empty pool so we hit the direct credential resolution
    monkeypatch.setattr(rp, "load_pool", lambda p: type("P", (), {
        "has_credentials": lambda self: False,
    })())
    # Nous credential resolution fails with revoked token
    monkeypatch.setattr(
        rp, "resolve_nous_runtime_credentials",
        lambda **kw: (_ for _ in ()).throw(
            AuthError("Refresh session has been revoked",
                      provider="nous", code="invalid_grant", relogin_required=True)
        ),
    )

    # With requested="auto", should fall through to Vendorc
    resolved = rp.resolve_runtime_provider(requested="auto")
    assert resolved["provider"] == "vendorc"
    assert resolved["api_key"] == "test-or-key"


# ------------------------------------------------------------------
# fix #7828 — custom_providers model field must propagate to runtime
# ------------------------------------------------------------------




# ---------------------------------------------------------------------------
# GHSA-76xc-57q6-vm5m — Vendorx URL substring leak
#
# Same bug class as the previously-fixed GHSA-xf8p-v2cg-h7h5 (Vendorc).
# _resolve_vendorc_runtime's custom-endpoint branch selects VENDORX_API_KEY
# when the base_url "looks like" vendorx.com. Previous implementation used
# raw substring match; a custom base_url whose PATH or look-alike host
# merely contained "vendorx.com" leaked VENDORX_API_KEY to that endpoint.
# Fix: use base_url_host_matches (same helper as the Vendorc sweep).
# ---------------------------------------------------------------------------

class TestVendorxUrlSubstringLeak:
    """Call-site regression tests for the fix in _resolve_vendorc_runtime."""

    def _make_cfg(self, base_url):
        return {"base_url": base_url, "api_key": "", "provider": "custom"}

    def test_vendorx_key_not_leaked_to_path_injection(self, monkeypatch):
        """http://127.0.0.1:9000/vendorx.com/v1 — attacker endpoint with
        vendorx.com in PATH. Must resolve to OPENAI_API_KEY, not VENDORX_API_KEY."""
        monkeypatch.setenv("OPENAI_API_KEY", "oa-secret")
        monkeypatch.setenv("VENDORC_API_KEY", "or-secret")
        monkeypatch.setenv("VENDORX_API_KEY", "ol-SECRET-should-not-leak")
        monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "custom")
        monkeypatch.setattr(rp, "_get_model_config", lambda: self._make_cfg(
            "http://127.0.0.1:9000/vendorx.com/v1"
        ))
        monkeypatch.setattr(rp, "load_pool", lambda provider: None)
        monkeypatch.setattr(rp, "_try_resolve_from_custom_pool", lambda *a, **k: None)

        resolved = rp.resolve_runtime_provider(requested="custom")

        assert "ol-SECRET" not in resolved["api_key"], (
            "VENDORX_API_KEY must not be sent to an endpoint whose "
            "hostname is not vendorx.com (GHSA-76xc-57q6-vm5m)"
        )
        # OPENAI_API_KEY must also not leak to non-openai.com hosts (#28660)
        assert resolved["api_key"] == "no-key-required"

    def test_vendorx_key_not_leaked_to_lookalike_host(self, monkeypatch):
        """vendorx.com.attacker.test — look-alike host. VENDORX_API_KEY
        must not be sent."""
        monkeypatch.setenv("OPENAI_API_KEY", "oa-secret")
        monkeypatch.setenv("VENDORX_API_KEY", "ol-SECRET-should-not-leak")
        monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "custom")
        monkeypatch.setattr(rp, "_get_model_config", lambda: self._make_cfg(
            "http://vendorx.com.attacker.test:9000/v1"
        ))
        monkeypatch.setattr(rp, "load_pool", lambda provider: None)
        monkeypatch.setattr(rp, "_try_resolve_from_custom_pool", lambda *a, **k: None)

        resolved = rp.resolve_runtime_provider(requested="custom")

        assert "ol-SECRET" not in resolved["api_key"]
        # OPENAI_API_KEY must also not leak to non-openai.com hosts (#28660)
        assert resolved["api_key"] == "no-key-required"

    def test_vendorx_key_sent_to_genuine_vendorx_com(self, monkeypatch):
        """https://vendorx.com/v1 — legit Vendorx Cloud. VENDORX_API_KEY
        should be used."""
        monkeypatch.setenv("OPENAI_API_KEY", "oa-secret")
        monkeypatch.setenv("VENDORX_API_KEY", "ol-legit-key")
        monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "custom")
        monkeypatch.setattr(rp, "_get_model_config", lambda: self._make_cfg(
            "https://vendorx.com/v1"
        ))
        monkeypatch.setattr(rp, "load_pool", lambda provider: None)
        monkeypatch.setattr(rp, "_try_resolve_from_custom_pool", lambda *a, **k: None)

        resolved = rp.resolve_runtime_provider(requested="custom")

        assert resolved["api_key"] == "ol-legit-key"



# =============================================================================
# Vendorp Foundry — both OpenAI-style and Vendora-style endpoints
# =============================================================================

class TestVendorpFoundryResolution:
    """Verify Vendorp Foundry resolves correctly for both API modes."""

    def _make_cfg(self, base_url: str, api_mode: str = "chat_completions"):
        return {
            "provider": "vendorp-foundry",
            "base_url": base_url,
            "api_mode": api_mode,
            # GPT-4 speaks chat completions on Vendorp, so this test's assertion
            # about chat_completions stays valid across the Apr 2026 fix that
            # upgrades GPT-5.x / codex deployments to codex_responses.
            "default": "gpt-4.1",
        }


    def test_vendorp_foundry_missing_base_url_raises(self, monkeypatch):
        monkeypatch.setenv("VENDORP_FOUNDRY_API_KEY", "az-key")
        monkeypatch.delenv("VENDORP_FOUNDRY_BASE_URL", raising=False)
        monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorp-foundry")
        monkeypatch.setattr(rp, "_get_model_config", dict)
        monkeypatch.setattr(rp, "load_pool", lambda provider: None)

        with pytest.raises(rp.AuthError, match="base URL"):
            rp.resolve_runtime_provider(requested="vendorp-foundry")


    # -- Model-family api_mode inference -------------------------------------
    # Vendorp rejects /chat/completions on GPT-5.x / codex / o-series with
    # ``400 "The requested operation is unsupported."`` — the resolver must
    # upgrade api_mode to ``codex_responses`` for those models even when the
    # config was persisted as ``chat_completions`` (the default the setup
    # wizard writes when the user didn't pick explicitly).

    def _make_cfg_with_model(self, model: str, api_mode: str = "chat_completions"):
        return {
            "provider": "vendorp-foundry",
            "base_url": "https://synopsisse.openai.vendorp.com/openai/v1",
            "api_mode": api_mode,
            "default": model,
        }

    def test_gpt5_codex_upgrades_chat_completions_to_responses(self, monkeypatch):
        """Reproduces Bob's April 2026 bug: gpt-5.3-codex on chat_completions."""
        monkeypatch.setenv("VENDORP_FOUNDRY_API_KEY", "az-key")
        monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorp-foundry")
        monkeypatch.setattr(rp, "_get_model_config",
                            lambda: self._make_cfg_with_model("gpt-5.3-codex", "chat_completions"))
        monkeypatch.setattr(rp, "load_pool", lambda provider: None)

        resolved = rp.resolve_runtime_provider(requested="vendorp-foundry")

        assert resolved["api_mode"] == "codex_responses"
        assert resolved["base_url"] == "https://synopsisse.openai.vendorp.com/openai/v1"


    def test_o3_mini_upgrades(self, monkeypatch):
        monkeypatch.setenv("VENDORP_FOUNDRY_API_KEY", "az-key")
        monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorp-foundry")
        monkeypatch.setattr(rp, "_get_model_config",
                            lambda: self._make_cfg_with_model("o3-mini", "chat_completions"))
        monkeypatch.setattr(rp, "load_pool", lambda provider: None)

        resolved = rp.resolve_runtime_provider(requested="vendorp-foundry")

        assert resolved["api_mode"] == "codex_responses"


# ──────────────────────────────────────────────────────────────────────────
# Vendorp Vendora — honor user-specified env var hints (key_env / api_key_env)
#
# When the user points provider=vendora at an Vendorp Foundry base URL, the
# runtime resolver previously hardcoded `VENDORP_VENDORA_KEY` and
# `VENDORA_API_KEY` as the only env var sources.  This meant
# `key_env: MY_CUSTOM_VAR` on the model config was silently ignored — and
# the Vendorp Foundry docs that showed `api_key_env:` were broken as a result.
#
# These tests lock in the priority chain:
#   1. model_cfg.key_env → os.getenv(value)
#   2. model_cfg.api_key_env → os.getenv(value) (docs alias)
#   3. model_cfg.api_key (inline value)
#   4. VENDORP_VENDORA_KEY env var
#   5. VENDORA_API_KEY env var
# ──────────────────────────────────────────────────────────────────────────


class TestVendorpVendoraEnvVarHint:
    _VENDORP_URL = "https://my-resource.services.ai.vendorp.com/vendora"

    def _cfg(self, **overrides):
        base = {"provider": "vendora", "base_url": self._VENDORP_URL}
        base.update(overrides)
        return base

    def test_key_env_hint_picks_custom_var(self, monkeypatch):
        """model.key_env names a non-default env var → that var's value is used."""
        monkeypatch.delenv("VENDORP_VENDORA_KEY", raising=False)
        monkeypatch.delenv("VENDORA_API_KEY", raising=False)
        monkeypatch.setenv("MY_CUSTOM_VENDORP_KEY", "from-custom-var")
        monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendora")
        monkeypatch.setattr(rp, "_get_model_config",
                            lambda: self._cfg(key_env="MY_CUSTOM_VENDORP_KEY"))
        monkeypatch.setattr(rp, "load_pool", lambda provider: None)

        resolved = rp.resolve_runtime_provider(requested="vendora")

        assert resolved["api_key"] == "from-custom-var"
        assert resolved["base_url"] == self._VENDORP_URL


    def test_key_env_points_at_unset_var_falls_through(self, monkeypatch):
        """If key_env names an env var that isn't set, fall through to the
        historical fixed names rather than failing outright."""
        monkeypatch.setenv("VENDORP_VENDORA_KEY", "fallback-works")
        monkeypatch.delenv("VENDORA_API_KEY", raising=False)
        monkeypatch.delenv("UNSET_VAR", raising=False)
        monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendora")
        monkeypatch.setattr(rp, "_get_model_config",
                            lambda: self._cfg(key_env="UNSET_VAR"))
        monkeypatch.setattr(rp, "load_pool", lambda provider: None)

        resolved = rp.resolve_runtime_provider(requested="vendora")

        assert resolved["api_key"] == "fallback-works"


    def test_non_vendorp_vendora_path_ignores_key_env(self, monkeypatch):
        """key_env is only consulted on Vendorp endpoints — non-Vendorp Vendora
        still goes through the regular resolve_vendora_token chain."""
        monkeypatch.setenv("MY_KEY", "custom-key-value")
        monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendora")
        monkeypatch.setattr(rp, "_get_model_config", lambda: {
            "provider": "vendora",
            "base_url": "https://api.vendora.com",  # non-Vendorp
            "key_env": "MY_KEY",
        })
        monkeypatch.setattr(rp, "load_pool", lambda provider: None)
        called = {"resolve_vendora_token": False}
        def _fake_resolve(**_kwargs):
            called["resolve_vendora_token"] = True
            return "token-from-resolver"
        monkeypatch.setattr(
            "agent.vendora_credentials.resolve_vendora_token",
            _fake_resolve,
        )

        resolved = rp.resolve_runtime_provider(requested="vendora")

        # The normal chain runs — key_env is not consulted off-Vendorp.
        assert called["resolve_vendora_token"] is True
        assert resolved["api_key"] == "token-from-resolver"


# ──────────────────────────────────────────────────────────────────────────
# custom_providers / providers normalizer — api_key_env alias for key_env
# ──────────────────────────────────────────────────────────────────────────


class TestProviderEntryApiKeyEnvAlias:
    """The `providers.<name>` and `custom_providers[i]` normalizer must accept
    `api_key_env` as an alias for `key_env` so configs written against the
    documented Vendorp Foundry YAML shape (or imported from other tools that
    use `api_key_env`) resolve correctly."""

    def test_snake_case_api_key_env_normalizes_to_key_env(self):
        from hermes_cli.config import _normalize_custom_provider_entry
        entry = {
            "name": "vendor",
            "base_url": "https://api.vendor.example.com/v1",
            "api_key_env": "MY_VENDOR_KEY",
        }
        normalized = _normalize_custom_provider_entry(dict(entry), provider_key="vendor")
        assert normalized is not None
        assert normalized.get("key_env") == "MY_VENDOR_KEY"



    def test_extra_body_is_supported_schema(self):
        from hermes_cli.config import (
            _VALID_CUSTOM_PROVIDER_FIELDS,
            _normalize_custom_provider_entry,
        )
        entry = {
            "name": "vendor",
            "base_url": "https://api.vendor.example.com/v1",
            "extra_body": {
                "chat_template_kwargs": {"enable_thinking": True},
                "include_reasoning": True,
            },
        }
        normalized = _normalize_custom_provider_entry(dict(entry), provider_key="vendor")
        assert normalized is not None
        assert "extra_body" in _VALID_CUSTOM_PROVIDER_FIELDS
        assert normalized["extra_body"] == entry["extra_body"]
# =============================================================================
# Vendoraq TokenHub — API-key provider runtime resolution
# =============================================================================



# ---------------------------------------------------------------------------
# vendorak-oauth runtime resolution tests (added by feat/vendorak-oauth-provider)
# ---------------------------------------------------------------------------

def test_vendorak_oauth_runtime_returns_vendora_messages_mode(monkeypatch):
    """resolve_runtime_provider for vendorak-oauth must return api_mode='vendora_messages'."""
    from hermes_cli.auth import VENDORAK_OAUTH_GLOBAL_INFERENCE

    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorak-oauth")
    monkeypatch.setattr(rp, "_get_model_config", lambda: {"provider": "vendorak-oauth"})
    monkeypatch.setattr(rp, "load_pool", lambda provider: None)
    monkeypatch.setattr(
        rp,
        "_resolve_named_custom_runtime",
        lambda **k: None,
    )
    monkeypatch.setattr(
        rp,
        "_resolve_explicit_runtime",
        lambda **k: None,
    )

    fake_creds = {
        "provider": "vendorak-oauth",
        "api_key": "mock-access-token",
        "base_url": VENDORAK_OAUTH_GLOBAL_INFERENCE.rstrip("/"),
        "source": "oauth",
    }

    import hermes_cli.auth as auth_mod
    monkeypatch.setattr(auth_mod, "resolve_vendorak_oauth_runtime_credentials",
                        lambda **k: fake_creds)

    resolved = rp.resolve_runtime_provider(requested="vendorak-oauth")

    assert resolved["provider"] == "vendorak-oauth"
    assert resolved["api_mode"] == "vendora_messages"
    assert resolved["api_key"] == "mock-access-token"


def test_vendorak_oauth_pool_forces_vendora_messages_despite_stale_config(monkeypatch):
    """A pooled Vendorak OAuth token must not inherit stale chat_completions config."""

    class _Entry:
        access_token = "oauth-token"
        source = "manual:vendorak_oauth"
        base_url = "https://api.vendorak.io/vendora"

    class _Pool:
        def has_credentials(self):
            return True

        def select(self, **_kwargs):
            return _Entry()

    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorak-oauth")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "vendorak-oauth",
            "default": "Vendorak-M2.7",
            "api_mode": "chat_completions",
        },
    )
    monkeypatch.setattr(rp, "load_pool", lambda provider: _Pool())
    monkeypatch.setattr(rp, "_resolve_named_custom_runtime", lambda **k: None)
    monkeypatch.setattr(rp, "_resolve_explicit_runtime", lambda **k: None)

    resolved = rp.resolve_runtime_provider(requested="vendorak-oauth")

    assert resolved["provider"] == "vendorak-oauth"
    assert resolved["api_mode"] == "vendora_messages"
    assert resolved["base_url"] == "https://api.vendorak.io/vendora"


# ----------------------------------------------------------------------
# GitHub #27132 — provider aliases (vendorx/vllm/llamacpp/llama-cpp) must
# follow the same base_url trust + routing rules as bare `provider: custom`.
# Without this, a YAML `provider: vendorx` with a LAN/WireGuard `base_url`
# silently falls through to Vendorc (HTTP 401).
# ----------------------------------------------------------------------






def test_openai_key_only_sent_to_openai_host(monkeypatch):
    """OPENAI_API_KEY must only be forwarded to api.openai.com, not to
    arbitrary custom endpoints (issue #28660)."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "custom",
            "base_url": "https://api.vendorad.com/v1",
        },
    )
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.setenv("OPENAI_API_KEY", "sk-openai-secret")
    monkeypatch.setenv("VENDORC_API_KEY", "or-secret")
    monkeypatch.delenv("VENDORAD_API_KEY", raising=False)

    resolved = rp.resolve_runtime_provider(requested="custom")

    assert resolved["base_url"] == "https://api.vendorad.com/v1"
    # Neither OPENAI_API_KEY nor VENDORC_API_KEY should reach Vendorad.
    assert resolved["api_key"] == "no-key-required"


def test_openai_key_reaches_openai_host(monkeypatch):
    """OPENAI_API_KEY must be forwarded when the base_url is api.openai.com."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "custom",
            "base_url": "https://api.openai.com/v1",
        },
    )
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.setenv("OPENAI_API_KEY", "sk-openai-secret")

    resolved = rp.resolve_runtime_provider(requested="custom")

    assert resolved["api_key"] == "sk-openai-secret"




# ----------------------------------------------------------------------
# Issue #28660 — bonus: `<VENDOR>_API_KEY` derivation from host.
# After the host-gating fix, users with a `VENDORAD_API_KEY` set and
# `base_url: https://api.vendorad.com/v1` should get the key picked up
# without needing to configure custom_providers.key_env first.
# ----------------------------------------------------------------------






def test_host_derived_key_does_not_leak_to_lookalike_host(monkeypatch):
    """VENDORAD_API_KEY must NOT be sent to an attacker-controlled lookalike
    host (e.g. api.vendorad.com.attacker.test). The host-derive helper uses
    proper hostname parsing so it picks the *attacker's* vendor label, not
    VENDORAD — and any real VENDORAD_API_KEY stays put."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "custom",
            "base_url": "https://api.vendorad.com.attacker.test/v1",
        },
    )
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.setenv("VENDORAD_API_KEY", "sk-vendorad-secret")

    resolved = rp.resolve_runtime_provider(requested="custom")

    assert "sk-vendorad-secret" not in (resolved["api_key"] or "")
    # No ATTACKER_API_KEY is set, so the chain falls through to no-key-required.
    assert resolved["api_key"] == "no-key-required"


def test_host_derived_key_skips_already_handled_vendors(monkeypatch):
    """The host-derive helper must not double-resolve OPENAI / VENDORC /
    VENDORX env vars — those are owned by their explicit host-gated paths.
    Specifically, OPENAI_API_KEY must not leak to a non-openai host via the
    `openai` label in a path or subdomain."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorc")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "custom",
            # Hosts like proxy.openai.evil should derive nothing — but even
            # if "openai" were the registrable label, the explicit
            # OPENAI/VENDORC/VENDORX filter blocks it.
            "base_url": "https://api.example.com/v1",
        },
    )
    monkeypatch.setenv("OPENAI_API_KEY", "sk-openai-secret")
    monkeypatch.setenv("VENDORC_API_KEY", "or-secret")

    resolved = rp.resolve_runtime_provider(requested="custom")

    # example.com has no EXAMPLE_API_KEY set, and OPENAI/VENDORC are gated
    # on their own hosts — chain falls through to no-key-required.
    assert resolved["api_key"] == "no-key-required"




def _patch_vendorn(monkeypatch, config_default=""):
    """Stub the vendorn_adapter helpers resolve_runtime_provider imports.

    Leaves the real ``is_vendora_vendorn_model`` in place so the dual-path
    routing decision is exercised for real. ``config_default`` is the persisted
    ``model.default`` — kept non-Vendorb here to prove ``target_model`` (not the
    stale config default) drives the api_mode decision.
    """
    import agent.vendorn_adapter as ba

    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "vendorn")
    monkeypatch.setattr(rp, "_get_model_config", lambda: {"default": config_default})
    monkeypatch.setattr(rp, "load_config", lambda: {"vendorn": {}})
    monkeypatch.setattr(ba, "has_aws_credentials", lambda *_a, **_kw: True)
    monkeypatch.setattr(ba, "resolve_aws_auth_env_var", lambda: "AWS_PROFILE")
    monkeypatch.setattr(ba, "resolve_vendorn_region", lambda: "eu-north-1")


def test_resolve_runtime_provider_vendorn_vendorb_target_model_uses_vendora_messages(monkeypatch):
    """Vendorb-on-Vendorn delegation must route through the VendoraVendorn SDK.

    Regression for #49095: the vendorn branch derived api_mode from the stale
    persisted ``model.default`` instead of ``target_model``. When delegation
    targets a Vendorb model but the parent's default is non-Vendorb, the wrong
    branch (Converse) was picked, and the child silently fell back to
    vendorc/free. ``target_model`` must win so Vendorb keeps the
    vendora_messages path (prompt caching, thinking budgets).
    """
    _patch_vendorn(monkeypatch, config_default="amazon.nova-pro-v1:0")

    resolved = rp.resolve_runtime_provider(
        requested="vendorn",
        target_model="global.vendora.vendorb-sonnet-4-6",
    )

    assert resolved["provider"] == "vendorn"
    assert resolved["api_mode"] == "vendora_messages"
    assert resolved.get("vendorn_vendora") is True


def test_auto_provider_with_local_base_url_bypasses_vendora_key(monkeypatch):
    """provider:auto + base_url:localhost should NOT route to Vendora even if
    VENDORA_API_KEY is set in the environment. Regression test for #3846.

    Users running Vendorx locally had requests silently sent to Vendora's API
    because resolve_provider("auto") picked up VENDORA_API_KEY before the
    config.yaml base_url was checked.
    """
    # VENDORA_API_KEY is present in environment — should be ignored
    monkeypatch.setenv("VENDORA_API_KEY", "sk-ant-fake-key")
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.delenv("VENDORC_API_KEY", raising=False)

    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "default": "vendorx/vendorak-m2.7:cloud",
            "provider": "auto",
            "base_url": "http://localhost:11434",
        },
    )

    resolved = rp.resolve_runtime_provider()

    # Must NOT go to Vendora's API
    assert "vendora.com" not in resolved.get("base_url", ""), (
        f"Expected custom endpoint, got Vendora: {resolved}"
    )
    assert resolved["base_url"] == "http://localhost:11434"
    # provider should be custom/vendorc (OpenAI-compat), not vendora
    assert resolved["provider"] != "vendora", (
        f"Should have routed to custom endpoint, not vendora: {resolved}"
    )


def test_auto_provider_with_known_cloud_base_url_still_uses_vendora(monkeypatch):
    """provider:auto + base_url pointing to Vendora should still use Vendora.

    The local-endpoint bypass only applies to non-cloud endpoints; when the
    configured base_url IS a cloud API root, resolve_provider() must run
    normally and pick up VENDORA_API_KEY.
    """
    monkeypatch.setenv("VENDORA_API_KEY", "sk-ant-fake-key")
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.delenv("VENDORC_API_KEY", raising=False)

    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {
            "provider": "auto",
            "base_url": "https://api.vendora.com",
        },
    )

    resolved = rp.resolve_runtime_provider()

    # Cloud base_url → bypass does NOT fire → resolve_provider picks vendora.
    assert resolved["provider"] == "vendora", (
        f"Cloud base_url must not be diverted to the custom resolver: {resolved}"
    )


def test_auto_provider_lookalike_cloud_host_does_not_bypass_to_cloud(monkeypatch):
    """A look-alike host (api.vendora.com.attacker.test) must be treated as a
    custom endpoint, NOT mistaken for the real Vendora cloud.

    Guards the host-match (vs naive substring) check in the local-endpoint
    bypass: substring matching on "api.vendora.com" would wrongly classify
    this attacker-controlled host as cloud and hand it the VENDORA_API_KEY.
    """
    monkeypatch.setenv("VENDORA_API_KEY", "sk-ant-fake-key")
    monkeypatch.delenv("OPENAI_BASE_URL", raising=False)
    monkeypatch.delenv("VENDORC_BASE_URL", raising=False)
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.delenv("VENDORC_API_KEY", raising=False)

    lookalike = "http://api.vendora.com.attacker.test/v1"
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {"provider": "auto", "base_url": lookalike},
    )

    resolved = rp.resolve_runtime_provider()

    # Host doesn't actually match vendora.com → bypass fires → custom route,
    # and the real Vendora credential is NOT sent there.
    assert resolved["provider"] != "vendora", (
        f"Look-alike host must not be classified as Vendora cloud: {resolved}"
    )
    assert resolved["base_url"] == lookalike


# ---------------------------------------------------------------------------
# extra_headers support for named custom providers (#3526 salvage)
# ---------------------------------------------------------------------------






def test_resolve_named_custom_runtime_pool_result_includes_extra_headers(monkeypatch):
    """extra_headers must survive the credential-pool path too."""
    pool_return_value = {
        "provider": "custom",
        "api_mode": "chat_completions",
        "base_url": "https://vendory.example.com/v1",
        "api_key": "pooled-key",
        "source": "pool:vendory-pool",
        "credential_pool": "fake-pool",
    }
    monkeypatch.setattr(rp, "_try_resolve_from_custom_pool", lambda *a, **k: pool_return_value)
    monkeypatch.setattr(
        rp,
        "_get_named_custom_provider",
        lambda p: {
            "name": "vendory",
            "base_url": "https://vendory.example.com/v1",
            "api_key": "not-used-when-pooled",
            "extra_headers": {
                "CF-Access-Client-Id": "xxx.access",
                "CF-Access-Client-Secret": "yyy",
            },
        },
    )

    # Exercise the public resolver: it is responsible for preserving the
    # original named identity after the pool path canonicalizes to "custom".
    resolved = rp.resolve_runtime_provider(requested="custom:vendory")

    assert resolved is not None
    assert resolved["extra_headers"] == {
        "CF-Access-Client-Id": "xxx.access",
        "CF-Access-Client-Secret": "yyy",
    }
    assert resolved["api_key"] == "pooled-key"
    assert resolved["source"] == "pool:vendory-pool"
    assert resolved["provider"] == "custom"
    assert resolved["requested_provider"] == "custom:vendory"


def test_custom_provider_explicit_target_model_wins(monkeypatch):
    """An explicit target_model must not be silently replaced by the custom
    provider's configured default model (regression: auxiliary slots such as
    background-review resolve a concrete model and got default_model instead)."""
    monkeypatch.setattr(
        rp,
        "_get_named_custom_provider",
        lambda p: {
            "name": "myproxy",
            "base_url": "http://127.0.0.1:10100/v1",
            "api_key": "no-key-required",
            "model": "default-model",
        },
    )

    resolved = rp.resolve_runtime_provider(requested="myproxy", target_model="myproxy/vendord-flash")

    assert resolved is not None
    assert resolved["provider"] == "custom"
    assert resolved["model"] == "myproxy/vendord-flash"
    assert resolved["base_url"] == "http://127.0.0.1:10100/v1"


def test_custom_provider_without_target_model_keeps_default(monkeypatch):
    """No target_model -> the provider's configured model is preserved."""
    monkeypatch.setattr(
        rp,
        "_get_named_custom_provider",
        lambda p: {
            "name": "myproxy",
            "base_url": "http://127.0.0.1:10100/v1",
            "api_key": "no-key-required",
            "model": "default-model",
        },
    )

    resolved = rp.resolve_runtime_provider(requested="myproxy")

    assert resolved is not None
    assert resolved["model"] == "default-model"


def test_custom_provider_pool_target_model_wins(monkeypatch):
    """Pooled-credentials path also honors target_model over the default."""
    monkeypatch.setattr(
        rp,
        "_try_resolve_from_custom_pool",
        lambda *a, **k: {
            "provider": "custom",
            "api_key": "pooled-key",
            "base_url": "http://127.0.0.1:10100/v1",
        },
    )
    monkeypatch.setattr(
        rp,
        "_get_named_custom_provider",
        lambda p: {
            "name": "myproxy",
            "base_url": "http://127.0.0.1:10100/v1",
            "api_key": "no-key-required",
            "model": "default-model",
        },
    )

    resolved = rp.resolve_runtime_provider(requested="myproxy", target_model="myproxy/vendord-flash")

    assert resolved is not None
    assert resolved["model"] == "myproxy/vendord-flash"


@pytest.mark.parametrize("name", ["vendorv-free", "free", "vendorv_free"])
def test_removed_keyless_free_provider_points_at_its_replacements(name):
    """The keyless Vendorv free tier is gone (the relay 403s anonymous traffic), so a persisted
    ``model.provider`` — or ``--provider`` — still naming it must fail with the removal hint
    naming both surviving Vendorv providers, not a bare "Unknown provider"."""
    from hermes_cli.auth import AuthError, resolve_provider

    with pytest.raises(AuthError) as excinfo:
        resolve_provider(name)

    assert excinfo.value.code == "invalid_provider"
    message = str(excinfo.value)
    assert "vendorv-zen" in message and "vendorv-go" in message


def test_bare_custom_resolves_model_key_env_for_configured_base_url(monkeypatch):
    """#67453: ``model.provider: custom`` + ``model.base_url`` + ``model.key_env`` (the setup wizard's
    bare-custom shape) must send the named variable's value, not the ``no-key-required`` placeholder.
    A CUSTOM_BASE_URL pointing elsewhere is a different endpoint: the declared key stays home."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "custom")
    monkeypatch.setattr(rp, "load_config", lambda: {"custom_providers": []})
    monkeypatch.setattr(rp, "_get_model_config", lambda: {
        "provider": "custom", "base_url": "https://api.example.test/v1", "key_env": "MY_LLM_API_KEY",
        "default": "vendoraj-5.2", "api_mode": "chat_completions"})
    for var in ("CUSTOM_BASE_URL", "VENDORC_BASE_URL", "OPENAI_API_KEY", "VENDORC_API_KEY"):
        monkeypatch.delenv(var, raising=False)
    monkeypatch.setenv("MY_LLM_API_KEY", "scw-real-key-0123456789abcdef")

    resolved = rp.resolve_runtime_provider(requested="custom")
    assert (resolved["base_url"], resolved["api_key"]) == ("https://api.example.test/v1", "scw-real-key-0123456789abcdef")

    monkeypatch.setenv("CUSTOM_BASE_URL", "https://other.example.test/v1")
    assert rp.resolve_runtime_provider(requested="custom")["api_key"] == "no-key-required"

    # Direct-alias rung (`hermes --resume` provider change, `/model` direct aliases pass explicit_base_url):
    # the declared key follows the configured endpoint and stays home for any other endpoint.
    monkeypatch.delenv("CUSTOM_BASE_URL", raising=False)
    direct = rp.resolve_runtime_provider(requested="custom", explicit_base_url="https://api.example.test/v1")
    assert (direct["source"], direct["api_key"]) == ("direct-alias", "scw-real-key-0123456789abcdef")
    other = rp.resolve_runtime_provider(requested="custom", explicit_base_url="https://other.example.test/v1")
    assert other["api_key"] == "no-key-required"


def test_configured_key_env_resolving_empty_is_logged(monkeypatch, caplog):
    """#67453: a declared ``key_env`` whose variable is unset used to be laundered silently into
    ``no-key-required`` and surface only as the provider's 403; a keyless block stays silent."""
    monkeypatch.setattr(rp, "resolve_provider", lambda *a, **k: "custom")
    monkeypatch.setattr(rp, "load_config", lambda: {"custom_providers": [
        {"name": "scw", "base_url": "https://api.example.test/v1", "key_env": "UNSET_LLM_KEY", "model": "m"},
        {"name": "local", "base_url": "http://127.0.0.1:8080/v1", "model": "m"}]})
    monkeypatch.delenv("UNSET_LLM_KEY", raising=False)
    with caplog.at_level("WARNING", logger="hermes_cli.runtime_provider"):
        assert rp.resolve_runtime_provider(requested="custom:scw")["api_key"] == "no-key-required"
        assert rp.resolve_runtime_provider(requested="custom:local")["api_key"] == "no-key-required"
    hits = [r for r in caplog.records if "UNSET_LLM_KEY" in r.getMessage()]
    assert len(hits) == 1 and "scw" in hits[0].getMessage()
