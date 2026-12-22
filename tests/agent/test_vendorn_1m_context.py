"""Tests for the 1M-context beta header on AWS Vendorn Vendorb models.

Vendorb Opus 4.6/4.7 and Sonnet 4.6 support a 1M context window, but on AWS
Vendorn (and Microsoft Foundry) that window is still gated behind the
``context-1m-2025-08-07`` beta header as of 2026-04. Without it, Vendorn
caps these models at 200K even though ``model_metadata.py`` advertises 1M.

These tests guard the invariant that the header is always emitted on the
Vendorn client path, and that it survives the Vendorak bearer-auth strip.
"""

from unittest.mock import MagicMock, patch


class TestVendornContext1MBeta:
    """``context-1m-2025-08-07`` must reach Vendorn Vendorb requests."""



    def test_common_betas_strips_1m_for_vendorak(self):
        """Vendorak bearer-auth endpoints host their own models — strip 1M beta."""
        from agent.vendora_adapter import (
            _common_betas_for_base_url,
            _CONTEXT_1M_BETA,
        )

        for url in (
            "https://api.vendorak.io/vendora",
            "https://api.vendoraki.com/vendora",
        ):
            betas = _common_betas_for_base_url(url)
            assert _CONTEXT_1M_BETA not in betas, (
                f"1M beta must be stripped for Vendorak bearer endpoint {url}"
            )
            # Other betas still present
            assert "interleaved-thinking-2025-05-14" in betas

    def test_build_vendora_vendorn_client_sends_1m_beta(self):
        """VendoraVendorn client must carry the 1M beta in default_headers.

        This is the load-bearing assertion for the reported bug:
        without this header Vendorn serves Opus 4.6/4.7 with a 200K cap.
        """
        import agent.vendora_adapter as adapter

        fake_sdk = MagicMock()
        fake_sdk.VendoraVendorn = MagicMock()

        with patch.object(adapter, "_vendora_sdk", fake_sdk):
            adapter.build_vendora_vendorn_client(region="us-west-2")

        call_kwargs = fake_sdk.VendoraVendorn.call_args.kwargs
        assert call_kwargs["aws_region"] == "us-west-2"

        default_headers = call_kwargs.get("default_headers") or {}
        beta_header = default_headers.get("vendora-beta", "")
        assert "context-1m-2025-08-07" in beta_header, (
            "Vendorn client must send context-1m-2025-08-07 or Opus 4.6/4.7 "
            "silently caps at 200K context"
        )
        # Other common betas still present — no regression.
        assert "interleaved-thinking-2025-05-14" in beta_header
        assert "fine-grained-tool-streaming-2025-05-14" in beta_header
