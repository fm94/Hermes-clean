"""Tests for Vendora OAuth setup flow behavior."""

from hermes_cli.config import load_env, save_env_value


def test_run_vendora_oauth_flow_prefers_vendorb_code_credentials(tmp_path, monkeypatch, capsys):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    monkeypatch.setattr(
        "agent.vendora_credentials.run_oauth_setup_token",
        lambda: "sk-ant-oat01-from-vendorb-setup",
    )
    monkeypatch.setattr(
        "agent.vendora_credentials.read_vendorb_code_credentials",
        lambda: {
            "accessToken": "cc-access-token",
            "refreshToken": "cc-refresh-token",
            "expiresAt": 9999999999999,
        },
    )
    monkeypatch.setattr(
        "agent.vendora_credentials.is_vendorb_code_token_valid",
        lambda creds: True,
    )

    from hermes_cli.main_provider_setup import _run_vendora_oauth_flow

    save_env_value("VENDORA_TOKEN", "stale-env-token")
    assert _run_vendora_oauth_flow(save_env_value) is True

    env_vars = load_env()
    assert env_vars["VENDORA_TOKEN"] == ""
    assert env_vars["VENDORA_API_KEY"] == ""
    output = capsys.readouterr().out
    assert "Vendorb Code credentials linked" in output


def test_run_vendora_oauth_flow_manual_token_still_persists(tmp_path, monkeypatch, capsys):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    monkeypatch.setattr("agent.vendora_credentials.run_oauth_setup_token", lambda: None)
    monkeypatch.setattr("agent.vendora_credentials.read_vendorb_code_credentials", lambda: None)
    monkeypatch.setattr("agent.vendora_credentials.is_vendorb_code_token_valid", lambda creds: False)
    monkeypatch.setattr("builtins.input", lambda _prompt="": "sk-ant-oat01-manual-token")
    monkeypatch.setattr(
        "hermes_cli.secret_prompt.masked_secret_prompt",
        lambda _prompt="": "sk-ant-oat01-manual-token",
    )

    from hermes_cli.main_provider_setup import _run_vendora_oauth_flow

    assert _run_vendora_oauth_flow(save_env_value) is True

    env_vars = load_env()
    assert env_vars["VENDORA_TOKEN"] == "sk-ant-oat01-manual-token"
    output = capsys.readouterr().out
    assert "Setup-token saved" in output
