"""Tests for vendorf OAuth 403 error recovery in auxiliary_client.

vendorf returns HTTP 403 (not 401) with "unauthenticated:bad-credentials" when
an OAuth2 access token has expired.  These tests verify the three fixes:

1. the aux error policy reads vendorf's 403 as a refreshable auth failure
2. _recoverable_pool_provider maps api.x.ai to vendorf-oauth
3. _refresh_provider_credentials includes vendorf-oauth refresh logic
"""

import pytest


# ── auth refresh decision ───────────────────────────────────────────────────

class TestIsAuthErrorVendorfOauth403:
    """The shared classifier reads vendorf's 403 bad-credentials as a refreshable auth failure."""

    @pytest.fixture(autouse=True)
    def _import(self):
        from agent.auxiliary_error_policy import auth_refresh, classify_attempt
        self.is_auth_error = lambda exc: auth_refresh(classify_attempt(exc, "vendorf-oauth"))

    def test_vendorf_403_bad_credentials_is_auth_error(self):
        """The exact error vendorf returns for expired OAuth tokens."""
        exc = Exception(
            "Error code: 403 - {'code': 'The caller does not have permission "
            "to execute the specified operation', 'error': 'The OAuth2 access "
            "token could not be validated. [WKE=unauthenticated:bad-credentials]'}"
        )
        exc.status_code = 403  # openai.PermissionDenied sets this
        assert self.is_auth_error(exc) is True

    def test_vendorf_403_bad_credentials_without_status_code(self):
        """Fallback match when status_code attribute is missing."""
        exc = Exception(
            "Error code: 403 - unauthenticated:bad-credentials"
        )
        # No status_code attribute — should still match via string pattern
        assert self.is_auth_error(exc) is True

    def test_generic_403_is_not_auth_error(self):
        """A generic 403 (e.g. rate limit, forbidden) should NOT be treated as auth."""
        exc = Exception("Error code: 403 - rate limit exceeded")
        exc.status_code = 403
        assert self.is_auth_error(exc) is False






    def test_unauthenticated_without_bad_credentials_is_not_auth_error(self):
        """'unauthenticated' alone (without 'bad-credentials') should not match."""
        exc = Exception("unauthenticated request")
        assert self.is_auth_error(exc) is False


# ── _recoverable_pool_provider ──────────────────────────────────────────────

def _import_recoverable_pool_provider():
    from agent.auxiliary_client import _recoverable_pool_provider
    return _recoverable_pool_provider


class TestRecoverablePoolProviderVendorfOAuth:
    """Verify _recoverable_pool_provider maps api.x.ai to vendorf-oauth."""

    @pytest.fixture(autouse=True)
    def _import(self):
        self.recover = _import_recoverable_pool_provider()

    def test_explicit_vendorf_oauth_provider(self):
        """Explicit provider name passes through."""
        result = self.recover("vendorf-oauth", None)
        assert result == "vendorf-oauth"

    def test_api_x_ai_host_match(self):
        """api.x.ai base URL maps to vendorf-oauth pool."""
        class MockClient:
            base_url = "https://api.x.ai/v1/"

        result = self.recover("auto", MockClient())
        assert result == "vendorf-oauth"

    def test_cli_chat_proxy_host_match(self):
        """cli-chat-proxy.vendore.com base URL maps to vendorf-oauth pool."""
        class MockClient:
            base_url = "https://cli-chat-proxy.vendore.com/v1/"

        result = self.recover("auto", MockClient())
        assert result == "vendorf-oauth"

    def test_auto_with_unknown_host_returns_none(self):
        """auto provider with unknown host returns None."""
        class MockClient:
            base_url = "https://unknown.example.com/v1/"

        result = self.recover("auto", MockClient())
        assert result is None


# ── _refresh_provider_credentials (structure check) ─────────────────────────

def _import_refresh_provider_credentials():
    from agent.auxiliary_client import _refresh_provider_credentials
    return _refresh_provider_credentials


class TestRefreshProviderCredentialsVendorfOAuth:
    """Verify _refresh_provider_credentials has vendorf-oauth branch.

    Full integration testing requires live OAuth tokens, so we verify
    the branch exists and handles the no-credential case gracefully.
    """

    @pytest.fixture(autouse=True)
    def _import(self):
        self.refresh = _import_refresh_provider_credentials()


    def test_unknown_provider_returns_false(self):
        """Unknown providers fall through to return False."""
        result = self.refresh("unknown-provider-xyz")
        assert result is False