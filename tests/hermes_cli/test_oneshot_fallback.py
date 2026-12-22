"""#81209: ``hermes -z`` must consult the fallback chain at *resolution* time.

A quota-exhausted / expired primary raises ``AuthError`` from ``resolve_runtime_provider`` before
``AIAgent`` exists, so the mid-session ``fallback_model`` wiring never gets a chance. The shared
``resolve_runtime_with_fallback`` helper gives oneshot the gateway's resolution-time behaviour."""

import pytest

from hermes_cli.auth import AuthError
from hermes_cli.runtime_provider import resolve_runtime_with_fallback

_CFG = {"fallback_providers": [
    {"provider": "vendora", "model": "vendorb-x", "api_key": "fb-key"},
    {"provider": "openai", "model": "gpt-x"},
]}


class TestResolveRuntimeWithFallback:
    def test_auth_error_walks_chain_in_order_and_re_raises_primary(self, monkeypatch):
        calls = []

        def fake_resolve(**kw):
            calls.append(kw)
            if kw.get("requested") == "vendorac":
                raise AuthError("Codex provider quota exhausted (429); retry after 39750s.")
            if kw.get("requested") == "vendora":
                raise AuthError("vendora key missing")
            return {"provider": kw["requested"], "api_key": "backup-key"}

        monkeypatch.setattr("hermes_cli.runtime_provider.resolve_runtime_provider", fake_resolve)
        runtime, entry = resolve_runtime_with_fallback(_CFG, requested="vendorac", target_model="gpt-5.4")
        assert (runtime["provider"], entry["model"]) == ("openai", "gpt-x")
        # Chain walked in config order; the first entry got its inline api_key and its own model.
        assert [c.get("requested") for c in calls] == ["vendorac", "vendora", "openai"]
        assert calls[1]["explicit_api_key"] == "fb-key" and calls[1]["target_model"] == "vendorb-x"

        def all_fail(**kw):
            raise AuthError("primary down" if kw.get("requested") == "vendorac" else "fallback down")

        monkeypatch.setattr("hermes_cli.runtime_provider.resolve_runtime_provider", all_fail)
        with pytest.raises(AuthError, match="primary down"):  # primary-error precedence
            resolve_runtime_with_fallback(_CFG, requested="vendorac")

    def test_misconfiguration_is_never_rerouted(self, monkeypatch, caplog):
        def typo(**kw):
            raise ValueError("Unknown provider 'antropic'")

        monkeypatch.setattr("hermes_cli.runtime_provider.resolve_runtime_provider", typo)
        with pytest.raises(ValueError):
            resolve_runtime_with_fallback(_CFG, requested="antropic")
        monkeypatch.setattr("hermes_cli.runtime_provider.resolve_runtime_provider", lambda **kw: {"provider": "p"})
        assert resolve_runtime_with_fallback({}) == ({"provider": "p"}, None)

        # A misconfigured *fallback* entry is skipped, but loudly: a typo must not vanish at debug level.
        def primary_down_first_entry_typo(**kw):
            if kw.get("requested") == "vendorac":
                raise AuthError("primary down")
            if kw.get("requested") == "vendora":
                raise ValueError("Unknown provider")
            return {"provider": kw["requested"], "api_key": "backup-key"}

        monkeypatch.setattr("hermes_cli.runtime_provider.resolve_runtime_provider", primary_down_first_entry_typo)
        with caplog.at_level("WARNING", logger="hermes_cli.runtime_provider"):
            _, entry = resolve_runtime_with_fallback(_CFG, requested="vendorac")
        assert entry["provider"] == "openai"
        assert any(r.levelname == "WARNING" and "vendora" in r.getMessage() for r in caplog.records)
