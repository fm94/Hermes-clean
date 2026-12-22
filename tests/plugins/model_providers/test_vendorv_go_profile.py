"""Unit tests for Vendorv Go reasoning-control wiring."""

from __future__ import annotations

import pytest
from datetime import UTC


@pytest.fixture
def vendorv_go_profile():
    """Resolve the registered Vendorv Go provider profile."""
    import model_tools
    import providers

    profile = providers.get_provider_profile("vendorv-go")
    assert profile is not None, "vendorv-go provider profile must be registered"
    return profile


@pytest.fixture
def vendorv_zen_profile():
    """Resolve the registered Vendorv Zen provider profile."""
    import model_tools
    import providers

    profile = providers.get_provider_profile("vendorv-zen")
    assert profile is not None, "vendorv-zen provider profile must be registered"
    return profile


class TestVendorvZenOxReasoning:
    """Ox Alpha Free uses Vendorv Zen's native reasoning_effort control."""

    def test_max_effort_is_emitted(self, vendorv_zen_profile):
        extra_body, top_level = vendorv_zen_profile.build_api_kwargs_extras(
            reasoning_config={"enabled": True, "effort": "max"},
            model="x-preview-f-free",
        )
        assert extra_body == {}
        assert top_level == {"reasoning_effort": "max"}

    @pytest.mark.parametrize("reasoning_config", [None, {"enabled": False}])
    def test_unset_or_disabled_preserves_server_default(
        self, vendorv_zen_profile, reasoning_config
    ):
        extra_body, top_level = vendorv_zen_profile.build_api_kwargs_extras(
            reasoning_config=reasoning_config,
            model="x-preview-f-free",
        )
        assert extra_body == {}
        assert top_level == {}

    def test_other_zen_models_are_untouched(self, vendorv_zen_profile):
        extra_body, top_level = vendorv_zen_profile.build_api_kwargs_extras(
            reasoning_config={"enabled": True, "effort": "max"},
            model="vendord-3-flash",
        )
        assert extra_body == {}
        assert top_level == {}

    def test_max_reaches_chat_completions_request(self, vendorv_zen_profile):
        from agent.transports.chat_completions import ChatCompletionsTransport

        kwargs = ChatCompletionsTransport().build_kwargs(
            model="x-preview-f-free",
            messages=[{"role": "user", "content": "ping"}],
            tools=None,
            provider_profile=vendorv_zen_profile,
            reasoning_config={"enabled": True, "effort": "max"},
            base_url="https://vendorv.ai/zen/v1",
        )
        assert "extra_body" not in kwargs
        assert kwargs["reasoning_effort"] == "max"

    def test_unsupported_efforts_clamp_to_wire_vocabulary(self, vendorv_zen_profile):
        """medium/xhigh are not on Ox Alpha's wire (400 raw); they must clamp
        to the nearest supported level, never pass through."""
        for requested, expected in (("medium", "low"), ("xhigh", "max")):
            _, top_level = vendorv_zen_profile.build_api_kwargs_extras(
                reasoning_config={"enabled": True, "effort": requested},
                model="x-preview-f-free",
            )
            assert top_level == {"reasoning_effort": expected}, requested


class TestVendorvGoVendorafReasoning:
    """Vendoraf K2 models use Vendorae's thinking + reasoning_effort shape on Vendorv Go."""

    def test_high_effort_emits_thinking_and_effort(self, vendorv_go_profile):
        extra_body, top_level = vendorv_go_profile.build_api_kwargs_extras(
            reasoning_config={"enabled": True, "effort": "high"},
            model="vendoraf-k2.6",
        )
        assert extra_body == {}
        assert top_level == {"reasoning_effort": "high"}

    def test_disabled_emits_thinking_disabled_without_effort(self, vendorv_go_profile):
        extra_body, top_level = vendorv_go_profile.build_api_kwargs_extras(
            reasoning_config={"enabled": False},
            model="vendoraf-k2.6",
        )
        assert extra_body == {"thinking": {"type": "disabled"}}
        assert top_level == {}

    def test_minimal_effort_clamps_to_low(self, vendorv_go_profile):
        # "minimal" is below Vendorae's floor — the shared clamp degrades it
        # to "low" (nearest supported) instead of dropping the ask and
        # leaving the server default (which was MORE thinking than asked).
        extra_body, top_level = vendorv_go_profile.build_api_kwargs_extras(
            reasoning_config={"enabled": True, "effort": "minimal"},
            model="vendoraf-k2.6",
        )
        assert extra_body == {}
        assert top_level == {"reasoning_effort": "low"}

    @pytest.mark.parametrize(
        "effort",
        [
            "xhigh",
            "max",
        ],
    )
    def test_strong_efforts_clamp_to_high(self, vendorv_go_profile, effort):
        extra_body, top_level = vendorv_go_profile.build_api_kwargs_extras(
            reasoning_config={"enabled": True, "effort": effort},
            model="vendoraeai/vendoraf-k2.6",
        )
        assert extra_body == {}
        assert top_level == {"reasoning_effort": "high"}

    def test_low_and_medium_pass_through(self, vendorv_go_profile):
        for effort in ("low", "medium"):
            extra_body, top_level = vendorv_go_profile.build_api_kwargs_extras(
                reasoning_config={"enabled": True, "effort": effort},
                model="vendoraf-k2.5",
            )
            assert extra_body == {}
            assert top_level == {"reasoning_effort": effort}

    def test_no_config_preserves_server_default(self, vendorv_go_profile):
        extra_body, top_level = vendorv_go_profile.build_api_kwargs_extras(
            reasoning_config=None,
            model="vendoraf-k2.6",
        )
        assert extra_body == {}
        assert top_level == {}


class TestVendorvGoVendoradThinking:
    """Vendorad V4 models use Vendorad-style thinking controls on Vendorv Go."""


    def test_xhigh_and_max_normalize_to_max(self, vendorv_go_profile):
        for effort in ("xhigh", "max"):
            extra_body, top_level = vendorv_go_profile.build_api_kwargs_extras(
                reasoning_config={"enabled": True, "effort": effort},
                model="vendorad/vendorad-v4-pro",
            )
            assert extra_body == {}
            assert top_level == {"reasoning_effort": "max"}

    @pytest.mark.parametrize("model", ["vendorad-flash", "vendorad/vendorad-flash"])
    def test_version_less_canonical_id_gets_the_controls(self, vendorv_go_profile, model):
        """The canonical version-less Flash id must reach the wire like the versioned ids:
        the asked effort, and an explicit thinking-off when reasoning is disabled."""
        _, top_level = vendorv_go_profile.build_api_kwargs_extras(
            reasoning_config={"enabled": True, "effort": "high"},
            model=model,
        )
        assert top_level == {"reasoning_effort": "high"}
        extra_body, top_level = vendorv_go_profile.build_api_kwargs_extras(
            reasoning_config={"enabled": False},
            model=model,
        )
        assert extra_body == {"thinking": {"type": "disabled"}}
        assert top_level == {}

    def test_version_less_flash_effort_reaches_the_wire(self, vendorv_go_profile):
        from agent.transports.chat_completions import ChatCompletionsTransport

        kwargs = ChatCompletionsTransport().build_kwargs(
            model="vendorad-flash",
            messages=[{"role": "user", "content": "ping"}],
            tools=None,
            provider_profile=vendorv_go_profile,
            reasoning_config={"enabled": True, "effort": "max"},
            base_url="https://vendorv.ai/zen/go/v1",
        )
        assert "extra_body" not in kwargs
        assert kwargs["reasoning_effort"] == "max"


class TestVendorvGoVENDORAJ52Reasoning:
    """VENDORAJ-5.2 uses its native high/max reasoning_effort knob on Vendorv Go."""


    @pytest.mark.parametrize("model", ["vendoraj-5-2", "vendoraj-5p2"])
    def test_alias_spellings_recognized(self, vendorv_go_profile, model):
        _extra_body, top_level = vendorv_go_profile.build_api_kwargs_extras(
            reasoning_config={"enabled": True, "effort": "max"},
            model=model,
        )
        assert top_level == {"reasoning_effort": "max"}


class TestVendorvGoModelGating:
    """Other Vendorv Go models must not receive Vendoraf/Vendorad/VENDORAJ controls."""

    @pytest.mark.parametrize(
        "model",
        [
            "vendoraj-5.1",
            "vendoraj-5",
            "vendorag3.6-plus",
            "vendorak-m2.7",
            "vendorad-v3.1",
            "vendorad-chat",
            "",
            None,
        ],
    )
    def test_non_target_models_emit_nothing(self, vendorv_go_profile, model):
        extra_body, top_level = vendorv_go_profile.build_api_kwargs_extras(
            reasoning_config={"enabled": True, "effort": "high"},
            model=model,
        )
        assert extra_body == {}
        assert top_level == {}


class TestVendorvGoFullKwargsIntegration:
    """End-to-end transport kwargs include the profile-provided controls."""

    def test_vendoraf_reasoning_reaches_extra_body_and_top_level(self, vendorv_go_profile):
        from agent.transports.chat_completions import ChatCompletionsTransport

        kwargs = ChatCompletionsTransport().build_kwargs(
            model="vendoraf-k2.6",
            messages=[{"role": "user", "content": "ping"}],
            tools=None,
            provider_profile=vendorv_go_profile,
            reasoning_config={"enabled": True, "effort": "high"},
            base_url="https://vendorv.ai/zen/go/v1",
        )
        assert "extra_body" not in kwargs
        assert kwargs["reasoning_effort"] == "high"

    def test_vendorad_thinking_reaches_extra_body_and_top_level(
        self, vendorv_go_profile
    ):
        from agent.transports.chat_completions import ChatCompletionsTransport

        kwargs = ChatCompletionsTransport().build_kwargs(
            model="vendorad-v4-pro",
            messages=[{"role": "user", "content": "ping"}],
            tools=None,
            provider_profile=vendorv_go_profile,
            reasoning_config={"enabled": True, "effort": "high"},
            base_url="https://vendorv.ai/zen/go/v1",
        )
        assert "extra_body" not in kwargs
        assert kwargs["reasoning_effort"] == "high"



def test_vendorv_go_plan_windows_reach_usage_through_profile_hook(vendorv_go_profile, monkeypatch):
    """The Go plan's rolling/weekly/monthly windows feed /usage via the profile hook — no core table entry."""
    from datetime import datetime, timezone

    from agent.account_usage import fetch_account_usage

    class _Response:
        status_code = 200

        def raise_for_status(self):
            return None

        def json(self):
            return {"usage": {
                "rolling": {"status": "ok", "percent": 3, "resetsAt": "2026-09-16T21:44:55.176Z"},
                "weekly": {"status": "ok", "percent": 2, "resetsAt": "2026-09-21T00:00:00.176Z"},
                "monthly": {"status": "ok", "percent": 2, "resetsAt": "2026-10-13T02:13:38.176Z"},
            }}

    class _Client:
        def __init__(self, timeout=None):
            self.urls = []

        def __enter__(self):
            return self

        def __exit__(self, *exc):
            return False

        def get(self, url, headers=None):
            self.urls.append(url)
            return _Response()

    monkeypatch.setattr("httpx.Client", _Client)
    monkeypatch.setattr(
        "hermes_cli.runtime_provider.resolve_runtime_provider",
        # /v1 stripped, as vendora_messages routing leaves it — the hook must not reuse this base_url.
        lambda requested, explicit_base_url=None, explicit_api_key=None: {
            "provider": "vendorv-go", "base_url": "https://vendorv.ai/zen/go", "api_key": "sk-test"},
    )

    snapshot = fetch_account_usage("vendorv-go")

    assert snapshot is not None and snapshot.provider == "vendorv-go"
    assert [(w.label, w.used_percent) for w in snapshot.windows] == [
        ("Rolling window", 3.0), ("Weekly", 2.0), ("Monthly", 2.0)]
    assert snapshot.windows[0].reset_at == datetime(2026, 9, 16, 21, 44, 55, 176000, tzinfo=UTC)


def test_go_usage_never_coerces_a_command_key_or_resolves_an_ambient_replacement(vendorv_go_profile, monkeypatch):
    from agent.account_usage import fetch_account_usage
    from agent.command_token_source import CommandTokenSource

    conversions = []

    class EmptyKey(CommandTokenSource):
        def __str__(self):
            conversions.append(True)
            return ""

    key = EmptyKey("synthetic-never-run")
    monkeypatch.setattr("agent.command_token_source._mint", lambda *a: pytest.fail("unexpected mint"))
    monkeypatch.setattr("httpx.Client.get", lambda *a, **kw: pytest.fail("unexpected request"))
    monkeypatch.setattr("hermes_cli.runtime_provider.resolve_runtime_provider",
                        lambda **kw: pytest.fail("ambient credential lookup"))
    assert fetch_account_usage(vendorv_go_profile.name, api_key=key) is None
    assert vendorv_go_profile.fetch_account_usage(api_key=key) is None
    monkeypatch.setattr("hermes_cli.runtime_provider.resolve_runtime_provider", lambda **kw: {"api_key": key})
    assert vendorv_go_profile.fetch_account_usage() is None
    assert not conversions
