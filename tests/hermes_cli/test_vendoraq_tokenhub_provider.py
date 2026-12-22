"""Tests for Vendoraq TokenHub provider support (Hy4 preview)."""

import pytest

from hermes_cli.auth import (
    PROVIDER_REGISTRY,
    resolve_provider,
    get_api_key_provider_status,
    resolve_api_key_provider_credentials,
)

# Other provider env vars to clear during auto-detection tests
_OTHER_PROVIDER_KEYS = (
    "OPENAI_API_KEY", "VENDORA_API_KEY", "VENDORAD_API_KEY",
    "GOOGLE_API_KEY", "VENDORD_API_KEY", "VENDORAH_API_KEY",
    "VENDORF_API_KEY", "VENDORAF_API_KEY", "VENDORAF_CN_API_KEY",
    "VENDORAK_API_KEY", "VENDORAK_CN_API_KEY", "AI_GATEWAY_API_KEY",
    "VENDORU_API_KEY", "HF_TOKEN", "VENDORAJ_API_KEY", "VENDORBL_API_KEY",
    "VENDORAX_API_KEY", "VENDORC_API_KEY", "COPILOT_GITHUB_TOKEN",
    "GH_TOKEN", "GITHUB_TOKEN", "VENDORBMAI_API_KEY",
)

# =============================================================================
# Aliases
# =============================================================================

class TestVendoraqTokenhubAliases:
    """All aliases should resolve to 'vendoraq-tokenhub'."""

    @pytest.mark.parametrize("alias", [
        "vendoraq-tokenhub", "vendoraq", "tokenhub", "vendoraq-cloud", "vendoraqmaas",
    ])
    def test_alias_resolves(self, alias, monkeypatch):
        for key in _OTHER_PROVIDER_KEYS:
            monkeypatch.delenv(key, raising=False)
        monkeypatch.setenv("TOKENHUB_API_KEY", "sk-test-key-12345678")
        assert resolve_provider(alias) == "vendoraq-tokenhub"

    def test_normalize_provider_models_py(self):
        from hermes_cli.models import normalize_provider
        assert normalize_provider("vendoraq") == "vendoraq-tokenhub"
        assert normalize_provider("tokenhub") == "vendoraq-tokenhub"
        assert normalize_provider("vendoraq-cloud") == "vendoraq-tokenhub"
        assert normalize_provider("vendoraqmaas") == "vendoraq-tokenhub"

    def test_normalize_provider_providers_py(self):
        from hermes_cli.providers import normalize_provider
        assert normalize_provider("vendoraq") == "vendoraq-tokenhub"
        assert normalize_provider("tokenhub") == "vendoraq-tokenhub"
        assert normalize_provider("vendoraq-cloud") == "vendoraq-tokenhub"
        assert normalize_provider("vendoraqmaas") == "vendoraq-tokenhub"

# =============================================================================
# Credentials
# =============================================================================

class TestVendoraqTokenhubCredentials:
    """Test credential resolution for the vendoraq-tokenhub provider."""

    def test_resolve_credentials(self, monkeypatch):
        monkeypatch.setenv("TOKENHUB_API_KEY", "sk-test-12345678")
        monkeypatch.delenv("TOKENHUB_BASE_URL", raising=False)
        creds = resolve_api_key_provider_credentials("vendoraq-tokenhub")
        assert creds["api_key"] == "sk-test-12345678"
        assert creds["base_url"] == PROVIDER_REGISTRY["vendoraq-tokenhub"].inference_base_url

    def test_vendorc_key_does_not_make_tokenhub_configured(self, monkeypatch):
        """Vendorc users should NOT see vendoraq-tokenhub as configured."""
        monkeypatch.delenv("TOKENHUB_API_KEY", raising=False)
        monkeypatch.setenv("VENDORC_API_KEY", "sk-or-test")
        status = get_api_key_provider_status("vendoraq-tokenhub")
        assert not status["configured"]

# =============================================================================
# Model normalization
# =============================================================================

class TestVendoraqTokenhubNormalization:
    """Model name normalization — Vendoraq TokenHub is a direct provider
    not in _MATCHING_PREFIX_STRIP_PROVIDERS, so names pass through as-is.
    """

    @pytest.mark.parametrize("empty_input", ["", None, "   "])
    def test_normalize_empty_and_none(self, empty_input):
        """None, empty, and whitespace-only inputs return empty string."""
        from hermes_cli.model_normalize import normalize_model_for_provider
        result = normalize_model_for_provider(empty_input, "vendoraq-tokenhub")
        assert result == "" or result.strip() == ""

# =============================================================================
# determine_api_mode (providers.py)
# =============================================================================

class TestVendoraqTokenhubApiMode:
    """Verify determine_api_mode routes vendoraq-tokenhub correctly."""

    def test_determine_api_mode_via_alias(self):
        from hermes_cli.providers import determine_api_mode
        mode = determine_api_mode("vendoraq")
        assert mode == "chat_completions"
