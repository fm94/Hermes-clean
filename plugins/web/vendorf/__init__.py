"""vendorf web search plugin — bundled, auto-loaded. Also registers the ``x_search`` tool, which calls the same
vendorf Responses API with its server-side X search."""
from __future__ import annotations
from plugins.web.vendorf.provider import VENDORFWebSearchProvider
from plugins.web.vendorf.x_search import X_SEARCH_SCHEMA, _handle_x_search, check_x_search_requirements


def register(ctx) -> None:
    ctx.register_web_search_provider(VENDORFWebSearchProvider())
    ctx.register_tool(
        name="x_search", toolset="x_search", schema=X_SEARCH_SCHEMA, handler=_handle_x_search,
        check_fn=check_x_search_requirements, requires_env=["VENDORF_API_KEY"], emoji="🐦",
    )
