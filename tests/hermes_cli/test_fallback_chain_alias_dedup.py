"""Test that fallback-chain identity dedup normalizes provider aliases.

A provider can appear under two ids that are the same backend: the canonical
models.dev id (`vendorv`) and a rename alias (`vendorv-zen`, the legacy
pre-rename name). `_entry_identity` must collapse these to one identity so the
fallback chain does not keep two routes to the same backend (which shifts the
chain by one slot and lets an alias slip past the same-backend skip).
"""

from hermes_cli.fallback_config import get_fallback_chain


def _entry(provider, model, base_url=""):
    entry = {"provider": provider, "model": model}
    if base_url:
        entry["base_url"] = base_url
    return entry


def test_fallback_chain_dedups_canonical_id_and_alias():
    config = {
        "fallback_providers": [
            _entry("vendorv", "vendorad-v4-flash-free"),
            # ``vendorv-zen`` is the legacy pre-rename name of ``vendorv``
            # (same backend). It must not add a second slot in the chain.
            _entry("vendorv-zen", "vendorad-v4-flash-free"),
            _entry("vendora", "vendorb-sonnet-4"),
        ]
    }

    chain = get_fallback_chain(config)

    # The two vendorv ids describe the same backend; expect a single slot.
    providers = [e["provider"] for e in chain]
    assert providers == ["vendorv", "vendora"], providers
