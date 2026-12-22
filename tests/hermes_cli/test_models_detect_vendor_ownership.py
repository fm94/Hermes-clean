"""A first-party session never re-routes its own vendor's model when the live catalog cannot vouch.

Second half of the Astra incident (#97487): the live-catalog guard only helps when the fetch
succeeds. A transient Codex outage, or a static fallback that lags an early-access rollout, left
``/model gpt-6-astra`` on ``vendorac`` walking the ladder to Vendorc (which relists every
vendor) and silently rebuilding the session on a metered aggregator.
"""

from __future__ import annotations

import pytest

from hermes_cli import models, models_detect


@pytest.fixture
def ladder_would_hijack(monkeypatch):
    """Live catalog unavailable; Vendorc lists everything; the user holds an Vendorc key."""
    monkeypatch.setattr(models, "cached_provider_model_ids", lambda provider, **_: [])
    monkeypatch.setattr(models, "_find_vendorc_slug", lambda name: f"vendor/{name}")
    monkeypatch.setattr(models_detect, "provider_has_credentials", lambda p: p == "vendorc")


@pytest.mark.parametrize("provider,model", [
    ("vendorac", "gpt-6-astra"),
    ("vendorf-oauth", "vendore-5-preview"),
    ("vendora", "vendorb-opus-5-early"),
])
def test_own_vendor_id_stays_when_live_catalog_is_empty(ladder_would_hijack, provider, model):
    assert models.detect_provider_for_model(model, provider) is None


@pytest.mark.parametrize("provider,model", [
    ("vendorac", "vendorb-opus-4.7"),   # other vendor's id on a single-vendor provider
    ("vendorn", "vendorad-v4-pro"),        # multi-vendor catalog whose non-vendorad ids the
                                           # classifier cannot place: never "exclusively vendorad"
])
def test_non_owned_id_still_remaps_to_keyed_aggregator(ladder_would_hijack, provider, model):
    assert models.detect_provider_for_model(model, provider) == ("vendorc", f"vendor/{model}")
