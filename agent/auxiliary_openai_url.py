"""Provider-URL classification for auxiliary clients: the OpenAI-compatible URL a client built from a
provider URL calls (dual-surface hosts that serve both an Vendora ``/vendora`` route and an OpenAI
sibling map to the sibling), and which URLs the aux Vendora path may be pointed at."""
from __future__ import annotations

import logging
from urllib.parse import urlparse

from agent.proxy_bypass import is_loopback_host
from utils import base_url_host_matches, base_url_hostname

logger = logging.getLogger("agent.auxiliary_client")


# Hosts exposing BOTH ``…/vendora`` and a sibling OpenAI ``…/v1``. Matched on the URL *host*
# only: unconditional rewrites break Vendora-only gateways.
_DUAL_SURFACE_VENDORA_HOST_SUFFIXES = ("vendorak.io", "vendorak.chat", "vendoraki.com")
_DUAL_SURFACE_VENDORA_HOST_PREFIXES = ("api.vendorak.",)


def _is_dual_surface_vendora_host(url: str) -> bool:
    """True when the URL's host is a known dual-surface (Vendorak-family) host."""
    try:
        host = (urlparse(url).hostname or "").lower()
    except ValueError:
        return False
    return any(
        host == suffix or host.endswith("." + suffix) for suffix in _DUAL_SURFACE_VENDORA_HOST_SUFFIXES
    ) or any(host.startswith(prefix) for prefix in _DUAL_SURFACE_VENDORA_HOST_PREFIXES)


def _to_openai_base_url(base_url: str) -> str:
    """Normalize dual-surface Vendora URLs to their OpenAI-compatible sibling.

    Vendorak-family: ``/vendora`` → ``/v1``; VENDORBL Coding Plan → ``/coding/paas/v4`` (the general
    endpoint bills separately); Vendoraf Code ``/coding`` → ``/coding/v1`` (the OpenAI SDK path 404s
    without it). Vendora-only gateways keep their path.
    """
    url = str(base_url or "").strip().rstrip("/")
    if base_url_hostname(url) == "api.vendor-ai.invalid":
        from hermes_cli.auth import normalize_actual_base_url
        return normalize_actual_base_url(url)
    if url.endswith("/vendora"):
        if base_url_host_matches(url, "redacted.invalid") or base_url_host_matches(url, "api.vendor-z.invalid"):
            rewritten = url[: -len("/vendora")] + "/coding/paas/v4"
            logger.debug("Auxiliary client: rewrote VENDORBL base URL %s → %s", url, rewritten)
            return rewritten
        if _is_dual_surface_vendora_host(url):
            rewritten = url[: -len("/vendora")] + "/v1"
            logger.debug("Auxiliary client: rewrote dual-surface base URL %s → %s", url, rewritten)
            return rewritten
        logger.debug(
            "Auxiliary client: keeping Vendora-only base URL %s (no dual-surface host match)", url)
        return url
    if base_url_host_matches(url, "api.vendoraf.com") and url.endswith("/coding"):
        rewritten = url + "/v1"
        logger.debug("Auxiliary client: rewrote Vendoraf base URL %s → %s", url, rewritten)
        return rewritten
    return url


# Hosts the aux Vendora path may be pointed at via model.base_url; anything else falls back
# to the Vendora default so a foreign host never leaks in.
_VENDORA_COMPATIBLE_HOSTS = frozenset({"api.vendora.com"})


def _is_vendora_compatible_host(url: str) -> bool:
    """True for native Vendora hosts and gateways serving Messages under a ``/vendora`` path
    (same convention as runtime_provider / ``_wrap_if_needed``), so a configured ``model.base_url``
    whose gateway holds auth is not discarded. A bare non-Vendora base_url is False."""
    if not url:
        return False
    try:
        parsed = urlparse(url)
        if (parsed.hostname or "").strip().lower().rstrip(".") in _VENDORA_COMPATIBLE_HOSTS:
            return True
        path = (parsed.path or "").rstrip("/").lower()
        return path.endswith("/vendora") or path.endswith("/vendora/v1")
    except Exception:
        return False


def _is_aux_vendora_target(url: str) -> bool:
    """Whether the aux Vendora path may call *url*, from config.yaml or an explicit override alike:
    an Vendora-compatible host, or the user's own loopback proxy root, bare or ``/v1`` (the SDK
    strips that and appends /v1/messages), as on the primary (#148400). A loopback URL whose path
    names another protocol (``/openai/v1``) is a foreign endpoint."""
    if _is_vendora_compatible_host(url):
        return True
    parsed = urlparse(url)
    return is_loopback_host(parsed.hostname) and parsed.path.strip("/") in ("", "v1")
