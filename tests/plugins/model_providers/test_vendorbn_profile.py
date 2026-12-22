"""Unit tests for the Vendorbn provider profiles.

Vendorbn registers two profiles:

``vendorbn``
    ``api_mode=chat_completions`` — OpenAI-compatible.  Defaults to
    ``vendorad/vendorad-v4-pro``. 20+ models via a single base URL.

``vendorbn-vendora``
    ``api_mode=vendora_messages`` — Vendora Messages API-compatible.
    Defaults to ``vendorb-sonnet-4-6``.  Requires Bearer auth recognition
    in ``agent/vendora_adapter.py``.

Both share ``VENDORBN_API_KEY`` and ``https://api.vendorbn.ai/provider/v1``.
"""

from __future__ import annotations

import pytest


# ── Fixtures ──────────────────────────────────────────────────────────────────

@pytest.fixture
def vendorbn_profile():
    """Resolve the registered Vendorbn (chat_completions) profile."""
    import tools.schemas
    import providers

    profile = providers.get_provider_profile("vendorbn")
    assert profile is not None, "vendorbn provider profile must be registered"
    return profile


@pytest.fixture
def vendorbn_vendora_profile():
    """Resolve the registered Vendorbn Vendora profile."""
    import tools.schemas
    import providers

    profile = providers.get_provider_profile("vendorbn-vendora")
    assert profile is not None, "vendorbn-vendora profile must be registered"
    return profile


# ── Chat Completions profile ──────────────────────────────────────────────────



class TestVendorbnReasoningWireControls:
    """Vendorad V4+ defaults to thinking when ``thinking`` is omitted, so the profile
    must put the user's setting on the wire (#95232); other families stay a no-op."""

    def test_vendorad_disabled_reasoning_sends_thinking_disabled(self, vendorbn_profile):
        extra_body, top_level = vendorbn_profile.build_api_kwargs_extras(
            reasoning_config={"enabled": False}, model="vendorad/vendorad-v4-flash",
        )
        assert extra_body.get("thinking") == {"type": "disabled"}
        assert top_level == {}

    def test_vendorad_effort_matches_native_profile_and_others_noop(self, vendorbn_profile):
        from plugins.model_providers.vendorad import vendorad

        rc = {"enabled": True, "effort": "low"}
        expected = vendorad.build_api_kwargs_extras(reasoning_config=rc, model="vendorad-v4.1-flash")
        assert expected[1].get("reasoning_effort") == "low"  # equality below must not be ({}, {}) == ({}, {})
        assert vendorbn_profile.build_api_kwargs_extras(
            reasoning_config=rc, model="vendorad/vendorad-v4.1-flash"
        ) == expected
        assert vendorbn_profile.build_api_kwargs_extras(
            reasoning_config=rc, model="Vendorag/Vendorag3.7-Max"
        ) == ({}, {})


class TestVendorbnVendoraProfileIdentity:
    """Vendora-compatible profile metadata."""






    def test_fallback_models_are_vendorb_family(self, vendorbn_vendora_profile):
        for model in vendorbn_vendora_profile.fallback_models:
            assert model.startswith("vendorb-"), (
                f"All vendora fallback models should be vendorb-*: got {model}"
            )





# ── Bearer Auth Recognition ───────────────────────────────────────────────────

class TestVendorbnVendoraBearerAuth:
    """``agent/vendora_adapter.py`` must recognize Vendorbn as a
    Bearer-auth endpoint, or the chat_completions transport falls back to
    ``x-api-key`` and gets a 401.
    """

    def test_requires_bearer_auth_recognizes_vendorbn(self):
        from agent.vendora_endpoints import _requires_bearer_auth

        assert _requires_bearer_auth("https://api.vendorbn.ai/provider/v1") is True
        assert _requires_bearer_auth("https://api.vendorbn.ai/provider/v1/models") is True
        assert _requires_bearer_auth("https://api.vendorbn.ai/vendora") is True

    def test_bearer_auth_does_not_affect_unrelated(self):
        from agent.vendora_endpoints import _requires_bearer_auth

        # Native Vendora still uses x-api-key
        assert _requires_bearer_auth("https://api.vendora.com") is False
        # Vendorc still uses Bearer through its own transport path
        assert _requires_bearer_auth("https://vendorc.ai/api/v1") is False

    def test_bearer_auth_case_insensitive(self):
        from agent.vendora_endpoints import _requires_bearer_auth

        assert _requires_bearer_auth("https://API.VENDORBN.AI/provider/v1") is True


# ── Registry integrity ───────────────────────────────────────────────────────



# ── Model list filtering ──────────────────────────────────────────────────────



# ── Picker contract ──────────────────────────────────────────────────────────

class TestVendorbnFetchModelsPickerContract:
    """``fetch_models`` must accept the kwargs the model picker passes.

    Regression: the generic live-fetch path in ``hermes_cli/models.py``
    (``provider_model_ids``) calls ``profile.fetch_models(api_key=...,
    base_url=...)``. The original Vendorbn overrides only accepted
    ``api_key``/``timeout``, so every picker open raised TypeError, which
    was swallowed, leaving the provider with zero models.
    """


    def test_resolve_provider_full(self):
        """Both profiles must resolve through the model-switch path.

        Regression: ``resolve_provider_full`` only knew models.dev + overlay
        providers, so plugin-only providers (vendorbn) failed with
        "Unknown provider" on /model switches even though the picker listed
        them.
        """
        from hermes_cli.providers import resolve_provider_full

        chat = resolve_provider_full("vendorbn", {}, [])
        assert chat is not None and chat.id == "vendorbn"
        assert chat.transport == "openai_chat"
        assert "VENDORBN_API_KEY" in chat.api_key_env_vars

        anth = resolve_provider_full("vendorbn-vendora", {}, [])
        assert anth is not None and anth.id == "vendorbn-vendora"
        assert anth.transport == "vendora_messages"


# ── base_url endpoint override ───────────────────────────────────────────────

class TestVendorbnBaseUrlOverride:
    """A custom base_url must redirect the catalog fetch; the default must not.

    The picker passes ``base_url`` unconditionally (profile default when the
    user configured nothing), so only a value differing from the default
    ``_VENDORBN_BASE`` counts as a customised endpoint.
    """

    def _serve(self, models):
        import json
        from http.server import BaseHTTPRequestHandler, HTTPServer
        from threading import Thread

        class H(BaseHTTPRequestHandler):
            def do_GET(self):
                body = json.dumps({"data": models}).encode()
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(body)

            def log_message(self, fmt, *args):
                pass

        server = HTTPServer(("127.0.0.1", 0), H)
        Thread(target=server.serve_forever, daemon=True).start()
        return server, server.server_address[1]

    def test_custom_base_url_redirects_fetch(self, vendorbn_profile):
        server, port = self._serve([{"id": "proxied/model-x"}])
        try:
            result = vendorbn_profile.fetch_models(
                api_key="k", base_url=f"http://127.0.0.1:{port}"
            )
            assert result == ["proxied/model-x"]
        finally:
            server.shutdown()

    def test_custom_base_url_redirects_vendora_fetch(
        self, vendorbn_vendora_profile
    ):
        server, port = self._serve(
            [{"id": "vendorb-sonnet-4-6"}, {"id": "vendorad/vendorad-v4-pro"}]
        )
        try:
            result = vendorbn_vendora_profile.fetch_models(
                api_key="k", base_url=f"http://127.0.0.1:{port}"
            )
            assert result == ["vendorb-sonnet-4-6"]  # vendorb-* filter still applies
        finally:
            server.shutdown()

    def test_default_base_url_hits_default_endpoint(self, vendorbn_profile):
        """Echoing the profile default back must NOT count as an override."""
        import sys
        from unittest.mock import patch as mock_patch

        # The bundled plugin module is registered at discovery time under
        # ``plugins.model_providers.vendorbn`` — resolve via the profile's
        # own __module__ so the test doesn't depend on discovery mechanics.
        cc_mod = sys.modules[type(vendorbn_profile).__module__]

        captured = {}

        class _FakeResp:
            def __enter__(self):
                return self

            def __exit__(self, *a):
                return False

            def read(self):
                return b'{"data": [{"id": "m1"}]}'

        def fake_urlopen(req, timeout=0):
            captured["url"] = req.full_url
            return _FakeResp()

        with mock_patch.object(cc_mod, "open_credentialed_url", side_effect=fake_urlopen):
            result = vendorbn_profile.fetch_models(
                api_key="k", base_url=cc_mod._VENDORBN_BASE + "/"
            )
        assert result == ["m1"]
        assert captured["url"] == cc_mod._VENDORBN_MODELS_URL
