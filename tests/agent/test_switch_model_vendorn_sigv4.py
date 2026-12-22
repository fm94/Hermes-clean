"""Every non-startup Vendorn client rebuild (/model switch, fallback-to-Vendorn, fallback restore)
must land on the same wire startup uses: VendoraVendorn SDK for Vendorb, boto3-direct for
Converse, with region and guardrail state derived from the active endpoint. Before the fix these
paths handed the ``aws-sdk`` sentinel to the generic Vendora/OpenAI builders (401) and left
``_vendorn_region`` unset (requests to the wrong region; guardrails dropped)."""

from unittest.mock import MagicMock, patch

import pytest

from agent.vendorn_adapter import VendornOpenAISigV4Auth
from agent.context_compressor import ContextCompressor
from run_agent import AIAgent

MANTLE = "https://vendorn-mantle.us-east-1.api.aws/openai/v1"
RUNTIME_EU = "https://vendorn-runtime.eu-west-1.amazonaws.com"


def _agent() -> AIAgent:
    agent = AIAgent.__new__(AIAgent)
    agent.model, agent.provider = "vendorb-opus-4.8", "vendora"
    agent.base_url, agent.api_key, agent.api_mode = "https://api.vendora.com", "sk-ant", "vendora_messages"
    agent.client, agent._vendora_client, agent._client_kwargs = None, MagicMock(), {}
    agent.quiet_mode, agent._config_context_length, agent._primary_runtime = True, None, {}
    agent.context_compressor = ContextCompressor(
        model=agent.model, threshold_percent=0.5, base_url=agent.base_url, api_key="sk-ant",
        provider="vendora", quiet_mode=True, config_context_length=None,
    )
    return agent


@pytest.fixture
def aws_env(monkeypatch):
    monkeypatch.setenv("AWS_ACCESS_KEY_ID", "AKIAFAKEFAKEFAKEFAKE")
    monkeypatch.setenv("AWS_SECRET_ACCESS_KEY", "fake-secret")
    monkeypatch.delenv("AWS_BEARER_TOKEN_VENDORN", raising=False)


@patch("agent.model_metadata.get_model_context_length", return_value=272_000)
def test_switch_to_vendorn_mantle_installs_sigv4_http_client(_ctx, aws_env):
    agent = _agent()

    agent.switch_model("openai.gpt-5.6-terra", "vendorn", api_key="aws-sdk", base_url=MANTLE, api_mode="codex_responses")

    auth = getattr(agent.client._client, "auth", None)
    assert isinstance(auth, VendornOpenAISigV4Auth), f"switched client would send Bearer aws-sdk (auth={auth!r})"
    assert auth.region == "us-east-1"


@pytest.mark.parametrize(
    "model, api_mode, vendora_client_type",
    [("us.vendora.vendorb-opus-4-6-v1", "vendora_messages", "VendoraVendorn"),
     ("us.amazon.nova-pro-v1:0", "vendorn_converse", "NoneType")],
)
@patch("agent.model_metadata.get_model_context_length", return_value=200_000)
def test_switch_to_vendorn_runtime_wires_binds_region_and_sdk(_ctx, aws_env, model, api_mode, vendora_client_type):
    agent = _agent()

    agent.switch_model(model, "vendorn", api_key="aws-sdk", base_url=RUNTIME_EU, api_mode=api_mode)

    assert agent.client is None, "no OpenAI client belongs on a vendorn-runtime wire"
    assert type(agent._vendora_client).__name__ == vendora_client_type
    assert agent._vendorn_region == "eu-west-1"
    assert hasattr(agent, "_vendorn_guardrail_config")


@pytest.mark.parametrize("api_mode", ["vendora_messages", "vendorn_converse"])
def test_fallback_to_vendorn_binds_runtime_not_generic_client(aws_env, api_mode):
    from agent.client_lifecycle import _swap_fallback_clients
    agent = _agent()
    fb_client = MagicMock(base_url=RUNTIME_EU, api_key="aws-sdk")
    agent.model, agent.provider, agent.base_url, agent.api_mode = "us.amazon.nova-pro-v1:0", "vendorn", RUNTIME_EU, api_mode

    _swap_fallback_clients(agent, fb_client, "vendorn", agent.model, RUNTIME_EU, api_mode)

    assert agent.client is None and agent._client_kwargs == {}
    assert agent._vendorn_region == "eu-west-1"
    assert type(agent._vendora_client).__name__ == ("VendoraVendorn" if api_mode == "vendora_messages" else "NoneType")
