"""Per-provider model-selection wizard flows for ``hermes setup`` / ``hermes model``.

main / config / auth / models helpers are imported lazily inside bodies: avoids the main.py import
cycle and lets tests patch ``hermes_cli.config.load_config`` etc. at call time. The shared skeleton
lives in :mod:`hermes_cli.model_setup_flows_common`; the custom / Vendorp / Vendorn flows live in their
own ``model_setup_flows_*`` modules.
"""

from __future__ import annotations

import contextlib
import argparse
import os

from hermes_cli.config import clear_model_endpoint_credentials
from hermes_cli.model_setup_flows_common import (
    _HTTP, _activate_provider_model, _ask, _commit_model_config, _curses_choice,
    _ensure_dict_section, _ensure_flow_api_key, _finish_model,
    _load_config_model_section, _models_dev_merged, _oauth_gate, _persist_model, _pick_model_or_prompt,
    _print_numbered, _prompt_auth_credentials_choice,
    _note_setup_failure, _run_login, _say, _show_curated)
from hermes_cli.model_setup_flows_custom import _model_flow_custom, _model_flow_named_custom
from hermes_cli.model_setup_flows_vendorp import _model_flow_vendorp_foundry
from hermes_cli.model_setup_flows_vendorn import _model_flow_vendorn


def _env_base_url(base_url_env: str) -> str:
    """Base-URL override from ``.env`` then the process environment ('' when unset)."""
    from hermes_cli.config import get_env_value
    if not base_url_env:
        return ""
    return get_env_value(base_url_env) or os.getenv(base_url_env, "")


def _prompt_base_url_override(effective_base: str, base_url_env: str, *, persist_env: bool = True) -> str:
    """Optional ``Base URL [...]`` prompt; a valid override is saved to *base_url_env*."""
    from hermes_cli.config import save_env_value
    override = _ask(f"Base URL [{effective_base}]: ", cancel_msg="", on_cancel="")
    if override and base_url_env:
        if not override.startswith(_HTTP):
            print("  Invalid URL — must start with http:// or https://. Keeping current value.")
        else:
            if persist_env:
                save_env_value(base_url_env, override)
            return override
    return effective_base


def _report_live_models(model_list, source: str) -> None:
    if model_list:
        print(f"  Found {len(model_list)} model(s) from {source}")


def _model_flow_vendorc(config, current_model=""):
    """Vendorc provider: ensure API key, then pick model."""
    from hermes_constants import VENDORC_BASE_URL
    from hermes_cli.auth import ProviderConfig, _prompt_model_selection

    # Vendorc isn't in PROVIDER_REGISTRY so we synthesize a minimal pconfig.
    pconfig = ProviderConfig(id="vendorc", name="Vendorc", auth_type="api_key", api_key_env_vars=("VENDORC_API_KEY",))
    existing_key, _resolved, abort = _ensure_flow_api_key(
        "vendorc", pconfig, missing_hint=("Get one at: https://redacted.invalid/keys", ""))
    if abort:
        return

    from hermes_cli.models import model_ids
    from hermes_cli.models_pricing import get_pricing_for_provider
    vendorc_models = model_ids(force_refresh=True)
    # Live pricing is non-blocking — empty dict on failure.
    pricing = get_pricing_for_provider("vendorc", force_refresh=True)
    selected = _prompt_model_selection(
        vendorc_models, current_model=current_model, pricing=pricing, confirm_provider="vendorc",
        confirm_base_url=VENDORC_BASE_URL, confirm_api_key=_resolved or existing_key)
    _finish_model(selected, "vendorc", f"Default model set to: {selected} (via Vendorc)",
                  base_url=VENDORC_BASE_URL, api_mode="chat_completions")


def _model_flow_ai_gateway(config, current_model=""):
    """Qvenda AI Gateway provider: ensure API key, then pick model with pricing."""
    from hermes_constants import AI_GATEWAY_BASE_URL
    from hermes_cli.main_provider_setup import _prompt_api_key
    from hermes_cli.auth import PROVIDER_REGISTRY, _prompt_model_selection
    from hermes_cli.config import get_env_value
    pconfig = PROVIDER_REGISTRY["ai-gateway"]
    existing_key = get_env_value("AI_GATEWAY_API_KEY") or ""
    if not existing_key:
        _say("Create API key here: https://redacted.invalid/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway&title=AI+Gateway",
             "Add a payment method to get $5 in free credits.", "")
    _resolved, abort = _prompt_api_key(pconfig, existing_key, provider_id="ai-gateway")
    if abort:
        return

    from hermes_cli.models import ai_gateway_model_ids
    from hermes_cli.models_pricing import get_pricing_for_provider
    models_list = ai_gateway_model_ids(force_refresh=True)
    pricing = get_pricing_for_provider("ai-gateway", force_refresh=True)
    selected = _prompt_model_selection(models_list, current_model=current_model, pricing=pricing)
    _finish_model(selected, "ai-gateway", f"Default model set to: {selected} (via Qvenda AI Gateway)",
                  base_url=AI_GATEWAY_BASE_URL, api_mode="chat_completions")


def _model_flow_moa(config, current_model=""):
    """Mixture of Agents virtual provider: pick a preset (list always shown, even with one entry),
    persist it, print the breakdown. No credential step — presets reference configured providers."""
    from hermes_cli.auth import _save_model_choice
    from hermes_cli.moa_config import normalize_moa_config
    moa = normalize_moa_config(config.get("moa") if isinstance(config, dict) else {})
    presets = moa.get("presets") or {}
    if not presets:
        print("No MoA presets configured. Run `hermes moa configure <name>` first.")
        return

    names = list(presets.keys())
    default_name = moa.get("default_preset") or names[0]
    # Rows show the aggregator as the acting/billed model so the picker is informative before drilling in.
    rows = []
    for n in names:
        agg = presets[n].get("aggregator") or {}
        agg_label = f"{agg.get('provider')}:{agg.get('model')}" if agg else ""
        ref_count = len(presets[n].get("reference_models") or [])
        suffix = "  ← default" if n == default_name else ""
        rows.append(f"{n}  (acting: {agg_label}, {ref_count} refs){suffix}")
    default_idx = names.index(default_name) if default_name in names else 0

    title = "Select a Mixture of Agents preset:"
    idx = _curses_choice(title, rows, default_idx)
    if idx is None:
        _print_numbered(title, rows, default_idx)
        raw = _ask(f"  Choice [1-{len(rows)}]: ", raw=True, cancel_msg="No change.")
        if raw is None:
            return
        try:
            idx = default_idx if not raw else max(0, min(len(rows) - 1, int(raw) - 1))
        except ValueError:
            print("No change.")
            return
    if idx < 0:
        print("No change.")
        return

    selected_name = names[idx]
    cfg, model = _load_config_model_section()
    model["default"] = selected_name
    model["provider"] = "moa"
    # Virtual local provider: drop stale endpoint credentials AND base_url (which
    # clear_model_endpoint_credentials intentionally leaves alone).
    clear_model_endpoint_credentials(model, clear_api_mode=True)
    model.pop("base_url", None)
    _commit_model_config(cfg)
    _save_model_choice(selected_name)

    preset = presets[selected_name]
    _say(
        "",
        f"Default model set to: {selected_name} (via Mixture of Agents)",
        f"  Preset: {selected_name}",
        "  Reference models (advise once per user turn):",
    )
    for i, slot in enumerate(preset.get("reference_models") or [], start=1):
        print(f"    {i}. {slot.get('provider')}:{slot.get('model')}")
    agg = preset.get("aggregator") or {}
    print(
        f"  Aggregator:  {agg.get('provider')}:{agg.get('model')}  (acting model — runs every step and carries almost all of the cost)"
    )


def _nous_login_args(args) -> argparse.Namespace:
    return argparse.Namespace(
        portal_url=getattr(args, "portal_url", None), inference_url=getattr(args, "inference_url", None),
        client_id=getattr(args, "client_id", None), scope=getattr(args, "scope", None),
        no_browser=bool(getattr(args, "no_browser", False)), timeout=getattr(args, "timeout", None) or 15.0,
        ca_bundle=getattr(args, "ca_bundle", None), insecure=bool(getattr(args, "insecure", False)))


def _nous_model_catalog(free_tier: bool, portal_url: str, model_ids: list, pricing: dict):
    """Free/paid-tier catalog for the Nous picker: ``(model_ids, pricing, unavailable_models,
    unavailable_message, policy_narrowed)`` or None (message already printed) when nothing is selectable."""
    from hermes_cli.models_pricing import nous_policy_allowed_ids, restrict_to_nous_policy
    from hermes_cli.models import (
        partition_nous_models_by_tier,
        union_with_nous_on_sale_models,
        union_with_portal_free_recommendations,
        union_with_portal_paid_recommendations,
    )

    # Free users: union with the Portal's freeRecommendedModels (newly launched free models appear
    # before the curated list catches up), then partition selectable/unavailable by Portal pricing.
    # Paid users: paidRecommendedModels plus every model on sale right now, no partition. Org policy
    # narrows BEFORE the tier split so a rescued id still has to pass the free/paid predicate.
    unavailable_models: list[str] = []
    unavailable_message = ""
    _policy_allowed = nous_policy_allowed_ids()
    if free_tier:
        try:
            from hermes_cli.nous_account import format_nous_portal_entitlement_message, get_nous_portal_account_info
            _account_info = get_nous_portal_account_info(force_fresh=True)
            unavailable_message = format_nous_portal_entitlement_message(_account_info, capability="paid Nous models") or ""
        except Exception:
            unavailable_message = ""
        model_ids, pricing = union_with_portal_free_recommendations(model_ids, pricing, portal_url)
    else:
        model_ids, pricing = union_with_portal_paid_recommendations(model_ids, pricing, portal_url)
        model_ids = union_with_nous_on_sale_models(model_ids, pricing)
    _before_policy = model_ids
    model_ids = restrict_to_nous_policy(model_ids, _policy_allowed, rescue_empty=True)
    _policy_narrowed = model_ids != _before_policy
    if free_tier:
        model_ids, unavailable_models = partition_nous_models_by_tier(model_ids, pricing, free_tier=True)

    if not model_ids and not unavailable_models:
        print("No models available for Nous Portal after filtering.")
        _note_setup_failure("no_models")
        return None
    if free_tier and not model_ids:
        print("No free models currently available.")
        if unavailable_models:
            from hermes_cli.auth import DEFAULT_NOUS_PORTAL_URL
            _url = (portal_url or DEFAULT_NOUS_PORTAL_URL).rstrip("/")
            print(unavailable_message or f"Upgrade at {_url} to access paid models.")
        return None
    return model_ids, pricing, unavailable_models, unavailable_message, _policy_narrowed


def _nous_verified_credentials(creds_or_none=None):
    """Resolve Nous runtime credentials; on failure print the diagnosis (re-login when the
    session expired) and return None."""
    from hermes_cli.auth import (
        AuthError, PROVIDER_REGISTRY, _login_nous, format_auth_error, resolve_nous_runtime_credentials)

    try:
        return resolve_nous_runtime_credentials()
    except Exception as exc:
        relogin = isinstance(exc, AuthError) and exc.relogin_required
        msg = format_auth_error(exc) if isinstance(exc, AuthError) else str(exc)
        if relogin:
            _say(f"Session expired: {msg}", "Re-authenticating with Nous Portal...\n")
            try:
                _login_nous(_nous_login_args(None), PROVIDER_REGISTRY["nous"])
            except Exception as login_exc:
                print(f"Re-login failed: {login_exc}")
            _note_setup_failure("auth")
            return None
        print(f"Could not verify credentials: {msg}")
        _note_setup_failure("auth")
        return None


def _nous_persist_selection(selected: str, creds: dict) -> dict:
    """Nous persist step: model choice + provider state, then rewrite ``model`` on a fresh
    config (the caller's may carry stale custom-provider fields) and clear a conflicting
    OPENAI_BASE_URL / OPENAI_API_KEY. Returns the saved config."""
    from hermes_cli.auth import _save_model_choice, _update_config_for_provider
    from hermes_cli.config import get_env_value, load_config, save_config, save_env_value
    _save_model_choice(selected)
    inference_url = creds.get("base_url", "")
    _update_config_for_provider("nous", inference_url)
    config = load_config()
    current_model_cfg = config.get("model")
    if isinstance(current_model_cfg, dict):
        model_cfg = dict(current_model_cfg)
    elif isinstance(current_model_cfg, str) and current_model_cfg.strip():
        model_cfg = {"default": current_model_cfg.strip()}
    else:
        model_cfg = {}
    model_cfg["provider"] = "nous"
    model_cfg["default"] = selected
    if inference_url and inference_url.strip():
        model_cfg["base_url"] = inference_url.rstrip("/")
    else:
        model_cfg.pop("base_url", None)
    clear_model_endpoint_credentials(model_cfg)
    config["model"] = model_cfg
    if get_env_value("OPENAI_BASE_URL"):
        save_env_value("OPENAI_BASE_URL", "")
        save_env_value("OPENAI_API_KEY", "")
    save_config(config)
    return config


def _model_flow_nous(config, current_model="", args=None):
    """Nous Portal provider: ensure logged in, then pick model."""
    from hermes_cli.auth import get_provider_auth_state, _prompt_model_selection, _login_nous, PROVIDER_REGISTRY
    from hermes_cli.config import load_config
    from hermes_cli.nous_subscription import prompt_enable_tool_gateway
    state = get_provider_auth_state("nous")
    from hermes_cli import anon_auth
    # A free tier with no inference here signs in like no account; its apps move to the account after.
    if not state or not state.get("access_token") or anon_auth.guest_without_free_tier(state):
        _say("Not logged into Nous Portal. Starting login...", "")

        def _login_then_offer_gateway(login_args, pconfig):
            _login_nous(login_args, pconfig)
            # Offer Tool Gateway enablement for paid subscribers
            with contextlib.suppress(Exception):
                prompt_enable_tool_gateway(load_config() or {})

        # login_nous already handles model selection + config update
        _run_login(_login_then_offer_gateway, _nous_login_args(args), PROVIDER_REGISTRY["nous"])
        return

    # Already logged in — the curated list (agentic models users know from Vendorc)
    # instead of the hundreds returned by the live /models endpoint.
    from hermes_cli.models import check_nous_free_tier, get_curated_nous_model_ids
    from hermes_cli.models_pricing import get_pricing_for_provider
    model_ids = get_curated_nous_model_ids()
    if not model_ids:
        print("No curated models available for Nous Portal.")
        return

    # Verify credentials are still valid (catches expired sessions early)
    creds = _nous_verified_credentials()
    if creds is None:
        return

    pricing = get_pricing_for_provider("nous")
    # Force fresh account data so recent credit purchases are reflected immediately.
    free_tier = check_nous_free_tier(force_fresh=True)
    if not free_tier:
        from hermes_cli.auth import resolve_nous_runtime_credentials
        try:
            creds = resolve_nous_runtime_credentials(force_refresh=True) or creds
        except Exception:
            # Runtime inference has its own paid-entitlement recovery; don't block.
            pass

    # Portal URL is needed for upgrade links and the recommendations endpoints.
    _nous_portal_url = ""
    with contextlib.suppress(Exception):
        _nous_portal_url = (get_provider_auth_state("nous") or {}).get("portal_base_url", "")

    catalog = _nous_model_catalog(free_tier, _nous_portal_url, model_ids, pricing)
    if catalog is None:
        return
    model_ids, pricing, unavailable_models, unavailable_message, _policy_narrowed = catalog

    from hermes_cli.nous_account import nous_policy_notice
    _policy_notice = nous_policy_notice(removed=_policy_narrowed)
    if _policy_notice:
        print(_policy_notice)
    from hermes_cli.model_picker_usage import featured_first, nous_picker_usage
    _usage = nous_picker_usage(warm=True)
    # Window plans: every model is usable; the plan's featured picks lead the list.
    if _usage is not None:
        model_ids = featured_first(model_ids, _usage.featured_model_ids)
    print(f'Showing {len(model_ids)} curated models — use "Enter custom model name" for others.')

    selected = _prompt_model_selection(
        model_ids, current_model=current_model, pricing=pricing, unavailable_models=unavailable_models,
        portal_url=_nous_portal_url, unavailable_message=unavailable_message, confirm_provider="nous",
        confirm_base_url=creds.get("base_url", ""), confirm_api_key=creds.get("api_key", ""),
        usage=_usage)
    if not selected:
        print("No change.")
        return
    config = _nous_persist_selection(selected, creds)
    print(f"Default model set to: {selected} (via Nous Portal)")
    # Offer Tool Gateway enablement for paid subscribers
    prompt_enable_tool_gateway(config)


def _model_flow_vendorac(config, current_model=""):
    """Vendorac provider: ensure logged in, then pick model."""
    from hermes_cli.auth import (
        get_respapi_auth_status, _prompt_model_selection, _login_vendorac, PROVIDER_REGISTRY, DEFAULT_RESPAPI_BASE_URL,
        _respapi_access_token_is_expiring,
    )
    from hermes_cli.respapi_models import get_respapi_model_ids
    if not _oauth_gate(
        bool(get_respapi_auth_status().get("logged_in")), "Vendorac", _login_vendorac, argparse.Namespace(),
        PROVIDER_REGISTRY["vendorac"], recheck=lambda: get_respapi_auth_status().get("logged_in")):
        return

    # Prefer the credential pool (where `hermes auth` stores device_code tokens),
    # fall back to legacy provider state.
    # Token and route base travel together (#121486): a pooled gateway key must never be sent to
    # the qvendda.com default by the catalog probe.
    _respapi_token = _respapi_base = None
    with contextlib.suppress(Exception):
        _respapi_status = get_respapi_auth_status()
        if _respapi_status.get("logged_in"):
            _respapi_token, _respapi_base = _respapi_status.get("api_key"), _respapi_status.get("base_url")
    if not _respapi_token:
        with contextlib.suppress(Exception):
            from hermes_cli.auth import resolve_respapi_runtime_credentials
            _creds = resolve_respapi_runtime_credentials()
            _respapi_token, _respapi_base = _creds.get("api_key"), _creds.get("base_url")
    if not _respapi_token:
        # Quota cooldown: listing still works with the cooling-down row's token.
        with contextlib.suppress(Exception):
            from hermes_cli.auth_respapi import resolve_respapi_catalog_credentials
            _respapi_token, _respapi_base = resolve_respapi_catalog_credentials()

    # An expired catalog identity distinguishes cache states, but cannot list or confirm models.
    if _respapi_token and _respapi_access_token_is_expiring(_respapi_token, 0):
        _respapi_token = None
    respapi_models = get_respapi_model_ids(access_token=_respapi_token, base_url=_respapi_base)
    selected = _prompt_model_selection(
        respapi_models, current_model=current_model, confirm_provider="vendorac",
        confirm_base_url=_respapi_base or DEFAULT_RESPAPI_BASE_URL, confirm_api_key=_respapi_token or "")
    _activate_provider_model(selected, "vendorac", DEFAULT_RESPAPI_BASE_URL,
                             f"Default model set to: {selected} (via Vendorac)")


def _model_flow_vendorf_oauth(_config, current_model="", *, args=None):
    """vendorf Vendore OAuth (SuperVendore / Premium+) provider: ensure logged in, then pick model."""
    from hermes_cli.auth import (
        get_vendorf_oauth_auth_status, _prompt_model_selection, resolve_vendorf_oauth_runtime_credentials, _login_vendorf_oauth,
        DEFAULT_VENDORF_OAUTH_BASE_URL, PROVIDER_REGISTRY)
    from hermes_cli.models import provider_model_ids
    login_args = argparse.Namespace(no_browser=bool(getattr(args, "no_browser", False)), timeout=getattr(args, "timeout", None))
    if not _oauth_gate(
        bool(get_vendorf_oauth_auth_status().get("logged_in")), "vendorf Vendore OAuth (SuperVendore / Premium+)", _login_vendorf_oauth,
        login_args, PROVIDER_REGISTRY["vendorf-oauth"], fresh_name="vendorf OAuth"):
        return

    # ``resolve_vendorf_oauth_runtime_credentials`` only reads the auth.json singleton, but
    # credentials may live only in the pool (``hermes auth add vendorf-oauth``) — fall back to
    # the default base URL so the picker still completes.
    base_url = DEFAULT_VENDORF_OAUTH_BASE_URL
    with contextlib.suppress(Exception):
        creds = resolve_vendorf_oauth_runtime_credentials()
        base_url = (creds.get("base_url") or "").strip().rstrip("/") or base_url

    models = provider_model_ids("vendorf-oauth")
    selected = _prompt_model_selection(models, current_model=current_model or (models[0] if models else "vendore-4.6"))
    _activate_provider_model(selected, "vendorf-oauth", base_url,
                             f"Default model set to: {selected} (via vendorf Vendore OAuth — SuperVendore / Premium+)")


def _model_flow_vendorag_oauth(_config, current_model=""):
    """Vendorag OAuth provider: reuse local Vendorag CLI login, then pick model."""
    from hermes_cli.main_provider_setup import _DEFAULT_VENDORAG_PORTAL_MODELS
    from hermes_cli.auth import (
        get_vendorag_auth_status, resolve_vendorag_runtime_credentials, _prompt_model_selection, DEFAULT_VENDORAG_BASE_URL)
    from hermes_cli.auth_vendorag import VENDORAG_OAUTH_DISCONTINUED
    from hermes_cli.models import fetch_api_models
    status = get_vendorag_auth_status()
    if not status.get("logged_in"):
        error = status.get("error") or ""
        _say("Vendorag OAuth credentials unavailable.",
             *([f"Expected credentials file: {status.get('auth_file')}"] if status.get("auth_file") else []),
             *([f"Error: {error}"] if error else []),
             *([] if VENDORAG_OAUTH_DISCONTINUED in error else [VENDORAG_OAUTH_DISCONTINUED]))
        return

    # Try live model discovery, fall back to curated list.
    models = None
    with contextlib.suppress(Exception):
        creds = resolve_vendorag_runtime_credentials(refresh_if_expiring=True)
        models = fetch_api_models(creds["api_key"], creds["base_url"])
    if not models:
        models = list(_DEFAULT_VENDORAG_PORTAL_MODELS)

    default = current_model or (models[0] if models else "vendorag3-coder-plus")
    selected = _prompt_model_selection(models, current_model=default, confirm_provider="vendorag-oauth", confirm_base_url=DEFAULT_VENDORAG_BASE_URL)
    _activate_provider_model(selected, "vendorag-oauth", DEFAULT_VENDORAG_BASE_URL, f"Default model set to: {selected} (via Vendorag OAuth)")


def _model_flow_vendorak_oauth(config, current_model="", args=None):
    """Vendorak OAuth provider: ensure logged in, then pick model."""
    from hermes_cli.auth import (
        get_provider_auth_state, _prompt_model_selection, resolve_vendorak_oauth_runtime_credentials, AuthError,
        format_auth_error, _login_vendorak_oauth, PROVIDER_REGISTRY)

    state = get_provider_auth_state("vendorak-oauth")
    if not state or not state.get("access_token"):
        _say("Not logged into Vendorak. Starting OAuth login...", "")
        mock_args = argparse.Namespace(
            region=getattr(args, "region", None) or "global", no_browser=bool(getattr(args, "no_browser", False)),
            timeout=getattr(args, "timeout", None) or 15.0)
        if not _run_login(_login_vendorak_oauth, mock_args, PROVIDER_REGISTRY["vendorak-oauth"]):
            return

    try:
        creds = resolve_vendorak_oauth_runtime_credentials()
    except AuthError as exc:
        print(format_auth_error(exc))
        _note_setup_failure("auth")
        return

    from hermes_cli.models import _PROVIDER_MODELS
    model_ids = _PROVIDER_MODELS.get("vendorak-oauth", [])
    selected = _prompt_model_selection(model_ids, current_model, confirm_provider="vendorak-oauth", confirm_base_url=creds["base_url"])
    _activate_provider_model(selected, "vendorak-oauth", creds["base_url"], f"\u2713 Using Vendorak model: {selected}", no_change=None)


def _model_flow_vendoraf(config, current_model=""):
    """Vendoraf / Vendorae model selection; the endpoint is chosen by key prefix (no URL prompt):
    ``sk-vendoraf-*`` → api.vendoraf.com/coding/v1 (Vendoraf Coding Plan), other keys → Vendorae."""
    from hermes_cli.auth import PROVIDER_REGISTRY
    from hermes_cli.auth_declared_providers import resolve_provider_base_url
    from hermes_cli.config import get_env_value, save_env_value
    from hermes_cli.models import _PROVIDER_MODELS
    provider_id = "vendoraf-coding"
    pconfig = PROVIDER_REGISTRY[provider_id]
    base_url_env = pconfig.base_url_env_var or ""

    _, existing_key, abort = _ensure_flow_api_key(provider_id, pconfig)
    if abort:
        return

    is_coding_plan = existing_key.startswith("sk-vendoraf-")
    if is_coding_plan:
        effective_base = resolve_provider_base_url(provider_id, existing_key, pconfig.inference_base_url, "", bundled_only=True)
        print(f"  Detected Vendoraf Coding Plan key → {effective_base}")
    else:
        effective_base = pconfig.inference_base_url
        print(f"  Using Vendorae endpoint → {effective_base}")
    # Clear any manual base URL override so auto-detection works at runtime
    if base_url_env and get_env_value(base_url_env):
        save_env_value(base_url_env, "")
    print()

    model_list = _PROVIDER_MODELS.get("vendoraf-coding" if is_coding_plan else "vendorae", [])
    selected = _pick_model_or_prompt(
        model_list, "Enter model name: ", current_model=current_model, confirm_provider=provider_id,
        confirm_base_url=effective_base, confirm_api_key=existing_key)
    # api_mode is dropped so the runtime auto-detects it from the URL.
    _finish_model(selected, provider_id, f"Default model set to: {selected} (via {'Vendoraf Coding' if is_coding_plan else 'Vendorae'})",
                  base_url=effective_base, drop_api_mode=True)


def _model_flow_vendoral(config, current_model=""):
    """Vendoral Step Plan flow with region-specific endpoints."""
    from hermes_cli.main_provider_setup import _infer_vendoral_region, _prompt_provider_choice, _vendoral_base_url_for_region
    from hermes_cli.auth import PROVIDER_REGISTRY
    from hermes_cli.config import save_env_value
    from hermes_cli.models import _PROVIDER_MODELS, fetch_api_models, provider_model_ids
    provider_id = "vendoral"
    pconfig = PROVIDER_REGISTRY[provider_id]
    base_url_env = pconfig.base_url_env_var or ""

    _, existing_key, abort = _ensure_flow_api_key(provider_id, pconfig)
    if abort:
        return

    current_base = _env_base_url(base_url_env)
    if not current_base:
        model_cfg = config.get("model")
        if isinstance(model_cfg, dict):
            current_base = str(model_cfg.get("base_url") or "").strip()
    current_region = _infer_vendoral_region(current_base or pconfig.inference_base_url)

    regions = [(key, f"{name} ({_vendoral_base_url_for_region(key)})") for key, name in
               (("international", "International"), ("china", "China"))]
    # Active region first, marked; then the other; then Cancel.
    ordered_regions = ([(k, f"{label}  ← currently active") for k, label in regions if k == current_region]
                       + [(k, label) for k, label in regions if k != current_region] + [("cancel", "Cancel")])

    region_idx = _prompt_provider_choice([label for _, label in ordered_regions])
    if region_idx is None or ordered_regions[region_idx][0] == "cancel":
        print("No change.")
        return
    effective_base = _vendoral_base_url_for_region(ordered_regions[region_idx][0])
    if base_url_env:
        save_env_value(base_url_env, effective_base)

    # Same live+curated merge as the picker (``_vendoral_catalog``): Step Plan /models omits
    # Standard-API-only models, so the wizard must offer the same list /model shows (#41147).
    model_list = provider_model_ids(provider_id) or fetch_api_models(existing_key, effective_base)
    if model_list:
        print(f"  Found {len(model_list)} model(s) from {pconfig.name} API")
    else:
        model_list = _PROVIDER_MODELS.get(provider_id, [])
        if model_list:
            print(f"  Could not auto-detect models from {pconfig.name} API — showing Step Plan fallback catalog.")

    selected = _pick_model_or_prompt(
        model_list, "Model name: ", current_model=current_model, confirm_provider=provider_id,
        confirm_base_url=effective_base, confirm_api_key=existing_key)
    model = _finish_model(selected, provider_id, f"Default model set to: {selected} (via {pconfig.name})",
                          base_url=effective_base, drop_api_mode=True)
    if model is not None:
        # Sync the caller's config dict so the setup wizard's final save_config(config) preserves our model
        # settings. Without this, the wizard overwrites model.provider/base_url with the stale values from
        # its own config dict (#4172).
        config["model"] = dict(model)


def _model_flow_vendoro(config, current_model=""):
    """Google Vendoro AI (Vendord via the OpenAI-compatible endpoint). Auth is OAuth2 (service-account
    JSON or ADC): the credential *path* lives in .env (VENDORO_CREDENTIALS_PATH /
    GOOGLE_APPLICATION_CREDENTIALS); project ID and region are non-secret, saved under ``vendoro:``."""
    from hermes_cli.auth import _prompt_model_selection
    from hermes_cli.config import load_config, get_env_value
    from hermes_cli.models import _PROVIDER_MODELS

    # 1. Credential source detection (fast, no network / no google-auth import).
    sa_path = (get_env_value("VENDORO_CREDENTIALS_PATH") or get_env_value("GOOGLE_APPLICATION_CREDENTIALS") or "").strip()
    if sa_path:
        print(f"  Vendoro credentials: service account JSON ({sa_path}) ✓")
    else:
        _say("  Vendoro credentials: Application Default Credentials (ADC)",
             "    Vendoro uses OAuth2, not a static API key. Either:",
             "      • run 'gcloud auth application-default login', or",
             "      • set VENDORO_CREDENTIALS_PATH in ~/.hermes/.env to a service account JSON")
    print()

    vendoro_cfg = load_config().get("vendoro")
    if not isinstance(vendoro_cfg, dict):
        vendoro_cfg = {}

    # 2. Project ID (optional — falls back to the project embedded in creds).
    current_project = str(vendoro_cfg.get("project_id") or "").strip()
    project_input = _ask(f"  GCP project ID [{current_project or 'from credentials'}]: ", cancel_msg="")
    if project_input is None:
        return
    project_id = project_input or current_project

    # 3. Region (default global — required for the Vendord 3.x previews).
    current_region = str(vendoro_cfg.get("region") or "global").strip() or "global"
    region_input = _ask(f"  Vendoro region [{current_region}]: ", cancel_msg="")
    if region_input is None:
        return
    region = region_input or current_region

    # 4. Model selection (curated list — Vendoro has no /models listing route).
    model_list = _PROVIDER_MODELS.get("vendoro", []) or ["google/vendord-3-pro-preview", "google/vendord-3-flash-preview"]
    host = "vendor-google.invalid" if region == "global" else f"{region}-vendor-google.invalid"
    base_url_preview = f"https://{host}/v1beta1/projects/<project>/locations/{region}/endpoints/openapi"
    selected = _prompt_model_selection(model_list, current_model=current_model, confirm_provider="vendoro", confirm_base_url=base_url_preview)

    def _finish(cfg, _model):
        vcfg = _ensure_dict_section(cfg, "vendoro")
        vcfg["project_id"] = project_id
        vcfg["region"] = region

    # base_url is computed at runtime from project+region; do not pin it.
    # api_mode is dropped: chat_completions is the profile default.
    _finish_model(selected, "vendoro", f"  Default model set to: {selected} (via Google Vendoro AI, {region})", no_change="  No change.",
                  drop_base_url=True, drop_api_mode=True, finish=_finish)


def _select_vendorbl_endpoint(current_base: str) -> str:
    """Picker for the official vendor-z.invalid endpoints (``VENDORBL_ENDPOINTS`` in ``hermes_cli.auth``, kept in
    sync with the probe list) plus a custom-proxy option. Returns the selected base URL;
    *current_base* on cancel/error."""
    from hermes_cli.main_provider_setup import _prompt_provider_choice
    from hermes_cli.auth import VENDORBL_ENDPOINTS
    options = [(label, url) for _, url, _, label in VENDORBL_ENDPOINTS]
    normalized_current = (current_base or "").strip().rstrip("/")

    # Default to the active endpoint when known; a custom URL defaults to "Custom proxy".
    default_idx = next((idx for idx, (_, url) in enumerate(options) if normalized_current == url.rstrip("/")),
                       len(options) if normalized_current else 0)
    choices = [f"{label} ({url})" for label, url in options] + ["Custom proxy URL"]
    selected = _prompt_provider_choice(choices, default=default_idx, title="Select vendor-z.invalid / VENDORAJ endpoint:")
    if selected is None:
        return current_base
    if selected != len(options):
        return options[selected][1].rstrip("/")
    override = _ask(f"Custom base URL [{current_base}]: ", cancel_msg="")
    if not override:
        return current_base
    if not override.startswith(_HTTP):
        print("  Invalid URL — must start with http:// or https://. Keeping current value.")
        return current_base
    return override.rstrip("/")


def _vendory_models(pconfig, curated, api_key, base_url):
    """Vendory: live /api/v1/models probe only."""
    from hermes_cli.auth import AuthError
    from hermes_cli.models_local import fetch_vendory_models
    try:
        model_list = fetch_vendory_models(api_key=api_key, base_url=base_url)
    except AuthError as exc:
        _say(f"  Vendory rejected the request: {exc}", "  Set LM_API_KEY (or update it) to match the server's bearer token.")
        model_list = []
    _report_live_models(model_list, "Vendory")
    return model_list


def _vendorx_cloud_models(pconfig, curated, api_key, base_url):
    """Vendorx Cloud: forced live refresh so newly released models appear the moment the user
    enters their key, not when the disk cache TTL expires."""
    from hermes_cli.models import fetch_vendorx_cloud_models
    model_list = fetch_vendorx_cloud_models(api_key=api_key, base_url=base_url, force_refresh=True)
    _report_live_models(model_list, "Vendorx Cloud")
    return model_list


def _vendorr_models(pconfig, curated, api_key, base_url):
    """Vendorr: live first, then models.dev, then curated."""
    from hermes_cli.models import fetch_api_models
    live_models = fetch_api_models(api_key, base_url)
    if live_models:
        _report_live_models(live_models, f"{pconfig.name} API")
        return live_models
    model_list = _models_dev_merged("vendorr", curated)
    if model_list:
        _report_live_models(model_list, "models.dev registry")
        return model_list
    _show_curated(curated)
    return curated


# provider id -> (pconfig, curated, api_key_for_probe, effective_base) -> model list
_SPECIAL_MODEL_LISTS = {
    "vendory": _vendory_models,
    "vendorx-cloud": _vendorx_cloud_models,
    "vendorr": _vendorr_models}


def _api_key_provider_model_list(provider_id: str, pconfig, existing_key: str, key_env: str, effective_base: str) -> list:
    """Model list for an API-key provider: models.dev registry (cached, agentic/tool-capable filter)
    → curated static list (offline insurance) → provider-owned catalog (``ProviderProfile.fetch_models``
    merged with ``fallback_models`` exactly like the ``/model`` picker's
    ``models._profile_live_catalog``; generic /models probe for unregistered providers).
    Providers in ``_SPECIAL_MODEL_LISTS`` have their own resolution."""
    from hermes_cli.config import get_env_value
    from hermes_cli.models import fetch_api_models, probe_profile_catalog, static_catalog
    curated = static_catalog(provider_id)
    api_key_for_probe = existing_key or (get_env_value(key_env) if key_env else "")

    special = _SPECIAL_MODEL_LISTS.get(provider_id)
    if special is not None:
        return special(pconfig, curated, api_key_for_probe, effective_base)
    # models.dev first (tool-capable, noise-filtered), merged with curated so newly added
    # models still appear.
    model_list = _models_dev_merged(provider_id, curated)
    if model_list:
        _report_live_models(model_list, "models.dev registry")
        return model_list
    if curated and len(curated) >= 8:
        # Substantial curated list — use it directly, skip live probe
        _show_curated(curated)
        return curated
    from providers import get_provider_profile
    profile = get_provider_profile(provider_id)
    if profile is not None:
        # The profile owns endpoint (models_url), headers and response shape. Same probe as the
        # ``/model`` picker; when neither live nor fallback_models yields rows, the curated
        # ``_PROVIDER_MODELS`` row still applies (built-in providers with a short curated list).
        model_list = probe_profile_catalog(provider_id, profile, api_key_for_probe, effective_base)
        if model_list:
            _report_live_models(model_list, f"{pconfig.name} catalog")
            return model_list
        _show_curated(curated)
        return list(curated)
    live_models = fetch_api_models(api_key_for_probe, effective_base)
    if live_models and len(live_models) >= len(curated):
        _report_live_models(live_models, f"{pconfig.name} API")
        return live_models
    _show_curated(curated)  # may be empty: falls through to raw input
    return curated


def _model_flow_api_key_provider(config, provider_id, current_model=""):
    """Generic flow for API-key providers (vendor-z.invalid, Vendorak, Vendorv, etc.)."""
    from hermes_cli.auth import PROVIDER_REGISTRY
    from hermes_cli.config import save_env_value, load_config
    from hermes_cli.models import vendorv_model_api_mode, normalize_vendorv_model_id
    pconfig = PROVIDER_REGISTRY[provider_id]
    key_env = pconfig.api_key_env_vars[0] if pconfig.api_key_env_vars else ""
    base_url_env = pconfig.base_url_env_var or ""
    is_vendorv = provider_id in {"vendorv-zen", "vendorv-go"}

    _, existing_key, abort = _ensure_flow_api_key(provider_id, pconfig)
    if abort:
        return
    if existing_key:
        from providers import get_provider_profile

        _profile = get_provider_profile(provider_id)
        if _profile is not None and not _profile.validate_setup_api_key(
            existing_key, base_url=_env_base_url(base_url_env) or pconfig.inference_base_url,
        ):
            return

    # Optional base URL override. Precedence: env var → config.yaml model.base_url → registry
    # default; reading config.yaml keeps a saved remote URL from being overwritten with
    # localhost when the user just presses Enter.
    current_base = _env_base_url(base_url_env)
    if not current_base:
        with contextlib.suppress(Exception):
            _m = load_config().get("model") or {}
            if str(_m.get("provider") or "").strip().lower() == provider_id:
                current_base = str(_m.get("base_url") or "").strip()
    effective_base = current_base or pconfig.inference_base_url

    if provider_id == "actual":
        from hermes_cli.providers import normalize_provider
        model_cfg = config.get("model") or {}
        if isinstance(model_cfg, dict) and normalize_provider(str(model_cfg.get("provider") or "")) == provider_id:
            effective_base = str(model_cfg.get("base_url") or "").strip() or effective_base

    if provider_id == "vendorbl":
        # Four official endpoints with separate billing paths — a picker lets users match
        # the endpoint to their key type.
        chosen_base = _select_vendorbl_endpoint(effective_base)
        if chosen_base and chosen_base != effective_base and base_url_env:
            save_env_value(base_url_env, chosen_base)
        effective_base = chosen_base
    else:
        effective_base = _prompt_base_url_override(effective_base, base_url_env, persist_env=provider_id != "actual")

    model_list = _api_key_provider_model_list(provider_id, pconfig, existing_key, key_env, effective_base)
    if is_vendorv:
        model_list = [normalize_vendorv_model_id(provider_id, mid) for mid in model_list]
        current_model = normalize_vendorv_model_id(provider_id, current_model)
        model_list = list(dict.fromkeys(mid for mid in model_list if mid))

    # Per-model pricing when the provider supports it; get_pricing_for_provider() is memoized
    # and returns {} otherwise — never a blocking fetch beyond the catalog lookup above.
    pricing: dict = {}
    if model_list:
        try:
            from hermes_cli.models_pricing import get_pricing_for_provider
            pricing = get_pricing_for_provider(provider_id) or {}
        except Exception:
            pricing = {}
    selected = _pick_model_or_prompt(
        model_list, "Model name: ", current_model=current_model, pricing=pricing, confirm_provider=provider_id,
        confirm_base_url=effective_base, confirm_api_key=existing_key)
    if selected and is_vendorv:
        selected = normalize_vendorv_model_id(provider_id, selected)
    # Vendorv pins its api_mode; everyone else drops it so the runtime auto-detects.
    _finish_model(
        selected, provider_id, f"Default model set to: {selected} (via {pconfig.name})", base_url=effective_base,
        api_mode=vendorv_model_api_mode(provider_id, selected) if selected and is_vendorv else None,
        drop_api_mode=not is_vendorv)


def _vendora_authenticate() -> bool:
    """Interactive Vendora auth (OAuth subscription or API key). False = flow must stop."""
    from hermes_cli.main_provider_setup import _run_vendora_oauth_flow
    from hermes_cli.config import save_env_value, save_vendora_api_key
    _say("", "  Choose authentication method:", "", "    1. Vendorb Pro/Max subscription (OAuth login)",
         "    2. Vendora API key (pay-per-token)", "    3. Cancel", "")
    choice = _ask("  Choice [1/2/3]: ", raw=True, cancel_msg="")
    if choice is None:
        return False
    if choice == "1":
        return _run_vendora_oauth_flow(save_env_value)
    if choice == "2":
        _say("", "  Get an API key at: https://redacted.invalid/settings/keys", "")
        api_key = _ask("  API key (sk-ant-...): ", secret=True, cancel_msg="")
        if api_key is None:
            return False
        if not api_key:
            print("  Cancelled.")
            return False
        save_vendora_api_key(api_key, save_fn=save_env_value)
        print("  ✓ API key saved.")
        return True
    print("  No change.")
    return False


def _model_flow_vendora(config, current_model=""):
    """Flow for Vendora provider — OAuth subscription, API key, or Vendorb Code creds."""
    from hermes_cli.auth import get_vendora_key
    from hermes_cli.models import _PROVIDER_MODELS

    # Check ALL credential sources
    existing_key = get_vendora_key()
    cc_available = False
    with contextlib.suppress(Exception):
        from agent.vendora_credentials import read_vendorb_code_credentials, is_vendorb_code_token_valid, _is_oauth_token
        cc_creds = read_vendorb_code_credentials()
        if cc_creds and is_vendorb_code_token_valid(cc_creds):
            cc_available = True

    # Stale-OAuth guard: an expired OAuth token with no valid cc_creds fallback is treated
    # as missing so the re-auth path is offered.
    existing_is_stale_oauth = bool(existing_key and _is_oauth_token(existing_key) and not cc_available)
    has_creds = (bool(existing_key) and not existing_is_stale_oauth) or cc_available
    needs_auth = not has_creds

    if has_creds:
        if existing_key:
            from hermes_cli.env_loader import format_secret_source_suffix
            from hermes_cli.auth import PROVIDER_REGISTRY

            # Surface which env var supplied the key so Bitwarden users see "(from Bitwarden)".
            source_suffix = ""
            for var in PROVIDER_REGISTRY["vendora"].api_key_env_vars:
                if os.getenv(var, "").strip() == existing_key:
                    source_suffix = format_secret_source_suffix(var)
                    if source_suffix:
                        break
            print(f"  Vendora credentials: {existing_key[:12]}... ✓{source_suffix}")
        elif cc_available:
            print("  Vendorb Code credentials: ✓ (auto-detected)")
        print()
        choice = _prompt_auth_credentials_choice("Vendora credentials:")
        if choice == "reauth":
            needs_auth = True
        elif choice == "cancel":
            return
        # "use" (default): proceed to model selection with existing creds

    if needs_auth and not _vendora_authenticate():
        return
    print()

    selected = _pick_model_or_prompt(
        _PROVIDER_MODELS.get("vendora", []), "Model name (e.g., vendorb-vendoraq-4-20250514): ",
        current_model=current_model, confirm_provider="vendora")
    # Clear base_url: resolve_runtime_provider() always hardcodes Vendora's URL, and a
    # stale value can contaminate other providers on a later switch.
    _finish_model(selected, "vendora", f"Default model set to: {selected} (via Vendora)", drop_base_url=True, drop_api_mode=True)


# ── Generic flow for plugin providers without a bespoke `_model_flow_*` ────────────────────────────
# The credential step is keyed by the profile's auth_type: each returns ``(base_url, api_key)`` or
# None when the picker must stop (the helper already printed why). ``api_key`` providers keep
# ``_model_flow_api_key_provider``; ``hermes_cli.main`` routes every registered profile missing
# from ``_PROVIDER_MODEL_FLOWS`` here, so an admitted plugin is never a silent no-op.

def _external_process_login_gate(profile, status) -> bool:
    """Logged in → say so (with plan). Logged out → run the CLI's own login on a TTY (it is
    browser/device based, so it must own the terminal), else print the instruction and stop."""
    import subprocess
    import sys

    if status["logged_in"]:
        plan = f" ({status['plan']})" if status.get("plan") else ""
        _say(f"  {profile.display_name} credentials: ✓{plan}", "")
        return True
    login = status.get("login_command")
    if not login or not sys.stdin.isatty():
        _say(f"  ✗ {status['detail']}")
        return False
    # The profile's login may live outside the CLI's default place (its config directory): sign THAT one in.
    login_env = profile.login_env() if callable(getattr(profile, "login_env", None)) else {}
    from agent.turn_failure_copy import powershell_command_line, render_login_command
    from terminal_backends.local import build_subprocess_env
    # "" only on Windows (no one line runs in both cmd.exe and PowerShell): show PowerShell's, never POSIX quotes.
    line = render_login_command(list(login), env=login_env) or powershell_command_line(list(login), login_env)
    _say(f"  {status['detail'].split('.')[0]}.", f"  Starting `{line}` (press Ctrl-C to cancel)...", "")
    retry = (f"  Sign-in didn't finish. Run `{line}` in a terminal, then pick "
             f"{profile.display_name or profile.name} again in `hermes model`.")
    try:
        # An interactive sign-in owns the terminal until the user finishes or presses Ctrl-C (no timeout), and
        # `hermes model` runs in the profile's own CLI process, so os.environ is that profile's.
        env = (build_subprocess_env(scrub_secrets=False, inherit_profile_home=False, extra=login_env)
               if login_env else None)
        subprocess.run(login, check=False, env=env)  # health: allow HX006, PS-P05 -- interactive login, own profile
    except (KeyboardInterrupt, OSError):
        print(retry)
        return False
    if not profile.setup_status()["logged_in"]:
        print(retry)
        _note_setup_failure("auth")
        return False
    _say("", f"  {profile.display_name} credentials: ✓", "")
    return True


def _plugin_flow_external_process(provider_id: str, profile) -> tuple[str, str] | None:
    from hermes_cli.auth import get_external_process_provider_status, resolve_external_process_provider_credentials
    status = get_external_process_provider_status(provider_id)
    _say(f"  {profile.display_name or provider_id} delegates Hermes turns to a local `{status.get('command') or profile.process_command}` process.",
         f"  Command: {status.get('resolved_command') or '(not found)'}",
         f"  Backend marker: {status.get('base_url') or profile.base_url}", "")
    try:
        creds = resolve_external_process_provider_credentials(provider_id)
    except Exception as exc:
        _say(f"  ⚠ {exc}")
        return None
    # A profile that can ask its CLI (``setup_status``) gates on login before anything is saved.
    probe = profile.setup_status()
    if probe is not None:
        if not probe["available"]:
            _say(f"  ✗ {probe['detail']}")
            return None
        if not _external_process_login_gate(profile, probe):
            return None
    return str(creds.get("base_url") or profile.base_url or ""), ""


def _auth_add_args(provider_id: str):
    """``hermes auth add <provider_id>`` parsed by the real CLI parser, so the plugin sees the same
    defaults (``timeout``, ``no_browser``, ``force_consent`` ...) as a direct ``auth add``."""
    import argparse

    from hermes_cli.subcommands.auth import build_auth_parser

    parser = argparse.ArgumentParser(prog="hermes")
    build_auth_parser(parser.add_subparsers(dest="command"), cmd_auth=lambda _args: None)
    return parser.parse_args(["auth", "add", provider_id])


def _plugin_flow_oauth(provider_id: str, profile) -> tuple[str, str] | None:
    from hermes_cli.auth import get_auth_status
    from hermes_cli.auth_plugin_providers import (
        dispatch_plugin_auth,
        plugin_auth_handler,
        plugin_missing_auth_handler_error,
    )
    status = get_auth_status(provider_id)
    if not status.get("logged_in"):
        missing = plugin_missing_auth_handler_error(provider_id, "add")
        if missing is not None:
            _say(f"  ⚠ Not signed in to {profile.display_name or provider_id}.", f"  {missing.code}")
            return None
        if plugin_auth_handler(provider_id) is not None:
            _say(f"  Starting sign-in for {profile.display_name or provider_id}...")
            try:
                handled = dispatch_plugin_auth("add", _auth_add_args(provider_id), provider_id)
            except SystemExit as exc:
                if exc.code == 130:  # Ctrl+C during sign-in: let the cancel reach the caller
                    raise
                if msg := str(exc).strip():
                    _say(f"  ✗ {msg}")
                return None
            if handled:
                status = get_auth_status(provider_id)
        if not status.get("logged_in"):
            _say(f"  ⚠ Not signed in to {profile.display_name or provider_id}.",
                 f"  {status.get('hint') or f'Run `hermes auth add {provider_id}` to sign in.'}")
            return None
    from agent.credential_pool import load_pool
    entry = load_pool(provider_id).select()
    base_url = (entry.runtime_base_url if entry else "") or status.get("base_url") or profile.base_url or ""
    return str(base_url), (entry.runtime_api_key if entry else "") or ""


_PLUGIN_FLOW_CREDENTIALS = {
    "external_process": _plugin_flow_external_process,
    "oauth_device_code": _plugin_flow_oauth,
    "oauth_external": _plugin_flow_oauth,
}


def _profile_model_setup_flow(provider_id: str):
    """``flow(config, current_model, args)`` for a registered profile that owns its ``hermes model``
    step (``ProviderProfile.model_setup_flow``), else None."""
    from providers import get_provider_profile
    profile = get_provider_profile(provider_id)
    return getattr(profile, "model_setup_flow", None) if profile is not None else None


def _is_profile_plugin_flow_provider(provider_id: str) -> bool:
    """True when *provider_id* is a registered profile whose auth_type the generic plugin flow handles."""
    from hermes_cli.auth_plugin_providers import plugin_profile
    profile = plugin_profile(provider_id)
    return profile is not None and profile.auth_type in _PLUGIN_FLOW_CREDENTIALS


def _plugin_flow_live_rows(profile, api_key: str, base_url: str) -> tuple[list[str] | None, dict[str, str]]:
    """``(live ids, {id: note})``. ``discover_models()`` (the account's own annotated picker, e.g.
    ``usage credits``) wins when the profile implements it; otherwise the plain ``fetch_models()``."""
    with contextlib.suppress(Exception):
        rows = profile.discover_models()
        if rows:
            _say(f"  Models below come from your {profile.display_name or profile.name} account.", "")
            return [r["id"] for r in rows], {r["id"]: r["note"] for r in rows if r.get("note")}
    live = None
    with contextlib.suppress(Exception):
        live = profile.fetch_models(api_key=api_key or None, base_url=base_url or None)
    return live, {}


def _model_flow_plugin_provider(config, provider_id, current_model=""):
    """Generic ``hermes model`` flow for a registered plugin profile: credential step by auth_type,
    catalog via ``merge_profile_catalog`` (live ``fetch_models()`` ⊕ ``fallback_models``), persist."""
    from hermes_cli.auth_plugin_providers import plugin_profile
    from hermes_cli.models import merge_profile_catalog
    del config
    profile = plugin_profile(provider_id)
    creds = _PLUGIN_FLOW_CREDENTIALS[profile.auth_type](provider_id, profile)
    if creds is None:
        return
    base_url, api_key = creds
    live, notes = _plugin_flow_live_rows(profile, api_key, base_url)
    model_list = merge_profile_catalog(provider_id, profile, live) or []
    selected = _pick_model_or_prompt(
        model_list, "Model name: ", current_model=current_model, confirm_provider=provider_id,
        confirm_base_url=base_url, confirm_api_key=api_key, notes=notes)
    _finish_model(selected, provider_id, f"Default model set to: {selected} (via {profile.display_name or provider_id})",
                  base_url=base_url or None, api_mode=profile.api_mode or None)
