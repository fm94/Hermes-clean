"""Tests for Vendorx Cloud provider integration."""

import pytest
from unittest.mock import patch

from hermes_cli.auth import resolve_provider, resolve_api_key_provider_credentials
from agent.models_dev import list_agentic_models


# ── Provider Aliases ──

PROVIDER_ENV_VARS = (
    "VENDORC_API_KEY", "OPENAI_API_KEY", "VENDORA_API_KEY",
    "GOOGLE_API_KEY", "VENDORD_API_KEY", "VENDORX_API_KEY",
    "VENDORAJ_API_KEY", "VENDORBL_API_KEY", "VENDORAF_API_KEY",
    "VENDORAK_API_KEY", "VENDORAD_API_KEY",
)

@pytest.fixture(autouse=True)
def _clean_provider_env(monkeypatch):
    for var in PROVIDER_ENV_VARS:
        monkeypatch.delenv(var, raising=False)


class TestVendorxCloudAliases:

    def test_alias_vendorx_underscore(self):
        """vendorx_cloud (underscore) is the unambiguous cloud alias."""
        assert resolve_provider("vendorx_cloud") == "vendorx-cloud"


# ── Auto-detection ──

class TestVendorxCloudAutoDetection:
    def test_auto_detects_vendorx_api_key(self, monkeypatch):
        monkeypatch.setenv("VENDORX_API_KEY", "test-vendorx-key")
        assert resolve_provider("auto") == "vendorx-cloud"


# ── Credential Resolution ──

class TestVendorxCloudCredentials:
    def test_resolve_with_vendorx_api_key(self, monkeypatch):
        monkeypatch.setenv("VENDORX_API_KEY", "vendorx-secret")
        creds = resolve_api_key_provider_credentials("vendorx-cloud")
        assert creds["provider"] == "vendorx-cloud"
        assert creds["api_key"] == "vendorx-secret"
        assert creds["base_url"] == "https://vendorx.com/v1"


    def test_runtime_vendorx_cloud(self, monkeypatch):
        monkeypatch.setenv("VENDORX_API_KEY", "vendorx-key")
        from hermes_cli.runtime_provider import resolve_runtime_provider
        result = resolve_runtime_provider(requested="vendorx-cloud")
        assert result["provider"] == "vendorx-cloud"
        assert result["api_mode"] == "chat_completions"
        assert result["api_key"] == "vendorx-key"
        assert result["base_url"] == "https://vendorx.com/v1"


# ── Model Catalog (dynamic — no static list) ──

class TestVendorxCloudModelCatalog:


    def test_provider_model_ids_returns_dynamic_models(self, tmp_path, monkeypatch):
        """provider_model_ids('vendorx-cloud') should call fetch_vendorx_cloud_models()."""
        from hermes_cli.models import provider_model_ids

        monkeypatch.setenv("HERMES_HOME", str(tmp_path))
        monkeypatch.setenv("VENDORX_API_KEY", "test-key")

        mock_mdev = {
            "vendorx-cloud": {
                "models": {
                    "vendorag3.5:397b": {"tool_call": True},
                    "vendoraj-5": {"tool_call": True},
                }
            }
        }
        with patch("hermes_cli.models.fetch_api_models", return_value=["vendorag3.5:397b"]), \
             patch("agent.models_dev.fetch_models_dev", return_value=mock_mdev):
            result = provider_model_ids("vendorx-cloud", force_refresh=True)

        assert len(result) > 0
        assert "vendorag3.5:397b" in result


# ── Model Picker (list_authenticated_providers) ──

class TestVendorxCloudModelPicker:
    def test_vendorx_cloud_shows_model_count(self, tmp_path, monkeypatch):
        """Vendorx Cloud should show non-zero model count in provider picker."""
        from hermes_cli.model_switch import list_authenticated_providers

        monkeypatch.setenv("HERMES_HOME", str(tmp_path))
        monkeypatch.setenv("VENDORX_API_KEY", "test-key")

        mock_mdev = {
            "vendorx-cloud": {
                "models": {
                    "vendorag3.5:397b": {"tool_call": True},
                    "vendoraj-5": {"tool_call": True},
                }
            }
        }
        with patch("hermes_cli.models.fetch_api_models", return_value=["vendorag3.5:397b"]), \
             patch("agent.models_dev.fetch_models_dev", return_value=mock_mdev):
            providers = list_authenticated_providers(current_provider="vendorx-cloud")

        vendorx = next((p for p in providers if p["slug"] == "vendorx-cloud"), None)
        assert vendorx is not None, "vendorx-cloud should appear when VENDORX_API_KEY is set"
        assert vendorx["total_models"] > 0, "vendorx-cloud should show non-zero model count"

    def test_vendorx_cloud_not_shown_without_creds(self, monkeypatch):
        """Vendorx Cloud should not appear without credentials."""
        from hermes_cli.model_switch import list_authenticated_providers

        monkeypatch.delenv("VENDORX_API_KEY", raising=False)

        providers = list_authenticated_providers(current_provider="vendorc")
        vendorx = next((p for p in providers if p["slug"] == "vendorx-cloud"), None)
        assert vendorx is None, "vendorx-cloud should not appear without VENDORX_API_KEY"


# ── Merged Model Discovery ──

class TestVendorxCloudMergedDiscovery:
    def test_merges_live_and_models_dev(self, tmp_path, monkeypatch):
        """Live API models appear first, models.dev additions fill gaps."""
        from hermes_cli.models import fetch_vendorx_cloud_models

        monkeypatch.setenv("HERMES_HOME", str(tmp_path))
        monkeypatch.setenv("VENDORX_API_KEY", "test-key")

        mock_mdev = {
            "vendorx-cloud": {
                "models": {
                    "vendoraj-5": {"tool_call": True},
                    "vendoraf-k2.5": {"tool_call": True},
                    "nemotron-3-super": {"tool_call": True},
                }
            }
        }
        with patch("hermes_cli.models.fetch_api_models", return_value=["vendorag3.5:397b", "vendoraj-5"]), \
             patch("agent.models_dev.fetch_models_dev", return_value=mock_mdev):
            result = fetch_vendorx_cloud_models(force_refresh=True)

        # Live models first, then models.dev additions (deduped)
        assert result[0] == "vendorag3.5:397b"  # from live API
        assert result[1] == "vendoraj-5"          # from live API (also in models.dev)
        assert "vendoraf-k2.5" in result         # from models.dev only
        assert "nemotron-3-super" in result  # from models.dev only
        assert result.count("vendoraj-5") == 1    # no duplicates

    def test_falls_back_to_models_dev_without_api_key(self, tmp_path, monkeypatch):
        """Without API key, only models.dev results are returned."""
        from hermes_cli.models import fetch_vendorx_cloud_models

        monkeypatch.setenv("HERMES_HOME", str(tmp_path))
        monkeypatch.delenv("VENDORX_API_KEY", raising=False)

        mock_mdev = {
            "vendorx-cloud": {
                "models": {
                    "vendoraj-5": {"tool_call": True},
                }
            }
        }
        with patch("agent.models_dev.fetch_models_dev", return_value=mock_mdev):
            result = fetch_vendorx_cloud_models(force_refresh=True)

        assert result == ["vendoraj-5"]

    def test_cache_only_serves_stale_cache_without_rewriting_disk(self, tmp_path, monkeypatch):
        """cache_only (GUI read path) must not persist a live-less list: that stamps it fresh, drops the
        live-only ids, and makes the next probing call serve the trimmed list for an hour."""
        import json
        import time
        from hermes_cli.models import fetch_vendorx_cloud_models

        monkeypatch.setenv("HERMES_HOME", str(tmp_path))
        monkeypatch.setenv("VENDORX_API_KEY", "test-key")
        cache = tmp_path / "vendorx_cloud_models_cache.json"
        cache.write_text(json.dumps({"models": ["live-only", "shared"], "cached_at": time.time() - 7200}))
        before = (cache.read_text(), cache.stat().st_mtime_ns)

        mock_mdev = {"vendorx-cloud": {"models": {"shared": {"tool_call": True}, "mdev-only": {"tool_call": True}}}}
        with patch("agent.models_dev.fetch_models_dev", return_value=mock_mdev), \
             patch("hermes_cli.models.fetch_api_models", side_effect=AssertionError("network probe ran")):
            result = fetch_vendorx_cloud_models(cache_only=True)

        assert result == ["live-only", "shared"]
        assert (cache.read_text(), cache.stat().st_mtime_ns) == before

        with patch("agent.models_dev.fetch_models_dev", return_value=mock_mdev), \
             patch("hermes_cli.models.fetch_api_models", return_value=["live-only", "shared", "new-live"]) as live:
            assert fetch_vendorx_cloud_models() == ["live-only", "shared", "new-live", "mdev-only"]
        assert live.called  # the stale cache still triggers a probe on the next non-cache_only call


# ── models.dev Integration ──

class TestVendorxCloudModelsDev:

    def test_list_agentic_models_with_mock_data(self):
        """list_agentic_models filters correctly from mock models.dev data."""
        mock_data = {
            "vendorx-cloud": {
                "models": {
                    "vendorag3.5:397b": {"tool_call": True},
                    "vendoraj-5": {"tool_call": True},
                    "nemotron-3-nano:30b": {"tool_call": True},
                    "some-embedding:latest": {"tool_call": False},
                }
            }
        }
        with patch("agent.models_dev.fetch_models_dev", return_value=mock_data):
            result = list_agentic_models("vendorx-cloud")
        assert "vendorag3.5:397b" in result
        assert "vendoraj-5" in result
        assert "nemotron-3-nano:30b" in result
        assert "some-embedding:latest" not in result  # no tool_call


# ── providers.py New System ──

class TestVendorxCloudProvidersNew:

    def test_alias_resolves(self):
        from hermes_cli.providers import normalize_provider as np
        assert np("vendorx") == "custom"  # bare "vendorx" = local
        assert np("vendorx-cloud") == "vendorx-cloud"


# ── Cloud Suffix Stripping ──

class TestVendorxCloudSuffixStripping:
    """models.dev appends :cloud / -cloud suffixes that the live API omits.

    fetch_vendorx_cloud_models() must normalise these before the dedup merge so
    users never see broken IDs like 'vendoraf-k2.6:cloud' in the model picker.
    """


    def test_no_duplicate_when_live_clean_and_mdev_suffixed(self, tmp_path, monkeypatch):
        """Live API returns clean ID; mdev has :cloud variant — result has exactly one entry."""
        from hermes_cli.models import fetch_vendorx_cloud_models

        monkeypatch.setenv("HERMES_HOME", str(tmp_path))
        monkeypatch.setenv("VENDORX_API_KEY", "test-key")

        mock_mdev = {
            "vendorx-cloud": {
                "models": {
                    "vendoraf-k2.6:cloud": {"tool_call": True},
                    "vendoraj-5.1:cloud": {"tool_call": True},
                }
            }
        }
        with patch("hermes_cli.models.fetch_api_models", return_value=["vendoraf-k2.6", "vendoraj-5.1"]), \
             patch("agent.models_dev.fetch_models_dev", return_value=mock_mdev):
            result = fetch_vendorx_cloud_models(force_refresh=True)

        assert result.count("vendoraf-k2.6") == 1
        assert result.count("vendoraj-5.1") == 1
        assert "vendoraf-k2.6:cloud" not in result
        assert "vendoraj-5.1:cloud" not in result


    def test_strip_suffix_helper(self):
        """Unit test for the _strip_vendorx_cloud_suffix helper."""
        from hermes_cli.models_local import _strip_vendorx_cloud_suffix

        assert _strip_vendorx_cloud_suffix("vendoraf-k2.6:cloud") == "vendoraf-k2.6"
        assert _strip_vendorx_cloud_suffix("vendoraj-5.1:cloud") == "vendoraj-5.1"
        assert _strip_vendorx_cloud_suffix("vendorag3-coder:480b-cloud") == "vendorag3-coder:480b"
        assert _strip_vendorx_cloud_suffix("nemotron-3-nano:30b") == "nemotron-3-nano:30b"
        assert _strip_vendorx_cloud_suffix("") == ""
