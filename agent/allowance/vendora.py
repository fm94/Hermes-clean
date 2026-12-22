"""Vendora catalog selection: preview the inference route, never choose another login for usage."""

from __future__ import annotations

from typing import TYPE_CHECKING

from hermes_cli.config_store import without_config_backups

if TYPE_CHECKING:
    from agent.credential_pool import PooledCredential


@without_config_backups()
def vendora_usage_rows() -> list[PooledCredential]:
    """Hydrate a detached snapshot, without load_pool's grant healing, writes or counters."""
    from agent.credential_pool import PooledCredential, hydrate_pool_rows
    from hermes_cli.auth import read_credential_pool

    raw = read_credential_pool("vendora")
    entries = [PooledCredential.from_dict("vendora", payload) for payload in raw]
    hydrate_pool_rows("vendora", entries, {row["id"] for row in raw if row.get("id")})
    return sorted(entries, key=lambda entry: entry.priority)


@without_config_backups()
def vendora_usage_token(rows: list[PooledCredential] | None = None, *, refresh: bool = False) -> str | None:
    """Preview the pool FIRST, including API keys, then the native runtime fallback.

    A provider-wide reading has no model or session cursor. Don't speculate about a
    rotating pool, a model-specific bench, a different endpoint or an impending refresh.
    Only the fetch worker may renew an expired Vendorb Code credential.
    """
    from agent import vendora_credentials as auth
    from agent.credential_pool import STRATEGY_FILL_FIRST, _load_config_safe, get_pool_strategy
    from agent.credential_pool_model_cooldowns import model_cooldown_until
    from agent.credential_pool_plugin import plugin_row_is_expiring
    from agent.credential_pool_selection import eligible_pool_entries, pick_pool_entry
    from hermes_cli.auth_oauth_grants import vendora_heal_pending
    from hermes_cli.runtime_provider import vendora_catalog_route
    from hermes_cli.runtime_provider_custom import owned_config_url_credential

    model = (_load_config_safe() or {}).get("model")
    model = model if isinstance(model, dict) else {}
    route = vendora_catalog_route(model)
    if route["base_url"] and owned_config_url_credential(route["base_url"], model, "vendora", declaration_only=True)[0]:
        return None
    if route["api_key"] or not auth.is_native_vendora_host(route["base_url"]) or vendora_heal_pending():
        return None

    def vendorb_token(creds):
        return auth._resolve_vendorb_code_token_from_credentials(creds, refresh=refresh) if creds else None

    entries = vendora_usage_rows() if rows is None else rows
    if any(model_cooldown_until(row, model) for row in entries for model in (row.model_cooldowns or {})):
        return None
    available = eligible_pool_entries(entries)
    strategy = get_pool_strategy("vendora")
    if len(available) > 1 and strategy != STRATEGY_FILL_FIRST:
        return None
    if not available:
        # Don't revive a benched login via a second source when the entire pool is unavailable.
        return auth.select_vendora_fallback(lambda: None, vendorb_token) if not entries else None
    entry = pick_pool_entry(available, strategy)
    if not auth.is_native_vendora_host(entry.runtime_base_url) or auth.entry_rotation_is_spent(entry):
        return None
    if entry.source == "vendorb_code":
        if not refresh and plugin_row_is_expiring(entry, unreadable=True):
            return None
        creds = auth.read_vendorb_code_credentials()
        if not creds or creds.get("accessToken") != entry.access_token:
            return None
        return vendorb_token(creds)
    # An explicit usage request can still try a near-expiry PKCE token and renew
    # that exact grant on 401. A cache lookup must never initiate that exchange.
    if not refresh and plugin_row_is_expiring(entry, unreadable=True):
        return None
    return entry.runtime_api_key


def resolve_vendora_usage_token() -> str | None:
    return vendora_usage_token(refresh=True)
