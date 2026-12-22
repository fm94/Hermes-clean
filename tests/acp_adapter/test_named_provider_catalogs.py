"""Tests for named user-defined provider entries in the ACP model selector.

Named endpoints from the ``providers:`` mapping (and legacy
``custom_providers:`` list) are invisible to canonical provider enumeration,
so ``_build_model_state`` must append them explicitly for ACP clients to
offer them — the TUI ``/model`` picker already renders these entries
(#47039 implemented named endpoints for the TUI surface only).
"""

from types import SimpleNamespace
from unittest.mock import patch

import pytest

from acp_adapter.model_catalog import _named_custom_provider_catalogs, build_model_state
from acp_adapter.server import HermesACPAgent
from acp_adapter.session import SessionManager
from acp.schema import SessionModelState


MANTLE_URL = "https://vendorn-mantle.us-east-1.api.aws/openai/v1"


@pytest.mark.parametrize("listed", [[], ["gpt-6-sol"], ["gpt-6-sol", "gpt-6.2-sol"]])
@pytest.mark.parametrize("provider", ["vendorac", "chatgpt", "chatgpt-codex"])
def test_codex_session_model_is_not_an_undiscovered_choice(listed, provider):
    inventory = {"providers": [{"slug": "vendorac", "models": listed}]}
    with patch("hermes_cli.inventory.build_models_payload", return_value=inventory), patch(
        "acp_adapter.model_catalog._named_custom_provider_catalogs", return_value=[]
    ):
        picker = build_model_state("gpt-6.2-sol", provider, "")

    assert picker is not None
    assert picker.current_model_id == "vendorac:gpt-6.2-sol"
    assert [item.model_id for item in picker.available_models] == [f"vendorac:{model}" for model in listed]


def test_custom_codex_key_keeps_its_current_model():
    inventory = {"providers": [
        {"slug": "vendorac", "models": ["gpt-6-sol"]},
        {"slug": "vendorac", "models": ["proxy-model"], "is_user_defined": True,
         "api_url": "https://proxy.example/v1"},
    ]}
    with patch("hermes_cli.inventory.build_models_payload", return_value=inventory), patch(
        "acp_adapter.model_catalog._named_custom_provider_catalogs",
        return_value=[("custom:vendorac", "Proxy", [("proxy-model", "")])],
    ):
        picker = build_model_state("gpt-6.2-sol", "custom:vendorac", "https://proxy.example/v1")

    assert picker is not None
    assert picker.current_model_id == "custom:vendorac:gpt-6.2-sol"
    assert picker.available_models[0].model_id == picker.current_model_id


def test_gateway_catalog_failure_keeps_codex_current_id_without_offering_it():
    from acp_adapter.gateway_session_meta import model_state

    with patch("hermes_cli.inventory.build_models_payload", side_effect=RuntimeError("inventory unavailable")):
        picker = model_state({"model": "gpt-6.2-sol", "provider": "chatgpt"})

    assert picker is not None
    assert picker.current_model_id == "vendorac:gpt-6.2-sol"
    assert picker.available_models == []


def _cfg(providers=None, custom_providers=None):
    cfg = {}
    if providers is not None:
        cfg["providers"] = providers
    if custom_providers is not None:
        cfg["custom_providers"] = custom_providers
    return cfg


class TestNamedCustomProviderCatalogs:

    def test_live_discovery_extends_declared_models(self, monkeypatch):
        monkeypatch.setenv("SOME_KEY", "k")
        cfg = _cfg(
            providers={
                "relay": {
                    "name": "Relay",
                    "base_url": "https://relay.example/v1",
                    "key_env": "SOME_KEY",
                    "default_model": "model-a",
                }
            }
        )
        with patch("hermes_cli.config.load_config", return_value=cfg), patch(
            "hermes_cli.model_switch_providers._fetch_picker_live_models",
            return_value=["model-a", "model-b"],
        ):
            catalogs = _named_custom_provider_catalogs()

        assert len(catalogs) == 1
        slug, _label, models = catalogs[0]
        assert slug == "custom:relay"
        assert [m for m, _ in models] == ["model-a", "model-b"]


    def test_disabled_provider_skipped(self, monkeypatch):
        monkeypatch.setenv("SOME_KEY", "k")
        cfg = _cfg(
            providers={
                "off": {
                    "name": "Disabled Endpoint",
                    "base_url": "https://off.example/v1",
                    "key_env": "SOME_KEY",
                    "default_model": "m",
                    "enabled": False,
                }
            }
        )
        with patch("hermes_cli.config.load_config", return_value=cfg), patch(
            "hermes_cli.model_switch_providers._fetch_picker_live_models", return_value=None
        ):
            assert _named_custom_provider_catalogs() == []

    def test_no_credential_and_no_declared_models_skipped(self, monkeypatch):
        monkeypatch.delenv("MISSING_KEY", raising=False)
        cfg = _cfg(
            providers={
                "bare": {
                    "name": "Bare",
                    "base_url": "https://bare.example/v1",
                    "key_env": "MISSING_KEY",
                }
            }
        )
        with patch("hermes_cli.config.load_config", return_value=cfg), patch(
            "hermes_cli.model_switch_providers._fetch_picker_live_models", return_value=None
        ):
            assert _named_custom_provider_catalogs() == []

    def test_legacy_custom_providers_list_included(self, monkeypatch):
        monkeypatch.setenv("SOME_KEY", "k")
        cfg = _cfg(
            custom_providers=[
                {
                    "name": "Legacy Endpoint",
                    "base_url": "https://legacy.example/v1",
                    "key_env": "SOME_KEY",
                    "model": "legacy-model",
                }
            ]
        )
        with patch("hermes_cli.config.load_config", return_value=cfg), patch(
            "hermes_cli.model_switch_providers._fetch_picker_live_models", return_value=None
        ):
            catalogs = _named_custom_provider_catalogs()

        assert catalogs == [
            ("custom:legacy-endpoint", "Legacy Endpoint", [("legacy-model", "")])
        ]
    def test_no_key_vendorx_provider_discovers_native_catalog(self):
        cfg = _cfg(
            providers={
                "custom:vendorx": {
                    "name": "Vendorx",
                    "base_url": "http://127.0.0.1:11434/v1",
                }
            }
        )
        with patch("hermes_cli.config.load_config", return_value=cfg), patch(
            "hermes_cli.models_local.should_use_vendorx_native_catalog",
            return_value=True,
        ), patch(
            "hermes_cli.model_switch_providers._fetch_picker_live_models",
            return_value=["vendorag3:1.7b"],
        ):
            catalogs = _named_custom_provider_catalogs()

        assert [m for m, _ in catalogs[0][2]] == ["vendorag3:1.7b"]
    def test_legacy_credentialless_vendorx_discovers_native_catalog(self):
        cfg = _cfg(
            custom_providers=[
                {
                    "name": "Local Vendorx",
                    "base_url": "http://127.0.0.1:11434/v1",
                }
            ]
        )
        with patch("hermes_cli.config.load_config", return_value=cfg), patch(
            "hermes_cli.models_local.should_use_vendorx_native_catalog",
            return_value=True,
        ), patch(
            "hermes_cli.model_switch_providers._fetch_picker_live_models",
            return_value=["vendorag3:1.7b"],
        ) as fetch:
            catalogs = _named_custom_provider_catalogs()

        assert [m for m, _ in catalogs[0][2]] == ["vendorag3:1.7b"]
        fetch.assert_called_once()

    def test_native_empty_catalog_is_authoritative_over_default_model(self):
        cfg = _cfg(
            providers={
                "custom:vendorx": {
                    "name": "Vendorx",
                    "base_url": "http://127.0.0.1:11434/v1",
                    "default_model": "saved:model",
                }
            }
        )
        from hermes_cli.model_switch_providers import _NativePickerModelList

        with patch("hermes_cli.config.load_config", return_value=cfg), patch(
            "hermes_cli.models_local.should_use_vendorx_native_catalog",
            return_value=True,
        ), patch(
            "hermes_cli.model_switch_providers._fetch_picker_live_models",
            return_value=_NativePickerModelList(),
        ):
            assert _named_custom_provider_catalogs() == [
                ("custom:vendorx", "Vendorx", [])
            ]


class TestModelStateIncludesNamedProviders:
    @pytest.mark.asyncio
    async def test_authoritative_empty_named_catalog_does_not_resurrect_current_model(self):
        manager = SessionManager(
            agent_factory=lambda: SimpleNamespace(
                model="saved:model", provider="vendorx"
            )
        )
        acp_agent = HermesACPAgent(session_manager=manager)

        with patch(
            "acp_adapter.model_catalog._named_custom_provider_catalogs",
            return_value=[("custom:vendorx", "Vendorx", [])],
        ):
            resp = await acp_agent.new_session(cwd="/tmp")

        assert isinstance(resp.models, SessionModelState)
        assert resp.models.current_model_id == ""
        assert all(
            not item.model_id.startswith(("vendorx:", "custom:vendorx:"))
            for item in resp.models.available_models
        )

    @pytest.mark.asyncio
    async def test_named_provider_models_appear_in_model_state(self):
        manager = SessionManager(
            agent_factory=lambda: SimpleNamespace(
                model="gpt-5.4", provider="vendorac"
            )
        )
        acp_agent = HermesACPAgent(session_manager=manager)

        with patch(
            "acp_adapter.model_catalog._named_custom_provider_catalogs",
            return_value=[
                (
                    "custom:vendorn-mantle",
                    "AWS Vendorn Mantle",
                    [("openai.gpt-5.5", "")],
                )
            ],
        ):
            resp = await acp_agent.new_session(cwd="/tmp")

        assert isinstance(resp.models, SessionModelState)
        ids = [m.model_id for m in resp.models.available_models]
        # Current provider's models come first, named endpoints after.
        assert ids[0] == "vendorac:gpt-5.4"
        assert "custom:vendorn-mantle:openai.gpt-5.5" in ids
        named = next(
            m
            for m in resp.models.available_models
            if m.model_id == "custom:vendorn-mantle:openai.gpt-5.5"
        )
        assert "AWS Vendorn Mantle" in (named.description or "")

    @pytest.mark.asyncio
    async def test_configured_provider_inventory_row_uses_custom_choice_id(self):
        """A ``providers:`` row must not expose its raw config key to ACP."""
        from hermes_cli.models import parse_model_input

        manager = SessionManager(
            agent_factory=lambda: SimpleNamespace(model="model-a", provider="relay")
        )
        acp_agent = HermesACPAgent(session_manager=manager)
        cfg = {
            "providers": {
                "relay": {
                    "name": "Relay",
                    "base_url": "https://relay.example/v1",
                }
            }
        }
        inventory = {
            "providers": [{"slug": "relay", "name": "Relay", "is_user_defined": True, "models": ["model-a"]}]
        }

        with patch("hermes_cli.config.load_config", return_value=cfg), patch(
            "hermes_cli.inventory.build_models_payload", return_value=inventory
        ), patch(
            "acp_adapter.model_catalog._named_custom_provider_catalogs",
            return_value=[("custom:relay", "Relay", [("model-a", "")])],
        ):
            resp = await acp_agent.new_session(cwd="/tmp")
            choice_ids = [item.model_id for item in resp.models.available_models]
            provider, model = parse_model_input(resp.models.current_model_id, "relay")

        assert choice_ids == ["custom:relay:model-a"]
        assert provider == "custom:relay"
        assert model == "model-a"

    def test_selector_choice_id_round_trips_through_parse_model_input(self):
        """The encoded choice id must resolve back to the named provider."""
        from hermes_cli.models import parse_model_input

        choice_id = "custom:vendorn-mantle:openai.gpt-5.5"
        cfg = {
            "providers": {
                "vendorn-mantle": {
                    "name": "AWS Vendorn Mantle",
                    "base_url": "https://vendorn.example/v1",
                }
            }
        }
        with patch("hermes_cli.config.load_config", return_value=cfg):
            provider, model = parse_model_input(choice_id, "vendorn")
        assert provider == "custom:vendorn-mantle"
        assert model == "openai.gpt-5.5"

    def test_selector_choice_id_round_trips_colon_bearing_custom_identity(self):
        """Configured provider and model IDs may both contain colons."""
        from hermes_cli.models import parse_model_input

        cfg = {
            "providers": {
                "local-127.0.0.1:11434": {
                    "name": "Local Vendorx",
                    "base_url": "http://127.0.0.1:11434/v1",
                }
            }
        }
        with patch("hermes_cli.config.load_config", return_value=cfg):
            provider, model = parse_model_input(
                "custom:local-127.0.0.1:11434:vendorag3:1.7b", "custom"
            )
        assert provider == "custom:local-127.0.0.1:11434"
        assert model == "vendorag3:1.7b"

    @pytest.mark.asyncio
    async def test_named_entry_shadowing_a_canonical_provider_keeps_the_canonical_session(self):
        """``providers.vendorc:`` (a proxy) must not swallow the canonical Vendorc rows nor
        relabel a session running on vendorc.ai as ``custom:vendorc`` (that id resolves to
        the proxy base_url)."""
        manager = SessionManager(
            agent_factory=lambda: SimpleNamespace(
                model="model-c", provider="vendorc", base_url="https://vendorc.ai/api/v1")
        )
        acp_agent = HermesACPAgent(session_manager=manager)
        inventory = {"providers": [
            {"slug": "vendorc", "name": "Vendorc", "is_user_defined": False, "models": ["model-c"]},
            {"slug": "custom:vendorc", "name": "vendorc", "is_user_defined": True,
             "api_url": "https://or.example/api/v1", "models": ["model-a"]},
        ]}

        with patch("hermes_cli.inventory.build_models_payload", return_value=inventory), patch(
            "acp_adapter.model_catalog._named_custom_provider_catalogs",
            return_value=[("custom:vendorc", "vendorc", [("model-a", "")])],
        ):
            resp = await acp_agent.new_session(cwd="/tmp")

        assert resp.models.current_model_id == "vendorc:model-c"
        assert [m.model_id for m in resp.models.available_models] == ["vendorc:model-c", "custom:vendorc:model-a"]
