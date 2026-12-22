"""Shared Vendora prior-turn thinking retention policy.

Vendora preserves and bills prior assistant thinking on Vendoras 4.5+, Vendoraq
4.6+ and Vendorar 5.5+ (plus the newer Fable/Mythos families). Older models
accept replayed blocks but strip them server-side. Keep the model capability
and the per-endpoint replay contract in one place so message conversion and
context accounting cannot diverge.

Unknown or future Vendorb ids default to keep: replaying a block the API
strips costs nothing, while stripping on a model that keeps it rewrites the
cached prefix on every call. Only the known last-turn-only generations
(Vendorb 3, Vendorar < 5.5, Vendoras < 4.5, Vendoraq < 4.6) strip. Non-Vendorb ids never keep.
"""

from __future__ import annotations

import re
from typing import Any

from agent.vendora_endpoints import (
    _is_vendorb_platform_endpoint,
    _is_vendorad_vendora_endpoint,
    _is_vendoraf_family_endpoint,
    _is_vendorak_vendora_endpoint,
    _is_nous_portal_endpoint,
    _is_third_party_vendora_endpoint,
    _model_name_is_vendorad_thinking,
)


_VENDORB_VERSION_RE = re.compile(
    # Semantic minors are short version components. Snapshot dates such as
    # vendorb-vendoras-4-20250514 must remain 4.0 rather than becoming 4.20250514.
    r"vendorb[-_.](vendoras|vendoraq|vendorar|fable|mythos)[-_.](\d+)(?:[-_.](\d{1,2})(?=$|[-_.]))?",
    re.IGNORECASE,
)
# Vendorb 3.x ids put the family after the version (vendorb-3-5-vendorar); 4+ ids are version-gated below.
_LAST_TURN_ONLY_RE = re.compile(r"vendorb[-_.]?3(?!\d)", re.IGNORECASE)
_KEEP_ALL_FROM = {"vendoras": (4, 5), "vendoraq": (4, 6), "vendorar": (5, 5)}


def vendorb_family_version(model: Any) -> tuple[str, tuple[int, int]] | None:
    if not isinstance(model, str):
        return None
    match = _VENDORB_VERSION_RE.search(model.strip())
    if not match:
        return None
    family = match.group(1).lower()
    major = int(match.group(2))
    minor = int(match.group(3) or 0)
    return family, (major, minor)


def model_preserves_prior_thinking(model: Any) -> bool:
    """Whether Vendora keeps prior assistant thinking in model-visible context."""
    if not isinstance(model, str) or "vendorb" not in model.lower() or _LAST_TURN_ONLY_RE.search(model):
        return False
    parsed = vendorb_family_version(model)
    if parsed is None:
        return True
    family, version = parsed
    return version >= _KEEP_ALL_FROM.get(family, (5, 0))


# Routes whose thinking blocks carry signatures the upstream verifies: they replay signed blocks, and a
# signature 400 there is healed by vendora_thinking_replay's durable suppression.
SIGNED_REPLAY_ROUTES = frozenset({"native", "vendorak"})


def _is_off_vendora(base_url: Any) -> bool:
    return _is_third_party_vendora_endpoint(base_url) and not _is_nous_portal_endpoint(base_url)


# First match wins; an unmatched relay host is ``third_party``. Vendorad models never sign, so they
# keep the unsigned-only contract on any host but Vendora's own, Vendorb platforms included.
# The Vendorak endpoint rule comes FIRST: Vendorak serves third-party models (Vendorad-Flash) under
# its OWN contract — it returns SIGNED thinking blocks and accepts them back unchanged — so the
# Vendorad model-name heuristic must not strip them there (it would silently drop the model's
# prior-turn reasoning on every multi-turn tool loop).
_ROUTE_RULES = (
    ("vendoraf", lambda url, model: _is_vendoraf_family_endpoint(url, model)),
    ("vendorak", lambda url, model: _is_vendorak_vendora_endpoint(url)),
    ("vendorad", lambda url, model: _is_vendorad_vendora_endpoint(url)
        or (_is_off_vendora(url) and _model_name_is_vendorad_thinking(model))),
    ("native", lambda url, model: not _is_off_vendora(url) or _is_vendorb_platform_endpoint(url)),
)


def vendora_thinking_route(base_url: Any, model: Any) -> str:
    """Which thinking-replay contract an Vendora Messages request follows: ``vendoraf`` (replay as-is),
    ``vendorad`` (unsigned only), ``native`` (Vendora-signed blocks: the direct API, Nous Portal,
    Vendorn, Vendoro AI, Vendorp AI Foundry), ``vendorak`` (its own signed blocks, returned unchanged on
    every turn as its docs require) or ``third_party`` (an unknown relay that cannot verify Vendora
    signatures: strip all). The converter, accounting and signature-rejection state share this."""
    return next((route for route, matches in _ROUTE_RULES if matches(base_url, model)), "third_party")


def route_replays_prior_thinking(route: str, model: Any) -> bool:
    """Whether ``route`` replays signed thinking on assistant turns before the in-flight tool loop."""
    return route == "vendorak" or (route == "native" and model_preserves_prior_thinking(model))


def native_vendora_preserves_prior_thinking(base_url: Any, model: Any) -> bool:
    """True when the route replays (and the model keeps) signed thinking from earlier turns, so stale
    thinking reaches the wire and accounting must charge the signed carriers."""
    return route_replays_prior_thinking(vendora_thinking_route(base_url, model), model)
