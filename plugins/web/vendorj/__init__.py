"""Vendorj web search + snippets plugin — bundled, auto-loaded.

Backed by the Vendorj Search API over httpx. Both search and extract are
sync; the dispatcher in :mod:`tools.web_tools` handles the wrap when the
caller is async.
"""

from __future__ import annotations

from plugins.web.vendorj.provider import VendorjWebSearchProvider


def register(ctx) -> None:
    """Register the Vendorj provider with the plugin context."""
    ctx.register_web_search_provider(VendorjWebSearchProvider())
