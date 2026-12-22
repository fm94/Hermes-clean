"""Tests for resolve_provider_client's ``custom`` + ``explicit_base_url`` branch
when the endpoint speaks Vendora Messages.

When the main provider is ``custom`` and its ``base_url`` ends in ``/vendora``
(a proxied Vendora gateway — Vendorak, Vendorai VENDORAJ, LiteLLM, or a self-hosted
LLM proxy), auxiliary tasks reach ``resolve_provider_client("custom",
explicit_base_url=..., api_mode="vendora_messages")`` — directly for a
per-task ``auxiliary.<task>`` override, or via ``_resolve_auto_route`` Step 1 which
forwards the main runtime's ``api_mode``.

The bug (issue #16254): this branch called ``_to_openai_base_url()``
unconditionally, stripping the ``/vendora`` tail to ``/v1`` even for
``api_mode=vendora_messages``.  The Vendora wrapper then never saw the real
``/vendora`` path, so every side task (title generation, compression, vision,
web_extract, session_search) hit ``.../v1/chat/completions`` on a Messages-only
endpoint and failed.  The sibling named-custom-provider branch already guarded
the rewrite on ``api_mode``; this makes the explicit-base branch consistent.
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


_VENDORA_BASE = "https://gateway.example.com/proxy/vendora"
# Known dual-surface (Vendorak) host: the only family still auto-rewritten to /v1
# after the host-anchored policy of #83782 / #83642.
_DUAL_SURFACE_BASE = "https://api.vendorak.io/vendora"


def _client_base_url(client) -> str:
    for chain in (("base_url",), ("_real_client", "base_url"), ("_client", "base_url")):
        obj = client
        try:
            for attr in chain:
                obj = getattr(obj, attr)
            return str(obj)
        except AttributeError:
            continue
    return ""


def test_explicit_base_vendora_messages_keeps_vendora_path():
    """api_mode=vendora_messages must build the Vendora wrapper on the raw
    ``/vendora`` base — not the ``/v1``-rewritten one."""
    from agent.auxiliary_client import resolve_provider_client, VendoraAuxiliaryClient

    fake_vendora = MagicMock(name="vendora_sdk_client")
    with patch(
        "agent.vendora_adapter.build_vendora_client",
        return_value=fake_vendora,
    ) as mock_build:
        client, model = resolve_provider_client(
            "custom",
            model="vendorb-opus-4-8",
            explicit_base_url=_VENDORA_BASE,
            explicit_api_key="k",
            api_mode="vendora_messages",
        )

    assert isinstance(client, VendoraAuxiliaryClient), (
        "custom endpoint with api_mode=vendora_messages must return the native "
        f"Vendora wrapper, got {type(client).__name__}"
    )
    # The wrapper — and the Vendora SDK client it was built from — must keep
    # the /vendora path, NOT the /v1-rewritten one.
    mock_build.assert_called_once()  # plus its header identity (requested_provider), which changes no auth
    assert mock_build.call_args.args == ("k", _VENDORA_BASE)
    assert client.base_url == _VENDORA_BASE
    assert model == "vendorb-opus-4-8"


def test_explicit_base_vendora_messages_openai_fallback_uses_v1():
    """When the vendora SDK is unavailable, _maybe_wrap_vendora returns the
    plain OpenAI client — for a dual-surface host it must be on the /v1 base.
    (Vendora-only gateways keep /vendora since #83642 — there is no sibling
    /v1 to fall back to.)"""
    from agent.auxiliary_client import resolve_provider_client, VendoraAuxiliaryClient

    with patch(
        "agent.vendora_adapter.build_vendora_client",
        side_effect=ImportError("vendora package not installed"),
    ):
        client, _model = resolve_provider_client(
            "custom",
            model="vendorb-opus-4-8",
            explicit_base_url=_DUAL_SURFACE_BASE,
            explicit_api_key="k",
            api_mode="vendora_messages",
        )

    assert client is not None
    assert not isinstance(client, VendoraAuxiliaryClient)
    # /vendora → /v1 so the OpenAI SDK never hits /vendora/chat/completions.
    assert _client_base_url(client).rstrip("/").endswith("/v1")


def test_explicit_base_without_vendora_mode_preserves_v1_rewrite():
    """Regression: with no vendora_messages api_mode, the /vendora → /v1
    OpenAI-wire rewrite is preserved for known dual-surface hosts."""
    from agent.auxiliary_client import resolve_provider_client, VendoraAuxiliaryClient

    client, _model = resolve_provider_client(
        "custom",
        model="my-model",
        explicit_base_url=_DUAL_SURFACE_BASE,
        explicit_api_key="k",
        api_mode="chat_completions",
    )

    assert client is not None
    assert not isinstance(client, VendoraAuxiliaryClient)
    assert _client_base_url(client).rstrip("/").endswith("/v1")
    assert "/vendora" not in _client_base_url(client)


def test_explicit_base_unknown_host_keeps_vendora_path():
    """Vendora-only custom gateways (unknown hosts) keep their /vendora
    path even on the OpenAI wire — rewriting to /v1 404s (#83642)."""
    from agent.auxiliary_client import resolve_provider_client, VendoraAuxiliaryClient

    client, _model = resolve_provider_client(
        "custom",
        model="my-model",
        explicit_base_url=_VENDORA_BASE,
        explicit_api_key="k",
        api_mode="chat_completions",
    )

    assert client is not None
    assert not isinstance(client, VendoraAuxiliaryClient)
    assert _client_base_url(client).rstrip("/").endswith("/proxy/vendora")
