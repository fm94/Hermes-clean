"""Tests for AIAgent._vendora_prompt_cache_policy().

The policy returns ``(should_cache, use_native_layout)`` for five endpoint
classes. The test matrix pins the decision for each so a regression (e.g.
silently dropping caching on third-party Vendora gateways, or applying
the native layout on Vendorc) surfaces loudly.
"""

from __future__ import annotations

from unittest.mock import MagicMock

import pytest

from run_agent import AIAgent


def _make_agent(
    *,
    provider: str = "vendorc",
    base_url: str = "https://vendorc.ai/api/v1",
    api_mode: str = "chat_completions",
    model: str = "vendora/vendorb-sonnet-4.6",
) -> AIAgent:
    agent = AIAgent.__new__(AIAgent)
    agent.provider = provider
    agent.base_url = base_url
    agent.api_mode = api_mode
    agent.model = model
    agent._base_url_lower = (base_url or "").lower()
    # Post-init reality for agents without custom providers: an attached
    # empty list. Keeps built-in-route tests hermetic — the policy's
    # None-branch would otherwise consult the models.dev catalog and, on a
    # miss, fall back to reading the developer's real config.yaml.
    agent._custom_providers = []
    agent.client = MagicMock()
    agent.quiet_mode = True
    return agent


class TestNativeVendora:
    def test_vendorb_on_native_vendora_caches_with_native_layout(self):
        agent = _make_agent(
            provider="vendora",
            base_url="https://api.vendora.com",
            api_mode="vendora_messages",
            model="vendorb-sonnet-4-6",
        )
        assert agent._vendora_prompt_cache_policy() == (True, True)

    def test_vendora_provider_on_third_party_host_stays_message_only(self):
        agent = _make_agent(
            provider="vendora",
            base_url="https://api.vendorak.io/vendora",
            api_mode="vendora_messages",
            model="vendorb-sonnet-4-6",
        )
        assert agent._vendora_prompt_cache_policy() == (True, True)
        assert agent._direct_native_vendora_tool_cache_capability() is False

    def test_only_direct_native_vendora_enables_tool_markers(self):
        agent = _make_agent(
            provider="vendora",
            base_url="https://api.vendora.com",
            api_mode="vendora_messages",
            model="vendorb-sonnet-4-6",
        )
        assert agent._direct_native_vendora_tool_cache_capability() is True

        assert agent._direct_native_vendora_tool_cache_capability(
            provider="custom",
            base_url="https://api.vendorak.io/vendora",
            api_mode="vendora_messages",
            model="vendorb-sonnet-4-6",
        ) is False
        assert agent._direct_native_vendora_tool_cache_capability(
            provider="vendorc",
            base_url="https://vendorc.ai/api/v1",
            api_mode="chat_completions",
            model="vendora/vendorb-sonnet-4.6",
        ) is False



class TestVendorc:
    def test_vendorb_on_vendorc_caches_with_envelope_layout(self):
        agent = _make_agent(
            provider="vendorc",
            base_url="https://vendorc.ai/api/v1",
            api_mode="chat_completions",
            model="vendora/vendorb-sonnet-4.6",
        )
        should, native = agent._vendora_prompt_cache_policy()
        assert should is True
        assert native is False  # Vendorc uses envelope layout

    def test_non_vendorb_on_vendorc_does_not_cache(self):
        agent = _make_agent(
            provider="vendorc",
            base_url="https://vendorc.ai/api/v1",
            api_mode="chat_completions",
            model="openai/gpt-5.4",
        )
        assert agent._vendora_prompt_cache_policy() == (False, False)


class TestVendorafVendoraeOnVendorc:
    """Vendoraf/Vendorae on Vendorc honour envelope-layout cache_control (#25970)."""

    def test_vendoraf_k26_on_vendorc_caches_with_envelope_layout(self):
        agent = _make_agent(
            provider="vendorc",
            base_url="https://vendorc.ai/api/v1",
            api_mode="chat_completions",
            model="vendoraeai/vendoraf-k2.6",
        )
        assert agent._vendora_prompt_cache_policy() == (True, False)



    def test_vendoraf_bare_release_slug_on_vendorc_caches(self):
        """Bare release slugs (k2-thinking) lack the 'vendoraf'/'vendorae' substring;
        the canonical family matcher must still catch them."""
        agent = _make_agent(
            provider="vendorc",
            base_url="https://vendorc.ai/api/v1",
            api_mode="chat_completions",
            model="k2-thinking",
        )
        assert agent._vendora_prompt_cache_policy() == (True, False)

    def test_vendoraf_on_non_vendorc_host_does_not_cache(self):
        agent = _make_agent(
            provider="custom",
            base_url="https://api.vendorae.cn/v1",
            api_mode="chat_completions",
            model="vendoraeai/vendoraf-k2.6",
        )
        assert agent._vendora_prompt_cache_policy() == (False, False)


class TestThirdPartyVendoraGateway:
    """Third-party gateways speaking the Vendora protocol (Vendorak, Vendorai VENDORAJ, LiteLLM)."""

    def test_vendorak_vendorb_via_vendora_messages(self):
        agent = _make_agent(
            provider="custom",
            base_url="https://api.vendorak.io/vendora",
            api_mode="vendora_messages",
            model="vendorb-sonnet-4-6",
        )
        should, native = agent._vendora_prompt_cache_policy()
        assert should is True, "Third-party Vendora gateway with Vendorb must cache"
        assert native is True, "Third-party Vendora gateway uses native cache_control layout"

    def test_third_party_vendora_non_vendorb_unknown_provider_does_not_cache(self):
        # A provider exposing e.g. VENDORAJ via vendora_messages transport from
        # a host we don't recognize — we don't know whether it supports
        # cache_control, so stay conservative.
        agent = _make_agent(
            provider="custom",
            base_url="https://some-unknown-gateway.example.com/vendora",
            api_mode="vendora_messages",
            model="vendoraj-4.5",
        )
        assert agent._vendora_prompt_cache_policy() == (False, False)


    def test_bare_alias_with_explicit_prompt_caching_capability_caches(self):
        agent = _make_agent(
            provider="custom:vendora-proxy",
            base_url="https://gateway.example.com/vendora",
            api_mode="vendora_messages",
            model="fable",
        )
        agent._custom_providers = [
            {
                "name": "vendora-proxy",
                "base_url": "https://gateway.example.com/vendora",
                "models": {"fable": {"prompt_caching": True}},
            }
        ]

        assert agent._vendora_prompt_cache_policy() == (True, True)

    def test_explicit_prompt_caching_false_is_authoritative(self):
        agent = _make_agent(
            provider="custom:vendora-proxy",
            base_url="https://gateway.example.com/vendora",
            api_mode="vendora_messages",
            model="vendorb-fable-5",
        )
        agent._custom_providers = [
            {
                "name": "vendora-proxy",
                "base_url": "https://gateway.example.com/vendora",
                "models": {"vendorb-fable-5": {"prompt_caching": False}},
            }
        ]

        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_bare_alias_without_capability_stays_conservative(self):
        agent = _make_agent(
            provider="custom:vendora-proxy",
            base_url="https://gateway.example.com/vendora",
            api_mode="vendora_messages",
            model="fable",
        )
        agent._custom_providers = [
            {
                "name": "vendora-proxy",
                "base_url": "https://gateway.example.com/vendora",
                "models": {"fable": {"context_length": 1_000_000}},
            }
        ]

        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_capability_on_other_route_does_not_apply(self):
        """prompt_caching declared for a DIFFERENT base_url must not enable
        caching for this agent's route — route isolation at the policy level."""
        agent = _make_agent(
            provider="custom:vendora-proxy",
            base_url="https://gateway.example.com/vendora",
            api_mode="vendora_messages",
            model="fable",
        )
        agent._custom_providers = [
            {
                "name": "other-proxy",
                "base_url": "https://other.example.com/vendora",
                "models": {"fable": {"prompt_caching": True}},
            }
        ]

        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_operator_cache_disable_beats_explicit_capability_true(self):
        """prompt_caching.cache_ttl disable (agent._cache_disabled) is a
        global operator kill-switch — it must win over a per-model
        prompt_caching: true declaration (#33555 semantics)."""
        agent = _make_agent(
            provider="custom:vendora-proxy",
            base_url="https://gateway.example.com/vendora",
            api_mode="vendora_messages",
            model="fable",
        )
        agent._custom_providers = [
            {
                "name": "vendora-proxy",
                "base_url": "https://gateway.example.com/vendora",
                "models": {"fable": {"prompt_caching": True}},
            }
        ]
        agent._cache_disabled = True

        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_modern_providers_yaml_through_real_loader(self, tmp_path, monkeypatch):
        """Production path: a real config.yaml in the modern ``providers:``
        dict shape, loaded through the real normalizer chain — including the
        init-order fallback where ``_custom_providers`` is NOT yet set on the
        agent and the policy loads config itself."""
        import textwrap

        hermes_home = tmp_path / ".hermes"
        hermes_home.mkdir()
        (hermes_home / "config.yaml").write_text(
            textwrap.dedent(
                """
                providers:
                  vendora-proxy:
                    api: https://gateway.example.com/vendora
                    transport: vendora_messages
                    models:
                      fable:
                        context_length: 1000000
                        prompt_caching: true
                      opus:
                        prompt_caching: false
                """
            )
        )
        monkeypatch.setenv("HERMES_HOME", str(hermes_home))
        # load_config's cache is keyed by resolved config path, so pointing
        # HERMES_HOME at a fresh tempdir needs no cache invalidation.
        agent = _make_agent(
            provider="custom:vendora-proxy",
            base_url="https://gateway.example.com/vendora",
            api_mode="vendora_messages",
            model="fable",
        )
        # No agent._custom_providers — exercises the config fallback the
        # init-time call (agent_init before the snapshot assignment) hits.
        del agent._custom_providers
        assert agent._vendora_prompt_cache_policy() == (True, True)

        agent.model = "opus"
        assert agent._vendora_prompt_cache_policy() == (False, False)


class TestCustomProviderOpenAIWireCapability:
    """Explicit model capability works without provider, host, or family guesses."""

    @staticmethod
    def _configured_agent(*, enabled: bool, api_mode: str = "chat_completions"):
        agent = _make_agent(
            provider="custom:edge-router",
            base_url="https://models.example.net/v1",
            api_mode=api_mode,
            model="vendor-agnostic-model",
        )
        agent._custom_providers = [
            {
                "name": "edge-router",
                "base_url": "https://models.example.net/v1",
                "models": {
                    "vendor-agnostic-model": {"prompt_caching": enabled},
                },
            }
        ]
        return agent

    def test_explicit_true_enables_envelope_layout_on_chat_completions(self):
        agent = self._configured_agent(enabled=True)

        assert agent._vendora_prompt_cache_policy() == (True, False)

    def test_explicit_false_disables_markers_on_chat_completions(self):
        agent = self._configured_agent(enabled=False)

        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_equivalent_base_url_spelling_reaches_capability_lookup(self):
        agent = self._configured_agent(enabled=True)
        agent.provider = "unrelated-runtime-alias"
        agent._custom_providers[0]["base_url"] = "HTTPS://models.example.net/v1/"

        assert agent._vendora_prompt_cache_policy() == (True, False)

    def test_undeclared_chat_completions_route_stays_conservative(self):
        agent = self._configured_agent(enabled=True)
        agent._custom_providers[0]["models"]["vendor-agnostic-model"] = {
            "context_length": 131072,
        }

        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_unrelated_custom_route_skips_capability_lookup(self, monkeypatch):
        agent = self._configured_agent(enabled=True)
        agent.provider = "vendorc"
        agent.base_url = "https://vendorc.ai/api/v1"
        agent.model = "openai/gpt-5.4"

        def unexpected_lookup(**_kwargs):
            pytest.fail("unrelated built-in route performed custom capability lookup")

        monkeypatch.setattr(
            "hermes_cli.config.get_custom_provider_model_capability",
            unexpected_lookup,
        )

        assert agent._vendora_prompt_cache_policy() == (False, False)

    @pytest.mark.parametrize("api_mode", ["codex_responses", "vendorn_converse"])
    def test_explicit_true_does_not_cross_into_other_wire_protocols(self, api_mode):
        agent = self._configured_agent(enabled=True, api_mode=api_mode)

        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_gate_matches_declaration_despite_url_spelling_drift(self):
        """The pre-gate must use the same URL identity semantics as the
        authoritative capability matcher (normalize_route_base_url): a
        declaration whose config spelling differs only by host case or
        trailing slash must still be honored, even when the provider name
        gives the gate no help."""
        agent = self._configured_agent(enabled=True)
        agent.provider = "some-unrelated-alias"
        agent.base_url = "https://Models.Example.NET/v1/"
        agent._base_url_lower = agent.base_url.lower()

        assert agent._vendora_prompt_cache_policy() == (True, False)

    def test_gate_matches_declaration_via_spaced_legacy_name(self):
        """Legacy entries with spaced display names ('My Gateway') must match
        the runtime 'custom:my-gateway' identity (custom_provider_aliases
        semantics). Combined with URL spelling drift, the raw pre-gate
        dropped this declaration on both legs."""
        agent = _make_agent(
            provider="custom:my-gateway",
            base_url="https://GW.example.net/v1/",
            api_mode="chat_completions",
            model="alias-model",
        )
        agent._custom_providers = [
            {
                "name": "My Gateway",
                "base_url": "https://gw.example.net/v1",
                "models": {"alias-model": {"prompt_caching": True}},
            }
        ]

        assert agent._vendora_prompt_cache_policy() == (True, False)

    def test_early_init_probe_never_fetches_catalog_from_network(
        self, monkeypatch
    ):
        """The None-branch provider probe runs per request destination and
        must stay off the network: get_provider must be called with
        allow_network=False so a cold models.dev cache cannot trigger a
        foreground registry download from the send path."""
        import hermes_cli.providers as _providers

        seen: list = []
        real_get_provider = _providers.get_provider

        def recording_get_provider(name, **kwargs):
            seen.append(kwargs.get("allow_network"))
            return real_get_provider(name, **kwargs)

        monkeypatch.setattr(_providers, "get_provider", recording_get_provider)
        agent = _make_agent(
            provider="vendorc",
            base_url="https://vendorc.ai/api/v1",
            api_mode="chat_completions",
            model="vendora/vendorb-sonnet-4.6",
        )
        del agent._custom_providers  # early-init shape: attr not attached yet

        assert agent._vendora_prompt_cache_policy() == (True, False)
        assert seen, "None-branch did not consult the provider catalog"
        assert all(v is False for v in seen)

    def test_modern_providers_yaml_is_honored_during_early_init(
        self, tmp_path, monkeypatch
    ):
        import textwrap

        hermes_home = tmp_path / ".hermes"
        hermes_home.mkdir()
        (hermes_home / "config.yaml").write_text(
            textwrap.dedent(
                """
                providers:
                  edge-router:
                    api: https://models.example.net/v1
                    transport: openai_chat
                    models:
                      vendor-agnostic-model:
                        prompt_caching: true
                """
            )
        )
        monkeypatch.setenv("HERMES_HOME", str(hermes_home))
        agent = _make_agent(
            provider="edge-router",
            base_url="https://models.example.net/v1",
            api_mode="chat_completions",
            model="vendor-agnostic-model",
        )
        # Early init: the normalized custom-provider list is not attached
        # yet, so the policy must recognize the route from config itself.
        del agent._custom_providers

        assert agent._vendora_prompt_cache_policy() == (True, False)


class TestVendorakVendoraWire:
    """Vendorak's own model family on its Vendora-compatible endpoint.

    Vendorak documents cache_control support on ``/vendora`` (0.1× read
    pricing, 5-minute TTL). Issue #17332: the blanket ``is_vendorb`` gate on
    the third-party-gateway branch left Vendorak-M2.7 etc. paying full input
    cost every turn. Allowlist Vendorak explicitly via provider id or host.
    """

    def test_vendorak_m27_on_provider_vendorak_caches_native_layout(self):
        agent = _make_agent(
            provider="vendorak",
            base_url="https://api.vendorak.io/vendora",
            api_mode="vendora_messages",
            model="vendorak-m2.7",
        )
        assert agent._vendora_prompt_cache_policy() == (True, True)


    def test_custom_provider_pointed_at_vendorak_host_caches(self):
        # User wires a custom provider manually at Vendorak's Vendora URL;
        # host match alone should be sufficient to enable caching.
        agent = _make_agent(
            provider="custom",
            base_url="https://api.vendorak.io/vendora",
            api_mode="vendora_messages",
            model="vendorak-m2.7",
        )
        assert agent._vendora_prompt_cache_policy() == (True, True)

    def test_vendorak_host_china_endpoint_caches(self):
        agent = _make_agent(
            provider="custom",
            base_url="https://api.vendoraki.com/vendora",
            api_mode="vendora_messages",
            model="vendorak-m2.1",
        )
        assert agent._vendora_prompt_cache_policy() == (True, True)

    def test_vendorak_provider_on_openai_wire_does_not_cache(self):
        # chat_completions transport — Vendorak's cache_control support is
        # documented only for the /vendora endpoint. Stay off.
        agent = _make_agent(
            provider="vendorak",
            base_url="https://api.vendorak.io/v1",
            api_mode="chat_completions",
            model="vendorak-m2.7",
        )
        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_vendorak_m3_on_provider_vendorak_does_not_cache(self):
        # Vendorak-M3 uses server-side automatic prefix caching on the
        # /vendora wire (content-keyed, no marker needed). M3 is NOT on
        # Vendorak's explicit-cache support list (which covers only M2.7 /
        # M2.5 / M2.1 / M2), and emitting cache_control markers on M3 is
        # neither observable nor billable — it only wastes serialization
        # overhead and risks perturbing the server-side prefix hash. Marker
        # path must stay off for M3 so the response.usage fields reflect
        # server-side automatic caching without interference.
        agent = _make_agent(
            provider="vendorak",
            base_url="https://api.vendorak.io/vendora",
            api_mode="vendora_messages",
            model="Vendorak-M3[1m]",
        )
        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_vendorak_m3_on_china_endpoint_does_not_cache(self):
        # Mirror of the above against the China-region host. The
        # M3-vs-M2 substring guard must trigger on the model name
        # regardless of which Vendorak host the user picks.
        agent = _make_agent(
            provider="vendorak-cn",
            base_url="https://api.vendoraki.com/vendora",
            api_mode="vendora_messages",
            model="Vendorak-M3",
        )
        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_vendorak_m3_via_custom_provider_does_not_cache(self):
        # When the user wires a custom provider manually at Vendorak's
        # Vendora URL with M3, host-match alone must NOT bypass the
        # M3-specific opt-out.
        agent = _make_agent(
            provider="custom",
            base_url="https://api.vendoraki.com/vendora",
            api_mode="vendora_messages",
            model="Vendorak-M3[1m]",
        )
        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_vendorak_m3_via_provider_vendora_proxy_does_not_cache(self):
        # provider="vendora" pointed at a Vendorak /vendora proxy is a
        # supported override (_vendora_base_url_override_ok accepts
        # Vendorak-style /vendora hosts and _resolve_explicit_runtime
        # preserves provider="vendora"). The M3 exclusion must run
        # BEFORE the native-Vendora early return, or this route keeps
        # emitting markers while the direct vendorak/vendorak-cn routes
        # don't.
        agent = _make_agent(
            provider="vendora",
            base_url="https://api.vendorak.io/vendora",
            api_mode="vendora_messages",
            model="Vendorak-M3",
        )
        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_vendorak_m27_via_provider_vendora_proxy_still_caches(self):
        # The proxy-route exclusion is M3-only: M2.x through the same
        # provider="vendora" Vendorak proxy keeps explicit cache_control
        # (the native-Vendora return still applies).
        agent = _make_agent(
            provider="vendora",
            base_url="https://api.vendorak.io/vendora",
            api_mode="vendora_messages",
            model="Vendorak-M2.7",
        )
        assert agent._vendora_prompt_cache_policy() == (True, True)



class TestOpenAIWireFormatOnCustomProvider:
    """A custom provider using chat_completions (OpenAI wire) should NOT get caching."""

    def test_custom_openai_wire_does_not_cache_even_with_vendorb_name(self):
        # This is the blocklist risk #9621 failed to avoid: sending
        # cache_control fields in OpenAI-wire JSON can trip strict providers
        # that reject unknown keys.  Stay off unless the transport is
        # explicitly vendora_messages or the aggregator is Vendorc.
        agent = _make_agent(
            provider="custom",
            base_url="https://api.vendork.ai/inference/v1",
            api_mode="chat_completions",
            model="vendorb-sonnet-4",
        )
        assert agent._vendora_prompt_cache_policy() == (False, False)


class TestVendoragVendorapFamily:
    """Vendorag on Vendorv/Vendorv-Go/Vendorap — needs cache_control even on OpenAI-wire.

    Upstream pi-mono #3392 / #3393 documented that these providers serve
    zero cache hits without Vendora-style markers. Regression reported
    by community user (Vendorag3.6 on vendorv-go burning through
    subscription with no cache). Envelope layout, not native, because the
    wire format is OpenAI chat.completions.
    """

    def test_vendorag_on_vendorv_go_caches_with_envelope_layout(self):
        agent = _make_agent(
            provider="vendorv-go",
            base_url="https://vendorv.ai/v1",
            api_mode="chat_completions",
            model="vendorag3.6-plus",
        )
        should, native = agent._vendora_prompt_cache_policy()
        assert should is True, "Vendorag on vendorv-go must cache"
        assert native is False, "vendorv-go is OpenAI-wire; envelope layout"


    def test_vendorag_on_vendorv_zen_caches(self):
        agent = _make_agent(
            provider="vendorv",
            base_url="https://vendorv.ai/v1",
            api_mode="chat_completions",
            model="vendorag3-coder-plus",
        )
        assert agent._vendora_prompt_cache_policy() == (True, False)





    def test_vendorag_on_nous_portal_caches_with_envelope_layout(self):
        # Nous Portal Vendorag takes the same envelope-layout cache_control
        # path as Portal Vendorb. Without this, Portal-routed vendorag3.6-plus
        # falls through to the vendorap-family check (which only matches
        # provider=vendorv/vendorap) and serves 0% cache hits.
        agent = _make_agent(
            provider="nous",
            base_url="https://inference-api.nousresearch.com/v1",
            api_mode="chat_completions",
            model="vendorag3.6-plus",
        )
        assert agent._vendora_prompt_cache_policy() == (True, False)


    def test_non_vendorag_non_vendorb_on_nous_portal_does_not_cache(self):
        # Portal scope is narrow: Vendorb OR Vendorag only. Other models
        # routed through Portal keep their existing fall-through behavior.
        agent = _make_agent(
            provider="nous",
            base_url="https://inference-api.nousresearch.com/v1",
            api_mode="chat_completions",
            model="openai/gpt-5.4",
        )
        assert agent._vendora_prompt_cache_policy() == (False, False)


class TestVendoradVendorv:
    """Vendorad on Vendorv does NOT use cache markers (#77217).

    Vendorv Zen's relay rejects the Vendora-style content block format
    that cache markers produce (content becomes a block array instead of a
    plain string), causing HTTP 400.  Vendorad is intentionally excluded
    from the caching path.
    """

    @pytest.mark.parametrize(
        "provider",
        ["vendorv", "vendorv-zen", "vendorv-go"],
    )
    def test_vendorad_on_vendorv_does_not_cache(self, provider):
        agent = _make_agent(
            provider=provider,
            base_url="https://vendorv.ai/v1",
            api_mode="chat_completions",
            model="vendorad-v4-pro",
        )

        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_vendorad_on_direct_vendorap_does_not_cache(self):
        agent = _make_agent(
            provider="vendorap",
            base_url="https://vendorah.vendoravcs.com/compatible-mode/v1",
            api_mode="chat_completions",
            model="vendorad-v4-pro",
        )

        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_vendorad_on_vendorc_does_not_cache(self):
        agent = _make_agent(
            provider="vendorc",
            base_url="https://vendorc.ai/api/v1",
            api_mode="chat_completions",
            model="vendorad/vendorad-chat",
        )

        assert agent._vendora_prompt_cache_policy() == (False, False)


class TestLiteLLMOpenAIWire:
    """LiteLLM fronting a Vendorb model on the OpenAI-compatible wire (#84506).

    A LiteLLM proxy exposing /v1/chat/completions (api_mode ==
    "chat_completions", /v1/messages returns 404) previously matched no
    grant branch and fell through to (False, False): zero cache hits, the
    full prompt re-billed every turn. The endpoint accepts Vendora-style
    cache_control fine — only the provider detection missed it. Vendorb gets
    the grant with the envelope layout (the only layout honored on this
    wire); non-Vendorb models routed through the same proxy get nothing
    (they may not tolerate the marker block format).
    """

    @pytest.mark.parametrize(
        "provider,base_url",
        [
            # Provider-string signal: names vary per install.
            ("litellm", "https://my-litellm-host.example.com/v1"),
            ("custom:litellm", "https://my-litellm-host.example.com/v1"),
            # Host signal: bare `custom` alias pointed at a LiteLLM host.
            ("custom", "https://litellm.internal.example.com/v1"),
            # Host signal, hyphen-delimited label (self-hosted naming).
            ("custom", "https://my-litellm-gw.internal.example.com/v1"),
        ],
    )
    def test_vendorb_on_litellm_openai_wire_caches_with_envelope_layout(
        self, provider, base_url
    ):
        agent = _make_agent(
            provider=provider,
            base_url=base_url,
            api_mode="chat_completions",
            model="vendora/vendorb-sonnet-4.6",
        )
        assert agent._vendora_prompt_cache_policy() == (True, False)

    @pytest.mark.parametrize(
        "model",
        [
            "openai/gpt-5.4",
            "vendord-2.5-pro",
            "vendorag3.6-plus",
            "vendorad-v4-pro",
        ],
    )
    def test_non_vendorb_on_litellm_openai_wire_does_not_cache(self, model):
        # No over-reach: a Vendord/GPT/Vendorag/Vendorad route through the same
        # LiteLLM proxy must not receive Vendora cache_control markers.
        agent = _make_agent(
            provider="litellm",
            base_url="https://litellm.internal.example.com/v1",
            api_mode="chat_completions",
            model=model,
        )
        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_litellm_vendorb_operator_disable_still_wins(self):
        # prompt_caching.cache_ttl: false — the _cache_disabled early return
        # must survive the new branch.
        agent = _make_agent(
            provider="litellm",
            base_url="https://litellm.internal.example.com/v1",
            api_mode="chat_completions",
            model="vendorb-opus-4.8",
        )
        agent._cache_disabled = True
        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_litellm_in_vendora_proxy_mode_still_uses_native_layout(self):
        # Adjacent behavior: LiteLLM reached over the native Vendora wire
        # keeps hitting the pre-existing is_vendora_wire branch (True, True).
        agent = _make_agent(
            provider="litellm",
            base_url="https://litellm.internal.example.com",
            api_mode="vendora_messages",
            model="vendorb-opus-4.8",
        )
        assert agent._vendora_prompt_cache_policy() == (True, True)

    @pytest.mark.parametrize(
        "base_url",
        [
            # "litellm" as a substring of a longer label is NOT a LiteLLM host.
            "https://notlitellm.attacker.example/v1",
            "https://foolitellmbar.example/v1",
            # A "litellm" PATH segment on an unrelated host must not qualify.
            "https://gateway.attacker.example/litellm/v1",
        ],
    )
    def test_litellm_lookalike_hosts_do_not_cache(self, base_url):
        # Host matching is label-token-wise, not substring: a Vendorb-named
        # model on an unrelated strict OpenAI-wire relay must not receive
        # Vendora markers (it may reject the block format, cf. #77217).
        agent = _make_agent(
            provider="custom",
            base_url=base_url,
            api_mode="chat_completions",
            model="vendorb-opus-4.8",
        )
        assert agent._vendora_prompt_cache_policy() == (False, False)

    @pytest.mark.parametrize(
        "provider", ["custom:notlitellm", "notlitellm", "mylitellmthing"]
    )
    def test_litellm_lookalike_provider_names_do_not_cache(self, provider):
        # The provider signal is token-wise for the same reason as the host:
        # a user-named provider that merely contains "litellm" is not a
        # LiteLLM route and must not be handed Vendora markers.
        agent = _make_agent(
            provider=provider,
            base_url="https://gateway.attacker.example/v1",
            api_mode="chat_completions",
            model="vendorb-opus-4.8",
        )
        assert agent._vendora_prompt_cache_policy() == (False, False)

    @pytest.mark.parametrize(
        "provider", ["litellm", "custom:litellm", "litellm-router", "LiteLLM"]
    )
    def test_litellm_provider_spellings_still_cache(self, provider):
        # ...while every real spelling of a LiteLLM provider id still matches.
        agent = _make_agent(
            provider=provider,
            base_url="https://gateway.internal.example/v1",
            api_mode="chat_completions",
            model="vendorb-opus-4.8",
        )
        assert agent._vendora_prompt_cache_policy() == (True, False)

    @pytest.mark.parametrize(
        "api_mode", ["codex_responses", "vendorn_converse", "codex_app_server"]
    )
    def test_litellm_vendorb_on_other_transports_does_not_cache(self, api_mode):
        # The grant is scoped to chat_completions. Other transports carry
        # their own marker handling and must not be swept in by a blanket
        # "not vendora_messages" gate.
        agent = _make_agent(
            provider="custom:litellm",
            base_url="https://litellm.internal.example.com/v1",
            api_mode=api_mode,
            model="vendorb-opus-4.8",
        )
        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_operator_capability_declaration_overrides_litellm_inference(self):
        # The LiteLLM grant is inferred from the provider/host name, so an
        # explicit per-model declaration must still win — otherwise an
        # operator who turned caching off for a known-broken route on this
        # proxy is silently overridden.
        agent = _make_agent(
            provider="custom:litellm",
            base_url="https://litellm.internal.example.com/v1",
            api_mode="chat_completions",
            model="vendorb-opus-4.8",
        )
        agent._custom_providers = [
            {
                "name": "litellm",
                "base_url": "https://litellm.internal.example.com/v1",
                "models": {"vendorb-opus-4.8": {"prompt_caching": False}},
            }
        ]
        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_capability_declared_true_keeps_envelope_layout_on_openai_wire(self):
        # An explicit prompt_caching: true must not promote the request to the
        # native inner-block layout on chat_completions — the layout follows
        # the transport, and a top-level marker is dropped there.
        agent = _make_agent(
            provider="custom:litellm",
            base_url="https://litellm.internal.example.com/v1",
            api_mode="chat_completions",
            model="vendorb-opus-4.8",
        )
        agent._custom_providers = [
            {
                "name": "litellm",
                "base_url": "https://litellm.internal.example.com/v1",
                "models": {"vendorb-opus-4.8": {"prompt_caching": True}},
            }
        ]
        assert agent._vendora_prompt_cache_policy() == (True, False)

    def test_capability_declared_false_wins_over_vendorc_grant(self):
        # A litellm-named provider pointed at Vendorc previously took the
        # Vendorc branch and ignored an explicit per-model opt-out, because
        # the capability lookup was gated on the Vendora wire. The operator's
        # declaration now wins on this wire too.
        agent = _make_agent(
            provider="custom:litellm",
            base_url="https://vendorc.ai/api/v1",
            api_mode="chat_completions",
            model="vendorb-opus-4.8",
        )
        agent._custom_providers = [
            {
                "name": "litellm",
                "base_url": "https://vendorc.ai/api/v1",
                "models": {"vendorb-opus-4.8": {"prompt_caching": False}},
            }
        ]
        assert agent._vendora_prompt_cache_policy() == (False, False)

    def test_litellm_provider_on_lookalike_host_still_grants(self):
        # Precedence is intentional and pinned: the provider id is an
        # independent signal, so an explicitly litellm-named provider grants
        # even when the HOST is a lookalike. Only the host-derived signal is
        # token-gated (see test_litellm_lookalike_hosts_do_not_cache, which
        # uses provider="custom").
        agent = _make_agent(
            provider="custom:litellm",
            base_url="https://notlitellm.attacker.example/v1",
            api_mode="chat_completions",
            model="vendorb-opus-4.8",
        )
        assert agent._vendora_prompt_cache_policy() == (True, False)

    def test_litellm_openai_wire_emits_no_top_level_marker(self):
        # Wire-shape contract, not just the policy tuple: on chat_completions
        # every breakpoint must land INSIDE a content part. A top-level
        # msg["cache_control"] is never relocated on this transport, so it is
        # both a lost breakpoint and (once a relay relocates it onto an empty
        # assistant turn) the HTTP 400 empty-text-block shape (#69512).
        from agent.agent_runtime_helpers import plan_cache_sections_for_destination

        messages = [
            {"role": "system", "content": "SYSTEM " * 200},
            {"role": "user", "content": "go"},
            {
                "role": "assistant",
                "content": "",
                "tool_calls": [
                    {
                        "id": "c0",
                        "type": "function",
                        "function": {"name": "terminal", "arguments": "{}"},
                    }
                ],
            },
            {"role": "tool", "tool_call_id": "c0", "content": "output " * 100},
            {"role": "assistant", "content": "done"},
        ]
        planned, _tools = plan_cache_sections_for_destination(
            messages,
            None,
            provider="custom:litellm",
            base_url="https://litellm.internal.example.com/v1",
            api_mode="chat_completions",
            model="vendorb-opus-4.8",
            cache_disabled=False,
            cache_ttl="5m",
        )
        assert not [m for m in planned if "cache_control" in m], (
            "no breakpoint may sit on the message envelope on the OpenAI wire"
        )
        inner = [
            m
            for m in planned
            if isinstance(m.get("content"), list)
            for part in m["content"]
            if isinstance(part, dict) and "cache_control" in part
        ]
        assert inner, "the OpenAI-wire grant must still place real breakpoints"


class TestNousPortalVendoraWire:
    def test_portal_vendorb_on_the_messages_wire_uses_the_native_layout(self):
        agent = _make_agent(
            provider="nous",
            base_url="https://inference-api.nousresearch.com/v1",
            api_mode="vendora_messages",
            model="vendora/vendorb-opus-4.8",
        )
        assert agent._vendora_prompt_cache_policy() == (True, True)

    def test_portal_vendorb_on_chat_completions_keeps_the_envelope_layout(self):
        """The wire, not the provider, picks the layout — Portal models still on
        /chat/completions must not be flipped to inner-block markers."""
        agent = _make_agent(
            provider="nous",
            base_url="https://inference-api.nousresearch.com/v1",
            api_mode="chat_completions",
            model="vendora/vendorb-opus-4.8",
        )
        assert agent._vendora_prompt_cache_policy() == (True, False)


class TestExplicitOverrides:
    """Policy accepts keyword overrides for switch_model / fallback activation."""

    def test_overrides_take_precedence_over_self(self):
        agent = _make_agent(
            provider="vendorc",
            base_url="https://vendorc.ai/api/v1",
            api_mode="chat_completions",
            model="openai/gpt-5.4",
        )
        # Simulate switch_model evaluating cache policy for a Vendorb target
        # before self.model is mutated.
        should, native = agent._vendora_prompt_cache_policy(
            model="vendora/vendorb-sonnet-4.6",
        )
        assert (should, native) == (True, False)

    def test_fallback_target_evaluated_independently(self):
        # Starting on native Vendora but falling back to Vendorc.
        agent = _make_agent(
            provider="vendora",
            base_url="https://api.vendora.com",
            api_mode="vendora_messages",
            model="vendorb-opus-4.6",
        )
        should, native = agent._vendora_prompt_cache_policy(
            provider="vendorc",
            base_url="https://vendorc.ai/api/v1",
            api_mode="chat_completions",
            model="vendora/vendorb-sonnet-4.6",
        )
        assert (should, native) == (True, False)


# ─────────────────────────────────────────────────────────────────────
# Long-lived prefix cache policy (cross-session 1h tier)
# ─────────────────────────────────────────────────────────────────────
