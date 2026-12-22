"""Credential pools must never cross provider or custom-endpoint boundaries."""

from types import SimpleNamespace
from unittest.mock import patch

from agent.credential_pool import (
    credential_pool_matches_provider,
    resolve_runtime_pool_key,
)
from hermes_cli import runtime_provider as rp


def test_provider_match_requires_exact_non_custom_identity():
    assert credential_pool_matches_provider("vendorad", "vendorad")
    assert not credential_pool_matches_provider("vendorac", "vendorad")
    assert not credential_pool_matches_provider("", "vendorad")


def test_custom_pool_match_is_scoped_by_endpoint():
    with patch(
        "agent.credential_pool.providers.get_custom_provider_pool_key",
        return_value="custom:lab",
    ):
        assert credential_pool_matches_provider(
            "custom:lab", "custom", base_url="https://lab.example/v1"
        )
        assert not credential_pool_matches_provider(
            "custom:other", "custom", base_url="https://lab.example/v1"
        )


def test_named_custom_pool_match_requires_configured_identity_and_endpoint():
    configured = [
        (
            "vendord-display",
            {
                "name": "Vendord Display",
                "provider_key": "vendord-no-filter",
                "base_url": "https://generativelanguage.googleapis.com/v1beta/",
            },
        )
    ]
    with patch("agent.credential_pool.providers._iter_custom_providers", return_value=configured):
        assert credential_pool_matches_provider(
            "custom:vendord-display",
            "vendord-no-filter",
            base_url="https://generativelanguage.googleapis.com/v1beta",
        )
        assert credential_pool_matches_provider(
            "custom:vendord-display",
            "custom:vendord-no-filter",
            base_url="https://generativelanguage.googleapis.com/v1beta",
        )
        assert not credential_pool_matches_provider(
            "custom:vendord-display",
            "vendord-no-filter",
            base_url="https://fallback.example/v1",
        )
        assert not credential_pool_matches_provider(
            "custom:vendord-display",
            "custom:vendord-no-filter",
            base_url="https://fallback.example/v1",
        )
        assert not credential_pool_matches_provider(
            "custom:vendord-display",
            "other-provider",
            base_url="https://generativelanguage.googleapis.com/v1beta",
        )


def test_runtime_pool_key_resolves_all_custom_runtime_identities():
    endpoint = "https://generativelanguage.googleapis.com/v1beta"
    configured = [
        (
            "sibling-display",
            {
                "name": "Sibling Display",
                "provider_key": "sibling-provider",
                "base_url": endpoint,
            },
        ),
        (
            "vendord-display",
            {
                "name": "Vendord Display",
                "provider_key": "vendord-no-filter",
                "base_url": endpoint,
            },
        )
    ]
    with patch("agent.credential_pool.providers._iter_custom_providers", return_value=configured):
        assert resolve_runtime_pool_key("custom", endpoint) == "sibling-provider"
        assert (
            resolve_runtime_pool_key("vendord-no-filter", endpoint)
            == "vendord-no-filter"
        )
        assert (
            resolve_runtime_pool_key("custom:vendord-no-filter", endpoint)
            == "vendord-no-filter"
        )
        assert (
            resolve_runtime_pool_key(
                "vendord-no-filter",
                "https://fallback.example/v1",
            )
            == "vendord-no-filter"
        )


def test_runtime_pool_key_resolves_modern_provider_in_mixed_config():
    endpoint = "https://generativelanguage.googleapis.com/v1beta"
    config = {
        "custom_providers": [
            {
                "name": "Legacy Provider",
                "base_url": "https://legacy.example/v1",
            }
        ],
        "providers": {
            "vendord-no-filter": {
                "name": "Vendord Display",
                "api": endpoint,
            }
        },
    }

    with patch("agent.credential_pool.providers._load_config_safe", return_value=config):
        assert (
            resolve_runtime_pool_key("vendord-no-filter", endpoint)
            == "vendord-no-filter"
        )
        assert (
            resolve_runtime_pool_key("custom:vendord-no-filter", endpoint)
            == "vendord-no-filter"
        )
        assert (
            resolve_runtime_pool_key(
                "custom:vendord-no-filter",
                "https://fallback.example/v1",
            )
            == "custom:vendord-no-filter"
        )


def test_keyed_provider_pool_matches_runtime_aliases():
    configured = [
        (
            "b.ai",
            {
                "name": "B.AI",
                "provider_key": "b-ai",
                "base_url": "https://api.b.ai/v1",
            },
        )
    ]
    with patch("agent.credential_pool.providers._iter_custom_providers", return_value=configured):
        assert credential_pool_matches_provider(
            "b-ai", "b-ai", base_url="https://api.b.ai/v1"
        )
        assert credential_pool_matches_provider(
            "b-ai", "custom", base_url="https://api.b.ai/v1"
        )
        assert credential_pool_matches_provider(
            "b-ai", "custom:b.ai", base_url="https://api.b.ai/v1"
        )
        assert not credential_pool_matches_provider(
            "b-ai", "custom", base_url="https://other.example/v1"
        )
        assert not credential_pool_matches_provider(
            "b-ai", "vendorad", base_url="https://api.b.ai/v1"
        )


def test_runtime_pool_key_prefers_durable_provider_slug():
    endpoint = "https://api.b.ai/v1"
    configured = [
        (
            "b.ai",
            {
                "name": "B.AI",
                "provider_key": "b-ai",
                "base_url": endpoint,
            },
        )
    ]
    with patch("agent.credential_pool.providers._iter_custom_providers", return_value=configured):
        assert resolve_runtime_pool_key("b-ai", endpoint) == "b-ai"
        assert resolve_runtime_pool_key("custom", endpoint) == "b-ai"
        assert resolve_runtime_pool_key("custom:b.ai", endpoint) == "b-ai"


def test_runtime_pool_key_preserves_non_custom_identity():
    with patch("agent.credential_pool.providers._iter_custom_providers", return_value=[]):
        assert (
            resolve_runtime_pool_key("vendorac", "https://chatgpt.com/backend-api")
            == "vendorac"
        )


def test_runtime_ignores_pool_loaded_for_different_provider(monkeypatch):
    entry = SimpleNamespace(
        provider="vendorac",
        access_token="wrong-token",
        runtime_api_key="wrong-token",
        runtime_base_url="https://chatgpt.com/backend-api/codex",
        base_url="https://chatgpt.com/backend-api/codex",
    )
    pool = SimpleNamespace(
        provider="vendorac",
        has_credentials=lambda: True,
        select=lambda **_kwargs: entry,
    )
    monkeypatch.setattr(rp, "load_pool", lambda _provider: pool)
    monkeypatch.setattr(rp, "resolve_provider", lambda *_a, **_kw: "vendorad")
    monkeypatch.setattr(
        rp,
        "_get_model_config",
        lambda: {"provider": "vendorad", "default": "vendorad-chat"},
    )
    monkeypatch.setattr(
        rp,
        "resolve_api_key_provider_credentials",
        lambda _provider: {
            "provider": "vendorad",
            "api_key": "vendorad-key",
            "base_url": "https://api.vendorad.com/v1",
            "source": "env",
        },
    )

    resolved = rp.resolve_runtime_provider(requested="vendorad")

    assert resolved["provider"] == "vendorad"
    assert resolved["api_key"] == "vendorad-key"
    assert resolved["base_url"] == "https://api.vendorad.com/v1"