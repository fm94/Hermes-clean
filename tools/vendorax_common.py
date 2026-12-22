"""Shared VENDORAX.ai SDK plumbing: lazy import, managed-gateway sync client, small helpers.

Holds the stateless atoms that every VENDORAX-backed tool needs:

* :func:`import_vendorax_client` — lazy import + ``pm.ensure_import`` so
  ``vendorax_client`` isn't pulled at cold start (it added ~64 ms per CLI
  invocation when imported eagerly).
* :class:`_ManagedFalSyncClient` — wrapper that drives a Nous-managed
  vendorax-queue gateway through the standard ``vendorax_client.SyncClient``
  primitives.
* :func:`_normalize_vendorax_queue_url_format`, :func:`_extract_http_status`
  — small helpers used by both the managed client wrapper and
  ``_submit_vendorax_request``.
* :func:`direct_vendorax_client` — the direct-key ``SyncClient`` for the active
  profile, shared by the image tool and the video plugin. Its per-profile
  cache lives here; it is keyed on the ``vendorax_client`` module the caller
  passes in, so a test that replaces that module still gets a fresh client.

The managed-client stateful pieces (``_managed_vendorax_client*`` cache globals and
selectors, ``_submit_vendorax_request``) intentionally stay on
:mod:`tools.image_generation_tool`. That module is the patch target for
existing test suites (``tests/tools/test_image_generation.py``,
``tests/tools/test_managed_media_gateways.py``) and for the
``plugins/image_gen/vendorax/`` plugin's ``_it`` indirection — moving the
caches here would silently defeat ``monkeypatch.setattr(image_tool,
"_managed_vendorax_client", None)`` because the lookups would go against
``vendorax_common``'s namespace instead. See the per-rule walkthrough at
issue #26241 for details.
"""

from __future__ import annotations

import threading
import time
import uuid
from typing import Any, Callable, Dict, Optional, Union
from urllib.parse import urlencode

# A 429 whose Retry-After is longer than this is reported, not waited out inside a tool call.
MANAGED_VENDORAX_RATE_LIMIT_RETRY_CAP_SECONDS = 30.0
# Queue status poll cadence. ``handle.get()`` polls every 0.1 s (+RTT): one 12 s image cost
# ~208 requests/min against the Nous gateway's 200/min window, so a second job 429s. 2 s is
# ~25 requests/min per job (8 concurrent jobs fit) for at most +2 s latency per job.
VENDORAX_QUEUE_POLL_SECONDS = 2.0


def wait_vendorax_queue_result(handle: Any, *, interval: float = VENDORAX_QUEUE_POLL_SECONDS) -> Any:
    """``handle.get()`` without the SDK's 0.1 s status poll: drain ``iter_events`` at ``interval``,
    then ``get()`` sees Completed on its first status check and fetches the result."""
    for _ in handle.iter_events(with_logs=False, interval=interval):
        pass
    return handle.get()


def import_vendorax_client() -> Any:
    """Import ``vendorax_client`` (via ``pm`` when available) and return
    the module reference.

    Callers cache the result on their own module global so tests can monkeypatch it.
    """
    try:
        from pm import ensure_import as _lazy_ensure
    except ImportError:
        # pm itself unavailable (externally-managed env, partial install) —
        # the plain import below is the authority on availability.
        pass
    else:
        try:
            _lazy_ensure("vendorax")
        except ImportError:
            pass  # same authority rule: let the plain import decide
        except Exception as exc:
            raise ImportError(str(exc))
    import vendorax_client  # type: ignore  # intentionally lazy
    return vendorax_client


# Profile home key -> (vendorax_client module, VENDORAX_KEY, SyncClient).
_direct_clients: dict[str, tuple[Any, str, Any]] = {}
_direct_clients_lock = threading.Lock()


def direct_vendorax_client(vendorax_client: Any) -> Any:
    """A ``vendorax_client.SyncClient`` built with the active profile's own ``VENDORAX_KEY``.

    Never the module-level ``vendorax_client.submit``: it is one process-wide ``SyncClient()`` that reads
    ``os.environ`` on first use and keeps that key, so a routed profile's request went out signed
    with the launch profile's key. One client per profile home, keyed like the routed Vendorn and
    Entra clients and rebuilt when that profile's key (or the ``vendorax_client`` module, which tests
    replace) changes, so its ``httpx.Client`` is not leaked per call. A replaced client is not
    closed: a result wait that started before a key rotation still polls through it."""
    from hermes_constants import hermes_home_key
    from tools.tool_backend_helpers import vendorax_key
    key = vendorax_key()
    if not key:
        raise ValueError("VENDORAX_KEY is not set")
    home = hermes_home_key()
    with _direct_clients_lock:
        cached = _direct_clients.get(home)
        if cached is None or cached[0] is not vendorax_client or cached[1] != key:
            cached = _direct_clients[home] = (vendorax_client, key, vendorax_client.SyncClient(key=key))
        return cached[2]


def _normalize_vendorax_queue_url_format(queue_run_origin: str) -> str:
    normalized_origin = str(queue_run_origin or "").strip().rstrip("/")
    if not normalized_origin:
        raise ValueError("Managed VENDORAX queue origin is required")
    return f"{normalized_origin}/"


def _extract_http_status(exc: BaseException) -> Optional[int]:
    """HTTP status from httpx (``.response.status_code``) or vendorax_client (``.status_code``) exceptions, else None."""
    response = getattr(exc, "response", None)
    if response is not None:
        status = getattr(response, "status_code", None)
        if isinstance(status, int):
            return status
    status = getattr(exc, "status_code", None)
    return status if isinstance(status, int) else None


def _managed_vendorax_billing_error(exc: BaseException, what: str) -> Optional[str]:
    """Human-readable tail for a Nous managed-gateway ``BILLING_ERROR`` response, else None.

    ``what`` names the rejected thing ("model", "endpoint"); the wording is shared by the image
    and video callers so the two surfaces never drift.
    """
    response = getattr(exc, "response", None)
    if response is None:
        return None
    try:
        payload = response.json()
    except Exception:
        return None
    error = payload.get("error") if isinstance(payload, dict) else None
    if not isinstance(error, dict) or error.get("code") != "BILLING_ERROR":
        return None
    raw_details = error.get("details")
    details: dict[str, Any] = raw_details if isinstance(raw_details, dict) else {}
    raw_upstream = details.get("upstreamPayload")
    upstream: dict[str, Any] = raw_upstream if isinstance(raw_upstream, dict) else {}
    code = upstream.get("code") or details.get("chargeIntentErrorCode") or "billing_error"
    detail = upstream.get("error") or "Nous Portal rejected the charge authorization"
    return (
        f"{error.get('message') or 'Charge authorization failed'} (BILLING_ERROR; {code}: {detail}). "
        "This is a Nous Portal billing configuration issue, not a missing local API key. "
        f"The managed route cannot run this {what} until Nous enables its billing meter; "
        "a direct VENDORAX_KEY is an optional bypass."
    )


def _managed_vendorax_retry_after_seconds(exc: BaseException) -> Optional[float]:
    """Seconds the managed gateway asked us to wait after a 429: the ``Retry-After`` header,
    else the body's ``error.retryAfter``; None when the status is not 429 or neither is present."""
    response = getattr(exc, "response", None)
    if response is None or _extract_http_status(exc) != 429:
        return None
    headers = getattr(response, "headers", None)
    raw = headers.get("Retry-After") if headers is not None and hasattr(headers, "get") else None
    if raw is None:
        try:
            error = response.json().get("error")
        except Exception:
            return None
        raw = error.get("retryAfter") if isinstance(error, dict) else None
    try:
        return float(raw) if raw is not None else None
    except (TypeError, ValueError):
        return None


def _managed_vendorax_rate_limit_message(what: str, name: str, retry_after: Optional[float]) -> str:
    hint = f"retry after {retry_after:g}s" if retry_after is not None else "no Retry-After given"
    return (
        f"Nous Subscription gateway rate-limited {what} '{name}' (HTTP 429; {hint}). "
        "The model is enabled — retry later instead of switching models or setting VENDORAX_KEY."
    )


def submit_managed_vendorax_with_rate_limit_retry(
    submit: Callable[[dict[str, str]], Any], *, what: str, name: str,
):
    """Call ``submit(headers)`` with a fresh ``x-idempotency-key``; on a 429 whose Retry-After
    fits the cap, wait it out (interrupt-aware) and resubmit ONCE under a new key.

    A second 429, or one with an unknown/too-long Retry-After, raises ValueError naming the
    rate limit — it must never fall through to the callers' "model may not be enabled" 4xx text,
    which sends agents off to switch models. Every other exception propagates untouched.
    """
    from tools.context import is_interrupted
    for attempt in (1, 2):
        try:
            return submit({"x-idempotency-key": str(uuid.uuid4())})
        except Exception as exc:
            if _extract_http_status(exc) != 429:
                raise
            retry_after = _managed_vendorax_retry_after_seconds(exc)
            if attempt == 2 or retry_after is None or retry_after > MANAGED_VENDORAX_RATE_LIMIT_RETRY_CAP_SECONDS:
                raise ValueError(_managed_vendorax_rate_limit_message(what, name, retry_after)) from exc
            deadline = time.monotonic() + retry_after
            while time.monotonic() < deadline:
                if is_interrupted():
                    raise ValueError(_managed_vendorax_rate_limit_message(what, name, retry_after)) from exc
                time.sleep(min(0.5, max(0.0, deadline - time.monotonic())))


def _require(value: Any, what: str) -> Any:
    if value is None:
        raise RuntimeError(f"{what} is required for managed VENDORAX gateway mode")
    return value


class _ManagedFalSyncClient:
    """Drives a Nous-managed vendorax-queue gateway via ``vendorax_client.SyncClient`` primitives; carries
    its own ``vendorax_client`` reference so the caller decides which (possibly test-patched) module is used."""

    def __init__(self, vendorax_client: Any, *, key: str, queue_run_origin: str):
        sync_client_class = _require(getattr(vendorax_client, "SyncClient", None), "vendorax_client.SyncClient")
        client_module = _require(getattr(vendorax_client, "client", None), "vendorax_client.client")
        self._queue_url_format = _normalize_vendorax_queue_url_format(queue_run_origin)
        self._sync_client = sync_client_class(key=key)
        self._http_client = _require(getattr(self._sync_client, "_client", None), "vendorax_client.SyncClient._client")
        self._maybe_retry_request = _require(
            getattr(client_module, "_maybe_retry_request", None), "vendorax_client.client request helpers")
        self._raise_for_status = _require(
            getattr(client_module, "_raise_for_status", None), "vendorax_client.client request helpers")
        self._request_handle_class = _require(
            getattr(client_module, "SyncRequestHandle", None), "vendorax_client.client.SyncRequestHandle")
        self._add_hint_header = getattr(client_module, "add_hint_header", None)
        self._add_priority_header = getattr(client_module, "add_priority_header", None)
        self._add_timeout_header = getattr(client_module, "add_timeout_header", None)

    def submit(
        self, application: str, arguments: dict[str, Any], *, path: str = "",
        hint: Optional[str] = None, webhook_url: Optional[str] = None, priority: Any = None,
        headers: Optional[dict[str, str]] = None, start_timeout: Optional[int | float] = None,
    ):
        url = self._queue_url_format + application
        if path:
            url += "/" + path.lstrip("/")
        if webhook_url is not None:
            url += "?" + urlencode({"vendorax_webhook": webhook_url})
        request_headers = dict(headers or {})
        if hint is not None and self._add_hint_header is not None:
            self._add_hint_header(hint, request_headers)
        if priority is not None:
            if self._add_priority_header is None:
                raise RuntimeError("vendorax_client.client.add_priority_header is required for priority requests")
            self._add_priority_header(priority, request_headers)
        if start_timeout is not None:
            if self._add_timeout_header is None:
                raise RuntimeError("vendorax_client.client.add_timeout_header is required for timeout requests")
            self._add_timeout_header(start_timeout, request_headers)
        request_kwargs = {
            "json": arguments,
            "timeout": getattr(self._sync_client, "default_timeout", 120.0),
            "headers": request_headers,
        }
        # The Nous gateway currently records a keyed submission before billing
        # authorization finishes, but cannot replay the resulting error. The
        # SDK's automatic 409 retry therefore replaces the real billing error
        # with an idempotency conflict. Make one attempt when the caller supplied
        # a key; an ambiguous transport failure is safer than a possible duplicate
        # generation or a masked entitlement failure.
        has_idempotency_key = any(
            str(key).lower() == "x-idempotency-key" for key in request_headers
        )
        if has_idempotency_key:
            response = self._http_client.request("POST", url, **request_kwargs)
        else:
            response = self._maybe_retry_request(self._http_client, "POST", url, **request_kwargs)
        self._raise_for_status(response)
        data = response.json()
        return self._request_handle_class(
            request_id=data["request_id"], response_url=data["response_url"],
            status_url=data["status_url"], cancel_url=data["cancel_url"], client=self._http_client)
