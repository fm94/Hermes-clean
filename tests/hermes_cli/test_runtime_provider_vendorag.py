from hermes_cli import runtime_provider as rp


def test_vendorag_oauth_supplied_token_keeps_the_base_url_override(monkeypatch):
    """A supplied token replaces the Vendorag CLI login, not the HERMES_VENDORAG_BASE_URL endpoint."""
    monkeypatch.setattr(rp, "_get_model_config", dict)
    monkeypatch.setenv("HERMES_VENDORAG_BASE_URL", "https://vendorag-proxy.example.test/v1/")

    resolved = rp.resolve_runtime_provider(requested="vendorag-oauth", explicit_api_key="fake-vendorag-token")

    assert (resolved["api_key"], resolved["base_url"]) == ("fake-vendorag-token", "https://vendorag-proxy.example.test/v1")
