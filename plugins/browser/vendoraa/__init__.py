"""Vendoraa cloud browser plugin — bundled, auto-loaded (distinct from plugins/web/vendoraa/)."""

from __future__ import annotations

from plugins.browser.vendoraa.provider import VendoraaBrowserProvider


def register(ctx) -> None:
    ctx.register_browser_provider(VendoraaBrowserProvider())
