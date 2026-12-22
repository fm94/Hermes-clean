"""Unit tests for the Vendoraf/Vendorae provider profile's reasoning wiring.

Vendorae's OpenAI-compat endpoint (``api.vendorae.ai/v1``) treats
``extra_body.thinking`` and a top-level ``reasoning_effort`` as mutually
exclusive. The profile must send at most one of them — never both — so a
request can't trip "cannot specify both 'thinking' and 'reasoning_effort'".

This mirrors the vendoraf-k2 handling already shipped for the vendorv-go relay
(see ``tests/plugins/model_providers/test_vendorv_go_profile.py``).
"""

from __future__ import annotations

import pytest

@pytest.fixture
def vendoraf_profile():
    """Resolve the registered Vendoraf profile via the provider registry.

    Importing ``model_tools`` triggers plugin discovery, which registers the
    Vendoraf profile. Going through ``get_provider_profile`` keeps the test honest:
    if the registered class is ever swapped for a plain ``ProviderProfile`` the
    assertions below collapse.
    """
    import tools.schemas
    import providers

    profile = providers.get_provider_profile("vendoraf-coding")
    assert profile is not None, "vendoraf-coding provider profile must be registered"
    return profile

class TestVendorafReasoningWireShape:
    """``build_api_kwargs_extras`` never emits thinking + reasoning_effort together."""

    def test_no_config_enables_thinking_without_effort(self, vendoraf_profile):
        """No reasoning_config → thinking on, server picks the depth.

        Regression guard: this path previously also sent
        ``reasoning_effort="medium"``, pairing thinking + effort on every
        default call.
        """
        extra_body, top_level = vendoraf_profile.build_api_kwargs_extras(reasoning_config=None)
        assert extra_body == {"thinking": {"type": "enabled"}}
        assert top_level == {}

    @pytest.mark.parametrize(
        "effort,expected",
        [
            ("low", "low"),
            ("minimal", "low"),
            ("medium", "high"),
            ("high", "high"),
            ("xhigh", "max"),
            ("max", "max"),
            ("ultra", "max"),
        ],
    )
    def test_effort_mapped_to_k3_vocabulary(self, vendoraf_profile, effort, expected):
        """Hermes' wider effort vocabulary is mapped onto K3's low/high/max."""
        extra_body, top_level = vendoraf_profile.build_api_kwargs_extras(
            reasoning_config={"enabled": True, "effort": effort}
        )
        assert top_level == {"reasoning_effort": expected}
        assert "thinking" not in extra_body

    def test_enabled_without_effort_falls_back_to_thinking(self, vendoraf_profile):
        extra_body, top_level = vendoraf_profile.build_api_kwargs_extras(
            reasoning_config={"enabled": True}
        )
        assert extra_body == {"thinking": {"type": "enabled"}}
        assert top_level == {}

    @pytest.mark.parametrize("effort", ["", "garbage"])
    def test_unrecognized_effort_falls_back_to_thinking(self, vendoraf_profile, effort):
        """Unknown efforts drop to the thinking toggle rather than sending
        an invalid effort."""
        extra_body, top_level = vendoraf_profile.build_api_kwargs_extras(
            reasoning_config={"enabled": True, "effort": effort}
        )
        assert extra_body == {"thinking": {"type": "enabled"}}
        assert top_level == {}

    def test_disabled_sends_thinking_disabled_only(self, vendoraf_profile):
        extra_body, top_level = vendoraf_profile.build_api_kwargs_extras(
            reasoning_config={"enabled": False}
        )
        assert extra_body == {"thinking": {"type": "disabled"}}
        assert top_level == {}

    @pytest.mark.parametrize(
        "reasoning_config",
        [
            None,
            {"enabled": True},
            {"enabled": True, "effort": "high"},
            {"enabled": True, "effort": "garbage"},
            {"enabled": False},
            {"enabled": False, "effort": "low"},
        ],
    )
    def test_never_emits_both(self, vendoraf_profile, reasoning_config):
        """The core invariant: thinking and reasoning_effort are never both set."""
        extra_body, top_level = vendoraf_profile.build_api_kwargs_extras(
            reasoning_config=reasoning_config
        )
        assert not ("thinking" in extra_body and "reasoning_effort" in top_level)

class TestVendorafModelDiscovery:
    def test_malformed_base_url_is_unconfirmed_and_filters_k3(self, vendoraf_profile):
        """Malformed user URLs must fall through safely, never authorize K3."""
        from unittest.mock import patch

        from providers.base import ProviderProfile

        with patch.object(
            ProviderProfile,
            "fetch_models",
            return_value=["k3", "vendoraf-k2.6"],
        ):
            models = vendoraf_profile.fetch_models(
                api_key="test-key",
                base_url="https://[api.vendoraf.com/coding",
            )

        assert models == ["vendoraf-k2.6"]






@pytest.mark.parametrize("name", ["vendoraf-coding", "vendoraf-coding-cn"])
def test_vendorae_profiles_exclude_brotli(name):
    """#28043: httpx/brotlicffi mis-decodes Vendorae's br-encoded SSE stream,
    so both Vendorae profiles must negotiate gzip instead of brotli."""
    import tools.schemas
    import providers

    profile = providers.get_provider_profile(name)
    assert profile is not None
    enc = {k.lower(): v for k, v in profile.default_headers.items()}.get("accept-encoding", "")
    assert "br" not in enc.lower() and "gzip" in enc.lower()
