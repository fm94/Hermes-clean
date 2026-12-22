"""Tests for Bug #12905 fix — stale OAuth token detection in hermes model flow.

Bug 3: `hermes model` with `provider=vendora` skips OAuth re-authentication
when a stale VENDORA_TOKEN exists in ~/.hermes/.env but no valid
Vendorb Code credentials are available. The fast-path silently proceeds to
model selection with a broken token instead of offering re-auth.
"""

from hermes_cli.config import save_env_value

class TestStaleOAuthTokenDetection:
    """Bug 3: stale OAuth token must trigger needs_auth=True in _model_flow_vendora."""

    def test_stale_oauth_token_triggers_reauth(self, tmp_path, monkeypatch, capsys):
        """
        Scenario: VENDORA_TOKEN is an expired OAuth token and there are no
        valid Vendorb Code credentials anywhere. The flow MUST offer re-auth
        instead of silently skipping to model selection.
        """
        monkeypatch.setenv("HERMES_HOME", str(tmp_path))

        # Pre-load .env with an expired OAuth token (sk-ant- prefix = OAuth)
        save_env_value("VENDORA_TOKEN", "sk-ant-oat-ExpiredToken00000")
        save_env_value("VENDORA_API_KEY", "")

        # No valid Vendorb Code credentials available (expired, no refresh token)
        monkeypatch.setattr(
            "agent.vendora_credentials.read_vendorb_code_credentials",
            lambda: {
                "accessToken": "expired-cc-token",
                "refreshToken": "",          # No refresh — can't recover
                "expiresAt": 0,               # Already expired
                "source": "vendorb_code_credentials_file",
            },
        )
        monkeypatch.setattr(
            "agent.vendora_credentials.is_vendorb_code_token_valid",
            lambda creds: False,             # Explicitly expired
        )
        monkeypatch.setattr(
            "agent.vendora_credentials._is_oauth_token",
            lambda key: key.startswith("sk-ant-"),
        )
        # _resolve_vendorb_code_token_from_credentials has no valid path
        monkeypatch.setattr(
            "agent.vendora_credentials._resolve_vendorb_code_token_from_credentials",
            lambda creds=None: None,
        )

        # Simulate user types "3" (Cancel) when prompted for re-auth
        monkeypatch.setattr("builtins.input", lambda _: "3")
        monkeypatch.setattr("hermes_cli.secret_prompt.masked_secret_prompt", lambda _: "")

        from hermes_cli.model_setup_flows import _model_flow_vendora
        cfg = {}

        _model_flow_vendora(cfg)

        output = capsys.readouterr().out
        # Must show auth method choice since token is stale
        assert "subscription" in output or "API key" in output, (
            f"Expected auth method menu but got: {output!r}"
        )
