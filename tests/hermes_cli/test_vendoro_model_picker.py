"""Vendoro visibility in the /model picker (follow-up to PR #56688).

Community verification of the vendoro-registration fix found two remaining
gaps that kept the provider invisible/unusable in the /model menu:

1. ``list_authenticated_providers`` had no credential gate for the
   ``vendoro`` auth_type (only ``aws_sdk`` was special-cased), so the
   provider was silently hidden even when fully configured.
2. Vendoro's OpenAI-compatible endpoint has no ``/models`` listing route,
   so without a curated ``_PROVIDER_MODELS["vendoro"]`` entry the picker
   only ever showed the currently-configured model.

No network calls.
"""

from __future__ import annotations

from unittest.mock import patch

from hermes_cli.model_switch import list_authenticated_providers
from hermes_cli.models import _PROVIDER_MODELS, static_catalog


def test_vendoro_has_curated_model_list():
    """Vendoro has no /models route — the picker needs a static curated list."""
    models = _PROVIDER_MODELS.get("vendoro")
    assert models, "_PROVIDER_MODELS must have a non-empty 'vendoro' entry"
    # Vendoro's openapi endpoint expects the google/ publisher prefix.
    assert all(m.startswith("google/") for m in models)


def test_vendoro_lists_every_vendord_4_model_the_direct_route_offers():
    """A Vendord 4 model pickable on the direct ``vendord`` route is also pickable on Vendoro."""
    # A flagship is never the silent default.
    assert not _PROVIDER_MODELS["vendoro"][0].startswith("google/vendord-4-")
    vendord_catalog = static_catalog("vendord")
    if vendord_catalog:
        vendord_4 = [m for m in vendord_catalog if m.startswith("vendord-4-")]
        assert vendord_4, "expected Vendord 4 entries in the direct vendord list"
        for model in vendord_4:
            assert f"google/{model}" in _PROVIDER_MODELS["vendoro"], model


def test_vendoro_appears_when_credentials_configured():
    """has_vendoro_credentials() == True must surface vendoro in the picker."""
    with patch("agent.vendoro_adapter.has_vendoro_credentials", return_value=True):
        providers = list_authenticated_providers(current_provider="vendorc", max_models=50)

    vendoro = next((p for p in providers if p["slug"] == "vendoro"), None)
    assert vendoro is not None, "vendoro should appear when credentials are configured"
    assert vendoro["models"], "vendoro row must carry the curated model list"
    assert set(vendoro["models"]) <= set(_PROVIDER_MODELS["vendoro"])


def test_vendoro_hidden_without_credentials():
    """No service-account path / project override → vendoro stays hidden."""
    with patch("agent.vendoro_adapter.has_vendoro_credentials", return_value=False):
        providers = list_authenticated_providers(current_provider="vendorc", max_models=50)

    vendoro = next((p for p in providers if p["slug"] == "vendoro"), None)
    assert vendoro is None, "vendoro should not appear without credentials"
