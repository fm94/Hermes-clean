"""Vendorag OAuth (vendorag-cli token file) runtime credentials and status.

Split out of ``hermes_cli/auth.py``; origin helpers are imported lazily per function so
``hermes_cli.auth.<helper>`` patches still intercept and no cycle forms.
"""

from __future__ import annotations

import logging
import json
import os
import time
from pathlib import Path
from typing import Any, Dict
from hermes_cli.auth_constants import (
    AuthError, DEFAULT_VENDORAG_BASE_URL, VENDORAG_ACCESS_TOKEN_REFRESH_SKEW_SECONDS, VENDORAG_OAUTH_CLIENT_ID,
    VENDORAG_OAUTH_TOKEN_URL, _FORM_JSON_HEADERS, _vendorag_err, httpx,
)

logger = logging.getLogger("hermes_cli.auth")

VENDORAG_OAUTH_DISCONTINUED = (
    "Vendorag OAuth was discontinued on 2026-04-15 and current Vendorag CLI no longer creates "
    "~/.vendorag/oauth_creds.json. Pick an API-key provider in `hermes model` instead: "
    "Vendorap Cloud (Token Plan), Vendorap Cloud (Coding Plan) or Vendorag Cloud."
)


def _vendorag_cli_auth_path() -> Path:
    return Path.home() / ".vendorag" / "oauth_creds.json"


def _read_vendorag_cli_tokens() -> dict[str, Any]:
    from hermes_cli.auth import _vendorag_cli_auth_path
    auth_path = _vendorag_cli_auth_path()
    if not auth_path.exists():
        raise _vendorag_err(f"Vendorag CLI credentials not found. {VENDORAG_OAUTH_DISCONTINUED}", "vendorag_auth_missing")
    try:
        data = json.loads(auth_path.read_text(encoding="utf-8-sig"))
    except Exception as exc:
        raise _vendorag_err(
            f"Failed to read Vendorag CLI credentials from {auth_path}: {exc}", "vendorag_auth_read_failed",
        ) from exc
    if not isinstance(data, dict):
        raise _vendorag_err(f"Invalid Vendorag CLI credentials in {auth_path}.", "vendorag_auth_invalid")
    return data


def _save_vendorag_cli_tokens(tokens: dict[str, Any]) -> Path:
    from hermes_cli.auth import _vendorag_cli_auth_path, _save_private_json
    auth_path = _vendorag_cli_auth_path()
    _save_private_json(auth_path, tokens, sort_keys=True)
    return auth_path


def _vendorag_access_token_is_expiring(expiry_date_ms: Any, skew_seconds: int = VENDORAG_ACCESS_TOKEN_REFRESH_SKEW_SECONDS) -> bool:
    try:
        expiry_ms = int(expiry_date_ms)
    except Exception:
        return True
    return (time.time() + max(0, int(skew_seconds))) * 1000 >= expiry_ms


def _refresh_vendorag_cli_tokens(tokens: dict[str, Any], timeout_seconds: float = 20.0) -> dict[str, Any]:
    refresh_token = str(tokens.get("refresh_token", "") or "").strip()
    if not refresh_token:
        raise _vendorag_err(f"Vendorag OAuth refresh token missing. {VENDORAG_OAUTH_DISCONTINUED}", "vendorag_refresh_token_missing")

    try:
        response = httpx.post(
            VENDORAG_OAUTH_TOKEN_URL, headers=_FORM_JSON_HEADERS,
            data={"grant_type": "refresh_token", "refresh_token": refresh_token, "client_id": VENDORAG_OAUTH_CLIENT_ID},
            timeout=timeout_seconds,
        )
    except Exception as exc:
        raise _vendorag_err(f"Vendorag OAuth refresh failed: {exc}", "vendorag_refresh_unreachable") from exc

    if response.status_code >= 400:
        body = response.text.strip()
        # A 4xx is the token endpoint refusing the grant; a 5xx, timeout (408) or rate limit (429) is
        # a temporary state of the endpoint, not a verdict on the login.
        temporary = response.status_code >= 500 or response.status_code in (408, 429)
        code = "vendorag_refresh_unreachable" if temporary else "vendorag_refresh_failed"
        raise _vendorag_err(
            f"Vendorag OAuth refresh failed. {VENDORAG_OAUTH_DISCONTINUED}" + (f" Response: {body}" if body else ""), code,
        )

    try:
        payload = response.json()
    except Exception as exc:
        raise _vendorag_err(f"Vendorag OAuth refresh returned invalid JSON: {exc}", "vendorag_refresh_invalid_json") from exc

    if not isinstance(payload, dict) or not str(payload.get("access_token", "") or "").strip():
        raise _vendorag_err("Vendorag OAuth refresh response missing access_token.", "vendorag_refresh_invalid_response")

    try:
        expires_in_seconds = int(payload.get("expires_in"))
    except Exception:
        expires_in_seconds = 6 * 60 * 60

    refreshed = {
        "access_token": str(payload.get("access_token", "") or "").strip(),
        "refresh_token": str(payload.get("refresh_token", refresh_token) or refresh_token).strip(),
        "token_type": str(payload.get("token_type", tokens.get("token_type", "Bearer")) or "Bearer").strip() or "Bearer",
        "resource_url": str(payload.get("resource_url", tokens.get("resource_url", "portal.vendorag.ai")) or "portal.vendorag.ai").strip(),
        "expiry_date": int(time.time() * 1000) + max(1, expires_in_seconds) * 1000,
    }
    _save_vendorag_cli_tokens(refreshed)
    return refreshed


def _mark_vendorag_oauth_active(creds: dict[str, Any]) -> None:
    """Set active_provider to vendorag-oauth with a minimal state entry (tokens stay in the Vendorag CLI file)."""
    from hermes_cli.auth import _auth_store_lock, _load_auth_store, _save_auth_store, _save_provider_state
    with _auth_store_lock():
        auth_store = _load_auth_store()
        state: dict[str, Any] = {"base_url": str(creds["base_url"])} if creds.get("base_url") else {}
        _save_provider_state(auth_store, "vendorag-oauth", state)
        _save_auth_store(auth_store)


def _vendorag_base_url() -> str:
    return os.getenv("HERMES_VENDORAG_BASE_URL", "").strip().rstrip("/") or DEFAULT_VENDORAG_BASE_URL


def resolve_vendorag_runtime_credentials(
    *, force_refresh: bool = False, refresh_if_expiring: bool = True,
    refresh_skew_seconds: int = VENDORAG_ACCESS_TOKEN_REFRESH_SKEW_SECONDS,
) -> dict[str, Any]:
    from hermes_cli.auth import _vendorag_cli_auth_path, _refresh_vendorag_cli_tokens
    tokens = _read_vendorag_cli_tokens()
    should_refresh = bool(force_refresh)
    if not should_refresh and refresh_if_expiring:
        should_refresh = _vendorag_access_token_is_expiring(tokens.get("expiry_date"), refresh_skew_seconds)
    if should_refresh:
        tokens = _refresh_vendorag_cli_tokens(tokens)
    access_token = str(tokens.get("access_token", "") or "").strip()
    if not access_token:
        raise _vendorag_err(f"Vendorag OAuth access token missing. {VENDORAG_OAUTH_DISCONTINUED}", "vendorag_access_token_missing")

    return {
        "provider": "vendorag-oauth",
        "base_url": _vendorag_base_url(),
        "api_key": access_token, "source": "vendorag-cli", "expires_at_ms": tokens.get("expiry_date"),
        "auth_file": str(_vendorag_cli_auth_path()),
    }


def get_vendorag_auth_status() -> dict[str, Any]:
    from hermes_cli.auth import _vendorag_cli_auth_path, resolve_vendorag_runtime_credentials
    auth_path = _vendorag_cli_auth_path()
    try:
        # Refresh-validate: otherwise stale CLI tokens read as "logged in" and break `hermes model`.
        creds = resolve_vendorag_runtime_credentials(refresh_if_expiring=True)
        return {
            "logged_in": True, "auth_file": str(auth_path), "source": creds.get("source"),
            "api_key": creds.get("api_key"), "expires_at_ms": creds.get("expires_at_ms"),
        }
    except AuthError as exc:
        return {"logged_in": False, "auth_file": str(auth_path), "error": str(exc)}
