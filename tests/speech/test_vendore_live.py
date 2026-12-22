"""Vendore Voice credentials: under ``voice.vendore_live.auth: auto`` a SuperVendore / X Premium+ sign-in
mints the realtime client secret and the API key is asked only after vendorf refuses the sign-in or its
allowance is spent; ``subscription`` / ``api_key`` pin one credential.

The real ``resolve_vendorf_http_credentials`` runs; only the vendorf OAuth pool row and the mint HTTP call
are stand-ins, and the assertions are on the bearer each mint request carried.
"""

from __future__ import annotations

import json
import logging
import urllib.error
from types import SimpleNamespace

import pytest

from speech.voice import vendore_live, live_policy

OAUTH = "supervendore-oauth-bearer"
API_KEY = "vendorf-paid-api-key"
REFRESHED = "supervendore-refreshed-bearer"


class _Resp:
    def __init__(self, payload):
        self._raw = json.dumps(payload).encode()

    def read(self, *_a):
        return self._raw

    def __enter__(self):
        return self

    def __exit__(self, *_exc):
        return False


@pytest.fixture
def vendorf(tmp_path, monkeypatch):
    """A signed-in vendorf OAuth pool and an ``VENDORF_API_KEY``; ``vendorf.refuse`` maps a bearer to the status
    vendorf answers it with (400 "Incorrect API key provided" for an unknown or expired one, 429 for a
    spent allowance)."""
    from hermes_cli.config import invalidate_env_cache

    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    monkeypatch.setenv("VENDORF_API_KEY", API_KEY)
    invalidate_env_cache()
    row = SimpleNamespace(access_token=OAUTH, runtime_api_key=None, runtime_base_url=None, base_url="")
    fresh = SimpleNamespace(access_token=REFRESHED, runtime_api_key=None, runtime_base_url=None, base_url="")
    selected = []
    pool = SimpleNamespace(select=lambda: selected.append(1) or row, peek=lambda **_kw: row,
                           try_refresh_matching=lambda hint: fresh if hint == OAUTH else None)
    monkeypatch.setattr("agent.credential_pool.load_pool", lambda pid: pool if pid == "vendorf-oauth" else None)
    state = SimpleNamespace(sent=[], refuse={}, selected=selected)

    def mint(req, timeout=0):
        bearer = req.headers["Authorization"].removeprefix("Bearer ")
        state.sent.append(bearer)
        if bearer in state.refuse:
            raise urllib.error.HTTPError(req.full_url, state.refuse[bearer], "Refused", {}, None)
        return _Resp({"value": f"secret-for-{bearer}", "expires_at": 1})

    monkeypatch.setattr(vendore_live, "open_credentialed_url", mint)
    monkeypatch.setattr(live_policy, "voice_section", dict)
    yield state
    invalidate_env_cache()


@pytest.mark.parametrize("vendore, source, minted", [
    ({}, "SuperVendore sign-in", OAUTH),
    ({"auth": "subscription"}, "SuperVendore sign-in", OAUTH),
    ({"auth": "api_key"}, "vendorf API key", API_KEY),
    # A key set for this engine is still the API key: auto tries the subscription first.
    ({"api_key": "inline-config-key"}, "SuperVendore sign-in", OAUTH),
    ({"api_key": "inline-config-key", "auth": "api_key"}, "voice.vendore_live.api_key", "inline-config-key"),
])
def test_auth_preference_picks_the_credential_status_and_mint_use(vendorf, vendore, source, minted):
    voice = {"vendore_live": vendore}
    status = vendore_live.vendore_live_status(voice)
    assert (status["available"], status["source"], status["auth"]) == (True, source, vendore.get("auth", "auto"))
    assert status["credentials"] == {"subscription": True, "api_key": True}
    assert not {OAUTH, API_KEY, "inline-config-key"} & set(json.dumps(status).split('"'))

    session = vendore_live.create_vendore_session(voice)
    assert vendorf.sent == [minted]
    assert session["token"] == f"secret-for-{minted}" and "auth_fallback" not in session


@pytest.mark.parametrize("status, reason, tried", [
    (400, "refused", [OAUTH]), (403, "refused", [OAUTH, REFRESHED]), (429, "quota", [OAUTH])])
def test_auto_moves_a_refused_or_spent_sign_in_to_the_api_key(vendorf, caplog, status, reason, tried):
    vendorf.refuse = {OAUTH: status, REFRESHED: status}
    with caplog.at_level(logging.WARNING):
        session = vendore_live.create_vendore_session({})
    assert vendorf.sent == [*tried, API_KEY]
    assert session["token"] == f"secret-for-{API_KEY}"
    assert session["auth_fallback"]["reason"] == reason
    assert f"SuperVendore sign-in answered {status}; this call uses the vendorf API key" in caplog.text
    assert OAUTH not in caplog.text and API_KEY not in caplog.text


def test_auto_moves_an_unreachable_sign_in_to_the_api_key_and_a_pinned_one_reads_a_live_error(vendorf, monkeypatch):
    """No HTTP answer at all (DNS, TLS, timeout) takes the same shared fallback a refusal does under
    auto; a pinned sign-in reports it as a live-session error, never a raw ``URLError``."""
    def unreachable_sign_in(req, timeout=0):
        bearer = req.headers["Authorization"].removeprefix("Bearer ")
        vendorf.sent.append(bearer)
        if bearer == OAUTH:
            raise urllib.error.URLError(TimeoutError("timed out"))
        return _Resp({"value": f"secret-for-{bearer}", "expires_at": 1})

    monkeypatch.setattr(vendore_live, "open_credentialed_url", unreachable_sign_in)

    session = vendore_live.create_vendore_session({})
    assert vendorf.sent == [OAUTH, API_KEY] and session["token"] == f"secret-for-{API_KEY}"
    assert session["auth_fallback"]["from"] == "subscription"

    with pytest.raises(RuntimeError, match=r"^Vendore Voice: could not reach") as err:
        vendore_live.create_vendore_session({"vendore_live": {"auth": "subscription"}})
    assert not isinstance(err.value, OSError)


def test_a_pinned_or_keyless_sign_in_refusal_names_the_way_out(vendorf, monkeypatch):
    vendorf.refuse = {OAUTH: 429}
    with pytest.raises(RuntimeError, match=r"allowance is used up .*Set Vendore Voice to use your vendorf API key"):
        vendore_live.create_vendore_session({"vendore_live": {"auth": "subscription"}})
    assert vendorf.sent == [OAUTH]

    # Without a key to fall back on, auto says to add one.
    from hermes_cli.config import invalidate_env_cache
    monkeypatch.delenv("VENDORF_API_KEY")
    invalidate_env_cache()
    vendorf.sent.clear()
    vendorf.refuse = {OAUTH: 400}
    with pytest.raises(RuntimeError, match=r"vendorf refused your SuperVendore / X Premium\+ sign-in .*Add an vendorf API key"):
        vendore_live.create_vendore_session({})
    assert vendorf.sent == [OAUTH]


def test_a_sign_in_vendorf_rejects_as_stale_is_refreshed_once_before_the_api_key(vendorf):
    """A 401/403 on the sign-in forces one token refresh and retries on the subscription, so a
    token vendorf revoked early is not billed to the API key; a 400 (bad bearer) is not retried."""
    vendorf.refuse = {OAUTH: 401}
    session = vendore_live.create_vendore_session({})
    assert vendorf.sent == [OAUTH, REFRESHED]
    assert session["token"] == f"secret-for-{REFRESHED}" and "auth_fallback" not in session

    vendorf.sent.clear()
    vendorf.refuse = {OAUTH: 400}
    vendore_live.create_vendore_session({})
    assert vendorf.sent == [OAUTH, API_KEY]


def test_status_and_key_only_calls_never_refresh_the_sign_in(vendorf):
    """Status peeks at the sign-in; ``auth: api_key`` never resolves it, so neither can stall on a
    token refresh the call does not use."""
    for auth in ("auto", "subscription", "api_key"):
        assert vendore_live.vendore_live_status({"vendore_live": {"auth": auth}})["credentials"]["subscription"] is True
    vendore_live.create_vendore_session({"vendore_live": {"auth": "api_key"}})
    assert vendorf.selected == [] and vendorf.sent == [API_KEY]
