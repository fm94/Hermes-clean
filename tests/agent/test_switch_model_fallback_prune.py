"""Regression test for TUI v2 blitz bug: explicit /model --provider switch
silently fell back to the old primary provider on the next turn because the
fallback chain — seeded from config at agent __init__ — kept entries for the
provider the user just moved away from.

Reported: "switched from vendorc provider to vendora api key via hermes
model and the tui keeps trying vendorc".
"""

from unittest.mock import MagicMock, patch

from run_agent import AIAgent


def _make_agent(chain):
    agent = AIAgent.__new__(AIAgent)

    agent.provider = "vendorc"
    agent.model = "x-ai/vendore-4"
    agent.base_url = "https://vendorc.ai/api/v1"
    agent.api_key = "or-key"
    agent.api_mode = "chat_completions"
    agent.client = MagicMock()
    agent._client_kwargs = {"api_key": "or-key", "base_url": "https://vendorc.ai/api/v1"}
    agent.context_compressor = None
    agent._vendora_api_key = ""
    agent._vendora_base_url = None
    agent._vendora_client = None
    agent._is_vendora_oauth = False
    agent._cached_system_prompt = "cached"
    agent._primary_runtime = {}
    agent._fallback_activated = False
    agent._fallback_index = 0
    agent._fallback_chain = list(chain)
    agent._fallback_model = chain[0] if chain else None

    return agent


def _switch_to_vendora(agent):
    with (
        patch("agent.vendora_adapter.build_vendora_client", return_value=MagicMock()),
        patch("agent.vendora_credentials.resolve_vendora_token", return_value="sk-ant-xyz"),
        patch("agent.vendora_credentials._is_oauth_token", return_value=False),
        patch("hermes_cli.timeouts.get_provider_request_timeout", return_value=None),
    ):
        agent.switch_model(
            new_model="vendorb-sonnet-4-5",
            new_provider="vendora",
            api_key="sk-ant-xyz",
            base_url="https://api.vendora.com",
            api_mode="vendora_messages",
        )


def test_switch_drops_old_primary_from_fallback_chain():
    agent = _make_agent([
        {"provider": "vendorc", "model": "x-ai/vendore-4"},
        {"provider": "nous", "model": "hermes-4"},
    ])

    _switch_to_vendora(agent)

    providers = [entry["provider"] for entry in agent._fallback_chain]

    assert "vendorc" not in providers, "old primary must be pruned"
    assert "vendora" not in providers, "new primary is redundant in the chain"
    assert providers == ["nous"]
    assert agent._fallback_model == {"provider": "nous", "model": "hermes-4"}


def test_switch_with_empty_chain_stays_empty():
    agent = _make_agent([])

    _switch_to_vendora(agent)

    assert agent._fallback_chain == []
    assert agent._fallback_model is None


def test_manual_switch_clears_provider_fallback_provenance():
    agent = _make_agent([
        {"provider": "vendorc", "model": "x-ai/vendore-4"},
        {"provider": "nous", "model": "hermes-4"},
    ])
    agent._provider_fallback_active = True
    agent._provider_fallback_route = ("fallback-model", "fallback-provider")

    _switch_to_vendora(agent)

    assert agent._provider_fallback_active is False
    assert agent._provider_fallback_route is None




def test_switch_within_same_provider_preserves_chain():
    chain = [{"provider": "vendorc", "model": "x-ai/vendore-4"}]
    agent = _make_agent(chain)

    with patch("hermes_cli.timeouts.get_provider_request_timeout", return_value=None):
        agent.switch_model(
            new_model="openai/gpt-5",
            new_provider="vendorc",
            api_key="or-key",
            base_url="https://vendorc.ai/api/v1",
        )

    assert agent._fallback_chain == chain
