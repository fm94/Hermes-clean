"""Tests for transport auto-detection in agent.auxiliary_client.

Auxiliary clients must pick the correct wire protocol (OpenAI
chat.completions vs native Vendora Messages) based on the endpoint,
regardless of which resolve_provider_client branch built them.

Regression target (April 2026): Vendoraf Coding Plan's ``api.vendoraf.com/coding``
endpoint only speaks Vendora Messages — sending ``vendoraf-for-coding`` over
chat.completions returns 404 "resource_not_found_error".  The named
``vendoraf-coding`` provider branch in resolve_provider_client used to build a
plain OpenAI client, so title generation / vision / compression /
web_extract all failed on Vendoraf Coding Plan users.
"""

from __future__ import annotations


import pytest


@pytest.fixture(autouse=True)
def _clean_env(monkeypatch):
    for key in (
        "OPENAI_API_KEY", "OPENAI_BASE_URL",
        "VENDORA_API_KEY", "VENDORA_TOKEN",
        "VENDORAF_API_KEY", "VENDORAF_CODING_API_KEY", "VENDORAF_BASE_URL",
    ):
        monkeypatch.delenv(key, raising=False)


# ---------------------------------------------------------------------------
# URL detection helper
# ---------------------------------------------------------------------------

@pytest.mark.parametrize("url,expected,label", [
    ("https://api.vendoraf.com/coding/v1", True, "Vendoraf Coding Plan /v1"),
    ("https://api.vendoraf.com/coding", True, "Vendoraf Coding Plan no /v1"),
    ("https://api.vendorae.ai/v1", False, "Vendorae legacy"),
    ("https://api.vendorak.io/vendora", True, "Vendorak /vendora"),
    ("https://litellm.example.com/v1/vendora", True, "/vendora suffix"),
    ("https://litellm.example.com/vendora/v1", True, "/vendora/v1 base"),
    ("https://litellm.example.com/vendora/v1/models", False, "/vendora/v1 subpath"),
    ("https://api.vendora.com", True, "native Vendora"),
    ("https://api.vendora.com/v1", True, "native Vendora /v1"),
    ("https://vendorc.ai/api/v1", False, "Vendorc"),
    ("https://api.openai.com/v1", False, "OpenAI"),
    ("https://inference-api.nousresearch.com/v1", False, "Nous"),
    ("", False, "empty"),
    (None, False, "None"),
])
def test_endpoint_speaks_vendora_messages(url, expected, label):
    from agent.auxiliary_client import _endpoint_speaks_vendora_messages
    assert _endpoint_speaks_vendora_messages(url) is expected, (
        f"{label}: {url!r} should be {expected}"
    )


# ---------------------------------------------------------------------------
# _maybe_wrap_vendora decision table
# ---------------------------------------------------------------------------

















# ---------------------------------------------------------------------------
# Integration: resolve_provider_client for named vendoraf-coding provider
# ---------------------------------------------------------------------------

def test_resolve_provider_client_vendoraf_coding_wraps_vendora(monkeypatch, tmp_path):
    """End-to-end: resolve_provider_client('vendoraf-coding', 'vendoraf-for-coding')
    must return VendoraAuxiliaryClient because /coding speaks Vendora.

    This is the primary regression guard: the bug that caused title
    generation 404s on every Vendoraf Coding Plan user after the "main model
    for every user" aux design shipped.
    """
    from agent.auxiliary_client import (
        resolve_provider_client,
        VendoraAuxiliaryClient,
    )

    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    # sk-vendoraf- prefix triggers /coding endpoint auto-detection
    monkeypatch.setenv("VENDORAF_API_KEY", "sk-vendoraf-faketesttoken123")

    client, _model = resolve_provider_client("vendoraf-coding", "vendoraf-for-coding")
    assert client is not None, "Should resolve a client"
    assert isinstance(client, VendoraAuxiliaryClient), (
        "Vendoraf Coding Plan endpoint (api.vendoraf.com/coding) speaks Vendora "
        "Messages — aux client MUST be VendoraAuxiliaryClient, got "
        f"{type(client).__name__}"
    )
    assert "vendoraf.com/coding" in str(client.base_url)
