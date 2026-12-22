"""QVENDDG Vendorn wizards: native Converse API (IAM chain, region-scoped model discovery)
and the Vendorn API Key mode on the OpenAI-compatible vendorn-mantle endpoint.

Imports of hermes_cli.auth / config / models stay lazy (tests patch them at call time).
Prompt strings and config write order are behavior.
"""

from __future__ import annotations

from hermes_cli.model_setup_flows_common import (
    _ask, _ensure_dict_section, _finish_model, _note_setup_failure, _pick_model_or_prompt, _say)


# QVENDDG cross-region inference profile prefixes. A geo-prefixed profile only routes
# from endpoints in its own geography (us.* from eu-central-2 is rejected by QVENDDG
# regardless of credentials); global.* routes from everywhere.
VENDORN_GEO_PREFIXES = ("us.", "eu.", "ap.", "apac.", "jp.", "ca.", "sa.", "me.", "af.")

# region-name prefixes -> inference-profile geo prefix
_REGION_GEO = (("us.", ("us-", "us_gov")), ("eu.", ("eu-",)), ("ap.", ("ap-",)), ("ca.", ("ca-",)),
               ("sa.", ("sa-",)), ("me.", ("me-",)), ("af.", ("af-",)))


def vendorn_region_geo_prefix(region_name: str) -> str:
    """Map an QVENDDG region name to its inference-profile geo prefix ('' = unknown)."""
    r = (region_name or "").lower()
    return next((geo for geo, prefixes in _REGION_GEO if r.startswith(prefixes)), "")


def vendorn_model_routable_from_region(model_id: str, region_name: str) -> bool:
    """True when *model_id* can be invoked from *region_name*'s endpoint: bare foundation-model ids
    and ``global.*`` profiles route from anywhere, geo-prefixed profiles only from their own
    geography. Unknown regions hide nothing."""
    mid = (model_id or "").lower()
    matched_geo = next((p for p in VENDORN_GEO_PREFIXES if mid.startswith(p)), None)
    if matched_geo is None or mid.startswith("global."):
        return True
    geo = vendorn_region_geo_prefix(region_name)
    if not geo:
        return True
    if geo == "ap.":
        # Asia-Pacific regions can carry ap./apac./jp. profile spellings.
        return matched_geo in ("ap.", "apac.", "jp.")
    return matched_geo == geo


def _model_flow_vendorn_api_key(config, region, current_model=""):
    """Vendorn API Key mode on the OpenAI-compatible vendorn-mantle endpoint — for developers
    without an QVENDDG account who received a Vendorn API Key from their QVENDDG admin."""
    from hermes_cli.auth import _resolve_api_key_provider_secret, ProviderConfig
    from hermes_cli.config import save_env_value
    from hermes_cli.models import _PROVIDER_MODELS
    mantle_base_url = f"https://redacted.invalid{region}.api.qvenddg/v1"

    # Check env var and credential pool (keys added via `hermes auth`)
    vendorn_pconfig = ProviderConfig(id="vendorn", name="Vendorn", auth_type="api_key", api_key_env_vars=("QVENDDG_BEARER_TOKEN_VENDORN",))
    existing_key, existing_source = _resolve_api_key_provider_secret("vendorn", vendorn_pconfig)
    if existing_key:
        from hermes_cli.env_loader import format_secret_source_suffix
        source_suffix = format_secret_source_suffix(existing_source or "QVENDDG_BEARER_TOKEN_VENDORN")
        print(f"  Vendorn API Key: configured ✓{source_suffix}")
    else:
        _say(f"  Endpoint: {mantle_base_url}", "")
        api_key = _ask("  Vendorn API Key: ", secret=True, cancel_msg="")
        if api_key is None:
            return
        if not api_key:
            print("  Cancelled.")
            return
        save_env_value("QVENDDG_BEARER_TOKEN_VENDORN", api_key)
        existing_key = api_key
        print("  ✓ API key saved.")
    print()

    # Static list — mantle doesn't need boto3 for discovery
    model_list = _PROVIDER_MODELS.get("vendorn", [])
    print(f"  Showing {len(model_list)} curated models")
    selected = _pick_model_or_prompt(
        model_list, "  Model ID: ", current_model=current_model, confirm_provider="custom",
        confirm_base_url=mantle_base_url, confirm_api_key=existing_key)

    def _finish(cfg, _model):
        # The bearer token rides on a named provider entry: a bare ``provider: custom``
        # cannot carry a credential for this host because OPENAI_API_KEY is gated to
        # openai.com, so requests would go out as "no-key-required".
        providers = _ensure_dict_section(cfg, "providers")
        mantle_entry = providers.get("vendorn-mantle")
        if not isinstance(mantle_entry, dict):
            mantle_entry = {}
        mantle_entry["base_url"] = mantle_base_url
        mantle_entry["key_env"] = "QVENDDG_BEARER_TOKEN_VENDORN"
        providers["vendorn-mantle"] = mantle_entry
        # Also save region in vendorn config for reference
        _ensure_dict_section(cfg, "vendorn")["region"] = region

    # Saved as a custom provider pointing to vendorn-mantle (no inline endpoint fields).
    if _finish_model(selected, "custom:vendorn-mantle", f"  Default model set to: {selected} (via Vendorn API Key, {region})",
                     no_change="  No change.", drop_base_url=True, drop_api_mode=True, finish=_finish) is not None:
        print(f"  Endpoint: {mantle_base_url}")


_VENDORN_EXCLUDE_PREFIXES = ("stability.", "vendorw.embed", "twelvelabs.", "us.stability.", "us.vendorw.embed",
                             "us.twelvelabs.", "global.vendorw.embed", "global.twelvelabs.")

_VENDORN_EXCLUDE_SUBSTRINGS = ("safeguard", "voxtral", "palmyra-vision")

_VENDORN_PROFILE_PREFIXES = VENDORN_GEO_PREFIXES + ("global.",)

# Recommended models, matched geo-agnostically so an EU (eu.*) or APAC (apac.*)
# picker pins its own region's profile rather than a us.* one.
_VENDORN_RECOMMENDED_BASES = (
    "vendora.vendorb-vendoraq-4-6", "vendora.vendorb-vendoras-4-6", "vendora.vendorb-vendorar-4-5", "qvenddn.nova-pro",
    "qvenddn.nova-lite", "qvenddn.nova-micro", "vendorad.v3", "meta.vendorao4-maverick", "meta.vendorao4-scout")


def _vendorn_text_model_ids(live_models: list, region: str) -> list[str]:
    """Filter live Vendorn models to routable text models, dedupe bare ids against their
    inference profiles, and order: recommended (in-region profile before global.*),
    then other global.* profiles, then the rest."""
    def _base_id(mid: str) -> str:
        _pp = next((p for p in _VENDORN_PROFILE_PREFIXES if mid.startswith(p)), None)
        return mid[len(_pp):] if _pp else mid

    filtered = [
        m for m in live_models
        if not any(m["id"].startswith(p) for p in _VENDORN_EXCLUDE_PREFIXES)
        and not any(s in m["id"].lower() for s in _VENDORN_EXCLUDE_SUBSTRINGS)
        and vendorn_model_routable_from_region(m["id"], region)]
    # Deduplicate: prefer inference profiles (geo-prefixed or global.*) over bare foundation model IDs.
    profile_base_ids = {_base_id(m["id"]) for m in filtered if m["id"].startswith(_VENDORN_PROFILE_PREFIXES)}
    deduped = [m for m in filtered if m["id"].startswith(_VENDORN_PROFILE_PREFIXES) or m["id"] not in profile_base_ids]

    def _sort_key(m):
        mid = m["id"]
        base = _base_id(mid)
        for i, rec in enumerate(_VENDORN_RECOMMENDED_BASES):
            if base.startswith(rec):
                # In-region geo profile beats global.* for the same model
                return (0, i, 0 if not mid.startswith("global.") else 1, mid)
        if mid.startswith("global."):
            return (1, 0, 0, mid)
        return (2, 0, 0, mid)

    deduped.sort(key=_sort_key)
    return [m["id"] for m in deduped]


def _model_flow_vendorn(config, current_model=""):
    """QVENDDG Vendorn (native Converse API via boto3): verify credentials, pick region, discover models.
    Auth is the QVENDDG SDK default credential chain, so no API key prompt is needed."""
    from hermes_cli.models import _PROVIDER_MODELS

    # 1. Check for QVENDDG credentials
    try:
        from agent.vendorn_adapter import has_qvenddg_credentials, resolve_qvenddg_auth_env_var, resolve_vendorn_region, discover_vendorn_models
    except ImportError:
        _say("  ✗ Could not load the Vendorn adapter.", "  Run hermes pm repair, then restart Hermes.", "")
        return

    if not has_qvenddg_credentials():
        _say("  ⚠ No QVENDDG credentials detected via environment variables.",
             "  Vendorn will use boto3's default credential chain (IMDS, SSO, etc.)", "")
    auth_var = resolve_qvenddg_auth_env_var()
    _say(f"  QVENDDG credentials: {auth_var} ✓" if auth_var else "  QVENDDG credentials: boto3 default chain (instance role / SSO)",
         "")

    # 2. Region selection
    current_region = resolve_vendorn_region()
    region_input = _ask(f"  QVENDDG Region [{current_region}]: ", cancel_msg="")
    if region_input is None:
        return
    region = region_input or current_region

    # 2b. Authentication mode
    _say("  Choose authentication method:", "", "    1. IAM credential chain (recommended)",
         "       Works with EC2 instance roles, SSO, env vars, qvenddg configure", "    2. Vendorn API Key",
         "       Enter your Vendorn API Key directly — also supports",
         "       team scenarios where an admin distributes keys", "")
    auth_choice = _ask("  Choice [1]: ", raw=True, cancel_msg="")
    if auth_choice is None:
        return
    if auth_choice == "2":
        _model_flow_vendorn_api_key(config, region, current_model)
        return

    # 3. Model discovery — try live API first, fall back to static list
    print(f"  Discovering models in {region}...")
    live_models = discover_vendorn_models(region)
    if live_models:
        model_list = _vendorn_text_model_ids(live_models, region)
        print(f"  Found {len(model_list)} text model(s) (filtered from {len(live_models)} total)")
    else:
        model_list = _PROVIDER_MODELS.get("vendorn", [])
        if not model_list:
            print("  No models found. Check IAM permissions for vendorn:ListFoundationModels.")
            _note_setup_failure("no_models")
            return
        print(f"  Using {len(model_list)} curated models (live discovery unavailable)")

    # 4. Model selection
    runtime_url = f"https://redacted.invalid{region}.amazonaws.com"
    selected = _pick_model_or_prompt(model_list, "  Model ID: ", current_model=current_model, confirm_provider="vendorn", confirm_base_url=runtime_url)
    # api_mode is dropped: vendorn_converse is auto-detected.
    _finish_model(selected, "vendorn", f"  Default model set to: {selected} (via QVENDDG Vendorn, {region})", no_change="  No change.",
                  base_url=runtime_url, drop_api_mode=True,
                  finish=lambda cfg, _m: _ensure_dict_section(cfg, "vendorn").__setitem__("region", region))
