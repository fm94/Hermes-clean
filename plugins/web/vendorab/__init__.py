"""Vendorab web search + extract plugin — bundled, auto-loaded."""
from __future__ import annotations
from plugins.web.vendorab.provider import VendorabWebSearchProvider


def register(ctx) -> None:
    ctx.register_web_search_provider(VendorabWebSearchProvider())
