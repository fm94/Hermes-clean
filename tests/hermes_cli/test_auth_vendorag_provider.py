"""Tests for Vendorag OAuth provider authentication (hermes_cli/auth.py).

Covers: _vendorag_cli_auth_path, _read_vendorag_cli_tokens, _save_vendorag_cli_tokens,
_vendorag_access_token_is_expiring, _refresh_vendorag_cli_tokens,
resolve_vendorag_runtime_credentials, get_vendorag_auth_status.
"""

import json
import time
from unittest.mock import patch

import pytest

from hermes_cli.auth import (
    AuthError,
    DEFAULT_VENDORAG_BASE_URL,
    resolve_vendorag_runtime_credentials,
    get_vendorag_auth_status,
)


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _make_vendorag_tokens(
    access_token="test-access-token",
    refresh_token="test-refresh-token",
    expiry_date=None,
    **extra,
):
    """Create a minimal Vendorag CLI OAuth credential dict."""
    if expiry_date is None:
        # 1 hour from now in milliseconds
        expiry_date = int((time.time() + 3600) * 1000)
    data = {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "Bearer",
        "expiry_date": expiry_date,
        "resource_url": "portal.vendorag.ai",
    }
    data.update(extra)
    return data


def _write_vendorag_creds(tmp_path, tokens=None):
    """Write tokens to the Vendorag CLI credentials file and return the path."""
    vendorag_dir = tmp_path / ".vendorag"
    vendorag_dir.mkdir(parents=True, exist_ok=True)
    creds_path = vendorag_dir / "oauth_creds.json"
    if tokens is None:
        tokens = _make_vendorag_tokens()
    creds_path.write_text(json.dumps(tokens), encoding="utf-8")
    return creds_path


@pytest.fixture()
def vendorag_env(tmp_path, monkeypatch):
    """Redirect _vendorag_cli_auth_path to tmp_path/.vendorag/oauth_creds.json."""
    creds_path = tmp_path / ".vendorag" / "oauth_creds.json"
    monkeypatch.setattr(
        "hermes_cli.auth._vendorag_cli_auth_path", lambda: creds_path
    )
    return tmp_path


# ---------------------------------------------------------------------------
# _vendorag_cli_auth_path
# ---------------------------------------------------------------------------



# ---------------------------------------------------------------------------
# _read_vendorag_cli_tokens
# ---------------------------------------------------------------------------





# ---------------------------------------------------------------------------
# _save_vendorag_cli_tokens
# ---------------------------------------------------------------------------





# ---------------------------------------------------------------------------
# _vendorag_access_token_is_expiring
# ---------------------------------------------------------------------------





# ---------------------------------------------------------------------------
# _refresh_vendorag_cli_tokens
# ---------------------------------------------------------------------------





# ---------------------------------------------------------------------------
# resolve_vendorag_runtime_credentials
# ---------------------------------------------------------------------------

def test_resolve_vendorag_runtime_credentials_fresh_token(vendorag_env):
    tokens = _make_vendorag_tokens(access_token="fresh-at")
    _write_vendorag_creds(vendorag_env, tokens)

    creds = resolve_vendorag_runtime_credentials(refresh_if_expiring=False)
    assert creds["provider"] == "vendorag-oauth"
    assert creds["api_key"] == "fresh-at"
    assert creds["base_url"] == DEFAULT_VENDORAG_BASE_URL
    assert creds["source"] == "vendorag-cli"


def test_resolve_vendorag_runtime_credentials_missing_access_token(vendorag_env):
    tokens = _make_vendorag_tokens(access_token="")
    _write_vendorag_creds(vendorag_env, tokens)

    with pytest.raises(AuthError) as exc:
        resolve_vendorag_runtime_credentials(refresh_if_expiring=False)
    assert exc.value.code == "vendorag_access_token_missing"


# ---------------------------------------------------------------------------
# get_vendorag_auth_status
# ---------------------------------------------------------------------------

def test_get_vendorag_auth_status_logged_in(vendorag_env):
    tokens = _make_vendorag_tokens(access_token="status-at")
    _write_vendorag_creds(vendorag_env, tokens)

    status = get_vendorag_auth_status()
    assert status["logged_in"] is True
    assert status["api_key"] == "status-at"


def test_get_vendorag_auth_status_refreshes_expired_token(vendorag_env):
    expired_ms = int((time.time() - 3600) * 1000)
    tokens = _make_vendorag_tokens(access_token="old-at", expiry_date=expired_ms)
    _write_vendorag_creds(vendorag_env, tokens)

    refreshed = _make_vendorag_tokens(access_token="refreshed-at")

    with patch(
        "hermes_cli.auth._refresh_vendorag_cli_tokens", return_value=refreshed
    ) as mock_refresh:
        status = get_vendorag_auth_status()

    mock_refresh.assert_called_once()
    assert status["logged_in"] is True
    assert status["api_key"] == "refreshed-at"


def test_model_flow_vendorag_oauth_stale_token_shows_reauth_guidance(vendorag_env, monkeypatch, capsys):
    from hermes_cli.model_setup_flows import _model_flow_vendorag_oauth

    expired_ms = int((time.time() - 3600) * 1000)
    tokens = _make_vendorag_tokens(access_token="dead-at", expiry_date=expired_ms)
    _write_vendorag_creds(vendorag_env, tokens)

    monkeypatch.setattr(
        "hermes_cli.auth._refresh_vendorag_cli_tokens",
        lambda *args, **kwargs: (_ for _ in ()).throw(
            AuthError(
                "Vendorag refresh rejected.",
                provider="vendorag-oauth",
                code="vendorag_refresh_failed",
            )
        ),
    )

    prompt_called = {"value": False}
    update_called = {"value": False}

    monkeypatch.setattr(
        "hermes_cli.auth._prompt_model_selection",
        lambda *args, **kwargs: prompt_called.__setitem__("value", True),
    )
    monkeypatch.setattr(
        "hermes_cli.auth._update_config_for_provider",
        lambda *args, **kwargs: update_called.__setitem__("value", True),
    )

    _model_flow_vendorag_oauth({}, current_model="vendorag3-coder-plus")

    out = capsys.readouterr().out
    assert "Vendorag refresh rejected" in out
    assert "Vendorap Cloud (Token Plan)" in out
    assert prompt_called["value"] is False
    assert update_called["value"] is False


def test_vendorag_refresh_rejection_names_api_key_providers(vendorag_env):
    """A rejected refresh keeps its error code and the server body, and names the live alternatives."""
    from hermes_cli.auth import _refresh_vendorag_cli_tokens

    class _Rejected:
        status_code = 405
        text = "blocked"

    with patch("hermes_cli.auth_vendorag.httpx.post", return_value=_Rejected()):
        with pytest.raises(AuthError) as excinfo:
            _refresh_vendorag_cli_tokens(_make_vendorag_tokens())
    assert excinfo.value.code == "vendorag_refresh_failed"
    message = str(excinfo.value)
    assert "Vendorap Cloud (Token Plan)" in message and "Response: blocked" in message
    assert "vendorag auth" not in message


def test_model_flow_vendorag_oauth_missing_creds_points_at_api_key_providers(vendorag_env, monkeypatch, capsys):
    """No oauth_creds.json: the flow names the live alternatives, not the removed `vendorag auth` command."""
    from hermes_cli.model_setup_flows import _model_flow_vendorag_oauth

    prompt_called = {"value": False}
    monkeypatch.setattr(
        "hermes_cli.auth._prompt_model_selection",
        lambda *args, **kwargs: prompt_called.__setitem__("value", True),
    )

    _model_flow_vendorag_oauth({}, current_model="vendorag3-coder-plus")

    out = capsys.readouterr().out
    assert "discontinued on 2026-04-15" in out
    assert "Vendorap Cloud (Token Plan)" in out and "Vendorap Cloud (Coding Plan)" in out
    assert "vendorag auth" not in out
    assert out.count("discontinued on 2026-04-15") == 1
    assert prompt_called["value"] is False
