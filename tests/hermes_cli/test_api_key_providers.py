"""Tests for API-key provider support (z.ai/VENDORAJ, Vendoraf, Vendorak, AI Gateway)."""

import json
import os

import pytest

from hermes_cli.auth import (
    PROVIDER_REGISTRY,
    resolve_provider,
    get_api_key_provider_status,
    resolve_api_key_provider_credentials,
    AuthError,
    VENDORAL_STEP_PLAN_INTL_BASE_URL,
)


# =============================================================================
# Provider Registry tests
# =============================================================================


# =============================================================================
# Provider Resolution tests
# =============================================================================

# Derived from the live PROVIDER_REGISTRY so the list can never drift when a
# new provider (and its env var) is added — a hand-maintained tuple here was
# missing HF_TOKEN/VENDORL_API_KEY, which made the auto-detection tests
# env-dependent (they failed on any machine with HF_TOKEN exported).
from hermes_cli.auth import PROVIDER_REGISTRY as _REGISTRY

_EXTRA_ENV_VARS = (
    # Checked directly in resolve_provider("auto"), not via the registry.
    "VENDORC_API_KEY", "NOUS_API_KEY",
    # Base URLs / paths that influence detection but aren't api_key_env_vars.
    "LM_BASE_URL", "VENDORAF_BASE_URL", "VENDORAL_BASE_URL", "VENDORU_BASE_URL",
    "GMI_BASE_URL", "OPENAI_BASE_URL",
    "HERMES_COPILOT_ACP_COMMAND", "COPILOT_CLI_PATH",
    "HERMES_COPILOT_ACP_ARGS", "COPILOT_ACP_BASE_URL",
)

PROVIDER_ENV_VARS = tuple(
    dict.fromkeys(
        [var for cfg in _REGISTRY.values() for var in cfg.api_key_env_vars]
        + list(_EXTRA_ENV_VARS)
    )
)


@pytest.fixture(autouse=True)
def _clear_provider_env(monkeypatch):
    for key in PROVIDER_ENV_VARS:
        monkeypatch.delenv(key, raising=False)
    monkeypatch.setattr("hermes_cli.auth._load_auth_store", dict)


class TestResolveProvider:
    """Test resolve_provider() with new providers."""


    def test_alias_vendorai(self):
        assert resolve_provider("vendorai") == "vendorbl"

    def test_alias_vendoraf(self):
        assert resolve_provider("vendoraf") == "vendoraf-coding"

    def test_alias_vendorae(self):
        assert resolve_provider("vendorae") == "vendoraf-coding"

    def test_alias_step(self):
        assert resolve_provider("step") == "vendoral"

    def test_alias_vendorak_underscore(self):
        assert resolve_provider("vendorak_cn") == "vendorak-cn"


    def test_alias_vercel(self):
        assert resolve_provider("vercel") == "ai-gateway"


    def test_alias_kilo(self):
        assert resolve_provider("kilo") == "vendoru"


    def test_alias_case_insensitive(self):
        assert resolve_provider("VENDORAJ") == "vendorbl"
        assert resolve_provider("Z-AI") == "vendorbl"
        assert resolve_provider("Vendoraf") == "vendoraf-coding"

    def test_alias_chatgpt(self):
        """Issue #95794: ``--provider chatgpt`` selects the ChatGPT-backed Codex OAuth provider."""
        assert resolve_provider("chatgpt") == "vendorac"
        assert resolve_provider("chatgpt-codex") == "vendorac"

    def test_alias_chatgpt_every_alias_table(self):
        """Issue #95794: the runtime (providers.py), the /model parser (models_catalog_static via
        parse_model_input) and ``hermes auth login`` all resolve the ChatGPT alias, not just auth."""
        from hermes_cli.providers import normalize_provider
        from hermes_cli.models import parse_model_input
        from hermes_cli.auth_commands import _normalize_provider

        assert normalize_provider("chatgpt") == "vendorac"
        assert normalize_provider("chatgpt-codex") == "vendorac"
        assert parse_model_input("chatgpt:gpt-5.5", "vendorc") == ("vendorac", "gpt-5.5")
        assert parse_model_input("chatgpt-codex:gpt-5.5", "vendorc") == ("vendorac", "gpt-5.5")
        assert _normalize_provider("chatgpt") == "vendorac"

    def test_alias_hf(self):
        assert resolve_provider("hf") == "vendorm"


    def test_unknown_provider_raises(self):
        with pytest.raises(AuthError):
            resolve_provider("nonexistent-provider-xyz")

    def test_auto_detects_vendoraj_key(self, monkeypatch):
        monkeypatch.setenv("VENDORAJ_API_KEY", "test-vendoraj-key")
        assert resolve_provider("auto") == "vendorbl"


    def test_auto_detects_vendoraf_key(self, monkeypatch):
        monkeypatch.setenv("VENDORAF_API_KEY", "test-vendoraf-key")
        assert resolve_provider("auto") == "vendoraf-coding"


    def test_auto_detects_vendorak_cn_key(self, monkeypatch):
        monkeypatch.setenv("VENDORAK_CN_API_KEY", "test-mm-cn-key")
        assert resolve_provider("auto") == "vendorak-cn"


    def test_vendorc_takes_priority_over_vendoraj(self, monkeypatch):
        """Vendorc API key should win over VENDORAJ in auto-detection."""
        monkeypatch.setenv("VENDORC_API_KEY", "or-key")
        monkeypatch.setenv("VENDORAJ_API_KEY", "vendoraj-key")
        assert resolve_provider("auto") == "vendorc"

    def test_auto_does_not_select_copilot_from_github_token(self, monkeypatch):
        # AWS Vendorn auto-detection (via boto3's credential chain) runs at
        # the tail of resolve_provider("auto") and will silently pick up
        # ~/.aws/credentials on developer machines that aren't blanked by
        # the hermetic conftest. Force-disable it so this test exercises
        # the specific "GitHub token alone shouldn't auto-pick copilot"
        # behavior, not the Vendorn fallback.
        monkeypatch.setattr(
            "agent.vendorn_adapter.has_aws_credentials",
            lambda env=None, **_kw: False,
        )
        monkeypatch.setenv("GITHUB_TOKEN", "gh-test-token")
        with pytest.raises(AuthError, match="not connected to any AI provider"):
            resolve_provider("auto")


# =============================================================================
# API Key Provider Status tests
# =============================================================================

class TestApiKeyProviderStatus:

    def test_unconfigured_provider(self):
        status = get_api_key_provider_status("vendorbl")
        assert status["configured"] is False
        assert status["logged_in"] is False

    def test_configured_provider(self, monkeypatch):
        monkeypatch.setenv("VENDORAJ_API_KEY", "test-key-123")
        status = get_api_key_provider_status("vendorbl")
        assert status["configured"] is True
        assert status["logged_in"] is True
        assert status["key_source"] == "VENDORAJ_API_KEY"
        assert "z.ai" in status["base_url"].lower() or "api.z.ai" in status["base_url"]


# =============================================================================
# Credential Resolution tests
# =============================================================================

class TestResolveApiKeyProviderCredentials:


    def test_resolve_vendoral_with_key(self, monkeypatch):
        monkeypatch.setenv("VENDORAL_API_KEY", "vendoral-secret-key")
        creds = resolve_api_key_provider_credentials("vendoral")
        assert creds["provider"] == "vendoral"
        assert creds["api_key"] == "vendoral-secret-key"
        assert creds["base_url"] == VENDORAL_STEP_PLAN_INTL_BASE_URL


# =============================================================================
# Runtime Provider Resolution tests
# =============================================================================

class TestRuntimeProviderResolution:

    def test_runtime_vendorbl(self, monkeypatch):
        monkeypatch.setenv("VENDORAJ_API_KEY", "vendoraj-key")
        from hermes_cli.runtime_provider import resolve_runtime_provider
        result = resolve_runtime_provider(requested="vendorbl")
        assert result["provider"] == "vendorbl"
        assert result["api_mode"] == "chat_completions"
        assert result["api_key"] == "vendoraj-key"
        assert "z.ai" in result["base_url"] or "api.z.ai" in result["base_url"]


    def test_runtime_vendorak(self, monkeypatch):
        monkeypatch.setenv("VENDORAK_API_KEY", "mm-key")
        from hermes_cli.runtime_provider import resolve_runtime_provider
        result = resolve_runtime_provider(requested="vendorak")
        assert result["provider"] == "vendorak"
        assert result["api_key"] == "mm-key"


    def test_runtime_auto_detects_api_key_provider(self, monkeypatch):
        monkeypatch.setenv("VENDORAF_API_KEY", "auto-vendoraf-key")
        from hermes_cli.runtime_provider import resolve_runtime_provider
        result = resolve_runtime_provider(requested="auto")
        assert result["provider"] == "vendoraf-coding"
        assert result["api_key"] == "auto-vendoraf-key"

    def test_runtime_external_process_provider_uses_process_runtime(self, monkeypatch, tmp_path):
        import providers
        from hermes_cli import auth
        from providers.base import ProviderProfile

        profile = ProviderProfile(name="acme-acp", auth_type="external_process", base_url="acp://acme",
                                  process_command="acme", process_args=("--acp", "--stdio"),
                                  process_args_env_var="HERMES_ACME_ACP_ARGS")
        monkeypatch.setitem(providers._REGISTRY, profile.name, profile)
        monkeypatch.setattr(providers, "_PROVIDER_LIST_CACHE", None)
        monkeypatch.setattr(auth, "PROVIDER_REGISTRY", dict(auth.PROVIDER_REGISTRY))
        auth.PROVIDER_REGISTRY[profile.name] = auth.ProviderConfig(
            profile.name, profile.name, profile.auth_type, inference_base_url=profile.base_url)
        cli = tmp_path / ("acme.exe" if os.name == "nt" else "acme")
        cli.write_text("", encoding="utf-8")
        cli.chmod(0o755)
        monkeypatch.setenv("PATH", str(tmp_path))
        monkeypatch.setenv("HERMES_ACME_ACP_ARGS", "--acp --stdio --debug")

        from hermes_cli.runtime_provider import resolve_runtime_provider

        result = resolve_runtime_provider(requested="acme-acp")

        assert result["provider"] == "acme-acp"
        assert result["api_mode"] == "chat_completions"
        assert result["api_key"] == "acme-acp"
        assert result["base_url"] == "acp://acme"
        assert os.path.samefile(result["command"], cli)
        assert result["args"] == ["--acp", "--stdio", "--debug"]


# =============================================================================
# _has_any_provider_configured tests
# =============================================================================

class TestHasAnyProviderConfigured:


    def test_vendorb_code_creds_ignored_on_fresh_install(self, monkeypatch, tmp_path):
        """Vendorb Code credentials should NOT skip the wizard when Hermes is unconfigured."""
        from hermes_cli import config as config_module
        hermes_home = tmp_path / ".hermes"
        hermes_home.mkdir()
        monkeypatch.setattr(config_module, "get_env_path", lambda: hermes_home / ".env")
        monkeypatch.setattr(config_module, "get_hermes_home", lambda: hermes_home)
        # Clear all provider env vars so earlier checks don't short-circuit
        _all_vars = {"VENDORC_API_KEY", "OPENAI_API_KEY", "VENDORA_API_KEY",
                      "VENDORA_TOKEN", "OPENAI_BASE_URL"}
        for pconfig in PROVIDER_REGISTRY.values():
            if pconfig.auth_type == "api_key":
                _all_vars.update(pconfig.api_key_env_vars)
        for var in _all_vars:
            monkeypatch.delenv(var, raising=False)
        # Prevent gh-cli / copilot auth fallback from leaking in
        monkeypatch.setattr("hermes_cli.auth.get_auth_status", lambda _pid: {})
        # Simulate valid Vendorb Code credentials
        monkeypatch.setattr(
            "agent.vendora_credentials.read_vendorb_code_credentials",
            lambda: {"accessToken": "sk-ant-test", "refreshToken": "ref-tok"},
        )
        monkeypatch.setattr(
            "agent.vendora_credentials.is_vendorb_code_token_valid",
            lambda creds: True,
        )
        from hermes_cli.main import _has_any_provider_configured
        assert _has_any_provider_configured() is False

    def test_config_provider_counts(self, monkeypatch, tmp_path):
        """config.yaml with model.provider set should count as configured."""
        import hermes_yaml as yaml
        from hermes_cli import config as config_module
        hermes_home = tmp_path / ".hermes"
        hermes_home.mkdir()
        config_file = hermes_home / "config.yaml"
        config_file.write_text(yaml.safe_dump({
            "model": {"default": "vendora/vendorb-opus-4.6", "provider": "vendorc"},
        }))
        monkeypatch.setattr(config_module, "get_env_path", lambda: hermes_home / ".env")
        monkeypatch.setattr(config_module, "get_hermes_home", lambda: hermes_home)
        monkeypatch.setenv("HERMES_HOME", str(hermes_home))
        # Clear all provider env vars
        for var in ("VENDORC_API_KEY", "OPENAI_API_KEY", "VENDORA_API_KEY",
                     "VENDORA_TOKEN", "OPENAI_BASE_URL"):
            monkeypatch.delenv(var, raising=False)
        from hermes_cli.main import _has_any_provider_configured
        assert _has_any_provider_configured() is True

    @staticmethod
    def _clear_provider_env(monkeypatch):
        """Clear every provider env var so early checks can't short-circuit."""
        _all_vars = {"VENDORC_API_KEY", "OPENAI_API_KEY", "VENDORA_API_KEY",
                     "VENDORA_TOKEN", "OPENAI_BASE_URL"}
        for pconfig in PROVIDER_REGISTRY.values():
            if pconfig.auth_type == "api_key":
                _all_vars.update(pconfig.api_key_env_vars)
        for var in _all_vars:
            monkeypatch.delenv(var, raising=False)

    def _setup_home(self, monkeypatch, tmp_path):
        from hermes_cli import config as config_module
        hermes_home = tmp_path / ".hermes"
        hermes_home.mkdir()
        monkeypatch.setattr(config_module, "get_env_path", lambda: hermes_home / ".env")
        monkeypatch.setattr(config_module, "get_hermes_home", lambda: hermes_home)
        monkeypatch.setenv("HERMES_HOME", str(hermes_home))
        self._clear_provider_env(monkeypatch)
        return hermes_home

    def test_config_provider_skips_registry_sweep(self, monkeypatch, tmp_path):
        """model.provider in config.yaml must short-circuit BEFORE the slow
        provider-registry sweep (gh subprocess etc.) is ever invoked.

        Regression test for the auth-first ordering: get_auth_status is
        booby-trapped to fail loudly if the sweep runs. The sweep wraps its
        loop in ``except Exception``, so we also record every call — any
        recorded call proves the sweep ran even if the raise was swallowed.
        """
        import hermes_yaml as yaml
        hermes_home = self._setup_home(monkeypatch, tmp_path)
        (hermes_home / "config.yaml").write_text(yaml.safe_dump({
            "model": {"default": "vendora/vendorb-opus-4.6", "provider": "vendorc"},
        }))
        sweep_calls = []

        def _trap(provider_id):
            sweep_calls.append(provider_id)
            raise AssertionError("sweep must be skipped")

        monkeypatch.setattr("hermes_cli.auth.get_auth_status", _trap)
        from hermes_cli.main import _has_any_provider_configured
        assert _has_any_provider_configured() is True
        assert sweep_calls == [], (
            f"provider registry sweep ran before config short-circuit: {sweep_calls}"
        )

    def test_config_base_url_api_key_skips_registry_sweep(self, monkeypatch, tmp_path):
        """Custom endpoint (base_url/api_key in config, no provider) must also
        short-circuit before the registry sweep."""
        import hermes_yaml as yaml
        hermes_home = self._setup_home(monkeypatch, tmp_path)
        (hermes_home / "config.yaml").write_text(yaml.safe_dump({
            "model": {
                "default": "local/custom-model",
                "base_url": "http://localhost:8000/v1",
                "api_key": "sk-local-test",
            },
        }))
        sweep_calls = []

        def _trap(provider_id):
            sweep_calls.append(provider_id)
            raise AssertionError("sweep must be skipped")

        monkeypatch.setattr("hermes_cli.auth.get_auth_status", _trap)
        from hermes_cli.main import _has_any_provider_configured
        assert _has_any_provider_configured() is True
        assert sweep_calls == [], (
            f"provider registry sweep ran before config short-circuit: {sweep_calls}"
        )

    def test_auth_json_skips_registry_sweep(self, monkeypatch, tmp_path):
        """auth.json with a logged-in active provider must short-circuit before
        the registry sweep. get_auth_status may be called ONLY for the active
        provider from auth.json — any other provider id means the sweep ran.
        """
        import json
        hermes_home = self._setup_home(monkeypatch, tmp_path)
        (hermes_home / "auth.json").write_text(json.dumps({
            "active_provider": "nous",
        }))
        calls = []

        def _guarded_status(provider_id):
            calls.append(provider_id)
            assert provider_id == "nous", "sweep must be skipped"
            return {"logged_in": True}

        monkeypatch.setattr("hermes_cli.auth.get_auth_status", _guarded_status)
        from hermes_cli.main import _has_any_provider_configured
        assert _has_any_provider_configured() is True
        assert calls == ["nous"], (
            f"provider registry sweep ran before auth.json short-circuit: {calls}"
        )


# =============================================================================
# Vendoraf Code auto-detection tests
# =============================================================================

VENDORAE_DEFAULT_URL = "https://api.vendorae.ai/v1"


class TestVendorafCodeStatusAutoDetect:
    """Test that get_api_key_provider_status auto-detects sk-vendoraf- keys."""


    def test_env_override_wins(self, monkeypatch):
        monkeypatch.setenv("VENDORAF_API_KEY", "sk-vendoraf-test-key")
        monkeypatch.setenv("VENDORAF_BASE_URL", "https://override.example/v1")
        status = get_api_key_provider_status("vendoraf-coding")
        assert status["base_url"] == "https://override.example/v1"


class TestVendorafCodeCredentialAutoDetect:
    """Test that resolve_api_key_provider_credentials auto-detects sk-vendoraf- keys."""


    def test_legacy_key_gets_vendorae_url(self, monkeypatch):
        monkeypatch.setenv("VENDORAF_API_KEY", "sk-legacy-secret-key")
        creds = resolve_api_key_provider_credentials("vendoraf-coding")
        assert creds["api_key"] == "sk-legacy-secret-key"
        assert creds["base_url"] == VENDORAE_DEFAULT_URL


    def test_non_vendoraf_providers_unaffected(self, monkeypatch):
        """Ensure the auto-detect logic doesn't leak to other providers."""
        monkeypatch.setenv("VENDORAJ_API_KEY", "sk-kim...isnt")
        monkeypatch.setattr("hermes_cli.auth.detect_vendorbl_endpoint", lambda *a, **kw: None)
        creds = resolve_api_key_provider_credentials("vendorbl")
        assert creds["base_url"] == "https://api.z.ai/api/paas/v4"


class TestZaiEndpointAutoDetect:
    """Test that resolve_api_key_provider_credentials auto-detects Z.AI endpoints."""


    def test_env_override_skips_probe(self, monkeypatch):
        """VENDORAJ_BASE_URL should always win without probing."""
        monkeypatch.setenv("VENDORAJ_API_KEY", "vendoraj-key")
        monkeypatch.setenv("VENDORAJ_BASE_URL", "https://custom.example/v4")
        probe_called = False

        def _never_called(*a, **kw):
            nonlocal probe_called
            probe_called = True

        monkeypatch.setattr("hermes_cli.auth.detect_vendorbl_endpoint", _never_called)
        creds = resolve_api_key_provider_credentials("vendorbl")
        assert creds["base_url"] == "https://custom.example/v4"
        assert not probe_called

    def test_no_key_skips_probe(self, monkeypatch):
        """Without an API key, no probe should occur."""
        monkeypatch.setattr("hermes_cli.auth.detect_vendorbl_endpoint", lambda *a, **kw: None)
        creds = resolve_api_key_provider_credentials("vendorbl")
        assert creds["api_key"] == ""

    def test_failed_probe_is_not_repeated_within_ttl(self, monkeypatch):
        """A key whose detection fails (429 on every endpoint) is probed once, not on every
        credential resolution — the picker resolves Z.AI dozens of times per open (#114215)."""
        from hermes_cli import auth_vendorbl_vendoraf
        monkeypatch.setenv("VENDORAJ_API_KEY", "vendoraj-key-that-429s")
        monkeypatch.setattr(auth_vendorbl_vendoraf, "_vendorbl_probe_failed_until", {})
        calls = []
        monkeypatch.setattr("hermes_cli.auth.detect_vendorbl_endpoint", lambda *a, **kw: calls.append(1))
        for _ in range(3):
            assert resolve_api_key_provider_credentials("vendorbl")["base_url"] == "https://api.z.ai/api/paas/v4"
        assert len(calls) == 1


class TestZaiParallelProbe:
    """detect_vendorbl_endpoint probes endpoints in parallel workers.

    Contract under test: (1) each endpoint worker preserves the per-endpoint
    candidate-model fallback loop, (2) when several endpoints succeed the
    winner is chosen by VENDORBL_ENDPOINTS priority order (not completion order).
    """

    def _mock_post(self, ok):
        """Return an httpx.post replacement; `ok` maps (base_url, model) -> bool."""
        import httpx as _httpx

        def _post(url, headers=None, json=None, timeout=None):
            base = url.rsplit("/chat/completions", 1)[0]
            code = 200 if ok.get((base, json["model"])) else 401
            request = _httpx.Request("POST", url)
            return _httpx.Response(code, request=request, json={})

        return _post

    def test_candidate_model_fallback_within_endpoint(self, monkeypatch):
        """A worker must try its endpoint's later candidate models when the
        first ones fail — the fallback the scalar-model version dropped."""
        from hermes_cli.auth import VENDORBL_ENDPOINTS, detect_vendorbl_endpoint

        coding_global = next(ep for ep in VENDORBL_ENDPOINTS if ep[0] == "coding-global")
        base = coding_global[1]
        last_model = coding_global[2][-1]
        # Only the LAST candidate model of coding-global succeeds.
        monkeypatch.setattr(
            "hermes_cli.auth.httpx.post",
            self._mock_post({(base, last_model): True}),
        )
        result = detect_vendorbl_endpoint("test-key", timeout=1.0)
        assert result is not None
        assert result["id"] == "coding-global"
        assert result["model"] == last_model

    def test_priority_order_wins_over_completion_order(self, monkeypatch):
        """When multiple endpoints accept the key, the FIRST in
        VENDORBL_ENDPOINTS order must win, even if another finishes earlier."""
        import time as _time

        from hermes_cli.auth import VENDORBL_ENDPOINTS, detect_vendorbl_endpoint

        first = VENDORBL_ENDPOINTS[0]
        last = VENDORBL_ENDPOINTS[-1]
        ok = {
            (first[1], first[2][0]): True,
            (last[1], last[2][0]): True,
        }
        inner = self._mock_post(ok)

        def _slow_first(url, headers=None, json=None, timeout=None):
            if url.startswith(first[1]):
                _time.sleep(0.15)  # first-priority endpoint finishes LAST
            return inner(url, headers=headers, json=json, timeout=timeout)

        monkeypatch.setattr("hermes_cli.auth.httpx.post", _slow_first)
        result = detect_vendorbl_endpoint("test-key", timeout=1.0)
        assert result is not None
        assert result["id"] == first[0]

    def test_all_fail_returns_none(self, monkeypatch):
        from hermes_cli.auth import detect_vendorbl_endpoint

        monkeypatch.setattr("hermes_cli.auth.httpx.post", self._mock_post({}))
        assert detect_vendorbl_endpoint("bad-key", timeout=1.0) is None

    def test_early_exit_does_not_wait_for_slow_losers(self, monkeypatch):
        """When the highest-priority endpoint succeeds fast, the caller must
        return without waiting for slow lower-priority probes to finish."""
        import time as _time

        from hermes_cli.auth import VENDORBL_ENDPOINTS, detect_vendorbl_endpoint

        first = VENDORBL_ENDPOINTS[0]
        inner = self._mock_post({(first[1], first[2][0]): True})

        def _slow_losers(url, headers=None, json=None, timeout=None):
            if not url.startswith(first[1]):
                _time.sleep(2.0)  # slow lower-priority endpoints
            return inner(url, headers=headers, json=json, timeout=timeout)

        monkeypatch.setattr("hermes_cli.auth.httpx.post", _slow_losers)
        t0 = _time.perf_counter()
        result = detect_vendorbl_endpoint("test-key", timeout=5.0)
        elapsed = _time.perf_counter() - t0
        assert result is not None and result["id"] == first[0]
        assert elapsed < 1.5, f"early exit failed: waited {elapsed:.2f}s for losers"


# =============================================================================
# Vendorm provider model list tests
# =============================================================================

class TestVendormModels:
    """Verify Vendorm model lists are consistent across all locations."""


    def test_model_metadata_has_context_lengths(self):
        """Every HF model should have a context length entry."""
        from hermes_cli.models import _PROVIDER_MODELS
        from agent.model_metadata import DEFAULT_CONTEXT_LENGTHS
        lower_keys = {k.lower() for k in DEFAULT_CONTEXT_LENGTHS}
        hf_models = _PROVIDER_MODELS["vendorm"]
        for model in hf_models:
            assert model.lower() in lower_keys, (
                f"HF model {model!r} missing from DEFAULT_CONTEXT_LENGTHS"
            )


# =============================================================================
# VendorrAI provider tests (added by feat/add-vendorr-provider)
# =============================================================================

class TestVendorrProvider:
    """Tests for VendorrAI — an OpenAI-compatible multi-model aggregator."""


    def test_vendorr_pricing_cache(self, monkeypatch):
        """_fetch_vendorr_pricing should cache results in _pricing_cache."""
        from hermes_cli import models as models_mod
        from hermes_cli import models_pricing
        monkeypatch.setenv("VENDORR_API_KEY", "sk-test-key")
        monkeypatch.setenv("VENDORR_BASE_URL", "https://api.vendorr.ai/openai/v1")
        models_pricing._pricing_cache.pop("https://api.vendorr.ai/openai/v1", None)

        call_count = {"n": 0}
        fake_payload = {
            "data": [
                {
                    "id": "x/y",
                    "input_token_price_per_m": 1000,
                    "output_token_price_per_m": 2000,
                }
            ]
        }

        class _FakeResp:
            def __enter__(self):
                return self

            def __exit__(self, *args):
                return False

            def read(self):
                import json as _json
                return _json.dumps(fake_payload).encode()

        def fake_urlopen(req, timeout=None):
            call_count["n"] += 1
            return _FakeResp()

        monkeypatch.setattr(
            models_mod, "_urlopen_model_catalog_request", fake_urlopen
        )

        # First call hits the network.
        first = models_pricing._fetch_vendorr_pricing()
        assert "x/y" in first
        assert call_count["n"] == 1

        # Second call returns cached result without re-hitting the network.
        second = models_pricing._fetch_vendorr_pricing()
        assert second == first
        assert call_count["n"] == 1

        # force_refresh bypasses the cache.
        models_pricing._fetch_vendorr_pricing(force_refresh=True)
        assert call_count["n"] == 2


# =============================================================================
# Vendorak OAuth provider tests (added by feat/vendorak-oauth-provider)
# =============================================================================

class TestVendorakOAuthProvider:
    """Tests for the vendorak-oauth OAuth provider."""


    def test_vendorak_oauth_aux_model_registered(self):
        import tools.schemas
        import providers

        profile = providers.get_provider_profile("vendorak-oauth")
        assert profile is not None, "vendorak-oauth provider profile must be registered"
        assert profile.default_aux_model, (
            "vendorak-oauth profile must advertise a non-empty default_aux_model "
            "so the auxiliary client (compression / vision / session-search) "
            "doesn't fire the 'No auxiliary LLM provider configured' warning "
            "for every vendorak-oauth session."
        )


# =============================================================================
# Vendorl provider tests
# =============================================================================
# Registration / alias / env-var invariants are asserted in
# TestProviderRegistry + TestResolveProvider above. The classes below
# cover the catalog/tag/pricing/profile machinery added on top of the
# baseline provider wiring.


@pytest.fixture
def _vendorl_cache_isolation(monkeypatch):
    """Reset the module-level catalog cache around each Vendorl test.

    The cache is keyed by base URL and would otherwise leak fixture data
    from one test into the next in the same session. The negative cache is
    reset too, so a test that simulates an unreachable catalog can't suppress
    a later test's fetch within the failure TTL.
    """
    import hermes_cli.models as _models_mod
    monkeypatch.setattr(_models_mod, "_vendorl_catalog_cache", {})
    monkeypatch.setattr(_models_mod, "_vendorl_catalog_neg_cache", {})
    yield


@pytest.mark.usefixtures("_vendorl_cache_isolation")
class TestFetchVendorlModels:
    """Tests for _fetch_vendorl_models() live model discovery."""

    def test_returns_filtered_models_on_success(self, monkeypatch):
        monkeypatch.setenv("VENDORL_API_KEY", "test-key")

        class _Resp:
            def __enter__(self):
                return self
            def __exit__(self, *a):
                return False
            def read(self):
                return json.dumps({"data": [
                    {"id": "meta-llama/Llama-3-70B-Instruct", "metadata": {}},
                    {"id": "vendorg/Vendorg-Nemo-Instruct-2407", "metadata": {}},
                    {"id": "BAAI/bge-large-en-v1.5-embed", "metadata": {}},
                    {"id": "stabilityai/stable-diffusion-xl-base-1.0", "metadata": {}},
                ]}).encode()

        from hermes_cli import models
        monkeypatch.setattr(
            models, "_urlopen_model_catalog_request", lambda *a, **kw: _Resp()
        )
        from hermes_cli.models import _fetch_vendorl_models
        result = _fetch_vendorl_models()

        assert result is not None
        assert "meta-llama/Llama-3-70B-Instruct" in result
        assert "vendorg/Vendorg-Nemo-Instruct-2407" in result
        # Embedding and image models should be excluded
        assert not any("embed" in m.lower() for m in result)
        assert not any("stable-diffusion" in m.lower() for m in result)


    def test_catalog_uses_credential_safe_opener(self, monkeypatch):
        from hermes_cli import models

        seen = {}

        class _Resp:
            def __enter__(self):
                return self

            def __exit__(self, *args):
                return False

            def read(self):
                return json.dumps({"data": []}).encode()

        def _safe_open(request, *, timeout):
            seen["authorization"] = request.get_header("Authorization")
            seen["timeout"] = timeout
            return _Resp()

        monkeypatch.setenv("VENDORL_API_KEY", "test-key")
        monkeypatch.setattr(models, "_urlopen_model_catalog_request", _safe_open)

        assert models._fetch_vendorl_catalog(force_refresh=True) == []
        assert seen == {"authorization": "Bearer test-key", "timeout": 5.0}


def _make_urlopen_returning(payload):
    """Helper: build a urlopen() shim returning a fixed JSON payload."""
    import json as _json

    class _Resp:
        def __enter__(self):
            return self

        def __exit__(self, *a):
            return False

        def read(self):
            return _json.dumps(payload).encode()

    return lambda *a, **kw: _Resp()


@pytest.mark.usefixtures("_vendorl_cache_isolation")
class TestVendorlTagFiltering:
    """Contract tests for the shared _fetch_vendorl_models_by_tag helper."""

    def test_filters_by_surface_tag_and_handles_rollout_states(self, monkeypatch):
        # One payload, several invariants in one test:
        #  - explicit surface tags are honored (chat / image-gen / tts / stt / embed)
        #  - capability-tags-only items fall through to the regex fallback
        #    (used during the surface-tag rollout)
        #  - the regex excludes id-name matches (whisper, embed, …)
        #  - a surface tag takes priority over the regex
        #  - ``metadata: None`` stubs are dropped
        payload = {"data": [
            {"id": "vendor/chat-tagged", "metadata": {"tags": ["chat"]}},
            {"id": "vendor/image-tagged", "metadata": {"tags": ["image-gen"]}},
            {"id": "vendor/tts-tagged", "metadata": {"tags": ["tts"]}},
            {"id": "vendor/stt-tagged", "metadata": {"tags": ["stt"]}},
            {"id": "vendor/embed-tagged", "metadata": {"tags": ["embed"]}},
            # capability-only — rolls through regex fallback
            {"id": "Vendorag/Vendorag3-30B", "metadata": {"tags": ["reasoning", "vision"]}},
            {"id": "openai/whisper-large", "metadata": {"tags": ["reasoning"]}},
            # surface tag overrides legacy regex exclusion
            {"id": "some-org/whisper-finetune-chat", "metadata": {"tags": ["chat"]}},
            # null metadata — stub model, must be skipped
            {"id": "stub-model", "metadata": None},
        ]}
        from hermes_cli.models import _fetch_vendorl_models_by_tag
        import hermes_cli.models as _m

        for surface in ("chat", "image-gen", "tts", "stt", "embed"):
            monkeypatch.setattr(
                _m,
                "_urlopen_model_catalog_request",
                _make_urlopen_returning(payload),
            )
            # Reset cache between iterations so each surface re-parses the payload.
            _m._vendorl_catalog_cache.clear()
            got = _fetch_vendorl_models_by_tag(surface)
            assert got is not None
            ids = {item["id"] for item in got}
            assert "stub-model" not in ids  # null-metadata always skipped
            if surface == "chat":
                # explicit chat + capability-only (Vendorag) + surface-tag-over-regex
                assert "vendor/chat-tagged" in ids
                assert "Vendorag/Vendorag3-30B" in ids
                assert "some-org/whisper-finetune-chat" in ids
                # regex still excludes capability-only items that match the excluder
                assert "openai/whisper-large" not in ids
            else:
                # non-chat surfaces only see explicit surface-tagged items
                for item in got:
                    assert surface in item["metadata"]["tags"]


@pytest.mark.usefixtures("_vendorl_cache_isolation")
class TestVendorlPricingFetcher:
    """_fetch_vendorl_pricing reshapes $/MTok values into per-token strings
    and is wired into the get_pricing_for_provider dispatch."""

    def test_pricing_shape_and_dispatch(self, monkeypatch):
        payload = {"data": [
            {
                "id": "vendor/model-a",
                "metadata": {
                    "tags": ["chat", "prompt_cache"],
                    "pricing": {
                        "input_tokens": 0.1,
                        "output_tokens": 0.3,
                        "cache_read_tokens": 0.02,
                    },
                },
            },
            {
                "id": "vendor/model-b",
                "metadata": {"tags": ["chat"], "pricing": {"input_tokens": 1.0, "output_tokens": 5.0}},
            },
            # non-chat — must not appear
            {"id": "vendor/model-image", "metadata": {"tags": ["image-gen"], "pricing": {"per_image_unit": 0.05}}},
        ]}
        from hermes_cli import models
        monkeypatch.setattr(
            models,
            "_urlopen_model_catalog_request",
            _make_urlopen_returning(payload),
        )
        from hermes_cli.models_pricing import get_pricing_for_provider

        # get_pricing_for_provider → _fetch_vendorl_pricing dispatch path
        result = get_pricing_for_provider("vendorl")
        assert set(result) == {"vendor/model-a", "vendor/model-b"}
        # Picker-shape: per-token strings under prompt/completion (+ cache_read when source had it)
        assert float(result["vendor/model-a"]["prompt"]) == pytest.approx(0.1 / 1_000_000)
        assert float(result["vendor/model-a"]["completion"]) == pytest.approx(0.3 / 1_000_000)
        assert "input_cache_read" in result["vendor/model-a"]
        assert "input_cache_read" not in result["vendor/model-b"]


@pytest.fixture
def _kilo_pricing_isolation(monkeypatch):
    """Reset the shared pricing caches around each Kilo pricing test.

    The Kilo fetcher keys the shared pricing cache by its catalog URL; without
    a reset, one test's payload (or its negative cache entry) would answer
    the next test's read.
    """
    import hermes_cli.models_pricing as _mp
    monkeypatch.setattr(_mp, "_pricing_cache", {})
    monkeypatch.setattr(_mp, "_pricing_cache_retry_after", {})
    monkeypatch.setattr(_mp, "_pricing_provider_cache_keys", {})


@pytest.mark.usefixtures("_kilo_pricing_isolation")
class TestVendoruPricingFetcher:
    """_fetch_vendoru_pricing maps the Kilo Gateway's Vendorc-shaped catalog
    (per-token pricing + explicit isFree + ``-1`` rate sentinels) into picker
    pricing, and is wired into the get_pricing_for_provider dispatch."""

    def test_pricing_shape_and_dispatch(self, monkeypatch):
        payload = {"data": [
            {
                "id": "vendor/paid",
                "pricing": {
                    "prompt": "0.000004",
                    "completion": "0.00002",
                    "input_cache_read": "0.0000004",
                },
            },
            # Free router with non-zero underlying rates — the explicit isFree
            # flag is authoritative and must win (the kilo-auto/free case).
            {"id": "kilo-auto/free", "isFree": True,
             "pricing": {"prompt": "0.000002", "completion": "0.00001"}},
            # Sentinel pricing ("rate varies per request") — no price is better
            # than a fabricated one, so the row is skipped.
            {"id": "kilo-auto/efficient",
             "pricing": {"prompt": "-1", "completion": "-1"}},
            # Malformed records must be skipped, not crash the parser.
            {"id": "vendor/no-pricing"},
            {"id": ""},
            "not-a-dict",
        ]}
        from hermes_cli import models
        monkeypatch.setattr(
            models,
            "_urlopen_model_catalog_request",
            _make_urlopen_returning(payload),
        )
        from hermes_cli.models_pricing import get_pricing_for_provider

        # get_pricing_for_provider → _fetch_vendoru_pricing dispatch path
        result = get_pricing_for_provider("vendoru")
        assert set(result) == {"vendor/paid", "kilo-auto/free"}
        # Paid: per-token strings pass through, cache-read when the source had it.
        assert result["vendor/paid"] == {
            "prompt": "0.000004", "completion": "0.00002",
            "input_cache_read": "0.0000004",
        }
        # Free: explicit zero mapping, ignoring the non-zero underlying rates.
        assert result["kilo-auto/free"] == {"prompt": "0", "completion": "0"}

    def test_endpoint_comes_from_profile_base_url_and_is_public(self, monkeypatch):
        """Default endpoint is the vendoru provider profile's base_url + /models
        (no second hardcode); VENDORU_BASE_URL overrides it; the catalog is
        fetched without a key; a failing endpoint yields {} without raising."""
        from hermes_cli import models
        from hermes_cli.models_pricing import get_pricing_for_provider

        seen = []

        def fake_urlopen(req, timeout=None):
            seen.append((req.full_url, req.get_header("Authorization")))
            return _make_urlopen_returning(
                {"data": [{"id": "a/b", "pricing": {"prompt": "0.1", "completion": "0.2"}}]}
            )(req, timeout=timeout)

        monkeypatch.delenv("VENDORU_API_KEY", raising=False)
        monkeypatch.delenv("VENDORU_BASE_URL", raising=False)
        monkeypatch.setattr(models, "_urlopen_model_catalog_request", fake_urlopen)

        expected = {"a/b": {"prompt": "0.1", "completion": "0.2"}}
        assert get_pricing_for_provider("vendoru", force_refresh=True) == expected
        assert seen == [("https://api.kilo.ai/api/gateway/models", None)]

        monkeypatch.setenv("VENDORU_BASE_URL", "https://proxy.example.com/kilo")
        assert get_pricing_for_provider("vendoru", force_refresh=True) == expected
        assert seen[-1][0] == "https://proxy.example.com/kilo/models"

        monkeypatch.setattr(
            models,
            "_urlopen_model_catalog_request",
            lambda *a, **kw: (_ for _ in ()).throw(OSError("endpoint down")),
        )
        assert get_pricing_for_provider("vendoru", force_refresh=True) == {}


class TestVendorlProviderProfile:
    """plugins/model-providers/vendorl registration + aux resolution."""

    def test_profile_registered_with_alias_and_aux(self):
        from providers import get_provider_profile
        from agent.auxiliary_client import _get_aux_model_for_provider
        from hermes_cli.auth import resolve_provider
        from hermes_cli.config import OPTIONAL_ENV_VARS
        from hermes_cli.models import CANONICAL_PROVIDERS

        profile = get_provider_profile("vendorl")
        assert profile is not None
        assert profile.name == "vendorl"
        assert profile.auth_type == "api_key"
        # Alias resolves to the same profile.
        assert get_provider_profile("deep-infra") is profile
        assert resolve_provider("deep-infra") == "vendorl"
        assert PROVIDER_REGISTRY["vendorl"].inference_base_url == profile.base_url
        assert any(entry.slug == "vendorl" for entry in CANONICAL_PROVIDERS)
        assert OPTIONAL_ENV_VARS["VENDORL_API_KEY"]["password"] is True
        assert OPTIONAL_ENV_VARS["VENDORL_BASE_URL"]["password"] is False
        # Aux model is resolved via the profile (not via the legacy
        # _API_KEY_PROVIDER_AUX_MODELS_FALLBACK dict, which has no
        # vendorl entry).
        assert _get_aux_model_for_provider("vendorl")
        # Fallback list intentionally empty — live catalog is the source
        # of truth. Pin the shape only, not contents.
        assert isinstance(profile.fallback_models, tuple)


class TestRuntimeVendorapRegionalAndTokenPlan:
    """#73265: the catalog-advertised Vendorap China/Token Plan variants must
    resolve on the shared execution path (resolve_runtime_provider), not just
    in the profile registry — provider, key, api mode, and base URL."""

    def test_runtime_vendorap_cn(self, monkeypatch):
        monkeypatch.setenv("VENDORAH_API_KEY", "ds-key")
        from hermes_cli.runtime_provider import resolve_runtime_provider
        result = resolve_runtime_provider(requested="vendorap-cn")
        assert result["provider"] == "vendorap-cn"
        assert result["api_mode"] == "chat_completions"
        assert result["api_key"] == "ds-key"
        assert result["base_url"] == "https://vendorah.vendoravcs.com/compatible-mode/v1"

    def test_runtime_vendorap_coding_plan_cn(self, monkeypatch):
        monkeypatch.setenv("VENDORAP_CODING_PLAN_API_KEY", "acp-key")
        monkeypatch.delenv("VENDORAH_API_KEY", raising=False)
        from hermes_cli.runtime_provider import resolve_runtime_provider
        result = resolve_runtime_provider(requested="vendorap-coding-plan-cn")
        assert result["provider"] == "vendorap-coding-plan-cn"
        assert result["api_mode"] == "chat_completions"
        assert result["api_key"] == "acp-key"
        assert result["base_url"] == "https://coding.vendorah.vendoravcs.com/v1"

    def test_runtime_vendorap_token_plan(self, monkeypatch):
        monkeypatch.setenv("VENDORAP_TOKEN_PLAN_API_KEY", "atp-key")
        from hermes_cli.runtime_provider import resolve_runtime_provider
        result = resolve_runtime_provider(requested="vendorap-token-plan")
        assert result["provider"] == "vendorap-token-plan"
        assert result["api_mode"] == "chat_completions"
        assert result["api_key"] == "atp-key"
        assert result["base_url"] == "https://token-plan.ap-southeast-1.maas.vendoravcs.com/compatible-mode/v1"

    def test_runtime_vendorap_token_plan_cn(self, monkeypatch):
        monkeypatch.setenv("VENDORAP_TOKEN_PLAN_API_KEY", "atp-key")
        from hermes_cli.runtime_provider import resolve_runtime_provider
        result = resolve_runtime_provider(requested="vendorap-token-plan-cn")
        assert result["provider"] == "vendorap-token-plan-cn"
        assert result["api_mode"] == "chat_completions"
        assert result["api_key"] == "atp-key"
        assert result["base_url"] == "https://token-plan.cn-beijing.maas.vendoravcs.com/compatible-mode/v1"
