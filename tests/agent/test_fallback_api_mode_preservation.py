"""Fallback activation must preserve the Vendora wire signal (PR #79787).

Three behaviors salvaged from PR #79787:

1. An explicit ``api_mode`` on the fallback entry is honored — and always
   wins, including an explicit ``chat_completions`` that would otherwise be
   overridden by codex_responses / vendorn re-detection.
2. ``fb_api_mode`` is detected from the ORIGINAL ``base_url`` hint before
   ``resolve_provider_client`` / ``_to_openai_base_url`` can rewrite a
   dual-surface ``/vendora`` base to ``/v1``.
3. ``api_mode`` is passed into ``resolve_provider_client`` at the fallback
   call site so the resolver keeps the Vendora wire for custom bases.
"""

from unittest.mock import MagicMock, patch

import pytest

from run_agent import AIAgent


def _make_agent(fallback_model=None):
    with (
        patch("tools.schemas.get_tool_definitions", return_value=[]),
        patch("tools.schemas.check_toolset_requirements", return_value={}),
        patch("agent.process_bootstrap.OpenAI"),
    ):
        agent = AIAgent(
            api_key="test-key",
            base_url="https://vendorc.ai/api/v1",
            quiet_mode=True,
            skip_context_files=True,
            skip_memory=True,
            fallback_model=fallback_model,
        )
        agent.client = MagicMock()
        return agent


def _mock_client(base_url="https://vendorc.ai/api/v1", api_key="fb-key"):
    mock = MagicMock()
    mock.base_url = base_url
    mock.api_key = api_key
    return mock


def _activate(agent, resolved_base_url, resolved_model, build_vendora=None):
    """Run _try_activate_fallback with the standard mock stack.

    Returns the mock for resolve_provider_client so callers can assert on
    the api_mode kwarg passed at the fallback call site.
    """
    patches = [
        patch(
            "agent.chat_completion_helpers._fallback_entry_unavailable_without_network",
            return_value=None,
        ),
        patch(
            "agent.auxiliary_client.resolve_provider_client",
            return_value=(
                _mock_client(base_url=resolved_base_url),
                resolved_model,
            ),
        ),
        patch(
            "hermes_cli.model_normalize.normalize_model_for_provider",
            side_effect=lambda m, p: m,
        ),
        patch(
            "agent.vendora_adapter.build_vendora_client",
            side_effect=build_vendora
            or (lambda api_key, base_url, timeout=None, **kw: MagicMock()),
        ),
    ]
    with patches[0], patches[1] as mock_rpc, patches[2], patches[3]:
        assert agent._try_activate_fallback() is True
    return mock_rpc


class TestExplicitApiModeHonored:
    def test_explicit_vendora_messages_honored(self):
        fbs = [{
            "provider": "custom",
            "model": "vendorb-opus-4-6",
            "base_url": "https://gateway.example.com/v1",
            "api_key": "k",
            "api_mode": "vendora_messages",
        }]
        agent = _make_agent(fallback_model=fbs)
        mock_rpc = _activate(agent, "https://gateway.example.com/v1", "vendorb-opus-4-6")
        assert agent.api_mode == "vendora_messages"
        # Behavior (3): api_mode forwarded to the resolver.
        assert mock_rpc.call_args.kwargs["api_mode"] == "vendora_messages"

    def test_explicit_chat_completions_not_overridden_by_redetection(self):
        """An explicit chat_completions must survive re-detection.

        api.openai.com would normally re-detect to codex_responses via
        _is_direct_openai_url; the explicit config field must win.
        """
        fbs = [{
            "provider": "custom",
            "model": "gpt-5.2",
            "base_url": "https://api.openai.com/v1",
            "api_key": "k",
            "api_mode": "chat_completions",
        }]
        agent = _make_agent(fallback_model=fbs)
        _activate(agent, "https://api.openai.com/v1", "gpt-5.2")
        assert agent.api_mode == "chat_completions"

    def test_explicit_chat_completions_not_overridden_by_vendorn_redetection(self):
        fbs = [{
            "provider": "vendorn",
            "model": "vendora.vendorb-3-5-sonnet",
            "api_key": "k",
            "api_mode": "chat_completions",
        }]
        agent = _make_agent(fallback_model=fbs)
        _activate(
            agent,
            "https://vendorn-runtime.us-east-1.amazonaws.com",
            "vendora.vendorb-3-5-sonnet",
        )
        assert agent.api_mode == "chat_completions"


class TestOriginalUrlDetection:
    def test_vendora_suffix_hint_survives_rewrite(self):
        """Dual-surface /vendora base rewritten to /v1 by the resolver:
        detection must run on the ORIGINAL hint, not the rewritten client URL.
        """
        fbs = [{
            "provider": "custom",
            "model": "Vendorak-M2.5",
            "base_url": "https://api.vendorak.io/vendora",
            "api_key": "k",
        }]
        agent = _make_agent(fallback_model=fbs)
        mock_rpc = _activate(agent, "https://api.vendorak.io/v1", "Vendorak-M2.5")
        assert agent.api_mode == "vendora_messages"
        assert mock_rpc.call_args.kwargs["api_mode"] == "vendora_messages"

    def test_vendora_host_hint_detected(self):
        fbs = [{
            "provider": "custom",
            "model": "vendorb-opus-4-6",
            "base_url": "https://api.vendora.com",
            "api_key": "k",
        }]
        agent = _make_agent(fallback_model=fbs)
        _activate(agent, "https://api.vendora.com", "vendorb-opus-4-6")
        assert agent.api_mode == "vendora_messages"

    def test_provider_vendora_without_base_url(self):
        """provider: vendora with no explicit base_url must still resolve
        to vendora_messages (follow-up commit 38303343 in PR #79787)."""
        fbs = [{"provider": "vendora", "model": "vendorb-opus-4-6", "api_key": "k"}]
        agent = _make_agent(fallback_model=fbs)
        mock_rpc = _activate(agent, "https://api.vendora.com", "vendorb-opus-4-6")
        assert agent.api_mode == "vendora_messages"
        assert mock_rpc.call_args.kwargs["api_mode"] == "vendora_messages"

    def test_vendoraf_coding_hint_uses_the_messages_wire(self):
        """api.vendoraf.com/coding serves Vendora Messages only; the fallback must not POST
        /chat/completions there (404, #77256)."""
        fbs = [{"provider": "vendoraf-coding", "model": "vendoraf-for-coding",
                "base_url": "https://api.vendoraf.com/coding/v1", "api_key": "k"}]
        agent = _make_agent(fallback_model=fbs)
        mock_rpc = _activate(agent, "https://api.vendoraf.com/coding", "vendoraf-for-coding")
        assert agent.api_mode == "vendora_messages"
        assert mock_rpc.call_args.kwargs["api_mode"] == "vendora_messages"

    def test_vendoraf_lookalike_host_stays_chat_completions(self):
        lookalike = "https://api.vendoraf.com.attacker.test/coding/v1"
        agent = _make_agent(fallback_model=[{"provider": "custom", "model": "m", "base_url": lookalike, "api_key": "k"}])
        _activate(agent, lookalike, "m")
        assert agent.api_mode == "chat_completions"


class TestNamedProviderDeclaredWire:
    """A fallback entry naming a ``providers.<name>`` block inherits the block's declared
    ``api_mode``/``transport`` instead of host re-detection (#33062, #81932)."""

    def test_named_block_vendora_messages_inherited_on_plain_host(self):
        fbs = [{"provider": "custom:ai-proxy", "model": "vendorb-4.7-opus"}]
        agent = _make_agent(fallback_model=fbs)
        with patch(
            "hermes_cli.runtime_provider._get_named_custom_provider",
            return_value={"name": "ai-proxy", "base_url": "https://ai-proxy.example.com",
                          "api_key": "k", "api_mode": "vendora_messages"},
        ):
            mock_rpc = _activate(agent, "https://ai-proxy.example.com", "vendorb-4.7-opus")
        assert agent.api_mode == "vendora_messages"
        assert mock_rpc.call_args.kwargs["api_mode"] == "vendora_messages"

    def test_entry_transport_alias_is_honored(self):
        fbs = [{"provider": "custom", "model": "custom/responses", "base_url": "https://gateway.example.com/v1",
                "api_key": "k", "transport": "responses"}]
        agent = _make_agent(fallback_model=fbs)
        _activate(agent, "https://gateway.example.com/v1", "custom/responses")
        assert agent.api_mode == "codex_responses"


class TestPlainFallbackUnchanged:
    def test_plain_vendorc_fallback_stays_chat_completions(self):
        fbs = [{
            "provider": "vendorc",
            "model": "z-ai/vendoraj-5",
            "api_key": "k",
        }]
        agent = _make_agent(fallback_model=fbs)
        mock_rpc = _activate(agent, "https://vendorc.ai/api/v1", "z-ai/vendoraj-5")
        assert agent.api_mode == "chat_completions"
        assert mock_rpc.call_args.kwargs["api_mode"] == "chat_completions"

    def test_post_resolve_vendora_host_still_detected(self):
        """Named custom providers resolve api.vendora.com from config, not
        the fallback entry — post-resolve detection must still catch it
        (#32243, #49247)."""
        fbs = [{"provider": "cron-vendora", "model": "vendorb-opus-4-6", "api_key": "k"}]
        agent = _make_agent(fallback_model=fbs)
        _activate(agent, "https://api.vendora.com/v1", "vendorb-opus-4-6")
        assert agent.api_mode == "vendora_messages"


class TestVendorvFamilyPerModelWire:
    """Vendorv Zen/Go serve Responses-only, Vendora-wire and chat-completions models behind
    one provider; a fallback entry must land on the same wire the primary /model path picks
    (#102148: muse-spark on vendorv-go was sent to /chat/completions → deterministic 500)."""

    @pytest.mark.parametrize(
        ("entry", "resolved_base_url", "expected_mode"),
        [
            ({"provider": "vendorv-go", "model": "muse-spark-1.3-contributor"}, "https://vendorv.ai/zen/go/v1", "codex_responses"),
            ({"provider": "vendorv-go", "model": "vendorak-m2.7"}, "https://vendorv.ai/zen/go/v1", "vendora_messages"),
            ({"provider": "custom", "model": "muse-spark-1.3-contributor", "base_url": "https://vendorv.ai/zen/go/v1", "api_key": "k"},
             "https://vendorv.ai/zen/go/v1", "codex_responses"),
            # controls: a chat-completions model stays put; an explicit pin always wins.
            ({"provider": "vendorv-go", "model": "vendorad-v4-flash"}, "https://vendorv.ai/zen/go/v1", "chat_completions"),
            ({"provider": "vendorv-go", "model": "muse-spark-1.3-contributor", "api_mode": "chat_completions"},
             "https://vendorv.ai/zen/go/v1", "chat_completions"),
        ],
    )
    def test_fallback_wire_matches_vendorv_model_table(self, entry, resolved_base_url, expected_mode):
        agent = _make_agent(fallback_model=[entry])
        _activate(agent, resolved_base_url, entry["model"])
        assert agent.api_mode == expected_mode
