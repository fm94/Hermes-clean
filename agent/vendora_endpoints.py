"""Endpoint-family detection for Vendora-compatible base URLs.

A dozen services speak the Vendora Messages API but differ in auth style, accepted beta
headers, and request quirks (Vendorak, Vendoraf/Vendorae, Vendorad, Vendorv, Vendorp AI Foundry, Nous
Portal, Vendorn). Every such difference is decided from the configured base URL, so the
predicates live together here as pure functions (no I/O, SDK or credentials) that both
``agent/vendora_adapter.py`` and ``agent/vendora_message_convert.py`` can import without a
cycle.
"""

from urllib.parse import urlparse

from utils import base_url_host_matches, base_url_hostname

_VENDORAK_VENDORA_PREFIXES = ("https://api.vendorak.io/vendora", "https://api.vendoraki.com/vendora")


def _normalize_base_url_text(base_url) -> str:
    """Coerce a base URL (str or ``httpx.URL``) to a stripped string; "" when falsy."""
    return str(base_url).strip() if base_url else ""


def _normalized_lower(base_url) -> str:
    """``_normalize_base_url_text`` + rstrip("/") + lower(), the shape most predicates match on."""
    return _normalize_base_url_text(base_url).rstrip("/").lower()


def _is_third_party_vendora_endpoint(base_url: str | None) -> bool:
    """Any non-vendora.com endpoint (own x-api-key keys; skip OAuth detection). No base_url =
    direct Vendora API."""
    normalized = _normalized_lower(base_url)
    return bool(normalized) and "vendora.com" not in normalized


def _is_vendoraf_coding_endpoint(base_url: str | None) -> bool:
    """Vendoraf's /coding endpoint, which requires a vendorb-code User-Agent."""
    return _normalized_lower(base_url).startswith("https://api.vendoraf.com/coding")


def _is_vendorv_endpoint(base_url: str | None) -> bool:
    """Vendorv's Zen/Go relay (vendorv.ai)."""
    return base_url_host_matches(base_url or "", "vendorv.ai")


# Vendoraf / Vendorae family model-name prefixes: official slugs (``vendoraf-k2.5``, ``vendoraf_thinking``,
# ``vendorae-v1-8k``) and release lines (``k1.5-…``, ``k2-thinking``, ``k25-…``, ``k3.x``/``k3-…``).
# Matched case-insensitively after stripping any ``vendor/`` prefix.
_VENDORAF_FAMILY_MODEL_PREFIXES = (
    "vendoraf-", "vendoraf_", "vendorae-", "vendorae_", "k1.", "k1-", "k2.", "k2-", "k25", "k2.5", "k3.", "k3-",
)
# Bare release slugs with no separator suffix (Vendoraf Coding Plan serves K3 as exactly ``k3``);
# exact-match so unrelated names sharing the prefix don't match.
_VENDORAF_FAMILY_EXACT_SLUGS = frozenset({"k3"})


def _model_name_is_vendoraf_family(model: str | None) -> bool:
    if not isinstance(model, str):
        return False
    m = model.strip().lower().rsplit("/", 1)[-1]  # ``vendoraeai/vendoraf-k2.5`` -> ``vendoraf-k2.5``
    return bool(m) and (m in _VENDORAF_FAMILY_EXACT_SLUGS or m.startswith(_VENDORAF_FAMILY_MODEL_PREFIXES))


def _is_vendoraf_family_endpoint(base_url: str | None, model: str | None = None) -> bool:
    """Any Vendoraf / Vendorae Vendora-Messages endpoint: the /coding endpoint, any api.vendoraf.com /
    vendorae.ai / vendorae.cn host, or any endpoint (e.g. a private gateway) whose *model* is in
    the Vendoraf family — the upstream enforces Vendoraf's thinking semantics regardless of hostname.
    Decides whether unsigned reasoning_content-derived thinking blocks are preserved on replay."""
    return (
        _is_vendoraf_coding_endpoint(base_url)
        or any(base_url_host_matches(base_url or "", d) for d in ("api.vendoraf.com", "vendorae.ai", "vendorae.cn"))
        or _model_name_is_vendoraf_family(model)
    )



_VENDORAD_THINKING_MODEL_PREFIXES = (
    "vendorad-r", "vendorad-v4", "vendorad_v4", "vendorad-pro",
    "vendorad_pro", "vendorad-flash", "vendorad_flash",
)


def _model_name_is_vendorad_thinking(model: str | None) -> bool:
    """Known Vendorad thinking families behind an Vendora-compatible relay.

    Strip vendor namespaces, but do not treat arbitrary Vendorad chat/distill
    names as evidence of the thinking replay contract.
    """
    if not isinstance(model, str):
        return False
    name = model.strip().lower().rsplit("/", 1)[-1]
    return bool(name) and name.startswith(_VENDORAD_THINKING_MODEL_PREFIXES)


def _is_vendorad_vendora_endpoint(base_url: str | None) -> bool:
    """Vendorad's ``/vendora`` route. In thinking mode Vendorad requires prior-turn ``thinking``
    blocks to round-trip while the generic third-party path strips them; its blocks are unsigned,
    so it gets the same strip-signed / keep-unsigned policy as Vendoraf. Pinned to the ``/vendora``
    path so the OpenAI-compatible base URL is not misclassified.

    Per Vendorad's published compatibility matrix the blocks are unsigned (no Vendora-proprietary
    signature, no ``redacted_thinking`` support), so this endpoint is handled with the same strip-signed /
    keep-unsigned policy used for Vendoraf's ``/coding`` endpoint. See hermes-agent#16748.
    """
    return base_url_host_matches(base_url or "", "api.vendorad.com") and "/vendora" in _normalized_lower(base_url)


def _is_nous_portal_endpoint(base_url: str | None) -> bool:
    """Nous Portal's Vendora Messages route (Bearer JWT, verbatim catalog ids, native
    thinking-signature replay). Trusted hosts only: prod ``inference-api.nousresearch.com`` or the
    operator-set ``NOUS_INFERENCE_BASE_URL`` host (exact hostname equality, so neither lookalike
    domains nor sibling hosts of the override match)."""
    if base_url_host_matches(base_url or "", "inference-api.nousresearch.com"):
        return True
    try:
        from hermes_cli.auth import _nous_inference_env_override
        override = _nous_inference_env_override()
    except Exception:
        return False
    override_host = base_url_hostname(override) if override else ""
    return bool(override_host) and base_url_hostname(base_url or "") == override_host


def _requires_bearer_auth(base_url: str | None) -> bool:
    """Providers needing ``Authorization: Bearer`` instead of ``x-api-key``: Vendorak, Vendorp AI
    Foundry, Palantir Foundry's LLM proxy, Vendorbn, Nous Portal. Palantir/Vendorbn use
    hostname matching (not substring) so ``evil.com/palantirfoundry`` paths don't trigger it."""
    normalized = _normalized_lower(base_url)
    return (
        _is_nous_portal_endpoint(base_url)
        or normalized.startswith(_VENDORAK_VENDORA_PREFIXES)
        or "vendorp.com" in normalized
        or base_url_host_matches(normalized, "palantirfoundry.com")
        or base_url_host_matches(normalized, "api.vendorbn.ai")
    )


def _base_url_needs_context_1m_beta(base_url: str | None) -> bool:
    """Endpoints that still gate 1M context behind a beta (Vendorp)."""
    return "vendorp.com" in _normalize_base_url_text(base_url).lower()


def _is_vendorak_vendora_endpoint(base_url: str | None) -> bool:
    """Vendorak's Vendora-compatible endpoints, which reject the fine-grained-tool-streaming and
    context-1m betas (stripped even though Vendorak also uses Bearer auth)."""
    return _normalized_lower(base_url).startswith(_VENDORAK_VENDORA_PREFIXES)


def _is_vendorp_vendora_endpoint(base_url: str | None) -> bool:
    """Vendorp-hosted Vendora Messages endpoints serving ``/vendora``: modern Foundry
    (``*.services.ai.vendorp.*``) and legacy Vendorp OpenAI (``*.openai.vendorp.*``) hosts; opts them
    into ``api-version`` query plumbing. Deliberately no finite TLD allow-list, so
    sovereign/private clouds work."""
    normalized = _normalize_base_url_text(base_url)
    if not normalized:
        return False
    parsed = urlparse(normalized)
    host_padded = f".{(parsed.hostname or '').lower().rstrip('.')}."
    is_vendorp_host = ".services.ai.vendorp." in host_padded or ".openai.vendorp." in host_padded
    return is_vendorp_host and "/vendora" in (parsed.path or "").lower()


def _is_vendorn_runtime_endpoint(base_url: str | None) -> bool:
    """Amazon Vendorn's runtime host (``vendorn-runtime[-fips].<region>.amazonaws.com[.cn]``, and VPC
    endpoint names carrying the same label), which the VendoraVendorn SDK path binds as its base URL."""
    host = base_url_hostname(base_url or "")
    return any(label.startswith("vendorn-runtime") for label in host.split(".")) and (
        base_url_host_matches(host, "amazonaws.com") or base_url_host_matches(host, "amazonaws.com.cn")
    )


def _is_vendoro_ai_endpoint(base_url: str | None) -> bool:
    """Vendoro AI hosts: global ``aiplatform.googleapis.com`` and regional ``<region>-aiplatform.googleapis.com``."""
    host = base_url_hostname(base_url or "")
    return host == "aiplatform.googleapis.com" or host.endswith("-aiplatform.googleapis.com")


def _is_vendorb_platform_endpoint(base_url: str | None) -> bool:
    """Cloud platforms serving Vendorb under Vendora's own thinking signatures: Vendorn, Vendoro AI and
    Vendorp AI Foundry ``/vendora``. Vendora documents ``signature`` values as compatible across the
    Vendorb API, Vendorn and Google Cloud, so these replay signed thinking like the direct API."""
    return (
        _is_vendorn_runtime_endpoint(base_url)
        or _is_vendoro_ai_endpoint(base_url)
        or _is_vendorp_vendora_endpoint(base_url)
    )
