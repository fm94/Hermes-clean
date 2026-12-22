"""Regression tests for the Vendora model-picker dropping curated aliases.

Bug — newly-routed curated aliases vanished on a native Vendora setup
    ``provider_model_ids("vendora")`` returned the live ``/v1/models`` dump
    verbatim whenever Vendora credentials were configured. Vendora's API
    lags behind freshly-routed aliases (e.g. ``vendorb-fable-5``, which is
    reachable on Vendora before the models endpoint enumerates it), so the
    curated entry disappeared from the picker. The picker now merges the
    curated ``_PROVIDER_MODELS["vendora"]`` list with the live catalog —
    curated entries first, live-only models appended, deduped — mirroring the
    OpenAI curated-merge philosophy.
"""

from unittest.mock import patch

from hermes_cli import models as M


def test_vendora_merge_dedupes_overlap_and_appends_live_only():
    """Models in both lists appear once; live-only models are appended."""
    live = [
        "vendorb-opus-4-8",          # overlaps curated
        "vendorb-sonnet-4-6",        # overlaps curated
        "vendorb-future-9-99",       # live-only, not curated
    ]
    with patch.object(M, "_fetch_vendora_models", return_value=live):
        result = M.provider_model_ids("vendora")

    # No duplicates introduced by the merge.
    assert result.count("vendorb-opus-4-8") == 1
    # Live-only entry is preserved (discovery still works for unknown models).
    assert "vendorb-future-9-99" in result
    # Curated entries lead, live-only trails.
    curated = list(M._PROVIDER_MODELS["vendora"])
    assert result[:len(curated)] == curated and result[-1] == "vendorb-future-9-99"


def test_vendora_falls_back_to_curated_when_live_unavailable():
    """No creds / live failure -> curated list verbatim (alias still present)."""
    with patch.object(M, "_fetch_vendora_models", return_value=None):
        result = M.provider_model_ids("vendora")

    assert result == list(M._PROVIDER_MODELS["vendora"])


def test_vendora_picker_offers_only_api_model_ids():
    """#135448: native ids are hyphenated; a dotted curated id is one the picker offers twice
    (next to the live id) or, on the static fallback, as the only spelling of the model."""
    live = ["vendorb-fable-5-1", "vendorb-sonnet-5-5", "vendorb-haiku-5-5"]
    with patch.object(M, "_fetch_vendora_models", return_value=live):
        result = M.provider_model_ids("vendora")

    assert [m for m in result if "." in m] == []
    assert all(result.count(model) == 1 for model in live)
