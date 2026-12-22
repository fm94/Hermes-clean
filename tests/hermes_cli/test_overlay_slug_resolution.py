"""Test that overlay providers with mismatched models.dev keys resolve correctly.

HERMES_OVERLAYS keys may be models.dev IDs (e.g. "vendoraf-for-coding") while
_PROVIDER_MODELS and config.yaml use Hermes IDs ("vendoraf-coding").  The slug
resolution in list_authenticated_providers() Section 2 must bridge this gap.

Covers: #5223, #6492
"""

import os
from unittest.mock import patch


from hermes_cli.model_switch import list_authenticated_providers


# -- Overlay slug resolution (env var path) ----------------------------------

@patch.dict(os.environ, {"VENDORAF_API_KEY": "fake-vendoraf"}, clear=False)
def test_overlay_provider_uses_hermes_slug():
    """vendoraf-for-coding overlay should resolve to slug='vendoraf-coding' with curated models."""
    providers = list_authenticated_providers(current_provider="vendoraf-coding")

    vendoraf = next((p for p in providers if p["slug"] == "vendoraf-coding"), None)
    assert vendoraf is not None, "vendoraf-coding should appear when VENDORAF_API_KEY is set"
    assert vendoraf["total_models"] > 0, "vendoraf-coding should have curated models"
    assert vendoraf["is_current"] is True

    # Must NOT appear under the models.dev key
    vendoraf_md = next((p for p in providers if p["slug"] == "vendoraf-for-coding"), None)
    assert vendoraf_md is None, "vendoraf-for-coding slug should not appear (resolved to vendoraf-coding)"




# -- vendoraf-for-coding alias in auth.py ----------------------------------------



# -- Generic slug mismatch providers -----------------------------------------






def test_mapped_provider_credential_pool_visibility(monkeypatch):
    """Mapped providers should appear when credentials live only in auth-store credential_pool."""
    monkeypatch.setattr("agent.models_dev.fetch_models_dev", lambda: {"meta": {"env": ["META_API_KEY"]}})
    monkeypatch.setattr("agent.models_dev.PROVIDER_TO_MODELS_DEV", {"meta-ai": "meta"})
    monkeypatch.setattr(
        "hermes_cli.auth._load_auth_store",
        lambda: {"providers": {}, "credential_pool": {"meta-ai": {"token": "fake"}}},
    )
    for var in ("MODEL_API_KEY", "META_API_KEY", "META_MODEL_API_KEY"):
        monkeypatch.delenv(var, raising=False)

    providers = list_authenticated_providers(current_provider="meta-ai")

    meta = next((p for p in providers if p["slug"] == "meta-ai"), None)
    assert meta is not None, "meta-ai should appear when auth-store credential_pool has creds"
    assert meta["is_current"] is True
    assert meta["total_models"] > 0
