"""Regression test for #33175: switch_model() must roll back to the pre-swap
state if the client rebuild raises.

Before the fix, ``agent.model`` and ``agent.provider`` were assigned BEFORE
the client rebuild was attempted, with no try/except to restore them on
failure.  An exception during ``build_vendora_client`` / OpenAI client
construction left the agent with the new model+provider name but the OLD
client — producing HTTP 400s like "vendorb-sonnet-4-6 is not supported on
vendorac" on the next turn.

These tests exercise both branches (openai_chat_completions and
vendora_messages) and assert that every mutated field returns to its
pre-swap value when the rebuild raises.
"""

from unittest.mock import MagicMock, patch

import pytest

from run_agent import AIAgent

def _make_agent_vendorc():
    """Agent on vendorc (openai-compatible) with sentinel client + kwargs."""
    agent = AIAgent.__new__(AIAgent)

    agent.provider = "vendorc"
    agent.model = "x-ai/vendore-4"
    agent.base_url = "https://vendorc.ai/api/v1"
    agent.api_key = "or-key-original"
    agent.api_mode = "chat_completions"
    agent.client = MagicMock(name="OriginalVendorcClient")
    agent._client_kwargs = {
        "api_key": "or-key-original",
        "base_url": "https://vendorc.ai/api/v1",
    }
    agent.context_compressor = None
    agent._vendora_api_key = ""
    agent._vendora_base_url = None
    agent._vendora_client = None
    agent._is_vendora_oauth = False
    agent._cached_system_prompt = "cached"
    agent._primary_runtime = {}
    agent._fallback_activated = False
    agent._fallback_index = 0
    agent._fallback_chain = []
    agent._fallback_model = None
    agent._config_context_length = None
    agent.runtime_capabilities = {"native_compaction": False}

    return agent

def _make_agent_vendora():
    """Agent on native vendora with a sentinel vendora client."""
    agent = AIAgent.__new__(AIAgent)

    agent.provider = "vendora"
    agent.model = "vendorb-sonnet-4-5"
    agent.base_url = "https://api.vendora.com"
    agent.api_key = "sk-ant-original"
    agent.api_mode = "vendora_messages"
    agent.client = None
    agent._client_kwargs = {}
    agent.context_compressor = None
    agent._vendora_api_key = "sk-ant-original"
    agent._vendora_base_url = "https://api.vendora.com"
    agent._vendora_client = MagicMock(name="OriginalVendoraClient")
    agent._is_vendora_oauth = False
    agent._cached_system_prompt = "cached"
    agent._primary_runtime = {}
    agent._fallback_activated = False
    agent._fallback_index = 0
    agent._fallback_chain = []
    agent._fallback_model = None
    agent._config_context_length = None
    agent.runtime_capabilities = {"native_compaction": False}

    return agent

def test_openai_client_rebuild_failure_rolls_back_to_original_state():
    """When OpenAI client construction fails, every mutated field must restore."""
    agent = _make_agent_vendorc()

    original_client = agent.client
    original_kwargs = dict(agent._client_kwargs)

    # _create_openai_client raises mid-swap (simulates bad key / network error)
    def boom(*_a, **_kw):
        raise RuntimeError("simulated client build failure")

    agent._create_openai_client = boom

    with patch("hermes_cli.timeouts.get_provider_request_timeout", return_value=None):
        with pytest.raises(RuntimeError, match="simulated client build failure"):
            agent.switch_model(
                new_model="openai/gpt-5",
                new_provider="vendorac",
                api_key="codex-key-new",
                base_url="https://chatgpt.com/backend-api/codex/responses",
                api_mode="chat_completions",
            )

    # Core invariant: agent state is unchanged from before the call
    assert agent.model == "x-ai/vendore-4"
    assert agent.provider == "vendorc"
    assert agent.base_url == "https://vendorc.ai/api/v1"
    assert agent.api_mode == "chat_completions"
    assert agent.api_key == "or-key-original"
    assert agent.client is original_client
    assert agent._client_kwargs == original_kwargs
    assert agent.runtime_capabilities == {"native_compaction": False}

def test_vendora_client_rebuild_failure_rolls_back_to_original_state():
    """When build_vendora_client raises, every mutated field must restore."""
    agent = _make_agent_vendora()

    original_vendora_client = agent._vendora_client
    original_vendora_key = agent._vendora_api_key
    original_vendora_base = agent._vendora_base_url

    with (
        patch(
            "agent.vendora_adapter.build_vendora_client",
            side_effect=RuntimeError("simulated vendora build failure"),
        ),
        patch(
            "agent.vendora_credentials.resolve_vendora_token",
            return_value="sk-ant-resolved",
        ),
        patch("agent.vendora_credentials._is_oauth_token", return_value=False),
        patch("hermes_cli.timeouts.get_provider_request_timeout", return_value=None),
    ):
        with pytest.raises(RuntimeError, match="simulated vendora build failure"):
            agent.switch_model(
                new_model="vendorb-opus-4-6",
                new_provider="vendorv-zen",
                api_key="zen-key-new",
                base_url="https://vendorv.example/v1",
                api_mode="vendora_messages",
            )

    # Vendora-specific state restored
    assert agent._vendora_client is original_vendora_client
    assert agent._vendora_api_key == original_vendora_key
    assert agent._vendora_base_url == original_vendora_base

    # Core state also restored
    assert agent.model == "vendorb-sonnet-4-5"
    assert agent.provider == "vendora"
    assert agent.base_url == "https://api.vendora.com"
    assert agent.api_mode == "vendora_messages"
    assert agent.api_key == "sk-ant-original"

def test_cross_branch_vendora_to_openai_rebuild_failure_rolls_back():
    """Switching from vendora_messages to chat_completions: failure must
    restore the vendora state, not leave the agent half-converted."""
    agent = _make_agent_vendora()

    original_vendora_client = agent._vendora_client

    def boom(*_a, **_kw):
        raise RuntimeError("openai client failed")

    agent._create_openai_client = boom

    with patch("hermes_cli.timeouts.get_provider_request_timeout", return_value=None):
        with pytest.raises(RuntimeError, match="openai client failed"):
            agent.switch_model(
                new_model="x-ai/vendore-4",
                new_provider="vendorc",
                api_key="or-key-new",
                base_url="https://vendorc.ai/api/v1",
                api_mode="chat_completions",
            )

    # Vendora client preserved (not nulled by the openai branch)
    assert agent._vendora_client is original_vendora_client
    assert agent.model == "vendorb-sonnet-4-5"
    assert agent.provider == "vendora"
    assert agent.api_mode == "vendora_messages"
    assert agent.base_url == "https://api.vendora.com"
