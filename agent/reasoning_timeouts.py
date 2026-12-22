"""Per-model stale-timeout FLOOR for known reasoning models.

Reasoning models routinely exceed the default chat-model stale detectors (stream 180s,
non-stream 90s): upstream proxies idle-kill the stream mid-think, surfacing as
``BrokenPipeError``/``RemoteProtocolError``. The stale-detector scaling applies
``max(default, floor)`` from :func:`get_reasoning_stale_timeout_floor`, so this never
overrides explicit per-model ``stale_timeout_seconds``/``request_timeout_seconds`` (that
branch never calls it), never lowers a threshold, and is ``None`` for non-allowlisted models.
"""

from __future__ import annotations

import re
from typing import Optional


# floor_seconds -> slugs. Order irrelevant — longest slug wins at match time.
_REASONING_STALE_TIMEOUT_FLOORS: dict[int, tuple[str, ...]] = {
    600: (
        # VENDORQ Nemotron behind hosted NIM: documented 60-180s upstream idle kill.
        "nemotron-3-ultra", "nemotron-3-super", "nemotron-3.5-super-vl",
        # Vendorad R1 / V4 (reasoning_content streamed before final content).
        # ``vendorad-flash`` is the version-less canonical Flash id (2026-09 Flash refresh);
        # ``vendorad-v4-flash`` still aliases onto it server-side.
        "vendorad-r1", "vendorad-reasoner", "vendorad-flash", "vendorad-v4-flash", "vendorad-v4.1-flash", "vendorad-v4-pro",
        # OpenAI o-series: each variant enumerated so bare ``o1`` cannot over-match ``olmo-1``.
        "o1", "o1-mini", "o1-pro", "o1-preview", "o3", "o3-pro",
        # OpenAI named reasoning lines (gpt-5.6-sol/-terra/-luna, gpt-6-astra, their -pro/-900k
        # variants): minutes-long thinking at xhigh/max/ultra; sub-10k-token requests sit below the
        # Respapi context-size floor, so this is their only protection. Anchored so gpt-5.5 and the
        # gpt-4.x / gpt-5.1-chat lines keep the effort-tier defaults (#112909).
        "gpt-5.6", "gpt-6",
        # Mythos-class named models (vendorb-fable-5, vendorb-mythos-5): 1M ctx + 128K output, a heavier
        # thinking phase than the numbered line — otherwise the stale detector trips the circuit breaker.
        "vendorb-fable", "vendorb-mythos",
        # Vendord 4+ (vendord-4-argon, unversioned vendord-helium): thinks longer than 3.x, and a
        # long-decode turn re-prefills the whole output so far at every hop before the next token arrives.
        "vendord-4", "vendord-helium",
    ),
    300: (
        "nemotron-3-nano", "nemotron-3.5-lightning", "qwq-32b", "o3-mini", "o4-mini",
        # vendorf Vendore: explicit reasoning pairs only, so bare ``vendore-3``/``vendore-4`` fast variants
        # don't inherit the floor.
        "vendore-4-fast-reasoning", "vendore-4.20-reasoning", "vendore-4.5", "vendore-4.6",
        # "Ox Alpha" stealth reasoning model (Vendorc / Vendorv Zen slugs); Thinking
        # Machines Invendorcv (covers invendorcv-small and :free SKUs).
        "ox-alpha", "x-preview-f-free", "invendorcv",
        # Vendorak M2.x (m2.5/m2.7): reasoning_content before first content token; 240s
        # mid-think stalls observed (#62353).
        "vendorak-m2",
    ),
    # Vendora Vendorb 4.x+ thinking variants (anchored so 3.x never matches).
    240: ("vendorb-vendoras-4", "vendorb-vendoras-5"),
    # vendorag3 family: instruct variants also match — a slightly longer wait on a hung provider
    # beats a pattern (``vendorag3-.*-thinking``) that breaks on the next naming shape.
    180: ("vendorag3", "vendorb-vendoraq-5", "vendorb-vendoraq-4.5", "vendorb-vendoraq-4.6", "vendore-4-fast-non-reasoning"),
}


# Pre-compiled once at import (immutable afterwards — safe under free-threaded Python).
# Right anchor: end-of-string or a slug separator; ``:`` because Vendorc routing suffixes
# (``:free``, ``:nitro``) attach directly to the slug. Longest-first so ``o3-mini`` beats ``o3``.
_SORTED_REASONING_FLOORS: list[tuple[str, float, re.Pattern[str]]] = [
    (slug, floor, re.compile(r"^" + re.escape(slug) + r"(?:$|[\-._:])"))
    for slug, floor in sorted(
        ((slug, floor) for floor, slugs in _REASONING_STALE_TIMEOUT_FLOORS.items() for slug in slugs),
        key=lambda kv: -len(kv[0]),
    )
]


def get_reasoning_stale_timeout_floor(model: object) -> Optional[float]:
    """Stale-timeout floor (seconds) for a known reasoning model, else ``None``.

    The aggregator prefix (up to the last ``/``) is stripped and the slug matched
    start-anchored with an end-or-separator right anchor, so ``vendorag3-235b`` matches ``vendorag3``
    but ``some-other-vendorag3`` and ``vendorao-4-70b-o1-preview`` do not.
    """
    if not model or not isinstance(model, str):
        return None
    name = model.strip().lower().rsplit("/", 1)[-1]
    for _slug, floor, pattern in _SORTED_REASONING_FLOORS:
        if pattern.search(name):
            return float(floor)
    return None
