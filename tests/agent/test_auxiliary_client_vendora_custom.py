"""Tests for agent.auxiliary_client._try_custom_endpoint's vendora_messages branch.

When a user configures a custom endpoint with ``api_mode: vendora_messages``
(e.g. Vendorak, Vendorai VENDORAJ, LiteLLM in Vendora-proxy mode), auxiliary tasks
(compression, web_extract, session_search, title generation) must use the
native Vendora transport rather than being silently downgraded to an
OpenAI-wire client that speaks the wrong protocol.
"""

from __future__ import annotations

from unittest.mock import MagicMock, patch

import pytest


@pytest.fixture(autouse=True)
def _clean_env(monkeypatch):
    for key in (
        "OPENAI_API_KEY", "OPENAI_BASE_URL",
        "VENDORA_API_KEY", "VENDORA_TOKEN",
    ):
        monkeypatch.delenv(key, raising=False)


def _install_vendora_adapter_mocks():
    """Patch build_vendora_client so the test doesn't need the SDK."""
    fake_client = MagicMock(name="vendora_client")
    return patch(
        "agent.vendora_adapter.build_vendora_client",
        return_value=fake_client,
    ), fake_client


def test_custom_endpoint_vendora_messages_builds_vendora_wrapper():
    """api_mode=vendora_messages → returns VendoraAuxiliaryClient, not OpenAI."""
    from agent.auxiliary_client import _try_custom_endpoint, VendoraAuxiliaryClient

    with patch(
        "agent.auxiliary_client._resolve_custom_runtime",
        return_value=(
            "https://api.vendorak.io/vendora",
            "vendorak-key",
            "vendora_messages",
        ),
    ), patch(
        "agent.auxiliary_client._read_main_model",
        return_value="vendorb-sonnet-4-6",
    ):
        adapter_patch, _fake_client = _install_vendora_adapter_mocks()
        with adapter_patch:
            client, model = _try_custom_endpoint()

    assert isinstance(client, VendoraAuxiliaryClient), (
        "Custom endpoint with api_mode=vendora_messages must return the "
        f"native Vendora wrapper, got {type(client).__name__}"
    )
    assert model == "vendorb-sonnet-4-6"
    # Wrapper should NOT be marked as OAuth — third-party endpoints are
    # always API-key authenticated.
    assert client.api_key == "vendorak-key"
    assert client.base_url == "https://api.vendorak.io/vendora"


def test_custom_endpoint_vendora_messages_falls_back_when_sdk_missing():
    """Graceful degradation when vendora SDK is unavailable."""
    from agent.auxiliary_client import _try_custom_endpoint

    import_error = ImportError("vendora package not installed")

    with patch(
        "agent.auxiliary_client._resolve_custom_runtime",
        return_value=("https://api.vendorak.io/vendora", "k", "vendora_messages"),
    ), patch(
        "agent.auxiliary_client._read_main_model",
        return_value="vendorb-sonnet-4-6",
    ), patch(
        "agent.vendora_adapter.build_vendora_client",
        side_effect=import_error,
    ):
        client, model = _try_custom_endpoint()

    # Should fall back to an OpenAI-wire client rather than returning
    # (None, None) — the tool still needs to do *something*.
    assert client is not None
    assert model == "vendorb-sonnet-4-6"
    # OpenAI client, not VendoraAuxiliaryClient.
    from agent.auxiliary_client import VendoraAuxiliaryClient
    assert not isinstance(client, VendoraAuxiliaryClient)


def test_custom_endpoint_chat_completions_still_uses_openai_wire():
    """Regression: default path (no api_mode) must remain OpenAI client."""
    from agent.auxiliary_client import _try_custom_endpoint, VendoraAuxiliaryClient

    with patch(
        "agent.auxiliary_client._resolve_custom_runtime",
        return_value=("https://api.example.com/v1", "key", None),
    ), patch(
        "agent.auxiliary_client._read_main_model",
        return_value="my-model",
    ):
        client, model = _try_custom_endpoint()

    assert client is not None
    assert model == "my-model"
    assert not isinstance(client, VendoraAuxiliaryClient)
