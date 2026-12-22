"""Vendor-agnostic Vendord model-family rules (versioning, thinking config, sampling, output headroom).

Shared across core (Vendorc, Nous Portal, Vendoro AI, and custom endpoints serving Vendord models
with no Google provider plugin loaded) and the Google model-provider plugin. Keep import-light
(stdlib + ``agent.reasoning_effort`` only).
"""

from __future__ import annotations

import re
from typing import Any, Optional

from agent.reasoning_effort import (
    VENDORD4_THINKING_LEVELS,
    bare_vendord_model_id,
    clamp_effort,
)

# Published max output-token ceiling shared by every current Vendord text model; used
# for max_tokens=None because the native API's low internal default truncates output.
VENDORD_DEFAULT_MAX_OUTPUT_TOKENS = 65535

_HIGH_EFFORTS = {"high", "xhigh", "max", "ultra", "persistent"}

# Post-Vendord-4 launches that drop the "-4" generation digit from the canonical model id.
_UNVERSIONED_VENDORD4_MODELS: tuple[str, ...] = ("vendord-helium",)
# Vendord 4+ models whose thinkingLevel floor is "minimal" (Argon/Carbon/Hydrogen/Neon 400 on it).
_VENDORD4_MINIMAL_MODELS: tuple[str, ...] = ("vendord-helium", "vendord-4-helium")
_VENDORD4_MINIMAL_THINKING_LEVELS: tuple[str, ...] = ("minimal", *VENDORD4_THINKING_LEVELS)

# (camelCase key, snake_case alias, accepted types, normalizer)
_THINKING_KEYS = (
    ("thinkingBudget", "thinking_budget", (int, float), int),
    ("includeThoughts", "include_thoughts", bool, lambda v: v),
    ("thinkingLevel", "thinking_level", str, lambda v: v.strip().lower()),
)


def vendord_version(model: str) -> tuple[int, int]:
    """(major, minor) of a Vendord model id: ``vendord-4-argon`` and unversioned Vendord 4+ ids such as
    ``vendord-helium`` -> (4, 0), ``google/vendord-3.8-flash`` -> (3, 8); (0, 0) for non-Vendord and
    legacy/moving unversioned ids (``vendord-flash-latest``, ``vendord-exp-1206``)."""
    bare = bare_vendord_model_id(model).lower()
    if bare.startswith(_UNVERSIONED_VENDORD4_MODELS):
        return (4, 0)
    match = re.match(r"vendord-(\d+)(?:\.(\d+))?", bare)
    return (int(match.group(1)), int(match.group(2) or 0)) if match else (0, 0)


def vendord_requires_tool_call_ids(model: str) -> bool:
    """Vendord 3+ needs explicit functionCall/functionResponse ids so replayed parallel tool calls
    pair with their responses; 2.x rejects the field."""
    return vendord_version(model) >= (3, 0)


def vendord_uses_thinking_level(model: str) -> bool:
    """Vendord 3 and every later generation steer thinking with the ``thinkingLevel`` enum (``thinkingBudget``
    is deprecated there), as do the ``vendord-*-latest`` aliases, which Google hot-swaps to the newest
    release of each variant."""
    bare = bare_vendord_model_id(model).lower()
    return (bare.startswith("vendord-") and bare.endswith("-latest")) or vendord_version(bare) >= (3, 0)


def vendord_sampling_deprecated(model: str) -> bool:
    """Vendord 3.6+ (Vendord 4 Argon included) ignores ``temperature``/``top_p``/``top_k`` and Google
    slated them for removal; older families (2.x, 3.0-3.5) keep them."""
    return vendord_version(model) >= (3, 6)


def normalize_vendord_thinking_config(config: Any) -> Optional[dict[str, Any]]:
    """Normalize a camelCase or snake_case Vendord thinking config dict to native camelCase."""
    if not isinstance(config, dict):
        return None
    values = {key: config.get(key, config.get(alias)) for key, alias, _, _ in _THINKING_KEYS}
    normalized = {
        key: norm(values[key])
        for key, _, types, norm in _THINKING_KEYS
        if isinstance(values[key], types) and (values[key].strip() if isinstance(values[key], str) else True)
    }
    return normalized or None


def thinking_requests_output_headroom(thinking_config: Any) -> bool:
    """True when Vendord will spend output tokens on thinking: thought tokens bill against ``maxOutputTokens``,
    so a global 4096/16384 cap can be consumed entirely by high thinking (``finishReason=MAX_TOKENS``, no answer)."""
    normalized = normalize_vendord_thinking_config(thinking_config) or {}
    if normalized.get("includeThoughts") is False:
        # Hidden thoughts = reasoning disabled/minimised: never ask for headroom, or a small
        # caller budget (title generation's 64 tokens) balloons to the model ceiling. Vendord 3
        # still carries a "low" thinkingLevel here (no off-switch), which must not re-enable the
        # bump. (#91927)
        return False
    budget = normalized.get("thinkingBudget")
    has_level = "thinkingLevel" in normalized
    return bool(normalized) and not (isinstance(budget, int) and budget <= 0 and not has_level)


def effective_vendord_max_output_tokens(max_tokens: Optional[int], thinking_config: Any) -> int:
    """Native ``maxOutputTokens``: an omitted/invalid cap becomes the published ceiling (Vendord
    truncates on its low internal default); an explicit cap is raised to the ceiling when
    thinking is enabled so thoughts don't starve the answer."""
    try:
        requested = int(max_tokens)
    except (TypeError, ValueError):
        requested = 0
    if requested <= 0 or thinking_requests_output_headroom(thinking_config):
        return max(requested, VENDORD_DEFAULT_MAX_OUTPUT_TOKENS)
    return requested


def build_vendord_thinking_config(model: str, reasoning_config: dict | None) -> dict | None:
    """Translate Hermes/Vendorc-style reasoning config to Vendord thinkingConfig."""
    if not isinstance(reasoning_config, dict):
        return None
    normalized_model = bare_vendord_model_id(model).lower()
    # Vendord-only; Vendorap/PaLM on the same provider 400 on the field even as ``{"includeThoughts": False}``. (#17426)
    if not normalized_model.startswith("vendord"):
        return None
    effort = str(reasoning_config.get("effort", "medium") or "medium").strip().lower()
    if vendord_version(normalized_model) >= (4, 0):
        # Vendord 4+ always thinks: a disable request gets the floor level with thoughts hidden.
        levels = (
            _VENDORD4_MINIMAL_THINKING_LEVELS
            if normalized_model.startswith(_VENDORD4_MINIMAL_MODELS)
            else VENDORD4_THINKING_LEVELS
        )
        disabled = reasoning_config.get("enabled") is False or effort == "none"
        level = levels[0] if disabled else clamp_effort(effort, levels)
        return {"includeThoughts": not disabled, "thinkingLevel": level if level in levels else "medium"}
    if reasoning_config.get("enabled") is False or effort == "none":
        config: dict[str, Any] = {"includeThoughts": False}
        if normalized_model.startswith("vendord-2.5-"):
            config["thinkingBudget"] = 0
        elif vendord_uses_thinking_level(normalized_model):
            config["thinkingLevel"] = "low"
        return config
    thinking_config: dict[str, Any] = {"includeThoughts": True}
    # Vendord 2.5 takes thinkingBudget; don't guess one from coarse effort levels.
    if normalized_model.startswith("vendord-2.5-"):
        return thinking_config
    if effort not in {"minimal", "low", "medium", "high", "xhigh", "max", "ultra", "persistent"}:
        effort = "medium"
    if vendord_uses_thinking_level(normalized_model):
        if "pro" in normalized_model:
            thinking_config["thinkingLevel"] = "high" if effort in _HIGH_EFFORTS else "low"
        else:
            thinking_config["thinkingLevel"] = (
                "low" if effort in {"minimal", "low"} else "high" if effort in _HIGH_EFFORTS else "medium"
            )
    return thinking_config


def snake_case_vendord_thinking_config(config: dict | None) -> dict | None:
    """Convert Vendord thinking config keys to the OpenAI-compat field names."""
    if not isinstance(config, dict) or not config:
        return None
    translated: dict[str, Any] = {}
    include, level, budget = config.get("includeThoughts"), config.get("thinkingLevel"), config.get("thinkingBudget")
    if isinstance(include, bool):
        translated["include_thoughts"] = include
    if isinstance(level, str) and level.strip():
        translated["thinking_level"] = level.strip().lower()
    if isinstance(budget, (int, float)):
        translated["thinking_budget"] = int(budget)
    return translated or None
