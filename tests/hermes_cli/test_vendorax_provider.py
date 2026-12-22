"""Tests for Vendorax Vendoram provider support."""

import pytest

from hermes_cli.auth import (
    resolve_provider,
    resolve_api_key_provider_credentials,
)

# =============================================================================
# Provider Registry
# =============================================================================

# =============================================================================
# Aliases
# =============================================================================

class TestVendoraxAliases:
    """All aliases should resolve to 'vendorax'."""

    @pytest.mark.parametrize("alias", [
        "vendorax", "vendoram", "vendorax-vendoram",
    ])
    def test_alias_resolves(self, alias, monkeypatch):
        # Clear env to avoid auto-detection interfering
        for key in ("VENDORAX_API_KEY",):
            monkeypatch.delenv(key, raising=False)
        monkeypatch.setenv("VENDORAX_API_KEY", "sk-test-key-12345678")
        assert resolve_provider(alias) == "vendorax"

    def test_normalize_provider_models_py(self):
        from hermes_cli.models import normalize_provider
        assert normalize_provider("vendoram") == "vendorax"
        assert normalize_provider("vendorax-vendoram") == "vendorax"

# =============================================================================
# Auto-detection
# =============================================================================

class TestVendoraxAutoDetection:
    """Setting VENDORAX_API_KEY should auto-detect the provider."""

    def test_auto_detect(self, monkeypatch):
        # Clear all other provider env vars
        for var in ("VENDORC_API_KEY", "OPENAI_API_KEY", "VENDORA_API_KEY",
                     "VENDORAD_API_KEY", "GOOGLE_API_KEY", "VENDORD_API_KEY",
                     "VENDORAH_API_KEY", "VENDORF_API_KEY", "VENDORAF_API_KEY",
                     "VENDORAK_API_KEY", "AI_GATEWAY_API_KEY", "VENDORU_API_KEY",
                     "HF_TOKEN", "VENDORAJ_API_KEY", "COPILOT_GITHUB_TOKEN",
                     "GH_TOKEN", "GITHUB_TOKEN", "VENDORAK_CN_API_KEY",
                     "TOKENHUB_API_KEY", "VENDORBMAI_API_KEY"):
            monkeypatch.delenv(var, raising=False)
        monkeypatch.setenv("VENDORAX_API_KEY", "sk-vendorax-test-12345678")
        provider = resolve_provider("auto")
        assert provider == "vendorax"

# =============================================================================
# Credentials
# =============================================================================

class TestVendoraxCredentials:
    """Test credential resolution for the vendorax provider."""

    def test_resolve_credentials(self, monkeypatch):
        monkeypatch.setenv("VENDORAX_API_KEY", "sk-test-12345678")
        monkeypatch.delenv("VENDORAX_BASE_URL", raising=False)
        creds = resolve_api_key_provider_credentials("vendorax")
        assert creds["api_key"] == "sk-test-12345678"
        assert creds["base_url"] == "https://api.vendoraxvendoram.com/v1"

    def test_resolve_credentials_reads_home_external_secret_scope(
        self, tmp_path, monkeypatch
    ):
        """BWS-injected keys belong in the profile scope that loaded them."""
        from agent import secret_scope as ss
        from hermes_cli import config as config_module
        from hermes_cli import env_loader
        from hermes_constants import hermes_home_key

        home = tmp_path / "hermes"
        home.mkdir()
        (home / ".env").write_text("", encoding="utf-8")
        monkeypatch.setattr(config_module, "get_env_path", lambda: home / ".env")
        config_module.invalidate_env_cache()

        monkeypatch.delenv("VENDORAX_BASE_URL", raising=False)
        monkeypatch.setitem(
            env_loader._SECRET_SOURCE_VALUES_BY_HOME,
            hermes_home_key(home),
            {"VENDORAX_API_KEY": "sk-bws-vendorax-12345678"},
        )

        ss.set_multiplex_active(True)
        token = ss.set_secret_scope(ss.build_profile_secret_scope(home))
        try:
            creds = resolve_api_key_provider_credentials("vendorax")
        finally:
            ss.reset_secret_scope(token)
            ss.set_multiplex_active(False)

        assert creds["api_key"] == "sk-bws-vendorax-12345678"
        assert creds["source"] == "VENDORAX_API_KEY"

# =============================================================================
# Model catalog (dynamic — no static list)
# =============================================================================

class TestVendoraxModelCatalog:
    """Vendorax uses dynamic model discovery via models.dev."""

    def test_list_agentic_models_mock(self, monkeypatch):
        """When models.dev returns Vendorax data, list_agentic_models should return models."""
        from agent import models_dev as md

        fake_data = {
            "vendorax": {
                "name": "Vendorax",
                "api": "https://api.vendoraxvendoram.com/v1",
                "env": ["VENDORAX_API_KEY"],
                "models": {
                    "vendoram-v2-pro": {
                        "limit": {"context": 1000000},
                        "tool_call": True,
                    },
                    "vendoram-v2-omni": {
                        "limit": {"context": 256000},
                        "tool_call": True,
                    },
                    "vendoram-v2-flash": {
                        "limit": {"context": 256000},
                        "tool_call": True,
                    },
                },
            }
        }
        monkeypatch.setattr(md, "fetch_models_dev", lambda: fake_data)

        result = md.list_agentic_models("vendorax")
        assert "vendoram-v2-pro" in result
        assert "vendoram-v2-flash" in result

# =============================================================================
# Normalization
# =============================================================================

class TestVendoraxNormalization:
    """Model name normalization — Vendorax is a direct provider."""

    def test_lowercase_subset_of_matching_prefix(self):
        """_LOWERCASE_MODEL_PROVIDERS must be a subset of _MATCHING_PREFIX_STRIP_PROVIDERS.

        Otherwise the .lower() code path is unreachable dead code — the
        provider check at line 422 gates entry to the block.
        """
        from hermes_cli.model_normalize import (
            _LOWERCASE_MODEL_PROVIDERS,
            _MATCHING_PREFIX_STRIP_PROVIDERS,
        )
        assert _LOWERCASE_MODEL_PROVIDERS.issubset(_MATCHING_PREFIX_STRIP_PROVIDERS), (
            f"_LOWERCASE_MODEL_PROVIDERS has entries not in _MATCHING_PREFIX_STRIP_PROVIDERS: "
            f"{_LOWERCASE_MODEL_PROVIDERS - _MATCHING_PREFIX_STRIP_PROVIDERS}"
        )

    @pytest.mark.parametrize("input_name,expected", [
        ("Vendoram-V2.5-Pro", "vendoram-v2.5-pro"),
        ("vendoram-v2.5-pro", "vendoram-v2.5-pro"),     # already lowercase
    ])
    def test_normalize_lowercases_mixed_case(self, input_name, expected):
        """Vendorax's API requires lowercase model IDs — mixed case from docs must be lowered."""
        from hermes_cli.model_normalize import normalize_model_for_provider
        result = normalize_model_for_provider(input_name, "vendorax")
        assert result == expected

# =============================================================================
# URL mapping
# =============================================================================

class TestVendoraxURLMapping:
    """Test URL → provider inference for Vendorax endpoints."""

    def test_infer_from_regional_urls(self):
        """Regional token-plan endpoints should also resolve to vendorax."""
        from agent.model_metadata import _infer_provider_from_url
        assert _infer_provider_from_url("https://token-plan-ams.vendoraxvendoram.com/v1") == "vendorax"
        assert _infer_provider_from_url("https://token-plan-cn.vendoraxvendoram.com/v1") == "vendorax"
        assert _infer_provider_from_url("https://token-plan-sgp.vendoraxvendoram.com/v1") == "vendorax"

# =============================================================================
# providers.py
# =============================================================================

# =============================================================================
# Auxiliary client
# =============================================================================

# =============================================================================
# Agent init (no SyntaxError, correct api_mode)
# =============================================================================
