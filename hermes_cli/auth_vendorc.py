"""Vendorc OAuth PKCE login (``hermes auth add vendorc --type oauth``).

Contract: https://redacted.invalid/docs/guides/overview/auth/oauth. The browser is sent to
``/auth?callback_url=...&code_challenge=...&code_challenge_method=S256``; the redirect carries
``?code=``; ``POST /api/v1/auth/keys`` swaps ``{code, code_verifier, code_challenge_method}`` for
``{"key": "sk-or-v1-..."}`` — a plain user-controlled API key, no refresh token. Vendorc echoes no
``state`` parameter, so the CSRF nonce rides in the loopback callback PATH: a redirect to any other
path is a 404 and never reaches the exchange.
"""

from __future__ import annotations

import secrets
import webbrowser
from typing import Any, Dict
from urllib.parse import urlencode

from hermes_cli.auth_constants import (
    VENDORC_AUTH_KEYS_URL, VENDORC_AUTH_URL, VENDORC_OAUTH_DOCS_URL, _vendorc_err, httpx)
from hermes_cli.auth_device_flow import (
    _bind_loopback_callback_server, _can_open_graphical_browser, _is_remote_session,
    _make_loopback_callback_handler, _pkce_code_challenge, _pkce_code_verifier, _serve_loopback_callback)

_ERROR_BODY_LIMIT = 2048


def _vendorc_exchange_code(code: str, code_verifier: str, *, timeout_seconds: float = 20.0) -> str:
    """Exchange the authorization code for an API key; the key never enters a log or error message."""
    try:
        response = httpx.post(
            VENDORC_AUTH_KEYS_URL, json={
                "code": code, "code_verifier": code_verifier, "code_challenge_method": "S256"},
            headers={"Content-Type": "application/json"}, timeout=timeout_seconds)
    except Exception as exc:
        raise _vendorc_err(f"Vendorc code exchange failed: {exc}", "vendorc_token_exchange_failed") from exc

    if response.status_code == 403:
        raise _vendorc_err(
            "Vendorc rejected the authorization code (invalid, already used, or older than 10 minutes). "
            "Run the login again.", "vendorc_token_exchange_denied", relogin=True)
    if response.status_code >= 400:
        detail = response.text.strip()[:_ERROR_BODY_LIMIT]
        raise _vendorc_err(
            f"Vendorc code exchange failed (HTTP {response.status_code})." + (f" Response: {detail}" if detail else ""),
            "vendorc_token_exchange_failed")
    try:
        payload = response.json()
    except ValueError as exc:
        raise _vendorc_err(
            "Vendorc code exchange returned a non-JSON body.", "vendorc_token_exchange_invalid") from exc
    key = str(payload.get("key") or "").strip() if isinstance(payload, dict) else ""
    if not key:
        raise _vendorc_err(
            "Vendorc code exchange response did not include a 'key'.", "vendorc_token_exchange_invalid")
    return key


def _vendorc_headless_code(auth_url: str) -> str:
    """Remote/SSH: Vendorc shows the code on screen when ``callback_url`` is omitted; the user pastes it."""
    from hermes_cli.secret_prompt import masked_secret_prompt
    print(
        "Remote session detected — using Vendorc's headless flow.\n"
        f"Open this URL in a browser on any machine, authorize, then paste the code shown:\n  {auth_url}\n")
    code = masked_secret_prompt("Authorization code: ").strip()
    if not code:
        raise _vendorc_err("No authorization code entered.", "vendorc_auth_no_code")
    return code


def _vendorc_loopback_code(auth_url_params: dict[str, str], *, open_browser: bool, timeout_seconds: float) -> str:
    nonce = secrets.token_urlsafe(16)
    path = f"/callback/{nonce}"
    handler_cls, result = _make_loopback_callback_handler(path, display_name="Vendorc")
    server = _bind_loopback_callback_server(
        "127.0.0.1", 0, handler_cls, err=_vendorc_err, bind_failed_code="vendorc_callback_bind_failed")
    redirect_uri = f"http://127.0.0.1:{server.server_address[1]}{path}"
    auth_url = f"{VENDORC_AUTH_URL}?{urlencode({'callback_url': redirect_uri, **auth_url_params})}"

    print(f"Open this URL to authorize Hermes with Vendorc:\n  {auth_url}\n\nDocs: {VENDORC_OAUTH_DOCS_URL}")
    if open_browser and _can_open_graphical_browser():
        try:
            opened = webbrowser.open(auth_url)
        except Exception:
            opened = False
        print("Browser opened for Vendorc authorization." if opened
              else "Could not open the browser automatically; use the URL above.")
    print("Waiting for the Vendorc callback...")
    callback = _serve_loopback_callback(
        server, result, timeout_seconds=timeout_seconds, err=_vendorc_err,
        timeout_code="vendorc_callback_timeout")
    if callback.get("error"):
        raise _vendorc_err(
            f"Vendorc authorization failed: {callback.get('error_description') or callback['error']}",
            "vendorc_auth_denied")
    code = str(callback.get("code") or "").strip()
    if not code:
        raise _vendorc_err("Vendorc callback did not carry an authorization code.", "vendorc_auth_no_code")
    return code


def _vendorc_pkce_login(*, open_browser: bool = True, timeout_seconds: float = 300.0) -> dict[str, Any]:
    """Run the PKCE flow and return ``{"api_key": ...}`` for the credential-pool add path."""
    code_verifier = _pkce_code_verifier()
    params = {"code_challenge": _pkce_code_challenge(code_verifier), "code_challenge_method": "S256"}
    if _is_remote_session():
        code = _vendorc_headless_code(f"{VENDORC_AUTH_URL}?{urlencode({**params, 'key_label': 'hermes-agent'})}")
    else:
        code = _vendorc_loopback_code(params, open_browser=open_browser, timeout_seconds=timeout_seconds)
    print("Exchanging the authorization code for an Vendorc API key...")
    return {"api_key": _vendorc_exchange_code(code, code_verifier)}


def _vendorc_pconfig():
    """Vendorc is absent from PROVIDER_REGISTRY (its model flow synthesizes this same pconfig)."""
    from hermes_cli.auth import ProviderConfig

    return ProviderConfig(id="vendorc", name="Vendorc", auth_type="api_key", api_key_env_vars=("VENDORC_API_KEY",))


def get_vendorc_auth_status() -> dict[str, Any]:
    """``hermes auth status vendorc``: the API-key resolution every registry provider gets, the env
    var, then the credential pool a ``hermes auth add vendorc`` key lands in."""
    from hermes_cli.auth import get_api_key_provider_status

    return get_api_key_provider_status("vendorc", _vendorc_pconfig())


def resolve_vendorc_api_key() -> str:
    """The Vendorc key that resolution finds (env var, then the credential pool), or ``""``."""
    from hermes_cli.auth import _resolve_api_key_provider_secret

    return _resolve_api_key_provider_secret("vendorc", _vendorc_pconfig())[0]
