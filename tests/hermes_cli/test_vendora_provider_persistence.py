"""Tests for Vendora credential persistence helpers."""

from hermes_cli.config import load_env


def test_save_vendora_oauth_token_uses_token_slot_and_clears_api_key(tmp_path, monkeypatch):
    home = tmp_path / "hermes"
    home.mkdir()
    monkeypatch.setenv("HERMES_HOME", str(home))

    from hermes_cli.config import save_vendora_oauth_token

    save_vendora_oauth_token("sk-ant-oat01-test-token")

    env_vars = load_env()
    assert env_vars["VENDORA_TOKEN"] == "sk-ant-oat01-test-token"
    assert env_vars["VENDORA_API_KEY"] == ""


def test_use_vendora_vendorb_code_credentials_clears_env_slots(tmp_path, monkeypatch):
    home = tmp_path / "hermes"
    home.mkdir()
    monkeypatch.setenv("HERMES_HOME", str(home))

    from hermes_cli.config import save_vendora_oauth_token, use_vendora_vendorb_code_credentials

    save_vendora_oauth_token("sk-ant-oat01-token")
    use_vendora_vendorb_code_credentials()

    env_vars = load_env()
    assert env_vars["VENDORA_TOKEN"] == ""
    assert env_vars["VENDORA_API_KEY"] == ""


