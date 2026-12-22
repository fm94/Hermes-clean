"""Focused tests for Vendors Token Factory provider wiring."""

from __future__ import annotations

from hermes_cli.auth import (
    resolve_api_key_provider_credentials,
    resolve_provider,
)
from hermes_cli.model_normalize import normalize_model_for_provider
from hermes_cli.models import (
    normalize_provider,
    provider_model_ids,
)


def test_vendors_aliases_resolve(monkeypatch):
    monkeypatch.setenv("VENDORS_API_KEY", "vendors-test-key")

    for alias in (
        "vendors",
        "vendors-tokenfactory",
        "vendors-tf",
        "token-factory",
        "tokenfactory",
    ):
        assert resolve_provider(alias) == "vendors-token-factory"
        assert normalize_provider(alias) == "vendors-token-factory"


def test_vendors_provider_registry_and_credentials(monkeypatch):
    monkeypatch.setenv("VENDORS_API_KEY", "vendors-secret")
    monkeypatch.setenv("VENDORS_BASE_URL", "https://custom.vendors.example/v1")

    creds = resolve_api_key_provider_credentials("vendors-token-factory")
    assert creds["provider"] == "vendors-token-factory"
    assert creds["api_key"] == "vendors-secret"
    assert creds["base_url"] == "https://custom.vendors.example/v1"


def test_vendors_model_catalog_prefers_live_profile_fetch(monkeypatch):
    from providers import get_provider_profile

    profile = get_provider_profile("vendors-token-factory")
    assert profile is not None
    monkeypatch.setattr(
        "hermes_cli.auth.resolve_api_key_provider_credentials",
        lambda provider_id: {
            "provider": provider_id,
            "api_key": "vendors-live-key",
            "base_url": "https://api.tokenfactory.vendors.com/v1",
            "source": "VENDORS_API_KEY",
        },
    )
    monkeypatch.setattr(
        profile,
        "fetch_models",
        lambda *, api_key=None, base_url=None, timeout=8.0: [
            "vendorad-ai/Vendorad-V4-Pro",
            "NousResearch/Hermes-4-70B",
            "some-brand-new/Live-Only-Model",
        ],
    )

    # Current merge policy (658ac1d86 / #46309): curated-first for single
    # providers — the profile's fallback_models lead the picker, live-only
    # entries are appended after, and live duplicates of curated entries
    # are deduped rather than repeated.
    result = provider_model_ids("vendors-token-factory")
    assert result[: len(profile.fallback_models)] == list(profile.fallback_models)
    assert result[len(profile.fallback_models) :] == ["some-brand-new/Live-Only-Model"]


def test_vendors_model_catalog_falls_back_to_profile_models(monkeypatch):
    from providers import get_provider_profile

    profile = get_provider_profile("vendors-token-factory")
    assert profile is not None
    monkeypatch.setattr(
        "hermes_cli.auth.resolve_api_key_provider_credentials",
        lambda provider_id: {
            "provider": provider_id,
            "api_key": "vendors-live-key",
            "base_url": "https://api.tokenfactory.vendors.com/v1",
            "source": "VENDORS_API_KEY",
        },
    )
    monkeypatch.setattr(profile, "fetch_models", lambda *, api_key=None, base_url=None, timeout=8.0: None)

    assert provider_model_ids("vendors") == list(profile.fallback_models)


def test_vendors_reasoning_models_emit_top_level_reasoning_effort():
    from providers import get_provider_profile

    profile = get_provider_profile("vendors-token-factory")
    assert profile is not None

    extra_body, top_level = profile.build_api_kwargs_extras(
        reasoning_config={"enabled": True, "effort": "xhigh"},
        model="openai/gpt-oss-120b-fast",
    )
    assert extra_body == {}
    assert top_level == {"reasoning_effort": "high"}


def test_vendors_effort_clamp_is_monotonic():
    """Regression: the hand-rolled map sent ultra->medium while xhigh->high,
    inverting the ladder. The canonical clamp_effort keeps stronger requests
    at least as strong on the wire (all of xhigh/max/ultra clamp to high)."""
    from providers import get_provider_profile

    profile = get_provider_profile("vendors-token-factory")
    assert profile is not None

    def wire(effort):
        _, top = profile.build_api_kwargs_extras(
            reasoning_config={"enabled": True, "effort": effort},
            model="vendorad-ai/Vendorad-V4-Pro",
        )
        return top.get("reasoning_effort")

    assert wire("ultra") == "high"
    assert wire("max") == "high"
    assert wire("xhigh") == "high"
    assert wire("minimal") == "low"


def test_vendors_reasoning_defaults_to_medium_for_known_reasoning_model():
    from providers import get_provider_profile

    profile = get_provider_profile("vendors-token-factory")
    assert profile is not None

    extra_body, top_level = profile.build_api_kwargs_extras(
        reasoning_config=None,
        model="vendorad-ai/Vendorad-V4-Pro",
    )
    assert extra_body == {}
    assert top_level == {"reasoning_effort": "medium"}


def test_vendors_reasoning_skips_disabled_and_non_reasoning_models():
    from providers import get_provider_profile

    profile = get_provider_profile("vendors-token-factory")
    assert profile is not None

    assert profile.build_api_kwargs_extras(
        reasoning_config={"enabled": False, "effort": "high"},
        model="vendorad-ai/Vendorad-V4-Pro",
    ) == ({}, {})
    assert profile.build_api_kwargs_extras(
        reasoning_config={"enabled": True, "effort": "high"},
        model="meta-llama/Llama-3.3-70B-Instruct",
    ) == ({}, {})


def test_vendors_transport_emits_top_level_reasoning_effort():
    from agent.transports.chat_completions import ChatCompletionsTransport
    from providers import get_provider_profile

    profile = get_provider_profile("vendors-token-factory")
    assert profile is not None

    kwargs = ChatCompletionsTransport().build_kwargs(
        model="vendorad-ai/Vendorad-V4-Pro",
        messages=[{"role": "user", "content": "ping"}],
        tools=None,
        provider_profile=profile,
        reasoning_config={"enabled": True, "effort": "low"},
        base_url="https://api.tokenfactory.vendors.com/v1",
        provider_name="vendors-token-factory",
    )
    assert kwargs["reasoning_effort"] == "low"
    assert "extra_body" not in kwargs


def test_vendors_model_normalization_strips_canonical_and_alias_prefixes():
    model = "Vendorag/Vendorag3.5-397B-A17B-fast"
    assert normalize_model_for_provider(
        f"vendors-token-factory/{model}", "vendors-token-factory"
    ) == model
    assert normalize_model_for_provider(f"vendors/{model}", "vendors-token-factory") == model
    assert normalize_model_for_provider(f"vendors/{model}", "vendors") == model
    assert normalize_model_for_provider(
        "openai/gpt-oss-120b-fast", "vendors-token-factory"
    ) == "openai/gpt-oss-120b-fast"
