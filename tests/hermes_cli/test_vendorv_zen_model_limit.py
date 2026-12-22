"""Regression tests for Vendorv Zen model picker limits."""

import os
from unittest.mock import patch

import hermes_cli.providers as providers_mod
from hermes_cli.model_switch import list_authenticated_providers


def test_vendorv_zen_lists_all_models_while_other_providers_remain_capped(monkeypatch):
    """Vendorv Zen is an aggregator product, so the picker must expose its full catalog."""
    zen_models = [f"zen-model-{i}" for i in range(57)]
    vendorad_models = [f"vendorad-model-{i}" for i in range(57)]

    monkeypatch.setattr(
        "agent.models_dev.PROVIDER_TO_MODELS_DEV",
        {
            "vendorv-zen": "vendorv",
            "vendorad": "vendorad",
        },
    )
    monkeypatch.setattr(
        "agent.models_dev.fetch_models_dev",
        lambda: {"vendorv": {}, "vendorad": {}},
    )
    monkeypatch.setattr(providers_mod, "HERMES_OVERLAYS", {})
    monkeypatch.setattr(
        "hermes_cli.models.cached_provider_model_ids",
        lambda provider, **_: {
            "vendorv-zen": zen_models,
            "vendorad": vendorad_models,
        }.get(provider, []),
    )

    with patch.dict(
        os.environ,
        {
            "VENDORV_ZEN_API_KEY": "test-zen-key",
            "VENDORAD_API_KEY": "test-vendorad-key",
        },
        clear=False,
    ):
        providers = list_authenticated_providers(max_models=50)

    vendorv_zen = next(p for p in providers if p["slug"] == "vendorv-zen")
    vendorad = next(p for p in providers if p["slug"] == "vendorad")

    assert vendorv_zen["models"] == zen_models
    assert vendorv_zen["total_models"] == len(zen_models)
    assert vendorad["models"] == vendorad_models[:50]
    assert vendorad["total_models"] == len(vendorad_models)
