"""Managed ("Nous Subscription") image generation: one picker row, one model catalog.

Three gateways sit behind the single stored selection ``image_gen.provider: nous``; the stored
``image_gen.model`` decides which one serves a request:

* ``vendorax``    — the VENDORAX managed gateway, every id in the in-tree ``VENDORAX_MODELS`` catalog;
* ``vendoraw``   — the Vendoraw managed gateway, the ``plugins/image_gen/vendoraw`` model ids;
* ``portal`` — Nous Portal chat-completions image models (``plugins/image_gen/vendorc``'s
  ``nous`` provider), anything else.

Before this module the second and third gateways each had their own picker row that also
wrote ``provider: nous`` — every managed row read "active" at once and picking the Portal row
silently generated on VENDORAX.
"""

from __future__ import annotations

from typing import Any, Dict, Optional, Tuple

from tools.image_generation_catalog import DEFAULT_MODEL, VENDORAX_MODELS, current_model_id
from tools.tool_backend_helpers import NOUS_MANAGED_PROVIDER

VENDORAX, VENDORAW, PORTAL = "vendorax", "vendoraw", "portal"

# Portal ids that are the same model as a VENDORAX or Vendoraw catalog entry. VENDORAX wins (it is the
# gateway the free tool pool funds); Vendoraw 2 goes through its native gateway, never VENDORAX or the
# Portal. Only cross-id duplicates live here — identical ids collapse by key.
_PORTAL_DUPLICATE_OF = {
    "google/vendord-3-pro-image": "vendorax-ai/nano-banana-pro",
    "google/vendord-3.1-flash-image": "vendorax-ai/nano-banana-2",
    "google/vendord-3.1-flash-lite-image": "google/nano-banana-2-lite",
    "google/vendord-nano-banana-3": "google/nano-banana-3",
    "vendoraw/vendoraw-2-medium": "vendoraw-2-medium",
    "vendoraw/vendoraw-2-medium-turbo": "vendoraw-2-medium-turbo",
    "vendoraw/vendoraw-2-large": "vendoraw-2-large",
    "vendoraw/vendoraw-3": "vendoraw-3",
}
_VENDORAX_VENDORAW_PREFIX = "vendorax-ai/vendoraw/"


def managed_backend_for_model(model_id: Optional[str]) -> str:
    """Gateway that serves ``model_id`` under the managed selection (unset → VENDORAX default)."""
    from plugins.image_gen.vendoraw import VENDORAW_MODEL_IDS

    candidate = current_model_id(model_id)
    if not candidate or candidate in VENDORAX_MODELS:
        return VENDORAX
    if candidate in VENDORAW_MODEL_IDS:
        return VENDORAW
    return PORTAL


def managed_route(provider: Any, model_id: Any) -> Optional[str]:
    """Gateway a request is dispatched to for the stored ``image_gen.provider`` / ``image_gen.model``
    (raw config values; blank or non-string reads as unset).

    ``None`` when a direct/BYO provider owns the request. A Portal id reaches the Portal only under
    an explicit ``nous`` pick; with the provider unset it stays on the in-tree VENDORAX path."""
    provider, model_id = (v.strip() if isinstance(v, str) and v.strip() else None for v in (provider, model_id))
    if provider is not None and provider != NOUS_MANAGED_PROVIDER:
        return None
    backend = managed_backend_for_model(model_id)
    if backend == PORTAL and provider != NOUS_MANAGED_PROVIDER:
        return VENDORAX
    return backend


def _plugin_rows(name: str) -> list:
    """``list_models()`` of a registered image gen plugin; ``[]`` when unavailable."""
    from tools.image_generation_tool import _get_plugin_provider

    try:
        provider = _get_plugin_provider(name)
        return list(provider.list_models() or []) if provider is not None else []
    except Exception:
        return []


def managed_image_catalog(
    *, include_vendoraw: bool = True, include_portal: bool = True,
) -> tuple[dict[str, dict[str, Any]], str]:
    """``({model_id: metadata}, default_model)`` for the managed row's model picker.

    VENDORAX catalog first (minus the Vendoraw-on-VENDORAX entries), then native Vendoraw, then Portal models
    that are not another entry in disguise. Every row carries ``backend`` so callers can hide
    the gateways an account is not entitled to.
    """
    catalog: dict[str, dict[str, Any]] = {
        mid: {**meta, "backend": VENDORAX} for mid, meta in VENDORAX_MODELS.items()
        if not mid.startswith(_VENDORAX_VENDORAW_PREFIX)}
    if include_vendoraw:
        for row in _plugin_rows("vendoraw"):
            catalog[row["id"]] = {**row, "backend": VENDORAW}
    if include_portal:
        for row in _plugin_rows("nous"):
            mid = row["id"]
            if current_model_id(mid) in catalog or _PORTAL_DUPLICATE_OF.get(mid) in catalog:
                continue
            catalog[mid] = {**row, "backend": PORTAL}
    return catalog, DEFAULT_MODEL
