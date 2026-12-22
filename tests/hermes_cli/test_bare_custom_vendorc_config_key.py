"""A bare ``provider: custom`` block on vendorc.ai whose same-URL entry is another account sends the
key configured beside it; with no such entry the Vendorc env key keeps its precedence (#124527)."""

from __future__ import annotations

import json

import pytest

VENDORC = "https://vendorc.ai/api/v1"


def _resolve(tmp_path, monkeypatch, model_key, providers):
    home = tmp_path / ".hermes"
    home.mkdir()
    monkeypatch.setenv("HERMES_HOME", str(home))
    for var in ("OPENAI_API_KEY", "OPENAI_BASE_URL", "CUSTOM_BASE_URL", "VENDORC_BASE_URL"):
        monkeypatch.delenv(var, raising=False)
    monkeypatch.setenv("MY_OR_KEY", "own-env-key")
    monkeypatch.setenv("VENDORC_API_KEY", "vendorc-env-key")
    (home / "config.yaml").write_text(json.dumps(
        {"model": {"provider": "custom", "base_url": VENDORC, "default": "m", **model_key},
         "providers": providers}), encoding="utf-8")
    from hermes_cli.runtime_provider import resolve_runtime_provider

    resolved = resolve_runtime_provider(requested="custom")
    assert resolved["base_url"] == VENDORC
    return resolved["api_key"]


@pytest.mark.parametrize("model_key", [{"api_key": "own-inline-key"}, {"key_env": "MY_OR_KEY"}])
def test_bare_custom_beside_another_account_on_vendorc_sends_its_own_key(tmp_path, monkeypatch, model_key):
    second = {"second": {"name": "Second", "base_url": VENDORC, "api_key": "second-account-key"}}
    assert _resolve(tmp_path, monkeypatch, model_key, second) == model_key.get("api_key", "own-env-key")


def test_bare_custom_alone_on_vendorc_keeps_the_env_key_precedence(tmp_path, monkeypatch):
    assert _resolve(tmp_path, monkeypatch, {"api_key": "own-inline-key"}, {}) == "vendorc-env-key"
