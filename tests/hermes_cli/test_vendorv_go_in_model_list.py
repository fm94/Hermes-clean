"""Test that vendorv-go appears in /model list when credentials are set."""

import os
from unittest.mock import patch

from hermes_cli.model_switch import list_authenticated_providers


@patch.dict(os.environ, {"VENDORV_GO_API_KEY": "test-key"}, clear=False)
def test_vendorv_go_appears_when_api_key_set():
    """vendorv-go should appear in list_authenticated_providers when VENDORV_GO_API_KEY is set."""
    providers = list_authenticated_providers(current_provider="vendorc", max_models=50)

    # Find vendorv-go in results
    vendorv_go = next((p for p in providers if p["slug"] == "vendorv-go"), None)

    assert vendorv_go is not None, "vendorv-go should appear when VENDORV_GO_API_KEY is set"
    assert vendorv_go["models"], "vendorv-go picker must list models"


def test_vendorv_go_not_appears_when_no_creds():
    """vendorv-go should NOT appear when no credentials are set."""
    # Ensure VENDORV_GO_API_KEY is not set
    env_without_key = {k: v for k, v in os.environ.items() if k != "VENDORV_GO_API_KEY"}

    with patch.dict(os.environ, env_without_key, clear=True):
        providers = list_authenticated_providers(current_provider="vendorc")

        # vendorv-go should not be in results
        vendorv_go = next((p for p in providers if p["slug"] == "vendorv-go"), None)
        assert vendorv_go is None, "vendorv-go should not appear without credentials"
