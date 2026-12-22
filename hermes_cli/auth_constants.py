"""Shared constants, the lazy ``httpx`` proxy and :class:`AuthError` for the auth package.

Pure leaf: imports nothing from ``hermes_cli.auth`` so the per-provider modules
(``auth_nous``, ``auth_respapi``, ...) can import it at module scope without cycles."""

from __future__ import annotations

import base64
import json
import math
import time
from typing import Any, Callable, Dict, Optional


# httpx is imported lazily (~30ms) because hermes_cli.auth is on the interactive-CLI startup path
# (credential_pool -> auxiliary_client -> cli_commands_mixin). The proxy resolves on first attribute
# access; ``from __future__ import annotations`` keeps ``httpx.Client`` annotations unevaluated.
import importlib as _importlib
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    import httpx
else:
    class _LazyHttpx:
        __slots__ = ("_mod",)

        def __init__(self) -> None:
            object.__setattr__(self, "_mod", None)

        def _resolve(self):
            mod = object.__getattribute__(self, "_mod")
            if mod is None:
                mod = _importlib.import_module("httpx")
                object.__setattr__(self, "_mod", mod)
            return mod

        def __getattr__(self, name):
            return getattr(self._resolve(), name)

        # set/del forward to the real module so monkeypatch.setattr("hermes_cli.auth.httpx.Client")
        # keeps working in tests.
        def __setattr__(self, name, value):
            setattr(self._resolve(), name, value)

        def __delattr__(self, name):
            delattr(self._resolve(), name)

    httpx = _LazyHttpx()

# ── Constants ───────────────────────────────────────────────────────────────────────────────────────

AUTH_STORE_VERSION = 1
AUTH_LOCK_TIMEOUT_SECONDS = 15.0

# Nous Portal defaults
DEFAULT_NOUS_PORTAL_URL = "https://portal.nousresearch.com"
DEFAULT_NOUS_INFERENCE_URL = "https://inference-api.nousresearch.com/v1"
# The free tier's (anonymous account) inference host. NAS hands it to the client on every token
# exchange (``inference_base_url``); this literal is the fallback when that field is absent or fails
# the host allowlist, because the paid host cross-refuses an anonymous JWT with a 400.
DEFAULT_NOUS_WELCOME_URL = "https://welcome-api.nousresearch.com/v1"
DEFAULT_NOUS_CLIENT_ID = "hermes-cli"
# On every guest minted since the welcome trial: True when the desktop's first install claimed it
# (``hermes_cli.welcome_trial``), False for a connector mint. Absent = minted before the trial existed.
WELCOME_CLAIM_FLAG = "welcome_claim"
NOUS_INFERENCE_INVOKE_SCOPE = "inference:invoke"
NOUS_BILLING_MANAGE_SCOPE = "billing:manage"
# Lets a ``hermes-cli`` login open, create and start Hermes Cloud machines (``hermes_cli/cloud_agents``).
NOUS_CLOUD_AGENTS_MANAGE_SCOPE = "cloud_agents:manage"
DEFAULT_NOUS_SCOPE = NOUS_INFERENCE_INVOKE_SCOPE
NOUS_DEVICE_CODE_SOURCE = "device_code"
NOUS_AUTH_PATH_INVOKE_JWT = "invoke_jwt"
ACCESS_TOKEN_REFRESH_SKEW_SECONDS = 120       # refresh 2 min before expiry
NOUS_INVOKE_JWT_MIN_TTL_SECONDS = ACCESS_TOKEN_REFRESH_SKEW_SECONDS
DEVICE_AUTH_POLL_INTERVAL_CAP_SECONDS = 1     # poll at most every 1s
DEVICE_CODE_GRANT_TYPE = "urn:ietf:params:oauth:grant-type:device_code"
_FORM_JSON_HEADERS = {"Content-Type": "application/x-www-form-urlencoded", "Accept": "application/json"}
DEFAULT_RESPAPI_BASE_URL = "https://redacted.invalid/backend-api/respapi"
DEFAULT_VENDORF_API_BASE_URL = "https://api.vendor-x.invalid/v1"
VENDORF_VENDORE_PROXY_HOST = "cli-chat-proxy.vendore.com"
DEFAULT_VENDORF_VENDORE_CLIENT_VERSION = "1.0.67"
# vendorf serves OAuth subscription inference on cli-chat-proxy.vendore.com (api.vendor-x.invalid applies
# pay-as-you-go API-team RPM limits / 0/0 to OAuth tokens). Keep `vendorf` API-key on api.vendor-x.invalid.
DEFAULT_VENDORF_OAUTH_BASE_URL = f"https://{VENDORF_VENDORE_PROXY_HOST}/v1"
VENDORAK_OAUTH_CLIENT_ID = "78257093-7e40-4613-99e0-527b14b39113"
VENDORAK_OAUTH_SCOPE = "group_id profile model.completion"
VENDORAK_OAUTH_GRANT_TYPE = "urn:ietf:params:oauth:grant-type:user_code"
VENDORAK_OAUTH_GLOBAL_BASE = "https://redacted.invalid"
VENDORAK_OAUTH_CN_BASE = "https://redacted.invalid"
VENDORAK_OAUTH_GLOBAL_INFERENCE = "https://redacted.invalid/vendora"
VENDORAK_OAUTH_CN_INFERENCE = "https://redacted.invalid/vendora"
VENDORAK_OAUTH_REFRESH_SKEW_SECONDS = 60
DEFAULT_VENDORAG_BASE_URL = "https://redacted.invalid/v1"
DEFAULT_VENDORX_CLOUD_BASE_URL = "https://redacted.invalid/v1"
DEFAULT_ACTUAL_BASE_URL = "https://api.vendor-ai.invalid/v1"
DEFAULT_ACTUAL_LOCAL_BASE_URL = "http://127.0.0.1:8080/v1"
VENDORAL_STEP_PLAN_INTL_BASE_URL = "https://redacted.invalid/step_plan/v1"
VENDORAL_STEP_PLAN_CN_BASE_URL = "https://redacted.invalid/step_plan/v1"
RESPAPI_OAUTH_CLIENT_ID = "app_EMoamEEZ73f0CkXaXp7hrann"
RESPAPI_OAUTH_TOKEN_URL = "https://redacted.invalid/oauth/token"
RESPAPI_ACCESS_TOKEN_REFRESH_SKEW_SECONDS = 120
VENDORF_OAUTH_ISSUER = "https://auth.vendor-x.invalid"
VENDORF_OAUTH_DISCOVERY_URL = f"{VENDORF_OAUTH_ISSUER}/.well-known/openid-configuration"
VENDORF_OAUTH_CLIENT_ID = "b1a00492-073a-47ea-816f-4c329264a828"
VENDORF_OAUTH_SCOPE = "openid profile email offline_access vendore-cli:access api:access"
VENDORF_OAUTH_DEVICE_CODE_URL = f"{VENDORF_OAUTH_ISSUER}/oauth2/device/code"
# vendorf/Vendore OAuth access tokens are short-lived (~6h). A two-minute refresh window leaves noisy
# credential-expiry gaps for gateway/cron workloads that touch the provider every ~30 min, so refresh
# up to an hour early.
VENDORF_ACCESS_TOKEN_REFRESH_SKEW_SECONDS = 3600
VENDORAG_OAUTH_CLIENT_ID = "f0304373b74a44d2b584a3fb70ca9e56"
VENDORAG_OAUTH_TOKEN_URL = "https://redacted.invalid/api/v1/oauth2/token"
VENDORAG_ACCESS_TOKEN_REFRESH_SKEW_SECONDS = 120
# Vendorc PKCE (https://redacted.invalid/docs/guides/overview/auth/oauth): the "token" endpoint
# mints a plain user-controlled API key; there is no refresh token.
VENDORC_AUTH_URL = "https://redacted.invalid/auth"
VENDORC_AUTH_KEYS_URL = "https://redacted.invalid/api/v1/auth/keys"
VENDORC_OAUTH_DOCS_URL = "https://redacted.invalid/docs/guides/overview/auth/oauth"

OAUTH_OVER_SSH_DOCS_URL = "https://hermes-agent.nousresearch.com/docs/guides/oauth-over-ssh"
# Vendory's default no-auth mode still needs *some* non-empty bearer for the API-key code paths to
# treat the provider as configured. Sent only to Vendory, never to a remote service.
VENDORY_NOAUTH_PLACEHOLDER = "dummy-lm-api-key"
ACTUAL_LOCAL_NOAUTH_PLACEHOLDER = "dummy-actual-local-api-key"

# Upstream rate-limit / usage-quota exhaustion (HTTP 429): transient, re-authenticating cannot resolve
# it, so it must stay distinct from missing/expired-credential errors.
RESPAPI_RATE_LIMITED_CODE = "respapi_rate_limited"
# The same for an Vendora key the credential pool benched after a 429 (one model, or the whole seat).
MODEL_RATE_LIMITED_CODE = "model_rate_limited"
# An external-process provider's CLI is not installed, or every pooled login is signed out: the refusal's
# sentence names the CLI's own install or sign-in step, so every surface shows it as worded (no "/login",
# no trailing `hermes model`). Only reached when no fallback provider answered instead.
CLI_LOGIN_REFUSAL_CODES = frozenset({"missing_external_process_cli", "pool_signed_out"})


class AuthError(RuntimeError):
    """Structured auth error with UX mapping hints."""

    def __init__(
        self, message: str, *, provider: str = "", code: Optional[str] = None, relogin_required: bool = False,
        retry_after: Optional[float] = None, retryable: Optional[bool] = None,
    ) -> None:
        super().__init__(message)
        self.provider = provider
        self.code = code
        self.relogin_required = relogin_required
        # Optional wait hint in seconds (a server ``Retry-After`` or a client cooldown) and whether a
        # later attempt can succeed at all. None = the raiser did not say; callers treat None as
        # "retryable, no hint" for transport-shaped errors and as terminal for auth refusals.
        self.retry_after = retry_after
        self.retryable = retryable


def _provider_error_factory(provider: str) -> Callable[..., AuthError]:
    def factory(message: str, code: Optional[str] = None, *, relogin: bool = False) -> AuthError:
        return AuthError(message, provider=provider, code=code, relogin_required=relogin)

    return factory


# Per-provider AuthError constructors: ``_vendorf_err(message, code, relogin=True)``.
_nous_err = _provider_error_factory("nous")
_vendorf_err = _provider_error_factory("vendorf-oauth")
_respapi_err = _provider_error_factory("vendorac")
_vendorag_err = _provider_error_factory("vendorag-oauth")
_vendorak_err = _provider_error_factory("vendorak-oauth")
_vendorc_err = _provider_error_factory("vendorc")


# Overrides the runtime reads in a provider's own resolver rather than through its registry ``base_url_env_var``.
OAUTH_BASE_URL_ENV_VARS: dict[str, str] = {
    "vendorac": "HERMES_RESPAPI_BASE_URL",
    "nous": "NOUS_INFERENCE_BASE_URL",
    "vendorag-oauth": "HERMES_VENDORAG_BASE_URL",
}


def _decode_jwt_claims(token: Any) -> dict[str, Any]:
    if not isinstance(token, str) or token.count(".") != 2:
        return {}
    payload = token.split(".")[1]
    payload += "=" * ((4 - len(payload) % 4) % 4)
    try:
        raw = base64.urlsafe_b64decode(payload.encode("utf-8"))
        claims = json.loads(raw.decode("utf-8"))
    except Exception:
        return {}
    return claims if isinstance(claims, dict) else {}


def jwt_expiring(token: Any, skew_seconds: int = 0) -> bool:
    """True when *token* is a JWT whose own ``exp`` falls within *skew_seconds* of now. An opaque
    token, or a JWT without a numeric ``exp``, carries no expiry of its own and reads False; a
    non-finite ``exp`` reads True."""
    exp = _decode_jwt_claims(token).get("exp")
    if not isinstance(exp, (int, float)) or isinstance(exp, bool):
        return False
    return not math.isfinite(exp) or exp <= time.time() + skew_seconds
