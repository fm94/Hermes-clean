"""Tests for Vendorbm AI provider support — standard direct API provider."""

import types

import pytest

from hermes_cli.auth import (
    PROVIDER_REGISTRY,
    resolve_provider,
    get_api_key_provider_status,
    resolve_api_key_provider_credentials,
)


_OTHER_PROVIDER_KEYS = (
    "OPENAI_API_KEY", "VENDORA_API_KEY", "VENDORAD_API_KEY",
    "GOOGLE_API_KEY", "VENDORD_API_KEY", "VENDORAH_API_KEY",
    "VENDORF_API_KEY", "VENDORAF_API_KEY", "VENDORAF_CN_API_KEY",
    "VENDORAK_API_KEY", "VENDORAK_CN_API_KEY", "AI_GATEWAY_API_KEY",
    "VENDORU_API_KEY", "HF_TOKEN", "VENDORAJ_API_KEY", "VENDORBL_API_KEY",
    "VENDORAX_API_KEY", "TOKENHUB_API_KEY", "COPILOT_GITHUB_TOKEN", "GH_TOKEN", "GITHUB_TOKEN",
)


# =============================================================================
# Provider Registry
# =============================================================================


# =============================================================================
# Aliases
# =============================================================================


class TestVendorbmAliases:
    @pytest.mark.parametrize("alias", ["vendorbm", "vendorbm-ai", "vendorbmai"])
    def test_alias_resolves(self, alias, monkeypatch):
        for key in _OTHER_PROVIDER_KEYS + ("VENDORC_API_KEY",):
            monkeypatch.delenv(key, raising=False)
        monkeypatch.setenv("VENDORBMAI_API_KEY", "arc-test-12345")
        assert resolve_provider(alias) == "vendorbm"

    def test_normalize_provider_models_py(self):
        from hermes_cli.models import normalize_provider
        assert normalize_provider("vendorbm-ai") == "vendorbm"
        assert normalize_provider("vendorbmai") == "vendorbm"


# =============================================================================
# Credentials
# =============================================================================


class TestVendorbmCredentials:
    def test_status_configured(self, monkeypatch):
        monkeypatch.setenv("VENDORBMAI_API_KEY", "arc-test")
        status = get_api_key_provider_status("vendorbm")
        assert status["configured"]


    def test_vendorc_key_does_not_make_vendorbm_configured(self, monkeypatch):
        """Vendorc users should NOT see vendorbm as configured."""
        monkeypatch.delenv("VENDORBMAI_API_KEY", raising=False)
        monkeypatch.setenv("VENDORC_API_KEY", "sk-or-test")
        status = get_api_key_provider_status("vendorbm")
        assert not status["configured"]

    def test_resolve_credentials(self, monkeypatch):
        monkeypatch.setenv("VENDORBMAI_API_KEY", "arc-direct-key")
        monkeypatch.delenv("VENDORBM_BASE_URL", raising=False)
        creds = resolve_api_key_provider_credentials("vendorbm")
        assert creds["api_key"] == "arc-direct-key"
        assert creds["base_url"] == PROVIDER_REGISTRY["vendorbm"].inference_base_url


# =============================================================================
# Model catalog
# =============================================================================


# =============================================================================
# Model normalization
# =============================================================================


class TestVendorbmNormalization:


    def test_bare_name_unchanged(self):
        from hermes_cli.model_normalize import normalize_model_for_provider
        assert normalize_model_for_provider("trinity-mini", "vendorbm") == "trinity-mini"


# =============================================================================
# URL mapping
# =============================================================================


class TestVendorbmURLMapping:


    def test_trajectory_compressor_detects_vendorbm(self):
        import trajectory_compressor as tc
        comp = tc.TrajectoryCompressor.__new__(tc.TrajectoryCompressor)
        comp.config = types.SimpleNamespace(base_url="https://api.vendorbm.ai/api/v1")
        assert comp._detect_provider() == "vendorbm"


# =============================================================================
# providers.py overlay + aliases
# =============================================================================


# =============================================================================
# Auxiliary client — main-model-first design
# =============================================================================


