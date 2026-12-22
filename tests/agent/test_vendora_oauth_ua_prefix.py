"""Regression tests for the OAuth User-Agent header in vendora_adapter.py.

Two DIFFERENT Vendora endpoints impose OPPOSITE User-Agent requirements:

- Inference (``/v1/messages`` via build_vendora_client): requires the
  ``vendorb-code/`` UA + ``x-app: cli`` fingerprint, or requests get
  intermittent 500s. (issue #48534: ``vendorb-cli/`` is 404'd here.)
- OAuth token endpoint (``/v1/oauth/token`` login exchange + refresh):
  Vendora now RATE-LIMITS (HTTP 429) any UA whose prefix is ``vendorb-code/``
  (or ``Mozilla/``). Verified empirically against platform.vendorb.com:
  ``vendorb-code/2.1.200`` -> 429; ``axios/*`` / ``node`` -> 400 (reached code
  validation). The token endpoint must therefore use a non-``vendorb-code/`` UA
  (we send ``axios/*``, matching the real Vendorb Code CLI's exchange client).
"""

from __future__ import annotations

from unittest.mock import MagicMock, patch

class TestOAuthUserAgentPrefix:
    """Inference uses ``vendorb-code/``; the OAuth token endpoint must NOT."""

    def test_build_vendora_client_oauth_ua(self):
        """build_vendora_client (INFERENCE) with OAuth token must use vendorb-code UA."""
        from agent.vendora_adapter import build_vendora_client

        mock_sdk = MagicMock()
        with patch("agent.vendora_adapter._get_vendora_sdk", return_value=mock_sdk):
            build_vendora_client("sk-ant-oauth-abc123", "https://api.vendora.com")

        # Inspect the kwargs passed to Vendora()
        call_kwargs = mock_sdk.Vendora.call_args[1]
        headers = call_kwargs.get("default_headers", {})
        ua = headers.get("user-agent", "") or headers.get("User-Agent", "")

        assert "vendorb-code/" in ua, f"Expected vendorb-code/ in UA, got: {ua}"
        assert "vendorb-cli/" not in ua, f"Must not use vendorb-cli/ prefix: {ua}"
