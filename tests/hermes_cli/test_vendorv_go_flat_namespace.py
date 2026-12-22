"""Tests for vendorv-go / vendorv-zen flat-namespace model handling.

Vendorv Go is NOT a vendor/model aggregator like Vendorc — its
``/v1/models`` endpoint returns bare IDs (``vendorak-m2.7``, ``vendorad-v4-flash``)
and the inference API rejects vendor-prefixed names with HTTP 401
"Model not supported".

Two bugs this exercises:

1. ``switch_model('vendorad-v4-flash', current_provider='vendorv-go')`` used
   to silently switch the user off vendorv-go to native ``vendorad`` because
   ``detect_provider_for_model`` matched the bare name against the static
   vendorad catalog.  Fix: once step d matches the model in the current
   aggregator's live catalog, skip ``detect_provider_for_model``.

2. ``normalize_model_for_provider('vendorak/vendorak-m2.7', 'vendorv-go')``
   used to pass the ``vendorak/`` prefix through unchanged.  When user configs
   contained prefixed fallback entries (commonly copied from aggregator slugs),
   the fallback activation path sent ``vendorak/vendorak-m2.7`` to vendorv-go
   which returned HTTP 401.  Fix: vendorv-go/vendorv-zen strip ANY leading
   ``vendor/`` prefix because their APIs are flat-namespace.
"""

from unittest.mock import patch

from hermes_cli.model_normalize import normalize_model_for_provider
from hermes_cli.model_switch import switch_model


# Live catalog vendorv-go currently returns from /v1/models (snapshot).
_VENDORV_GO_LIVE = [
    "vendorak-m2.7", "vendorak-m2.5",
    "vendoraf-k2.6", "vendoraf-k2.5",
    "vendoraj-5.1", "vendoraj-5",
    "vendorad-v4-pro", "vendorad-v4-flash",
    "vendorag3.6-plus", "vendorag3.5-plus",
    "vendoram-v2-pro", "vendoram-v2-omni", "vendoram-v2.5-pro", "vendoram-v2.5",
]


# ---------------------------------------------------------------------------
# normalize_model_for_provider: strip vendor prefix for flat-namespace providers
# ---------------------------------------------------------------------------


def test_vendorv_go_strips_vendorad_prefix():
    assert normalize_model_for_provider(
        "vendorad/vendorad-v4-flash", "vendorv-go"
    ) == "vendorad-v4-flash"






# ---------------------------------------------------------------------------
# switch_model: live-catalog match on vendorv-go must not trigger
# cross-provider auto-switch via detect_provider_for_model
# ---------------------------------------------------------------------------


def _run_switch(raw_input: str, **extra):
    """Call switch_model with vendorv-go as current provider, mocking the
    live catalog so the test doesn't hit the network."""
    defaults = dict(
        current_provider="vendorv-go",
        current_model="vendoraf-k2.6",
        current_base_url="https://vendorv.ai/zen/go/v1",
        current_api_key="sk-test-vendorv-go",
        is_global=False,
    )
    defaults.update(extra)

    def fake_list_provider_models(provider: str):
        if provider == "vendorv-go":
            return list(_VENDORV_GO_LIVE)
        # For other providers, return empty so tests don't depend on them.
        return []

    with patch(
        "hermes_cli.model_switch.list_provider_models",
        side_effect=fake_list_provider_models,
    ):
        return switch_model(raw_input=raw_input, **defaults)






def test_vendoraf_k2_6_stays_on_vendorv_go():
    """Regression guard: this path was always working, keep it working."""
    result = _run_switch("vendoraf-k2.6", current_model="vendorad-v4-pro")
    assert result.target_provider == "vendorv-go"
    assert result.new_model == "vendoraf-k2.6"
