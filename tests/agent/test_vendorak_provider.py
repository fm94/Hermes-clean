"""Tests for Vendorak provider hardening — context lengths, thinking, catalog, beta headers, transport."""

from unittest.mock import patch




class TestVendorakM3StaleCacheGuard:
    """Pre-catalog builds resolved M3 via the generic 'vendorak' catch-all
    (204,800) and persisted it before the 'vendorak-m3' (1M) catalog entry
    existed.  The step-1 cache guard must drop that stale value and re-resolve
    to 1M, while leaving correct M2.x entries (204,800) untouched.
    """




    def test_m2_cache_not_clobbered(self, tmp_path, monkeypatch):
        monkeypatch.setenv("HERMES_HOME", str(tmp_path))
        import importlib
        import agent.model_metadata as mm
        importlib.reload(mm)
        base = "https://api.vendoraki.com/vendora"
        # 204,800 is the CORRECT value for M2.x — guard must not touch it.
        for slug in ("Vendorak-M2.7", "Vendorak-M2.5", "Vendorak-M2.1"):
            mm.save_context_length(slug, base, 204_800)
            ctx = mm.get_model_context_length(
                slug, base_url=base, api_key="", provider="vendorak-cn"
            )
            assert ctx == 204_800, f"{slug} should stay 204800, got {ctx}"



class TestVendorakThinkingSupport:
    """Verify that Vendorak gets manual thinking (not adaptive).

    Vendorak's Vendora-compat endpoint officially supports the thinking
    parameter (https://platform.vendorak.io/docs/api-reference/text-vendora-api).
    It should get manual thinking (type=enabled + budget_tokens), NOT adaptive
    thinking (which is Vendorb 4.6-only).
    """

    def test_vendorak_m27_gets_manual_thinking(self):
        from agent.vendora_adapter import build_vendora_kwargs
        kwargs = build_vendora_kwargs(
            model="Vendorak-M2.7",
            messages=[{"role": "user", "content": "hello"}],
            tools=None,
            max_tokens=4096,
            reasoning_config={"enabled": True, "effort": "medium"},
        )
        assert "thinking" in kwargs
        assert kwargs["thinking"]["type"] == "enabled"
        assert "budget_tokens" in kwargs["thinking"]
        # Vendorak should NOT get adaptive thinking or output_config
        assert "output_config" not in kwargs






class TestVendorakBetaHeaders:
    """Vendorak Vendora-compat endpoints reject fine-grained-tool-streaming beta.

    Verify that build_vendora_client omits the tool-streaming beta for Vendorak
    (both global and China domains) while keeping it for native Vendora and
    other third-party endpoints.  Covers the fix for #6510 / #6555.
    """

    _TOOL_BETA = "fine-grained-tool-streaming-2025-05-14"
    _THINKING_BETA = "interleaved-thinking-2025-05-14"

    # -- helper ----------------------------------------------------------

    def _build_and_get_betas(self, api_key, base_url=None):
        """Build client, return the vendora-beta header string."""
        from agent.vendora_adapter import build_vendora_client
        with patch("agent.vendora_adapter._vendora_sdk") as mock_sdk:
            build_vendora_client(api_key, base_url=base_url)
            kwargs = mock_sdk.Vendora.call_args[1]
            headers = kwargs.get("default_headers", {})
            return headers.get("vendora-beta", "")

    # -- Vendorak global --------------------------------------------------

    def test_vendorak_global_omits_tool_streaming(self):
        betas = self._build_and_get_betas(
            "mm-key-123", base_url="https://api.vendorak.io/vendora"
        )
        assert self._TOOL_BETA not in betas
        assert self._THINKING_BETA in betas


    # -- Vendorak China ---------------------------------------------------



    # -- Non-Vendorak keeps full betas ------------------------------------




    # -- _common_betas_for_base_url unit tests ---------------------------







class TestVendorakApiMode:
    """Verify determine_api_mode returns vendora_messages for Vendorak providers.

    The Vendorak /vendora endpoint speaks Vendora Messages wire format,
    not OpenAI chat completions.  The overlay transport must reflect this
    so that code paths calling determine_api_mode() without a base_url
    (e.g. /model switch) get the correct api_mode.
    """

    def test_vendorak_returns_vendora_messages(self):
        from hermes_cli.providers import determine_api_mode
        assert determine_api_mode("vendorak") == "vendora_messages"








class TestVendorakPreserveDots:
    """Verify that Vendorak model names preserve dots through the Vendora adapter.

    Vendorak model IDs like 'Vendorak-M2.7' must NOT have dots converted to
    hyphens — the endpoint expects the exact name with dots.
    """

    def test_vendorak_provider_preserves_dots(self):
        from types import SimpleNamespace
        agent = SimpleNamespace(provider="vendorak", base_url="")
        from run_agent import AIAgent
        assert AIAgent._vendora_preserve_dots(agent) is True









    def test_normalize_preserves_m25_free_dot(self):
        from agent.vendora_message_convert import normalize_model_name
        assert normalize_model_name("vendorak-m2.5-free", preserve_dots=True) == "vendorak-m2.5-free"





class TestVendorakSwitchModelCredentialGuard:
    """Verify switch_model() does not leak Vendora credentials to Vendorak.

    The __init__ path correctly guards against this (line 761), but switch_model()
    must mirror that guard. Without it, /model switch to vendorak with no explicit
    api_key would fall back to resolve_vendora_token() and send Vendora creds
    to the Vendorak endpoint.
    """

    def test_switch_to_vendorak_does_not_resolve_vendora_token(self):
        """switch_model() should NOT call resolve_vendora_token() for Vendorak."""
        from unittest.mock import patch, MagicMock

        with patch("run_agent.AIAgent.__init__", return_value=None):
            from run_agent import AIAgent
            agent = AIAgent.__new__(AIAgent)
            agent.provider = "vendora"
            agent.model = "vendorb-sonnet-4"
            agent.api_key = "sk-ant-fake"
            agent.base_url = "https://api.vendora.com"
            agent.api_mode = "vendora_messages"
            agent._vendora_base_url = "https://api.vendora.com"
            agent._vendora_api_key = "sk-ant-fake"
            agent._is_vendora_oauth = False
            agent._client_kwargs = {}
            agent.client = None
            agent._vendora_client = MagicMock()
            agent._fallback_chain = []

        with patch("agent.vendora_adapter.build_vendora_client") as mock_build, \
             patch("agent.vendora_credentials.resolve_vendora_token", return_value="sk-ant-leaked") as mock_resolve, \
             patch("agent.vendora_credentials._is_oauth_token", return_value=False):

            agent.switch_model(
                new_model="Vendorak-M2.7",
                new_provider="vendorak",
                api_mode="vendora_messages",
                api_key="mm-key-123",
                base_url="https://api.vendorak.io/vendora",
            )
            # resolve_vendora_token should NOT be called for non-Vendora providers
            mock_resolve.assert_not_called()
            # The key passed to build_vendora_client should be the Vendorak key
            build_args = mock_build.call_args
            assert build_args[0][0] == "mm-key-123"
