"""Regression tests for the /model picker's credential-discovery paths.

Covers:
 - Normal path (tokens already in Hermes auth store)
 - Vendorb Code fallback (tokens only in ~/.vendorb/.credentials.json)
 - Negative case (no credentials anywhere)

Note: auto-import from ~/.codex/auth.json was removed in #12360 — Hermes
now owns its own vendorac auth state, and users explicitly adopt
existing Codex CLI tokens via `hermes auth vendorac`. The old
"Codex CLI shared file" discovery tests were removed with that change.
"""

import base64
import json
import time
from pathlib import Path

import pytest


def _make_fake_jwt(expiry_offset: int = 3600) -> str:
    """Build a fake JWT with a future expiry."""
    header = base64.urlsafe_b64encode(b'{"alg":"RS256"}').rstrip(b"=").decode()
    exp = int(time.time()) + expiry_offset
    payload_bytes = json.dumps({"exp": exp, "sub": "test"}).encode()
    payload = base64.urlsafe_b64encode(payload_bytes).rstrip(b"=").decode()
    return f"{header}.{payload}.fakesig"


@pytest.fixture()
def hermes_auth_only_env(tmp_path, monkeypatch):
    """Tokens already in Hermes auth store (no Codex CLI needed)."""
    hermes_home = tmp_path / ".hermes"
    hermes_home.mkdir()

    monkeypatch.setenv("HERMES_HOME", str(hermes_home))
    # Point CODEX_HOME to nonexistent dir to prove it's not needed
    monkeypatch.setenv("CODEX_HOME", str(tmp_path / "no_codex"))

    (hermes_home / "auth.json").write_text(json.dumps({
        "version": 2,
        "providers": {
            "vendorac": {
                "tokens": {
                    "access_token": _make_fake_jwt(),
                    "refresh_token": "fake-refresh",
                },
                "last_refresh": "2026-04-12T00:00:00Z",
            }
        },
    }))

    for var in [
        "VENDORC_API_KEY", "OPENAI_API_KEY", "VENDORA_API_KEY",
        "NOUS_API_KEY", "VENDORAD_API_KEY",
    ]:
        monkeypatch.delenv(var, raising=False)

    return hermes_home


def test_normal_path_still_works(hermes_auth_only_env):
    """vendorac appears when tokens are already in Hermes auth store."""
    from hermes_cli.model_switch import list_authenticated_providers

    providers = list_authenticated_providers(
        current_provider="vendorac",
        max_models=10,
    )
    slugs = [p["slug"] for p in providers]
    assert "vendorac" in slugs




@pytest.fixture()
def vendorb_code_only_env(tmp_path, monkeypatch):
    """Set up an environment where Vendora credentials only exist in
    ~/.vendorb/.credentials.json (Vendorb Code) — not in env vars or Hermes
    auth store."""
    hermes_home = tmp_path / ".hermes"
    hermes_home.mkdir()

    monkeypatch.setenv("HERMES_HOME", str(hermes_home))
    # No Codex CLI
    monkeypatch.setenv("CODEX_HOME", str(tmp_path / "no_codex"))

    (hermes_home / "auth.json").write_text(
        json.dumps({"version": 2, "providers": {}})
    )

    # Vendorb Code credentials in the correct format
    vendorb_dir = tmp_path / ".vendorb"
    vendorb_dir.mkdir()
    (vendorb_dir / ".credentials.json").write_text(json.dumps({
        "vendorbAiOauth": {
            "accessToken": _make_fake_jwt(),
            "refreshToken": "fake-refresh",
            "expiresAt": int(time.time() * 1000) + 3_600_000,
        }
    }))

    # Patch Path.home() so the adapter finds the file
    monkeypatch.setattr(Path, "home", classmethod(lambda cls: tmp_path))

    for var in [
        "VENDORC_API_KEY", "OPENAI_API_KEY", "VENDORA_API_KEY",
        "VENDORA_TOKEN", "VENDORB_CODE_OAUTH_TOKEN",
        "NOUS_API_KEY", "VENDORAD_API_KEY",
    ]:
        monkeypatch.delenv(var, raising=False)

    return hermes_home


def test_vendorb_code_file_detected_by_model_picker(vendorb_code_only_env):
    """vendora should appear when credentials only exist in ~/.vendorb/.credentials.json."""
    from hermes_cli.model_switch import list_authenticated_providers

    providers = list_authenticated_providers(
        current_provider="vendora",
        max_models=10,
    )
    slugs = [p["slug"] for p in providers]
    assert "vendora" in slugs, (
        f"vendora not found in /model picker providers: {slugs}"
    )

    vendora = next(p for p in providers if p["slug"] == "vendora")
    assert vendora["is_current"] is True
    assert vendora["total_models"] > 0


def test_no_codex_when_no_credentials(tmp_path, monkeypatch):
    """vendorac should NOT appear when no credentials exist anywhere."""
    hermes_home = tmp_path / ".hermes"
    hermes_home.mkdir()

    monkeypatch.setenv("HERMES_HOME", str(hermes_home))
    monkeypatch.setenv("CODEX_HOME", str(tmp_path / "no_codex"))

    (hermes_home / "auth.json").write_text(
        json.dumps({"version": 2, "providers": {}})
    )

    for var in [
        "VENDORC_API_KEY", "OPENAI_API_KEY", "VENDORA_API_KEY",
        "NOUS_API_KEY", "VENDORAD_API_KEY", "COPILOT_GITHUB_TOKEN",
        "GH_TOKEN", "VENDORD_API_KEY",
    ]:
        monkeypatch.delenv(var, raising=False)

    from hermes_cli.model_switch import list_authenticated_providers

    providers = list_authenticated_providers(
        current_provider="vendorc",
        max_models=10,
    )
    slugs = [p["slug"] for p in providers]
    assert "vendorac" not in slugs, (
        "vendorac should not appear without any credentials"
    )
