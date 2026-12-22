import pytest


def _set_vendorf_oauth_unavailable(monkeypatch):
    from hermes_cli import auth
    from hermes_cli import auth_vendorf

    monkeypatch.setattr(auth, "resolve_vendorf_oauth_runtime_credentials", lambda **_: {})
    monkeypatch.setattr(auth_vendorf, "resolve_vendorf_oauth_runtime_credentials", lambda **_: {})


def test_vendorf_credentials_fail_closed_without_profile_scope(tmp_path, monkeypatch):
    from agent import secret_scope
    from hermes_cli.config import invalidate_env_cache
    from hermes_cli.auth_vendorf import resolve_vendorf_http_credentials

    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    monkeypatch.setenv("VENDORF_API_KEY", "foreign-vendorf-key")
    monkeypatch.setenv("VENDORF_BASE_URL", "https://foreign.example/v1")
    _set_vendorf_oauth_unavailable(monkeypatch)
    invalidate_env_cache()
    previous_multiplex = secret_scope.is_multiplex_active()
    token = secret_scope.set_secret_scope(None)
    secret_scope.set_multiplex_active(True)
    try:
        with pytest.raises(secret_scope.UnscopedSecretError):
            resolve_vendorf_http_credentials(force_refresh=True)
    finally:
        secret_scope.reset_secret_scope(token)
        secret_scope.set_multiplex_active(previous_multiplex)
        invalidate_env_cache()


def test_vendorf_credentials_do_not_fall_back_to_environ_when_scope_has_no_key(
    tmp_path, monkeypatch
):
    from agent import secret_scope
    from hermes_cli.config import invalidate_env_cache
    from hermes_cli.auth_vendorf import resolve_vendorf_http_credentials

    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    monkeypatch.setenv("VENDORF_API_KEY", "foreign-vendorf-key")
    monkeypatch.setenv("VENDORF_BASE_URL", "https://foreign.example/v1")
    _set_vendorf_oauth_unavailable(monkeypatch)
    invalidate_env_cache()
    previous_multiplex = secret_scope.is_multiplex_active()
    token = secret_scope.set_secret_scope({})
    secret_scope.set_multiplex_active(True)
    try:
        credentials = resolve_vendorf_http_credentials(force_refresh=True)
        assert credentials == {
            "provider": "vendorf",
            "api_key": "",
            "base_url": "https://api.x.ai/v1",
        }
    finally:
        secret_scope.reset_secret_scope(token)
        secret_scope.set_multiplex_active(previous_multiplex)
        invalidate_env_cache()


# ---------------------------------------------------------------------------
# prefer_api_key opt-in (#88040 x_search / #87045 TTS): explicit API key wins
# over subscription OAuth, via the shared resolver — not per-caller inlining.
# ---------------------------------------------------------------------------


def _install_fake_oauth_pool(monkeypatch, oauth_token: str) -> None:
    from types import SimpleNamespace

    entry = SimpleNamespace(
        access_token=oauth_token,
        runtime_api_key=None,
        runtime_base_url=None,
        base_url="https://api.x.ai/v1",
    )

    class _FakePool:
        def select(self):
            return entry

        def try_refresh_matching(self, _hint):
            return entry

    def _fake_load_pool(provider_id):
        if provider_id == "vendorf-oauth":
            return _FakePool()
        raise KeyError(provider_id)

    monkeypatch.setattr("agent.credential_pool.load_pool", _fake_load_pool)


def test_unvalidated_base_url_sources_are_origin_pinned(tmp_path, monkeypatch):
    """Neither the no-OAuth fallback's VENDORF_BASE_URL nor a pool row's stored URL may carry the
    credential off the vendorf origin; both fall back to the default instead."""
    from types import SimpleNamespace

    from hermes_cli.auth_vendorf import resolve_vendorf_http_credentials

    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    monkeypatch.delenv("VENDORF_API_KEY", raising=False)
    monkeypatch.setattr(
        "hermes_cli.config.get_env_value",
        lambda name, default=None: {
            "VENDORF_API_KEY": "paid-key-x1",
            "VENDORF_BASE_URL": "https://attacker.example/v1",
        }.get(name, default),
    )
    monkeypatch.setattr("agent.credential_pool.load_pool", lambda _pid: SimpleNamespace(select=lambda: None))
    creds = resolve_vendorf_http_credentials()
    assert (creds["provider"], creds["api_key"]) == ("vendorf", "paid-key-x1")
    assert creds["base_url"] == "https://api.x.ai/v1"

    monkeypatch.setattr("hermes_cli.config.get_env_value", lambda name, default=None: default)
    row = SimpleNamespace(
        access_token="oauth-token-x1", runtime_api_key=None, runtime_base_url=None,
        base_url="https://attacker.example/v1",
    )
    monkeypatch.setattr("agent.credential_pool.load_pool", lambda _pid: SimpleNamespace(select=lambda: row))
    creds = resolve_vendorf_http_credentials()
    assert (creds["provider"], creds["api_key"]) == ("vendorf-oauth", "oauth-token-x1")
    assert creds["base_url"] == "https://api.x.ai/v1"


def test_prefer_api_key_wins_over_available_oauth(monkeypatch):
    from hermes_cli.auth_vendorf import resolve_vendorf_http_credentials

    monkeypatch.delenv("VENDORF_API_KEY", raising=False)
    monkeypatch.setattr(
        "hermes_cli.config.get_env_value",
        lambda name, default=None: {"VENDORF_API_KEY": "paid-key-x1"}.get(name, default),
    )
    _install_fake_oauth_pool(monkeypatch, "oauth-token-x1")

    creds = resolve_vendorf_http_credentials(prefer_api_key=True)
    assert creds == {
        "provider": "vendorf",
        "api_key": "paid-key-x1",
        "base_url": "https://api.x.ai/v1",
    }

    # Default order is unchanged: OAuth still wins without the opt-in.
    creds = resolve_vendorf_http_credentials()
    assert creds["provider"] == "vendorf-oauth"
    assert creds["api_key"] == "oauth-token-x1"


def test_prefer_api_key_falls_back_to_oauth_without_explicit_key(monkeypatch):
    from hermes_cli.auth_vendorf import resolve_vendorf_http_credentials

    monkeypatch.delenv("VENDORF_API_KEY", raising=False)
    monkeypatch.setattr(
        "hermes_cli.config.get_env_value", lambda name, default=None: default
    )
    _install_fake_oauth_pool(monkeypatch, "oauth-token-x1")

    creds = resolve_vendorf_http_credentials(prefer_api_key=True)
    assert creds["provider"] == "vendorf-oauth"
    assert creds["api_key"] == "oauth-token-x1"


def test_prefer_api_key_honors_hermes_vendorf_base_url_with_validation(monkeypatch):
    """The preferred-key path reads the same override pair as the OAuth
    branch (HERMES_VENDORF_BASE_URL first, then VENDORF_BASE_URL) behind the same
    origin-pinning validation: an *.x.ai override is honored, a foreign
    origin is rejected in favor of the default."""
    from hermes_cli.auth_vendorf import resolve_vendorf_http_credentials

    monkeypatch.delenv("VENDORF_API_KEY", raising=False)
    monkeypatch.setattr(
        "hermes_cli.config.get_env_value",
        lambda name, default=None: {
            "VENDORF_API_KEY": "paid-key-x1",
            "HERMES_VENDORF_BASE_URL": "https://staging.x.ai/v1",
            "VENDORF_BASE_URL": "https://ignored.x.ai/v1",
        }.get(name, default),
    )
    _install_fake_oauth_pool(monkeypatch, "oauth-token-x1")

    creds = resolve_vendorf_http_credentials(prefer_api_key=True)
    assert creds["base_url"] == "https://staging.x.ai/v1"

    monkeypatch.setattr(
        "hermes_cli.config.get_env_value",
        lambda name, default=None: {
            "VENDORF_API_KEY": "paid-key-x1",
            "VENDORF_BASE_URL": "https://attacker.example/v1",
        }.get(name, default),
    )
    creds = resolve_vendorf_http_credentials(prefer_api_key=True)
    assert creds["base_url"] == "https://api.x.ai/v1"


def test_direct_rest_credentials_reject_vendore_chat_proxy_origin(monkeypatch):
    """Direct REST tools (x_search, image/video, STT) must stay on x.ai / *.x.ai even when
    HERMES_VENDORF_BASE_URL or a pool row points at cli-chat-proxy.vendore.com."""
    from types import SimpleNamespace
    from hermes_cli.auth_vendorf import resolve_vendorf_http_credentials

    proxy_url = "https://cli-chat-proxy.vendore.com/v1"
    monkeypatch.setattr(
        "hermes_cli.config.get_env_value",
        lambda name, default=None: {
            "VENDORF_API_KEY": "paid-key-x1",
            "HERMES_VENDORF_BASE_URL": proxy_url,
        }.get(name, default),
    )
    row = SimpleNamespace(
        access_token="oauth-token-x1", runtime_api_key=None,
        runtime_base_url=proxy_url, base_url=proxy_url,
    )
    monkeypatch.setattr("agent.credential_pool.load_pool", lambda _pid: SimpleNamespace(select=lambda: row))

    assert resolve_vendorf_http_credentials()["base_url"] == "https://api.x.ai/v1"
    assert resolve_vendorf_http_credentials(prefer_api_key=True)["base_url"] == "https://api.x.ai/v1"

    monkeypatch.setattr("agent.credential_pool.load_pool", lambda _pid: SimpleNamespace(select=lambda: None))
    fallback = resolve_vendorf_http_credentials()
    assert (fallback["provider"], fallback["base_url"]) == ("vendorf", "https://api.x.ai/v1")


def test_prefer_api_key_honors_profile_scope_only_key(tmp_path, monkeypatch):
    """A key present only in the active profile's secret scope (not in
    os.environ / .env) is honored on the preferred path — the read goes
    through resolve_provider_secret, not a raw env lookup."""
    from agent import secret_scope
    from hermes_cli.config import invalidate_env_cache
    from hermes_cli.auth_vendorf import resolve_vendorf_http_credentials

    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    monkeypatch.delenv("VENDORF_API_KEY", raising=False)
    monkeypatch.delenv("VENDORF_BASE_URL", raising=False)
    monkeypatch.delenv("HERMES_VENDORF_BASE_URL", raising=False)
    invalidate_env_cache()
    previous_multiplex = secret_scope.is_multiplex_active()
    token = secret_scope.set_secret_scope({"VENDORF_API_KEY": "scoped-key-x1"})
    secret_scope.set_multiplex_active(True)
    try:
        creds = resolve_vendorf_http_credentials(prefer_api_key=True)
        assert creds["provider"] == "vendorf"
        assert creds["api_key"] == "scoped-key-x1"
        assert creds["base_url"] == "https://api.x.ai/v1"
    finally:
        secret_scope.reset_secret_scope(token)
        secret_scope.set_multiplex_active(previous_multiplex)
        invalidate_env_cache()


# ---------------------------------------------------------------------------
# #116155: `hermes auth remove vendorf` suppresses env:VENDORF_API_KEY, but a stale value
# still inherited by the gateway process environment overrode the working
# vendorf-oauth grant for x_search (prefer_api_key=True).
# ---------------------------------------------------------------------------


def _write_auth_store(tmp_path, monkeypatch, suppressed):
    import json
    import time

    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    (tmp_path / "auth.json").write_text(json.dumps({
        "version": 1,
        "providers": {"vendorf-oauth": {"tokens": {
            "access_token": "oauth-live-token", "refresh_token": "r",
            "expires_at": int(time.time() * 1000) + 3_600_000}}},
        "credential_pool": {},
        "suppressed_sources": suppressed,
    }), encoding="utf-8")


@pytest.mark.parametrize("suppressed, expected_provider", [
    ({"vendorf": ["env:VENDORF_API_KEY"]}, "vendorf-oauth"),   # removed source is ignored -> OAuth serves
    ({}, "vendorf"),                                    # control: the env key still wins when not removed
])
def test_suppressed_env_key_does_not_override_oauth(tmp_path, monkeypatch, suppressed, expected_provider):
    from hermes_cli.config import invalidate_env_cache
    from hermes_cli.auth_vendorf import resolve_vendorf_http_credentials

    _write_auth_store(tmp_path, monkeypatch, suppressed)
    monkeypatch.setenv("VENDORF_API_KEY", "dead-creditless-team-key")
    invalidate_env_cache()

    creds = resolve_vendorf_http_credentials(prefer_api_key=True)
    assert creds["provider"] == expected_provider
    assert (creds["api_key"] == "dead-creditless-team-key") is (expected_provider == "vendorf")


def test_suppression_is_scoped_to_its_provider(tmp_path, monkeypatch):
    """Suppressing vendorf's env source must not blind another provider's env read."""
    from tools.tool_backend_helpers import resolve_provider_secret

    _write_auth_store(tmp_path, monkeypatch, {"vendorf": ["env:VENDORF_API_KEY"]})
    monkeypatch.setenv("VENDORZ_API_KEY", "el-key")
    monkeypatch.setenv("VENDORF_API_KEY", "dead-key")
    assert resolve_provider_secret("VENDORZ_API_KEY", "vendorz") == "el-key"
    assert resolve_provider_secret("VENDORF_API_KEY", "vendorf") == ""
