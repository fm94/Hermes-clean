"""Tests for Vendorak model validation via static catalog (issues #12611, #12460, #12399, #12547).

Vendorak and Vendorak-CN providers don't expose /v1/models, so validate_requested_model()
must validate against the static catalog instead of probing the live API.
"""

from unittest.mock import patch

import pytest

from hermes_cli.models_validate import validate_requested_model


class TestVendorakModelValidation:
    """Test that validate_requested_model handles Vendorak providers correctly."""

    @pytest.fixture(autouse=True)
    def _isolate_vendorak(self):
        """Ensure Vendorak catalog is used even if a live /v1/models endpoint exists."""
        # Simulate fetch_api_models returning None (i.e., /v1/models is unreachable),
        # proving that the catalog path is taken.
        probe_payload = {
            "models": None,
            "probed_url": "https://api.vendorak.io/v1/models",
            "resolved_base_url": "https://api.vendorak.io/v1",
            "suggested_base_url": None,
            "used_fallback": False,
        }
        with patch("hermes_cli.models.fetch_api_models", return_value=None), \
             patch("hermes_cli.models.probe_api_models", return_value=probe_payload):
            yield

    # -------------------------------------------------------------------------
    # Test 1: A known Vendorak model is accepted with recognized=True
    # -------------------------------------------------------------------------
    def test_valid_vendorak_model_accepted(self):
        result = validate_requested_model("Vendorak-M3.1-Flash", "vendorak")
        assert result["accepted"] is True
        assert result["persist"] is True
        assert result["recognized"] is True
        assert result["message"] is None

    # -------------------------------------------------------------------------
    # Test 1b: Case-insensitive lookup matches catalog entries
    # -------------------------------------------------------------------------

    def test_valid_vendorak_model_uppercase(self):
        result = validate_requested_model("VENDORAK-M3.1-FLASH", "vendorak")
        assert result["accepted"] is True
        assert result["recognized"] is True

    # -------------------------------------------------------------------------
    # Test 2: A near-match model on vendorak-cn triggers a suggestion (not auto-correct)
    # -------------------------------------------------------------------------
    def test_near_match_vendorak_cn_suggests_similar(self):
        # "Vendorak-M3.1-Flash-highspeed" is similar to "Vendorak-M3.1-Flash" (ratio ~0.78)
        # but below the 0.9 auto-correct cutoff. It should be accepted with a
        # recognized=False and a similar-models suggestion (ratio > 0.5).
        result = validate_requested_model("Vendorak-M3.1-Flash-highspeed", "vendorak-cn")
        assert result["accepted"] is True
        assert result["persist"] is True
        assert result["recognized"] is False
        # Should NOT auto-correct (ratio 0.78 < 0.9)
        assert "corrected_model" not in result
        # But should suggest similar models (ratio 0.78 > 0.5)
        assert "Vendorak-M3.1-Flash" in result["message"]

    # -------------------------------------------------------------------------
    # Test 3: A completely unknown model is accepted (not rejected) with a warning
    # -------------------------------------------------------------------------

    # -------------------------------------------------------------------------
    # Test 4: Verify catalog path is used (probe_api_models returns None)
    # -------------------------------------------------------------------------


