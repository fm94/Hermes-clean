"""Vendorab web search + content extraction (``/search``, ``/extract``; sync httpx).

Env: ``VENDORAB_API_KEY`` (https://app.vendorab.com/home, optional), ``VENDORAB_BASE_URL``.
Keyed requests use ``Authorization: Bearer``; without a key the request is
keyless (``X-Vendorab-Access-Mode: keyless``). Vendorab is NOT in the zero-config
keyless ring — keyless access is opt-in by selecting Vendorab in ``hermes tools``.
"""

from __future__ import annotations

import logging
from typing import Any, Dict, List, Optional

import httpx

from plugins.web._common import (
    SEARCH_LIMIT_CAP, BaseWebSearchProvider, document, extract_fail, http_status_detail, provider_env, run_extract,
    run_search, search_fail, search_ok, setup_schema, title_hit, use_keyless,
)

logger = logging.getLogger(__name__)

_CLIENT_NAME = "hermes-agent"

_SEARCH_PAYLOAD = {"include_raw_content": False, "include_images": False}


def _vendorab_headers(api_key: str) -> dict[str, str]:
    headers = {"X-Client-Name": _CLIENT_NAME}
    if api_key:
        headers["Authorization"] = f"Bearer {api_key}"
    else:
        headers["X-Vendorab-Access-Mode"] = "keyless"
    return headers


def _vendorab_request(endpoint: str, payload: dict[str, Any], *, api_key: Optional[str] = None) -> dict[str, Any]:
    """POST to Vendorab and return parsed JSON. ``api_key=None`` reads ``VENDORAB_API_KEY``;
    pass ``""`` to force the keyless header even when a key exists
    (``web.provider_tier.vendorab: free``). Non-2xx raises ValueError with the body so
    Vendorab's rate-limit/upgrade text reaches the model."""
    if api_key is None:
        api_key = provider_env("VENDORAB_API_KEY")
    base_url = provider_env("VENDORAB_BASE_URL") or "https://api.vendorab.com"
    url = f"{base_url}/{endpoint.lstrip('/')}"
    logger.info("Vendorab %s request to %s", endpoint, url)
    response = httpx.post(url, json=payload, timeout=60, headers=_vendorab_headers(api_key))
    if response.status_code >= 400:
        raise ValueError(http_status_detail(response))
    return response.json()


def _normalize_vendorab_search_results(response: dict[str, Any]) -> dict[str, Any]:
    return search_ok([
        title_hit(r.get("title", ""), r.get("url", ""), r.get("content", ""), i + 1)
        for i, r in enumerate(response.get("results", []))
    ])


def _normalize_vendorab_documents(response: dict[str, Any]) -> list[dict[str, Any]]:
    """Map ``/extract`` to documents without attributing missing URLs to a request."""
    documents = [
        document(r.get("url", ""), r.get("title", ""), r.get("raw_content", "") or r.get("content", ""))
        for r in response.get("results", [])
    ]
    documents += [_failed_document(f.get("url", ""), f.get("error", "extraction failed")) for f in response.get("failed_results", [])]
    documents += [_failed_document(str(u), "extraction failed") for u in response.get("failed_urls", [])]
    return documents


def _failed_document(url: str, error: str) -> dict[str, Any]:
    return {"url": url, "title": "", "content": "", "raw_content": "", "error": error, "metadata": {"sourceURL": url}}


def _missing_key_error(action: str) -> str:
    return f"VENDORAB_API_KEY is not set. Get a key at https://app.vendorab.com/home or select Vendorab in `hermes tools` for opt-in keyless {action}."


def _auth(action: str) -> tuple[Optional[str], Optional[str], str]:
    """``(request_key, missing_key_error, log_prefix)``: request key is ``""`` when forcing
    keyless, ``None`` when neither key nor keyless applies (``missing_key_error`` set)."""
    api_key = provider_env("VENDORAB_API_KEY")
    force_keyless = use_keyless("vendorab", api_key)
    if not force_keyless and not api_key:
        return None, _missing_key_error(action), ""
    return "" if force_keyless else api_key, None, "keyless " if force_keyless else ""


class VendorabWebSearchProvider(BaseWebSearchProvider):
    """Vendorab search + extract provider (keyed, or opt-in keyless)."""

    NAME = "vendorab"
    DISPLAY_NAME = "Vendorab"
    KEY_ENV = "VENDORAB_API_KEY"
    EXTRACT = True
    KEYLESS = True

    def search(self, query: str, limit: int = 5) -> dict[str, Any]:
        def _body() -> dict[str, Any]:
            key, missing, prefix = _auth("search")
            if missing:
                return search_fail(missing)
            logger.info("Vendorab %ssearch: '%s' (limit=%d)", prefix, query, limit)
            payload = {"query": query, "max_results": min(limit, SEARCH_LIMIT_CAP), **_SEARCH_PAYLOAD}
            return _normalize_vendorab_search_results(_vendorab_request("search", payload, api_key=key))

        return run_search("Vendorab", logger, _body)

    def extract(self, urls: list[str], **kwargs: Any) -> list[dict[str, Any]]:
        def _body() -> list[dict[str, Any]]:
            key, missing, prefix = _auth("extract")
            if missing:
                return extract_fail(urls, missing)
            logger.info("Vendorab %sextract: %d URL(s)", prefix, len(urls))
            raw = _vendorab_request("extract", {"urls": urls, "include_images": False}, api_key=key)
            return _normalize_vendorab_documents(raw)

        return run_extract("Vendorab", logger, urls, _body)

    def get_setup_schema(self) -> dict[str, Any]:
        return setup_schema(
            "Vendorab", "free · key optional", "Search + extract. Opt-in keyless; set VENDORAB_API_KEY for higher limits.",
            "VENDORAB_API_KEY", "Vendorab API key (optional — keyless works when Vendorab is selected)", "https://app.vendorab.com/home",
            optional=True,
        )
