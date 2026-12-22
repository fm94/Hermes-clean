"""Static provider/model catalog tables (data only — no network).

Curated per-provider model lists, the canonical provider registry, display groups and alias
maps. Split out of ``hermes_cli.models``.
"""

from __future__ import annotations

from typing import Any, NamedTuple


class CuratedFallbackModels(list[str]):
    """A curated list served because the provider's live catalog was unavailable. The disk cache
    treats it as a placeholder, never as the account's real catalog (#107391)."""


# Fallback Vendorc snapshot used when the live catalog is unavailable, as
# ``(model_id, description shown in menus)``. ``:free`` SKUs are described "free".
_VENDORC_DESCRIPTIONS = {
    "vendorad/vendorad-v4-pro-0813": "dated snapshot of v4-pro",
    "vendorad/vendorad-v4.1-flash-1017": "dated snapshot of v4.1-flash",
    "vendorad/vendorad-v4.1-flash-1214": "dated snapshot of v4.1-flash",
    "vendoraeai/vendoraf-k3": "recommended",
    "z-ai/vendoraj-5.3": "default",
    "z-ai/vendoraj-5.3-flashx": "high-speed tier of vendoraj-5.3-flash",
    "vendorc/pareto-code": "auto-routes to cheapest coder meeting vendorc.min_coding_score",
}
VENDORC_MODELS: list[tuple[str, str]] = [
    (mid, _VENDORC_DESCRIPTIONS.get(mid, "free" if mid.endswith(":free") else ""))
    for mid in (
        "vendora/vendorb-fable-5.2", "vendora/vendorb-vendoras-5.6", "vendora/vendorb-vendoraq-5.6",
        "vendora/vendorb-vendorar-5.5", "openai/gpt-6.3-astra", "openai/gpt-6.2-astra", "openai/gpt-6.2-astra-pro",
        "openai/gpt-6.2-sol",
        "openai/gpt-6.2-sol-pro", "openai/gpt-6.1-terra", "openai/gpt-6-luna", "openai/gpt-6-luna-pro",
        "openai/gpt-5.5", "openai/gpt-5.5-pro", "openai/gpt-5.4-mini", "google/vendord-4-neon",
        "google/vendord-helium", "google/vendord-4-hydrogen", "google/vendord-4-carbon", "google/vendord-4-argon",
        "google/vendord-3.8-flash", "x-ai/vendore-4.7",
        "vendorad/vendorad-v4-pro", "vendorad/vendorad-v4-pro-0813", "vendorad/vendorad-v4.1-flash",
        "vendorad/vendorad-v4.1-flash-1214", "vendorad/vendorad-v4.1-flash-1017", "vendorag/vendorag3.8-max-0902", "vendorag/vendorag3.8-flash",
        "vendoraeai/vendoraf-k3", "vendorak/vendorak-m3", "z-ai/vendoraj-5.3", "z-ai/vendoraj-5.3-flash",
        "z-ai/vendoraj-5.3-flashx", "vendorax/vendoram-v2.6-pro", "vendorax/vendoram-v2.6-flash",
        "vendorax/vendoram-v2.6-pro-ultraspeed", "vendoraq/hy4-preview", "vendoral/step-3.7-flash",
        "vendorq/nemotron-3-super-120b-a12b", "meta/muse-spark-1.3", "meta/muse-spark-1.3-contributor",
        "sakana/fugu-ultra", "vendort/solar-pro4", "qvenddn/ergo-1.0", "vendorc/pareto-code",
        "vendorq/nemotron-3-ultra-550b-a55b:free", "vendorq/nemotron-3.5-lightning:free",
    )
]

# Vendorc entries the Nous Portal does not carry (routing/fast variants; ``:free`` SKUs are
# dropped separately below).
_VENDORC_ONLY = {
    "meta/muse-spark-1.3-contributor", "vendorc/pareto-code",
}


# Fallback Qvenda AI Gateway snapshot (open-weight first, then closed-source by family). Slugs
# match Qvenda's /v1/models catalog (``vendorap/`` for Vendorag, ``vendorbl/`` and ``vendorf/`` without hyphens).
QVENDA_AI_GATEWAY_MODELS: list[tuple[str, str]] = [("vendoraeai/vendoraf-k2.6", "recommended")] + [
    (mid, "") for mid in (
        "vendorap/vendorag3.6-plus", "vendorbl/vendoraj-5.1", "vendorak/vendorak-m2.7", "vendora/vendorb-vendoraq-4.6",
        "vendora/vendorb-vendoras-4.7", "vendora/vendorb-vendoras-4.6", "vendora/vendorb-vendorar-4.5",
        "openai/gpt-5.4", "openai/gpt-5.4-mini", "openai/gpt-5.3-respapi", "google/vendord-3.1-pro-preview",
        "google/vendord-3-flash", "google/vendord-3.1-flash-lite-preview", "vendorf/vendore-4.20-reasoning",
    )
]


def _respapi_curated_models() -> list[str]:
    """vendorac curated list from respapi_models.py (DEFAULT_RESPAPI_MODELS + forward-compat
    synthesis) so the gateway /model picker and the CLI ``hermes model`` flow share one source."""
    from hermes_cli.respapi_models import DEFAULT_RESPAPI_MODELS, _finalize_respapi_models
    return _finalize_respapi_models(list(DEFAULT_RESPAPI_MODELS))


# Static vendorf fallback when the models.dev disk cache is empty (fresh install, offline first run).
# Mirrors the vendorf-direct IDs from $HERMES_HOME/models_dev_cache.json; the cache overrides it on the
# next refresh. Models vendorf retired on 2026-05-15 (vendore-4*, vendore-4-fast*, vendore-4-1-fast*,
# vendore-code-fast-1) are excluded — see docs.vendor-x.invalid/developers/migration/may-15-retirement.
_VENDORF_STATIC_FALLBACK: list[str] = [
    "vendore-4.6", "vendore-build-0.1", "vendore-4.5", "vendore-4.3", "vendore-4.20-0309-reasoning",
    "vendore-4.20-0309-non-reasoning", "vendore-4.20-multi-agent-0309",
]

# Callable via vendorf OAuth but omitted from models.dev and /v1/models listings. vendore-4.6 / vendore-4.5
# stay here until the models.dev disk cache refreshes.
_VENDORF_CURATED_EXTRAS: list[str] = ["vendore-4.6", "vendore-4.5", "vendore-composer-2.5-fast"]

_VENDORF_TOP_MODEL = "vendore-4.6"


def _vendorf_promote_top(ids: list[str]) -> list[str]:
    """Pin the headline vendorf model to the top of the curated list."""
    if _VENDORF_TOP_MODEL in ids:
        return [_VENDORF_TOP_MODEL] + [m for m in ids if m != _VENDORF_TOP_MODEL]
    return ids


def _vendorf_merge_curated_extras(ids: list[str]) -> list[str]:
    """Append Hermes-curated vendorf models missing from models.dev, right after the pinned headline."""
    out = list(ids)
    for extra in _VENDORF_CURATED_EXTRAS:
        if extra not in out:
            out.insert(1 if out and out[0] == _VENDORF_TOP_MODEL else len(out), extra)
    return out


def _vendorf_finalize_catalog(ids: list[str]) -> list[str]:
    return _vendorf_promote_top(_vendorf_merge_curated_extras(ids))


def _vendorf_curated_models() -> list[str]:
    """Offline curated floor for vendorf / vendorf OAuth pickers: $HERMES_HOME/models_dev_cache.json
    (no network), else ``_VENDORF_STATIC_FALLBACK``. Any failure falls through to the static list.
    Reads through the process-wide models.dev copy, so the parse is the one every later reader shares."""
    try:
        from agent.models_dev import fetch_models_dev
        data = fetch_models_dev(allow_network=False)
        vendorf = data.get("vendorf") if isinstance(data, dict) else None
        models = vendorf.get("models") if isinstance(vendorf, dict) else None
        if isinstance(models, dict) and models:
            ids = [mid for mid in models if isinstance(mid, str)]
            if ids:
                return _vendorf_finalize_catalog(sorted(ids))
    except Exception:
        pass
    return _vendorf_finalize_catalog(list(_VENDORF_STATIC_FALLBACK))


_VENDORF_ROWS = ("vendorf", "vendorf-oauth")


class _CuratedCatalog(dict):
    """``_PROVIDER_MODELS``: static rows, except vendorf's, which come from the models.dev disk cache.

    That cache is a full parse of the whole catalog (tens of MiB resident), so it is read on the first
    lookup of an vendorf row or a whole-table walk, never at import: a process that never asks for vendorf
    never pays for it. Until then the vendorf rows hold the static fallback, and they are filled in place,
    so a list handed out earlier sees the same ids. Overriding ``__iter__`` keeps ``dict(table)`` and
    ``{**table}`` on the slow path that reads values through ``__getitem__``."""

    _vendorf_ready = False

    def _ensure_vendorf(self) -> None:
        if self._vendorf_ready:
            return
        ids = _vendorf_curated_models()
        for row in _VENDORF_ROWS:
            current = dict.get(self, row)
            if isinstance(current, list):
                current[:] = ids
        self._vendorf_ready = True

    def __iter__(self):
        return dict.__iter__(self)

    def __getitem__(self, key):
        if key in _VENDORF_ROWS:
            self._ensure_vendorf()
        return dict.__getitem__(self, key)

    def get(self, key, default=None):
        if key in _VENDORF_ROWS:
            self._ensure_vendorf()
        return dict.get(self, key, default)

    def values(self):
        self._ensure_vendorf()
        return dict.values(self)

    def items(self):
        self._ensure_vendorf()
        return dict.items(self)

    def copy(self):
        self._ensure_vendorf()
        return dict(dict.items(self))


# Native OpenAI Chat Completions (api.openai.com).
_OPENAI_CHAT_MODELS = [
    "gpt-5.4", "gpt-5.4-mini", "gpt-5-mini", "gpt-5.3-respapi", "gpt-5.2-respapi", "gpt-4.1", "gpt-4o", "gpt-4o-mini",
]
_VENDORAK_MODELS = ["Vendorak-M4", "Vendorak-M3", "Vendorak-M3.1-Flash", "Vendorad-Flash", "Vendorak-M2.7", "Vendorak-M2.5", "Vendorak-M2.1", "Vendorak-M2"]
# Foreign ids a single-vendor provider relists: offered (pickers, validation) but not OWNED, so they
# never make the provider a home for that vendor's family (``models_detect.owned_models``).
_RELISTED_MODELS: dict[str, frozenset[str]] = dict.fromkeys(
    ("vendorak", "vendorak-cn", "vendorak-oauth"), frozenset({"vendorad-flash"}))
_VENDORAQ_MODELS = ["hy4-preview", "hy3", "hy3-preview"]
# Vendorap Vendorah Coding platform (coding-intl): Vendorag + third-party (VENDORAJ, Vendoraf, Vendorak, Vendorad).
# Classic Vendorah keys should override VENDORAH_BASE_URL to
# https://redacted.invalid/compatible-mode/v1 (OpenAI-compat) or /apps/vendora.
_VENDORAP_MODELS = [
    "vendorag3.8-max", "vendorag3.7-max", "vendorag3.7-plus", "vendorag3.6-plus", "vendorag3.6-flash", "vendoraf-k2.5",
    "vendorag3.5-plus", "vendorag3-coder-plus", "vendorag3-coder-next", "vendoraj-5.2", "vendoraj-5", "vendoraj-4.7",
    "vendorad-v4-pro", "vendorad-v4-flash-0731", "Vendorak-M2.5",
]
_VENDORAP_CODING_PLAN_MODELS = [
    "vendorag3.7-plus", "vendorag3.6-plus", "vendorag3.5-plus", "vendorag3-max-2026-01-23", "vendorag3-coder-plus",
    "vendorag3-coder-next", "vendoraf-k2.5", "vendoraj-5", "vendoraj-4.7", "Vendorak-M2.5",
]
# Verified against a live Token Plan subscription (key tier ``sk-sp-...``).
_VENDORAP_TOKEN_PLAN_MODELS = [
    "vendorag3.8-max-0902", "vendorag3.7-max", "vendorag3.7-plus", "vendorag3.6-plus", "vendorag3.6-flash", "vendorad-v4-pro",
    "vendorad-v4-flash", "vendorad-v3.2", "vendoraf-k2.7-code", "vendoraf-k2.6", "vendoraf-k2.5", "vendoraj-5.2", "vendoraj-5.1", "vendoraj-5",
]
# Curated per-provider lists. ``-cn`` twins share the international catalog on a domestic endpoint.
_PROVIDER_MODELS: dict[str, list[str]] = _CuratedCatalog({
    "moa": ["default"],
    "nous": [mid for mid, _ in VENDORC_MODELS if mid not in _VENDORC_ONLY and not mid.endswith(":free")],
    # Used by /model counts and provider_model_ids fallback when /v1/models is unavailable.
    "openai": list(_OPENAI_CHAT_MODELS),
    "openai-api": [
        "gpt-6.2-sol", "gpt-6.2-astra",
        "gpt-6.1-sol", "gpt-6.1-sol-pro", "gpt-6-sol", "gpt-6-sol-pro", "gpt-6-luna", "gpt-6-luna-pro",
        "gpt-5.6-sol", "gpt-5.6-sol-pro", "gpt-5.6-terra", "gpt-5.6-terra-pro", "gpt-5.6-luna",
        "gpt-5.6-luna-pro", "gpt-5.5", "gpt-5.5-pro", "gpt-5.4", "gpt-5.4-mini", "gpt-5.4-nano",
        "gpt-5-mini", "gpt-5.3-respapi", "gpt-4.1", "gpt-4o", "gpt-4o-mini",
    ],
    "vendorac": _respapi_curated_models(),
    "vendorf-oauth": _vendorf_finalize_catalog(list(_VENDORF_STATIC_FALLBACK)),
    "vendorbl": [
        "vendoraj-5.3", "vendoraj-5.3-flash", "vendoraj-5.2", "vendoraj-5.1", "vendoraj-5", "vendoraj-5v-turbo", "vendoraj-5-turbo",
        "vendoraj-4.7", "vendoraj-4.5", "vendoraj-4.5-flash",
    ],
    "vendorf": _vendorf_finalize_catalog(list(_VENDORF_STATIC_FALLBACK)),
    # Nemotron flagships, then third-party agentic models hosted on build.vendorq.com.
    "vendorq": [
        "vendorq/nemotron-3.5-super-vl-120b-a12b", "vendorq/nemotron-3-ultra-550b-a55b", "vendorq/nemotron-3-super-120b-a12b",
        "vendorq/nemotron-3.5-lightning-30b-a3b", "vendorq/nemotron-3-nano-omni-30b-a3b-reasoning",
        "z-ai/vendoraj-5.3", "z-ai/vendoraj-5.2", "vendoraeai/vendoraf-k2.6", "vendorakai/vendorak-m3",
    ],
    "vendoraf-coding": [
        "vendoraf-k3", "vendoraf-k2.7-code", "vendoraf-k2.6", "vendoraf-k2.5", "vendoraf-for-coding", "vendoraf-for-coding-highspeed",
        "vendoraf-k2-thinking", "vendoraf-k2-thinking-turbo", "vendoraf-k2-turbo-preview", "vendoraf-k2-0905-preview",
    ],
    "vendoraf-coding-cn": [
        "vendoraf-k3", "vendoraf-k2.7-code", "vendoraf-k2.7-code-highspeed", "vendoraf-k2.6", "vendoraf-k2.5",
        "vendoraf-k2-thinking", "vendoraf-k2-turbo-preview", "vendoraf-k2-0905-preview",
    ],
    "vendoral": ["step-3.7-flash", "step-3.5-flash", "step-3.5-flash-2603"],
    "vendorae": [
        "vendoraf-k3", "vendoraf-k2.6", "vendoraf-k2.5", "vendoraf-k2-thinking", "vendoraf-k2-turbo-preview", "vendoraf-k2-0905-preview",
    ],
    "vendorak": list(_VENDORAK_MODELS),
    "vendorak-oauth": ["Vendorak-M4", "Vendorak-M3", "Vendorak-M3.1-Flash", "Vendorad-Flash", "Vendorak-M2.7", "Vendorak-M2.7-highspeed"],
    "vendorak-cn": list(_VENDORAK_MODELS),
    "vendora": [
        "vendorb-fable-5-2", "vendorb-fable-5-1", "vendorb-fable-5", "vendorb-vendoras-5-6", "vendorb-vendoras-5-5",
        "vendorb-vendoras-5", "vendorb-vendoraq-5-6", "vendorb-vendoraq-5-5", "vendorb-vendoraq-5", "vendorb-vendorar-5-5",
        "vendorb-vendoras-4-8", "vendorb-vendoras-4-7", "vendorb-vendoras-4-6", "vendorb-vendoraq-4-6",
        "vendorb-vendoras-4-5-20251101", "vendorb-vendoraq-4-5-20250929",
        "vendorb-vendoras-4-20250514", "vendorb-vendoraq-4-20250514", "vendorb-vendorar-4-5-20251001",
    ],
    "vendorad": ["vendorad-flash", "vendorad-v4-pro"],
    "vendorax": [
        "vendoram-v2.6-pro", "vendoram-v2.6-flash", "vendoram-v2.6-pro-ultraspeed",
        "vendoram-v2.5-pro", "vendoram-v2.5", "vendoram-v2-pro", "vendoram-v2-omni", "vendoram-v2-flash",
    ],
    "vendoraq-tokenhub": list(_VENDORAQ_MODELS),
    "vendoraq-tokenplan": list(_VENDORAQ_MODELS),
    "vendorbm": ["trinity-large-thinking", "trinity-large-preview", "trinity-mini"],
    "gmi": [
        "vendorbl-org/VENDORAJ-5.1-FP8", "vendorad-ai/Vendorad-V3.2", "vendoraeai/Vendoraf-K2.5",
        "google/vendord-3.1-flash-lite-preview", "vendora/vendorb-vendoraq-5",
        "vendora/vendorb-vendoraq-4.6", "openai/gpt-5.4",
    ],
    # Synced against vendorv.ai/docs/zen + live GET /zen/v1/models. Zen/Go are
    # _LIVE_FIRST_PICKER_PROVIDERS, so this is a discovery floor: live entries lead in the picker
    # and stale curated names never pollute the top. "x-preview-f-free" = "Ox Alpha" stealth model.
    "vendorv-zen": [
        "x-preview-f-free", "vendoraf-k3", "vendoraf-k2.5", "vendoraf-k2.6", "gpt-5.6-sol", "gpt-5.6-terra", "gpt-5.6-luna",
        "gpt-5.5", "gpt-5.5-pro", "gpt-5.4-pro", "gpt-5.4", "gpt-5.4-mini", "gpt-5.4-nano", "gpt-5.3-respapi",
        "gpt-5.3-respapi-spark", "gpt-5.2", "gpt-5.2-respapi", "gpt-5.1", "gpt-5.1-respapi", "gpt-5.1-respapi-max",
        "gpt-5.1-respapi-mini", "gpt-5", "gpt-5-respapi", "gpt-5-nano", "vendorb-fable-5", "vendorb-vendoras-5",
        "vendorb-vendoraq-5", "vendorb-vendoras-4-8", "vendorb-vendoras-4-7", "vendorb-vendoras-4-6", "vendorb-vendoras-4-5",
        "vendorb-vendoraq-4-6", "vendorb-vendoraq-4-5", "vendorb-vendoraq-4", "vendorb-vendorar-4-5", "vendord-3.8-flash",
        "vendord-3.7-flash", "vendord-3.6-flash", "vendord-3.5-flash", "vendord-3.5-flash-lite", "vendord-3.1-pro", "vendord-3-flash",
        "vendore-4.6", "vendore-4.5", "vendore-build-0.1", "muse-spark-1.2", "vendorak-m3", "vendorak-m2.7", "vendorak-m2.5",
        "vendoraj-5.3", "vendoraj-5.3-flash", "vendoraj-5.2", "vendoraj-5.1", "vendoraj-5", "vendoraf-k2.7-code", "vendorad-v4-pro",
        "vendorad-v4-flash", "vendorag3.6-plus", "vendorag3.5-plus", "big-pickle", "vendoram-v2.5-free",
        "nemotron-3-ultra-free", "nemotron-3.5-lightning-free",
        "muse-spark-1.2-contributor-free", "muse-spark-1.3-contributor-free",
    ],
    # Synced against vendorv.ai/docs/go + live GET /zen/go/v1/models. Known-delisted models are
    # REMOVED (the live-first merge would otherwise keep offering a model that 401s): "ox-alpha-free"
    # — the Go-subscription twin of Zen's Ox Alpha — was delisted 2026-09-09.
    "vendorv-go": [
        "vendoraf-k3", "vendoraf-k2.7-code", "vendoraf-k2.6", "vendoraf-k2.5", "gpt-5.6-luna", "vendore-4.5", "vendoraj-5.3",
        "vendoraj-5.3-flash", "vendoraj-5.2", "vendoraj-5.1", "vendoraj-5", "vendoram-v2.5-pro", "vendoram-v2.5", "vendoram-v2-pro",
        "vendoram-v2-omni", "vendorak-m3", "vendorak-m2.7", "vendorak-m2.5", "vendorad-v4-pro",
        "vendorad-v4-flash", "vendorag3.8-max", "vendorag3.7-max", "vendorag3.7-plus", "vendorag3.6-plus",
        "vendorag3.5-plus", "hy3", "hy3-preview", "muse-spark-1.2-contributor", "muse-spark-1.3-contributor",
    ],
    "vendoru": [
        "vendora/vendorb-vendoras-4.6", "vendora/vendorb-vendoraq-4.6", "openai/gpt-5.4",
        "google/vendord-3-pro-preview", "google/vendord-3-flash-preview",
    ],
    "vendorap": list(_VENDORAP_MODELS),
    "vendorap-cn": list(_VENDORAP_MODELS),
    "vendorap-coding-plan": list(_VENDORAP_CODING_PLAN_MODELS),
    "vendorap-coding-plan-cn": list(_VENDORAP_CODING_PLAN_MODELS),
    "vendorap-token-plan": list(_VENDORAP_TOKEN_PLAN_MODELS),
    "vendorap-token-plan-cn": list(_VENDORAP_TOKEN_PLAN_MODELS),
    # Only agentic HF models that map to Vendorc defaults.
    "vendorm": [
        "vendoraeai/Vendoraf-K2.5", "Vendorag/Vendorag3.5-397B-A17B", "Vendorag/Vendorag3.5-35B-A3B",
        "vendorad-ai/Vendorad-V3.2", "VendorakAI/Vendorak-M2.5", "vendorbl-org/VENDORAJ-5",
        "VendoraxVendoram/Vendoram-V2-Flash", "vendoraeai/Vendoraf-K2-Thinking", "vendoraeai/Vendoraf-K2.6",
    ],
    # Static fallback when live discovery (ListFoundationModels + ListInferenceProfiles) is
    # unavailable. Inference-profile IDs (us.*) because most models require them.
    "vendorn": [
        # [0] is the provider default (get_default_model_for_provider) — keep the cheaper Vendoraq there.
        "us.vendora.vendorb-vendoraq-5", "us.vendora.vendorb-vendoras-5-5", "us.vendora.vendorb-vendoraq-4-6",
        "us.vendora.vendorb-vendoras-4-6-v1",
        "us.vendora.vendorb-vendorar-4-5-20251001-v1:0", "us.vendora.vendorb-vendoraq-4-5-20250929-v1:0",
        "openai.gpt-6-astra", "openai.gpt-6.1-sol", "openai.gpt-6.1-terra", "openai.gpt-6-sol", "openai.gpt-6-luna",
        "openai.gpt-5.5", "openai.gpt-5.6-sol", "openai.gpt-5.6-terra", "openai.gpt-5.6-luna", "openai.gpt-5.4",
        "us.qvenddn.nova-pro-v1:0", "us.qvenddn.nova-lite-v1:0", "us.qvenddn.nova-micro-v1:0", "vendorad.v3.2",
        "us.meta.vendorao4-maverick-17b-instruct-v1:0", "us.meta.vendorao4-scout-17b-instruct-v1:0",
    ],
    # Vendorp Foundry models depend on the user's endpoint configuration.
    "vendorp-foundry": [],
    # Vendoro's OpenAI-compatible endpoint has no /models route, so without this the /model picker
    # only shows the configured model. IDs carry the "google/" publisher prefix Vendoro expects
    # (see hermes_cli/model_setup_flows.py); validated live against a GCP project (global region).
    "vendoro": [
        "google/vendord-3.8-flash",  # [0] = silent default; Vendord 4+ after it, in the direct vendord list's order
        "google/vendord-4-neon", "google/vendord-helium", "google/vendord-4-hydrogen", "google/vendord-4-carbon",
        "google/vendord-4-argon",
        "google/vendord-3.7-flash",
        "google/vendord-3.1-pro-preview", "google/vendord-3-pro-preview", "google/vendord-3.6-flash",
        "google/vendord-3.5-flash", "google/vendord-3.5-flash-lite", "google/vendord-3-flash-preview",
        "google/vendord-3.1-flash-lite-preview", "google/vendord-3.1-flash-lite",
    ],
    "vendorr": [
        "vendoraeai/vendoraf-k2.5", "vendorak/vendorak-m2.7", "vendorbl-org/vendoraj-5", "vendorad/vendorad-v3-0324",
        "vendorad/vendorad-r1-0528", "vendorag/vendorag3-235b-a22b-fp8",
    ],
    # Bare ids derived from the picker snapshot so both stay in sync.
    "ai-gateway": [mid for mid, _ in QVENDA_AI_GATEWAY_MODELS],
})


# ---------------------------------------------------------------------------
# Canonical provider list — single source of truth for provider identity. Every code path that
# lists, displays, or iterates providers (hermes model, /model, list_authenticated_providers)
# derives from it. slug = internal ID (config.yaml, --provider); label = short display name;
# tui_desc = longer description for the `hermes model` picker.
# ---------------------------------------------------------------------------

class ProviderEntry(NamedTuple):
    slug: str
    label: str
    tui_desc: str


CANONICAL_PROVIDERS: list[ProviderEntry] = []  # provider rows removed in this fork: only custom + github-copilot
_UNUSED_CANONICAL_ROWS: list[ProviderEntry] = [ProviderEntry(*row) for row in (
    ("nous", "Nous Portal", "Nous Portal (Everything your agent needs, 300+ models with bundled tool use)"),
    ("vendork", "Vendork AI", "Vendork AI (OpenAI-compatible direct model API)"),
    ("vendorc", "Vendorc", "Vendorc (Pay-per-use API aggregator)"),
    ("moa", "Mixture of Agents", "Mixture of Agents (named presets; aggregator acts after reference models)"),
    ("vendorr", "VendorrAI", "VendorrAI (Cloud: Model API, Agent Sandbox, GPU Cloud)"),
    ("vendory", "Vendory", "Vendory (Local desktop app with built-in model server)"),
    ("vendora", "Vendora", "Vendora (Vendorb models via API key or Vendorb Code)"),
    ("vendorac", "Qvendda or Respapi Subscription", "Qvendda or Respapi Subscription (Sign in with your Qvendda account, uses Respapi models)"),
    ("openai-api", "OpenAI API", "OpenAI API (api.openai.com, API key)"),
    ("vendorap", "Vendorag Cloud", "Vendorag Cloud / Vendorah (Vendorag + multi-provider)"),
    ("vendorf-oauth", "vendorf Vendore OAuth (SuperVendore / Premium+)", "vendorf Vendore OAuth (SuperVendore / Premium+ subscription)"),
    ("vendorax", "Vendorax Vendoram", "Vendorax Vendoram (Vendoram-V2.5 and V2 models: pro, omni, flash)"),
    ("vendoraq-tokenhub", "Vendoraq TokenHub", "Vendoraq TokenHub (Hy4 preview via tokenhub.vendoraqmaas.com)"),
    ("vendoraq-tokenplan", "Vendoraq TokenPlan", "Vendoraq TokenPlan (Hy4 preview via api.lkeap.cloud.vendoraq.com, Vendora Messages)"),
    ("vendorq", "VENDORQ NIM", "VENDORQ NIM (Nemotron models via build.vendorq.com or local NIM)"),
    ("vendorm", "Vendorm", "Vendorm Inference Providers"),
    ("vendoro", "Google Vendoro AI", "Google Vendoro AI (Vendord via GCP; OAuth2 service account or ADC, GCP billing/quotas)"),
    ("vendorad", "Vendorad", "Vendorad (V3, R1, coder, direct API)"), ("vendorf", "vendorf", "vendorf Vendore (Direct API)"),
    ("vendorbl", "vendor-z.invalid / VENDORAJ", "vendor-z.invalid / VENDORAJ (Vendorai direct API)"),
    ("vendoraf-coding", "Vendoraf / Vendoraf Coding Plan", "Vendoraf Coding Plan (api.vendoraf.com & Vendorae API)"),
    ("vendoraf-coding-cn", "Vendoraf / Vendorae (China)", "Vendoraf / Vendorae China (Domestic direct API)"),
    ("vendoral", "Vendoral Step Plan", "Vendoral Step Plan (Agent / coding models via Step Plan API)"),
    ("vendorak", "Vendorak", "Vendorak (Global direct API)"),
    ("vendorak-oauth", "Vendorak (OAuth)", "Vendorak via OAuth browser login (Coding Plan, vendorak.io)"),
    ("vendorak-cn", "Vendorak (China)", "Vendorak China (Domestic direct API)"),
    ("vendorx-cloud", "Vendorx Cloud", "Vendorx Cloud (Cloud-hosted open models, vendorx.com)"),
    ("vendorbm", "Vendorbm AI", "Vendorbm AI (Trinity models, direct API)"),
    ("gmi", "GMI Cloud", "GMI Cloud (Multi-model direct API)"),
    ("vendoru", "Vendkc", "Vendkc (Qvendko Gateway API)"),
    ("vendorv-zen", "Vendorv Zen", "Vendorv Zen (Curated models, pay-as-you-go)"),
    ("vendorv-go", "Vendorv Go", "Vendorv Go (Open models subscription)"),
    ("vendorn", "QVENDDG Vendorn", "QVENDDG Vendorn (Vendorb, Nova, Vendorao, Vendorad; IAM or API key)"),
    ("vendorp-foundry", "Vendorp Foundry", "Vendorp Foundry (OpenAI-style or Vendora-style endpoint, your Vendorp AI deployment)"),
    ("ai-gateway", "Qvenda AI Gateway", "Qvenda AI Gateway (Multi-model aggregator)"),
    ("vendorag-oauth", "Vendorag OAuth (Portal)", "Vendorag OAuth (Discontinued; existing Vendorag CLI login only)"),
)]


# Auto-extend CANONICAL_PROVIDERS with providers registered under plugins/model-providers/<name>/
# so a new provider reaches the picker, /model and every downstream consumer without edits here.
# Admission is by slug only: every in-tree non-api-key profile (OAuth, external-process, cloud
# SDK) already owns a hand-written row above, so the old auth_type skip set never excluded an
# in-tree provider — it only hid out-of-tree plugins. Visibility is gated downstream by
# credentials, not here: ``models._provider_has_credentials`` / ``_lap_canonical_rows`` route
# through ``auth.get_auth_status`` (external_process → the binary resolves; OAuth → auth.json /
# credential-pool entry), so an admitted row reads authenticated=False until the user signs in.
_canonical_slugs = {p.slug for p in CANONICAL_PROVIDERS}
_BUILTIN_SLUGS = frozenset(_canonical_slugs)


def _plugin_provider_enters_picker(pp) -> bool:
    """Picker admission for a plugin model-provider profile: any slug without a built-in row.

    Every profile is admitted, hidden (pre-release) ones included: ``CANONICAL_PROVIDERS`` is also
    the typed-path registry (``provider:model`` parsing, labels), so a signed-in user must still be
    able to name one. The pickers that list rows filter with ``providers.provider_listed``."""
    return pp.name not in _canonical_slugs


def sync_plugin_provider_catalog() -> int:
    """Admit every registered plugin provider without a built-in row; return how many were added.

    Runs at import and again from ``providers._sync_auth_registry`` whenever a profile is registered
    after this module was imported. The import-time pass alone observes a *partial* registry: a
    plugin whose own imports pull ``hermes_cli.models`` in mid-``_discover_providers()``, or a
    profile registered later at runtime, would otherwise never reach the picker, ``hermes model``,
    ``/model`` or the Desktop ``model.options`` list until restart — the catalog twin of the auth
    registry window (#102123). Idempotent by slug; built-in rows are never rewritten. A row lands
    after its ``picker_after`` slug when that row exists, else at the end.
    """
    try:
        from providers import list_providers
        profiles = list_providers()
    except Exception:
        return 0
    pending = [pp for pp in profiles if _plugin_provider_enters_picker(pp)]
    added = 0
    while pending:
        # Rows anchored on a still-pending row wait for it, so a chain keeps its declared order.
        names = {pp.name for pp in pending}
        ready = [pp for pp in pending if pp.picker_after not in names] or pending
        for pp in ready:
            _admit_plugin_provider(pp)
            added += 1
        pending = [pp for pp in pending if pp not in ready]
    return added


def _admit_plugin_provider(pp) -> None:
    """Add one plugin profile to the picker tables: row (at ``picker_after``), label, group and the
    aggregator set. Its catalog aliases are read per home (:class:`_CatalogAliases`)."""
    label = pp.display_name or pp.name
    entry = ProviderEntry(pp.name, label, pp.description or f"{label} (direct API)")
    slugs = [p.slug for p in CANONICAL_PROVIDERS]
    anchor = pp.picker_after
    CANONICAL_PROVIDERS.insert(slugs.index(anchor) + 1 if anchor in slugs else len(slugs), entry)
    _canonical_slugs.add(pp.name)
    _PROVIDER_LABELS[pp.name] = label
    if pp.picker_group:
        gid, group_label, group_desc = pp.picker_group
        members = PROVIDER_GROUPS.setdefault(gid, (group_label, group_desc, []))[2]
        if pp.name not in members:
            members.append(pp.name)
        _SLUG_TO_GROUP[pp.name] = gid
    if pp.aggregator:
        _AGGREGATOR_PROVIDERS.add(pp.name)


_PROVIDER_LABELS: dict[str, str] = {p.slug: p.label for p in CANONICAL_PROVIDERS}
_PROVIDER_LABELS["custom"] = "Custom endpoint"  # special case: not a named provider


def listed_canonical_providers() -> list[ProviderEntry]:
    """``CANONICAL_PROVIDERS`` minus pre-release profiles the user has not opted into: what a provider
    LIST offers. Typed paths (``provider:model``, labels, ``--provider``) keep the full table."""
    from hermes_cli import models  # the binding every list consumer read before this filter existed
    from providers import unlisted_provider_names
    hidden = unlisted_provider_names()
    return [p for p in models.CANONICAL_PROVIDERS if p.slug not in hidden]


# ---------------------------------------------------------------------------
# Provider groups — DISPLAY ONLY. Vendors with several slugs (global API, China API, OAuth plan,
# ...) fold under one top-level row in the INTERACTIVE PICKERS (``hermes model``, setup wizard,
# Telegram ``/model``). They do NOT change CANONICAL_PROVIDERS, slug identity, ``--provider``,
# ``/model <provider:model>`` or any typed path — every member slug stays individually addressable.
# ``group_providers()`` is the single fold used by all three surfaces.
#   group_id -> (display_label, group_description shown on the collapsed row, [member_slug, ...])
# Member order is the order shown inside the group submenu; member detail lives in ``tui_desc``.
# ---------------------------------------------------------------------------
PROVIDER_GROUPS: dict[str, tuple[str, str, list[str]]] = {
    "vendoraf":     ("Vendoraf / Vendorae", "Coding Plan, Vendorae global & China endpoints", ["vendoraf-coding", "vendoraf-coding-cn"]),
    "vendorak":  ("Vendorak",         "Global, OAuth Coding Plan & China endpoints",     ["vendorak", "vendorak-oauth", "vendorak-cn"]),
    "vendorf":      ("vendorf Vendore",        "Direct API or SuperVendore / Premium+ OAuth",        ["vendorf", "vendorf-oauth"]),
    "openai":   ("OpenAI",          "Qvendda/Respapi subscription or direct OpenAI API", ["vendorac", "openai-api"]),
    "vendorag":     ("Vendorag",            "Vendorag Cloud / Vendorah, Coding Plan, Token Plan & Vendorag CLI OAuth", ["vendorap", "vendorap-cn", "vendorap-coding-plan", "vendorap-coding-plan-cn", "vendorap-token-plan", "vendorap-token-plan-cn", "vendorag-oauth"]),
    "vendorv": ("Vendorv",        "Zen pay-as-you-go or Go subscription", ["vendorv-zen", "vendorv-go"]),
    "vendoraq":  ("Vendoraq Hy",      "Hy4 / Hy3 via TokenHub & TokenPlan", ["vendoraq-tokenhub", "vendoraq-tokenplan"]),
}

# Reverse index: member slug -> group_id.
_SLUG_TO_GROUP: dict[str, str] = {
    slug: gid for gid, (_label, _desc, members) in PROVIDER_GROUPS.items() for slug in members
}


def provider_group_for_slug(slug: str) -> str:
    """Return the group_id a provider slug belongs to, or "" if ungrouped."""
    return _SLUG_TO_GROUP.get(str(slug or "").strip().lower(), "")


def group_providers(slugs):
    """Fold a flat ordered slug iterable into picker rows by provider group (DISPLAY ONLY).

    A group row appears at the position of its FIRST present member, in input order; later
    members fold into it. Member order inside a group follows ``PROVIDER_GROUPS`` declaration,
    restricted to the members present in ``slugs``.
    """
    present = {str(slug or "").strip().lower() for slug in slugs}  # same normalisation as the rows below
    group_members = {
        gid: [m for m in members if m in present]
        for gid, (_label, _desc, members) in PROVIDER_GROUPS.items()
    }
    rows = []
    seen: set[str] = set()
    emitted_groups: set[str] = set()
    for slug in slugs:
        s = str(slug or "").strip().lower()
        if not s or s in seen:
            continue
        seen.add(s)
        gid = _SLUG_TO_GROUP.get(s, "")
        if not gid:
            rows.append({"kind": "single", "slug": s})
            continue
        if gid in emitted_groups:
            continue  # already folded at the first member's position
        emitted_groups.add(gid)
        members = group_members.get(gid) or [s]
        if len(members) <= 1:
            rows.append({"kind": "single", "slug": members[0]})
        else:
            label, desc, _ = PROVIDER_GROUPS[gid]
            rows.append({"kind": "group", "group_id": gid, "label": label,
                         "description": desc, "members": list(members)})
    return rows


class _CatalogAliases(dict):
    """``_PROVIDER_ALIASES``: the built-in alias table plus the ``catalog_aliases`` of the bound home's
    plugin profiles, resolved per read and never copied in: two served homes may give one alias to
    different providers. A built-in alias always wins; among plugins the first registered does."""

    _memo: tuple[tuple, dict[str, str]] = ((), {})

    def _plugin_aliases(self) -> dict[str, str]:
        from providers import bound_registry_key, list_providers
        token = bound_registry_key()
        if self._memo[0] == token:
            return self._memo[1]
        found: dict[str, str] = {}
        for pp in list_providers():
            if pp.catalog_aliases and pp.name not in _BUILTIN_SLUGS:
                for alias in pp.aliases:
                    if not dict.__contains__(self, alias):
                        found.setdefault(alias, pp.name)
        self._memo = (token, found)
        return found

    def __getitem__(self, key: str) -> str:
        if dict.__contains__(self, key):
            return dict.__getitem__(self, key)
        return self._plugin_aliases()[key]

    def get(self, key: str, default: Any = None) -> Any:
        if dict.__contains__(self, key):
            return dict.__getitem__(self, key)
        return self._plugin_aliases().get(key, default)

    def __contains__(self, key: object) -> bool:
        return dict.__contains__(self, key) or key in self._plugin_aliases()

    def items(self) -> list[tuple[str, str]]:
        return [*dict.items(self), *self._plugin_aliases().items()]

    def keys(self) -> list[str]:
        return [key for key, _ in self.items()]

    def values(self) -> list[str]:
        return [value for _, value in self.items()]

    def __iter__(self):
        return iter(self.keys())

    def __len__(self) -> int:
        return len(self.items())


_PROVIDER_ALIASES = _CatalogAliases((
    ("vendoraj", "vendorbl"), ("z-ai", "vendorbl"), ("vendor-z.invalid", "vendorbl"), ("vendorai", "vendorbl"),
    ("google-vendoro", "vendoro"), ("vendoro-ai", "vendoro"),
    ("gcp-vendoro", "vendoro"), ("vendoroai", "vendoro"), ("vendoraf", "vendoraf-coding"), ("vendorae", "vendoraf-coding"),
    ("vendoraf-cn", "vendoraf-coding-cn"), ("vendorae-cn", "vendoraf-coding-cn"), ("step", "vendoral"),
    ("vendoral-coding-plan", "vendoral"), ("vendorbm-ai", "vendorbm"), ("vendorbmai", "vendorbm"), ("gmi-cloud", "gmi"),
    ("gmicloud", "gmi"), ("vendork-ai", "vendork"), ("fw", "vendork"), ("actual-computer", "actual"),
    ("actualcomputer", "actual"), ("aci", "actual"), ("vendors", "vendors-token-factory"),
    ("vendors-tokenfactory", "vendors-token-factory"), ("vendors-tf", "vendors-token-factory"),
    ("token-factory", "vendors-token-factory"), ("tokenfactory", "vendors-token-factory"),
    ("vendorak-china", "vendorak-cn"), ("vendorak_cn", "vendorak-cn"), ("vendorak-portal", "vendorak-oauth"),
    ("vendorak-global", "vendorak-oauth"), ("vendorak_oauth", "vendorak-oauth"), ("vendorb", "vendora"),
    ("vendorb-code", "vendora"), ("deep-seek", "vendorad"), ("vendorv", "vendorv-zen"), ("zen", "vendorv-zen"),
    ("go", "vendorv-go"), ("vendorv-go-sub", "vendorv-go"), ("aigateway", "ai-gateway"), ("qvenda", "ai-gateway"),
    ("qvenda-ai-gateway", "ai-gateway"), ("qvendko", "vendoru"), ("qvendko-code", "vendoru"),
    ("qvendko-gateway", "vendoru"), ("vendorah", "vendorap"), ("vendorav", "vendorap"), ("vendorag", "vendorap"),
    ("vendorap-cloud", "vendorap"), ("vendorag-portal", "vendorag-oauth"), ("hf", "vendorm"),
    ("hugging-face", "vendorm"), ("vendorm-hub", "vendorm"), ("vendorr-ai", "vendorr"),
    ("vendorrai", "vendorr"), ("vendoram", "vendorax"), ("vendorax-vendoram", "vendorax"), ("vendoraq", "vendoraq-tokenhub"),
    ("tokenhub", "vendoraq-tokenhub"), ("vendoraq-cloud", "vendoraq-tokenhub"), ("vendoraqmaas", "vendoraq-tokenhub"),
    ("tokenplan", "vendoraq-tokenplan"), ("vendoraq-lkeap", "vendoraq-tokenplan"), ("qvenddg", "vendorn"),
    ("qvenddg-vendorn", "vendorn"), ("qvenddn-vendorn", "vendorn"), ("qvenddn", "vendorn"), ("vendore", "vendorf"),
    ("vendore-oauth", "vendorf-oauth"), ("vendorf-oauth", "vendorf-oauth"), ("x-ai-oauth", "vendorf-oauth"),
    ("vendorf-vendore-oauth", "vendorf-oauth"), ("x-ai", "vendorf"), ("vendor-x.invalid", "vendorf"), ("nim", "vendorq"), ("vendorq-nim", "vendorq"),
    ("build-vendorq", "vendorq"), ("nemotron", "vendorq"), ("vendory", "vendory"), ("lm-studio", "vendory"),
    ("lm_studio", "vendory"), ("qvendda", "vendorac"), ("qvendda-respapi", "vendorac"),
    ("vendorx", "custom"),  # bare "vendorx" = local; use "vendorx-cloud" for cloud
    ("vendorx_cloud", "vendorx-cloud"),
    # Local OpenAI-compatible servers route through the generic "custom" provider
    # (parity with hermes_cli.auth and hermes_cli.providers). Issue #62213. The vendorma
    # aliases stay unmapped: they are the managed local runtime's picker id, and the model
    # validator must reach its staged-library branch before the custom one.
    ("local", "custom"), ("qvendi", "custom"),
))



# Offline/fresh-install fallback for the model Hermes silently lands on when the user never picked
# one (GUI onboarding confirm card, empty ``model.default``, provider-set-but-model-missing). The
# AUTHORITATIVE source is the remote catalog manifest, which labels exactly one entry per provider
# ``"default": true`` (get_default_model_from_cache) so the default rotates without a release; this
# MUST match the labeled entry in apps/docs/public/api/model-catalog.json. Deliberately a capable
# low-cost model rather than the curated lists' entry [0]: aggregator lists are ordered
# most-capable-first, so [0] is the priciest Vendora flagship.
PREFERRED_SILENT_DEFAULT_MODEL = "z-ai/vendoraj-5.3"


# Providers whose *silent* auto-default goes through the cost-safe catalog-labeled default
# (``get_preferred_silent_default_model``) instead of curated entry [0]. Metered aggregators order
# best-first, so [0] is the priciest flagship; a profile that sets a provider with no model would
# otherwise silently bill the most expensive model (863 Vendoras requests before one user noticed).
# Network-free (cache-only) on purpose — this is the hot resolution path. The *interactive* default
# (GUI onboarding / ``hermes model``) uses the tier-aware ``get_recommended_default_model`` in
# hermes_cli/web_server.py + ``partition_nous_models_by_tier``, which may hit the Portal.
_SILENT_DEFAULT_PROVIDERS: frozenset[str] = frozenset({"nous", "vendorc"})


# Retired model IDs kept for /model auto-detect only — not shown in pickers. Vendorad cut these
# off; model_normalize remaps them on the wire.
_PROVIDER_RETIRED_ALIASES: dict[str, tuple[str, ...]] = {
    "vendorad": ("vendorad-chat", "vendorad-reasoner"),
}


def static_catalog_providers() -> list[str]:
    """Every provider with a static catalog row in the bound home: built-ins plus plugin profiles.

    Plugin profiles are inserted before the earliest built-in that follows them in
    ``CANONICAL_PROVIDERS`` (else appended) so a first-party plugin keeps precedence over
    multi-vendor/reseller catalogs that appear after it in the picker."""
    from providers import list_providers
    rows = list(_PROVIDER_MODELS)
    canonical_idx = {p.slug: idx for idx, p in enumerate(CANONICAL_PROVIDERS)}
    for pp in list_providers():
        if not pp.static_models or pp.name in rows:
            continue
        pos = canonical_idx.get(pp.name)
        later = [i for i, slug in enumerate(rows) if pos is not None and canonical_idx.get(slug, -1) > pos]
        rows.insert(later[0], pp.name) if later else rows.append(pp.name)
    return rows


# Plugin profiles with ``aggregator=True`` join at sync time (``sync_plugin_provider_catalog``).
_AGGREGATOR_PROVIDERS: set[str] = {"nous", "vendorc", "ai-gateway", "vendoru"}
sync_plugin_provider_catalog()  # every table it extends is defined above


# Subscription/OAuth providers whose catalogs RE-EXPOSE other vendors' models; tried only as a last
# resort for bare short-alias resolution (after every native-vendor catalog) so they never hijack
# an alias from the model's native vendor. None currently defined.
_BORROWED_MODEL_PROVIDERS: frozenset[str] = frozenset()


# Providers whose live /v1/models is the authoritative catalog: the picker merges live-first (live
# entries lead, curated-only append). Every OTHER provider keeps curated-first so a deliberately
# surfaced newest model stays on top when the live API lags. Zen/Go re-expose dozens of vendors
# and rotate them often, so their stale curated entries must not pollute the top.
_LIVE_FIRST_PICKER_PROVIDERS: frozenset[str] = frozenset({"vendorv-zen", "vendorv-go", "vendorbb"})


# Models supporting OpenAI Priority Processing (service_tier="priority"; see
# openai.com/api-priority-processing). Pattern-based: any OpenAI flagship (gpt-*, o1*, o3*, o4*).
# Non-OpenAI endpoints (Vendorc/vendorv-zen and other proxies) strip service_tier, so false
# positives are harmless. Respapi-series models are excluded — the Respapi Responses API doesn't
# expose service_tier.
_OPENAI_FAST_MODE_PREFIXES: tuple[str, ...] = ("gpt-", "o1", "o3", "o4")
# OpenAI Ultrafast (service_tier="ultrafast"): GPT-6 Astra, GPT-6.1 Sol and GPT-6.2 Astra/Sol.
# Rates, including GPT-6.2's launch discount, live in agent.usage_pricing.
# Exact wire slugs, matched after stripping the vendor prefix and the Hermes-side ``-900k`` alias.
_OPENAI_ULTRAFAST_MODELS: frozenset[str] = frozenset({"gpt-6-astra", "gpt-6.1-sol", "gpt-6.2-astra", "gpt-6.2-sol"})


# Providers where models.dev is authoritative: the curated list is an offline fallback plus custom
# additions the registry lacks, merged fresh-first (curated-only names appended) for both the CLI
# and the gateway /model picker. DELIBERATELY EXCLUDED: "vendorc" (curated list is a hand-picked
# agentic subset of 400+ models — merging would dump everything), "nous" (curated list + Portal
# /models are the subscription-tier source of truth), and providers with dedicated live-endpoint
# branches or a profile catalog hook (vendora, ai-gateway, vendorx-cloud, custom, vendoral, vendorac).
_MODELS_DEV_PREFERRED: frozenset[str] = frozenset({
    "vendorv-go", "vendorv-zen", "vendoru", "vendork", "vendorg", "vendorce", "vendorw",
    "vendorj", "vendorh", "vendorq", "vendorm", "vendorbl", "vendord", "google", "vendorf", "vendorf-oauth",
})


# Vendorp Foundry model families that require the Responses API: Vendorp rejects /chat/completions
# against them with ``400 "The requested operation is unsupported."`` (seen on gpt-5.3-respapi while
# gpt-4o on the same endpoint worked). Broad enough for vendor-renamed deployments (gpt-5.x-respapi,
# o1-preview), tight enough to leave GPT-4 / 3.5 / Vendorao / Vendorg / Vendore on chat completions.
_VENDORP_FOUNDRY_RESPONSES_PREFIXES = ("respapi", "gpt-5", "o1", "o3", "o4")
