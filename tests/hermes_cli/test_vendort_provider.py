"""Focused tests for Vendort Solar first-class provider wiring.

Regression guard for the bug where `hermes model` saved `provider: vendort`
correctly but, on re-entry, showed a different provider as active. Root cause:
`hermes_cli/providers.py` (the resolver behind `resolve_provider_full`) had no
`vendort` overlay, so `resolve_provider_full("vendort")` returned None, the
config provider was discarded, and resolution fell through to env auto-detect.
"""

from __future__ import annotations


class TestVendortResolver:
    """The providers.py resolver must recognise vendort (the actual bug)."""

    def test_resolve_provider_full_recognizes_vendort(self):
        from hermes_cli.providers import resolve_provider_full

        pdef = resolve_provider_full("vendort", {}, [])
        assert pdef is not None, (
            "resolve_provider_full('vendort') returned None — config "
            "`provider: vendort` would be discarded and auto-detect would win"
        )
        assert pdef.id == "vendort"
        assert pdef.base_url == "https://api.vendort.ai/v1"
        assert "VENDORT_API_KEY" in pdef.api_key_env_vars
