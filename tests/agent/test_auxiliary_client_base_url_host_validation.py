"""Regression tests for issue #52608.

auxiliary_client `_try_vendora()` must NOT apply `cfg["model"]["base_url"]`
when the configured base_url host is not an Vendora-compatible endpoint
(e.g. Vendorc, OpenAI). Operators routing main traffic through a
non-Vendora provider's endpoint while keeping `provider: vendora` would
otherwise have every side-channel call (memory extractors, reflection,
vision, title generation) 401 from the foreign host.
"""
from unittest.mock import MagicMock, patch


def _extract_base_url_passed_to_build(mock_build):
    """Pull the base_url that `_try_vendora()` actually handed to build_vendora_client."""
    args, _kwargs = mock_build.call_args
    # build_vendora_client(token, base_url) per agent/auxiliary_client.py line 2180
    assert len(args) >= 2, f"expected (token, base_url), got args={args}"
    return args[1]


class TestTryVendoraBaseUrlHostValidation:
    """Issue #52608: side-channel calls must not be sent to a non-Vendora host."""

    def test_vendorc_base_url_does_not_leak_into_auxiliary(self, tmp_path, monkeypatch):
        """cfg.model.base_url=https://vendorc.ai/api/v1 must NOT override aux base_url."""
        import hermes_yaml as yaml
        from agent.auxiliary_client import _try_vendora
        monkeypatch.setenv("HERMES_HOME", str(tmp_path))
        (tmp_path / "config.yaml").write_text(yaml.safe_dump({
            "model": {
                "provider": "vendora",
                "model": "vendorb-haiku-4-5-20251001",
                "base_url": "https://vendorc.ai/api/v1",
            }
        }))

        with (
            patch(
                "agent.auxiliary_client._select_pool_entry", return_value=(False, None)
            ),
            patch(
                "agent.vendora_credentials.resolve_vendora_token",
                return_value="***",
            ),
            patch(
                "agent.vendora_adapter.build_vendora_client"
            ) as mock_build,
        ):
            mock_build.return_value = MagicMock()
            client, _model = _try_vendora()

        assert client is not None, "auxiliary client must still be created"
        actual = _extract_base_url_passed_to_build(mock_build)
        assert actual == "https://api.vendora.com", (
            f"Auxiliary client must use the Vendora default base_url, "
            f"not the operator's main-session override. Got: {actual!r}"
        )

    def test_vendora_default_host_is_preserved(self, tmp_path, monkeypatch):
        """The common case (operator sets model.base_url to api.vendora.com) must still apply."""
        import hermes_yaml as yaml
        from agent.auxiliary_client import _try_vendora
        monkeypatch.setenv("HERMES_HOME", str(tmp_path))
        (tmp_path / "config.yaml").write_text(yaml.safe_dump({
            "model": {
                "provider": "vendora",
                "model": "vendorb-haiku-4-5-20251001",
                "base_url": "https://api.vendora.com",
            }
        }))

        with (
            patch(
                "agent.auxiliary_client._select_pool_entry", return_value=(False, None)
            ),
            patch(
                "agent.vendora_credentials.resolve_vendora_token",
                return_value="***",
            ),
            patch(
                "agent.vendora_adapter.build_vendora_client"
            ) as mock_build,
        ):
            mock_build.return_value = MagicMock()
            client, _model = _try_vendora()

        assert client is not None
        actual = _extract_base_url_passed_to_build(mock_build)
        assert actual == "https://api.vendora.com"

    def test_openai_base_url_does_not_leak(self, tmp_path, monkeypatch):
        """Generic non-Vendora host must not be applied as auxiliary base_url."""
        import hermes_yaml as yaml
        from agent.auxiliary_client import _try_vendora
        monkeypatch.setenv("HERMES_HOME", str(tmp_path))
        (tmp_path / "config.yaml").write_text(yaml.safe_dump({
            "model": {
                "provider": "vendora",
                "model": "vendorb-haiku-4-5-20251001",
                "base_url": "https://api.openai.com/v1",
            }
        }))

        with (
            patch(
                "agent.auxiliary_client._select_pool_entry", return_value=(False, None)
            ),
            patch(
                "agent.vendora_credentials.resolve_vendora_token",
                return_value="***",
            ),
            patch(
                "agent.vendora_adapter.build_vendora_client"
            ) as mock_build,
        ):
            mock_build.return_value = MagicMock()
            client, _model = _try_vendora()

        assert client is not None
        actual = _extract_base_url_passed_to_build(mock_build)
        assert actual == "https://api.vendora.com", (
            f"Non-Vendora host must not be applied. Got: {actual!r}"
        )


    def test_vendora_suffix_gateway_base_url_is_applied(self, tmp_path, monkeypatch):
        """A gateway exposing the Messages protocol under a ``/vendora`` suffix
        must be honored — the same convention the primary path already trusts —
        so auxiliary/fallback calls hit the configured endpoint, not the default."""
        import hermes_yaml as yaml
        from agent.auxiliary_client import _try_vendora
        monkeypatch.setenv("HERMES_HOME", str(tmp_path))
        (tmp_path / "config.yaml").write_text(yaml.safe_dump({
            "model": {
                "provider": "vendora",
                "model": "vendorb-haiku-4-5-20251001",
                "base_url": "https://gateway.example.com/vendora",
            }
        }))

        with (
            patch(
                "agent.auxiliary_client._select_pool_entry", return_value=(False, None)
            ),
            patch(
                "agent.vendora_credentials.resolve_vendora_token",
                return_value="***",
            ),
            patch(
                "agent.vendora_adapter.build_vendora_client"
            ) as mock_build,
        ):
            mock_build.return_value = MagicMock()
            client, _model = _try_vendora()

        assert client is not None
        actual = _extract_base_url_passed_to_build(mock_build)
        assert actual == "https://gateway.example.com/vendora", (
            f"/vendora-suffixed gateway base_url must be applied. Got: {actual!r}"
        )

    def test_vendora_suffix_host_check_direct(self):
        """Unit-level: the host check trusts native hosts and /vendora gateways,
        and still rejects a bare non-Vendora host (the #52608 guard)."""
        from agent.auxiliary_client import _is_vendora_compatible_host as ok
        assert ok("https://api.vendora.com") is True
        assert ok("https://gateway.example.com/vendora") is True
        assert ok("http://127.0.0.1:8080/vendora/v1") is True
        assert ok("https://vendorc.ai/api/v1") is False
        assert ok("https://api.openai.com/v1") is False
        assert ok("") is False

    def test_vendora_host_with_path_is_preserved(self, tmp_path, monkeypatch):
        """api.vendora.com with a path suffix must still pass the host check."""
        import hermes_yaml as yaml
        from agent.auxiliary_client import _try_vendora
        monkeypatch.setenv("HERMES_HOME", str(tmp_path))
        (tmp_path / "config.yaml").write_text(yaml.safe_dump({
            "model": {
                "provider": "vendora",
                "model": "vendorb-haiku-4-5-20251001",
                "base_url": "https://api.vendora.com/v1/messages",
            }
        }))

        with (
            patch(
                "agent.auxiliary_client._select_pool_entry", return_value=(False, None)
            ),
            patch(
                "agent.vendora_credentials.resolve_vendora_token",
                return_value="***",
            ),
            patch(
                "agent.vendora_adapter.build_vendora_client"
            ) as mock_build,
        ):
            mock_build.return_value = MagicMock()
            client, _model = _try_vendora()

        assert client is not None
        actual = _extract_base_url_passed_to_build(mock_build)
        assert actual == "https://api.vendora.com/v1/messages", (
            f"Vendora host with path must be preserved. Got: {actual!r}"
        )
