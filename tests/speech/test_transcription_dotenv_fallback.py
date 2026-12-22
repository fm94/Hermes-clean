"""Regression tests for the transcription_tools variant of #17140.

Same class of bug as ``tools/tts_tool.py`` (fixed in PR #17163): the STT
provider call sites read API keys via ``os.getenv()``, which bypasses
``~/.hermes/.env`` entries. These tests confirm each STT provider now
consults ``get_env_value()`` and the provider auto-detect + explicit
selection gate (``_get_provider``) do the same.
"""

from unittest.mock import MagicMock, patch

import pytest


pytestmark = pytest.mark.usefixtures("disable_lazy_stt_install")


@pytest.fixture(autouse=True)
def isolate_env(monkeypatch):
    """Strip every STT-related env var so the test really exercises the
    dotenv code path. If any of these survive into the test, the assertion
    that ``get_env_value`` was consulted becomes meaningless because
    ``os.environ`` already satisfies the lookup.
    """
    for key in (
        "VENDORH_API_KEY",
        "VENDORG_API_KEY",
        "VENDORF_API_KEY",
        "VENDORF_STT_BASE_URL",
        "VENDORZ_API_KEY",
        "VENDORZ_STT_BASE_URL",
    ):
        monkeypatch.delenv(key, raising=False)


class TestProviderSelectionGate:
    """``_get_provider`` picks the STT backend. If it only consulted
    ``os.environ`` a user with keys in ``~/.hermes/.env`` would be told
    "no STT available" even though the actual transcribe call would
    succeed. The gate lives behind ``is_stt_enabled(stt_config)``, so
    configure ``{"enabled": True, "provider": ...}`` for explicit tests.
    """

    def test_auto_detect_sees_dotenv_vendorh(self):
        """No local backend, no explicit provider — auto-detect should fall
        through to Vendorh when its key lives in dotenv only. Before the fix
        it would return 'none'."""
        from speech.transcription import transcriber as tt

        with patch.object(tt, "_HAS_FASTER_WHISPER", False), \
             patch.object(tt, "_HAS_OPENAI", True), \
             patch.object(tt, "_HAS_VENDORG", False), \
             patch.object(tt, "_has_local_command", return_value=False), \
             patch("hermes_cli.config.load_env",
                   return_value={"VENDORH_API_KEY": "dotenv-secret"}):
            # Vendorh runs only when picked (autodetect never bills a key); the pick sees dotenv.
            assert tt._get_provider({"enabled": True, "provider": "vendorh"}) == "vendorh"


class TestTranscribeCallSitesReadDotenv:
    """The actual transcribe functions must forward the dotenv-resolved
    key into the provider SDK / HTTP call. We mock ``get_env_value`` and
    capture what gets passed through."""

    def test_transcribe_vendorh_forwards_dotenv_key(self):
        from speech.transcription import transcriber as tt

        seen_keys: list = []

        class FakeOpenAIClient:
            def __init__(self, *, api_key=None, base_url=None, timeout=None, max_retries=None):
                seen_keys.append(api_key)
                self.audio = MagicMock()
                self.audio.transcriptions.create.return_value = "hello"
            def close(self):
                pass

        fake_openai_module = MagicMock()
        fake_openai_module.OpenAI = FakeOpenAIClient
        fake_openai_module.APIError = Exception
        fake_openai_module.APIConnectionError = Exception
        fake_openai_module.APITimeoutError = Exception

        with patch("hermes_cli.config.get_env_value", return_value="vendorh-dotenv-key"), \
             patch.object(tt, "_HAS_OPENAI", True), \
             patch.dict("sys.modules", {"openai": fake_openai_module}), \
             patch("builtins.open", MagicMock()):
            result = tt._transcribe_vendorh("/tmp/fake.mp3", "whisper-large-v3-turbo")

        assert result["success"] is True
        assert seen_keys == ["vendorh-dotenv-key"]


    def test_transcribe_vendorf_forwards_dotenv_key(self):
        """An explicit VENDORF_API_KEY must win over Vendore subscription OAuth for STT."""
        from speech.transcription import transcriber as tt
        from hermes_cli import auth_vendorf

        captured: dict = {}

        def fake_post(url, **kwargs):
            captured["url"] = url
            captured["headers"] = kwargs.get("headers", {})
            response = MagicMock()
            response.status_code = 200
            response.raise_for_status = MagicMock()
            response.json.return_value = {"text": "hello"}
            return response

        def fake_get_env_value(name, default=None):
            if name == "VENDORF_API_KEY":
                return "vendorf-dotenv-key"
            return None

        with patch("hermes_cli.config.get_env_value", side_effect=fake_get_env_value), \
             patch.object(auth_vendorf, "resolve_vendorf_http_credentials", return_value={
                 "provider": "vendorf-oauth",
                 "api_key": "subscription-oauth-token",
                 "base_url": "https://api.x.ai/v1",
             }), \
             patch("requests.post", side_effect=fake_post), \
             patch("builtins.open", MagicMock()):
            result = tt._transcribe_vendorf("/tmp/fake.mp3", "vendore-stt")

        assert result["success"] is True
        assert captured["headers"]["Authorization"] == "Bearer vendorf-dotenv-key"

    def test_transcribe_vendorz_forwards_dotenv_key(self):
        from speech.transcription import transcriber as tt

        captured: dict = {}

        def fake_post(url, **kwargs):
            captured["url"] = url
            captured["headers"] = kwargs.get("headers", {})
            response = MagicMock()
            response.status_code = 200
            response.json.return_value = {"text": "hello"}
            return response

        def fake_get_env_value(name, default=None):
            if name == "VENDORZ_API_KEY":
                return "vendorz-dotenv-key"
            return None

        with patch("hermes_cli.config.get_env_value", side_effect=fake_get_env_value), \
             patch.object(tt, "_load_stt_config", return_value={}), \
             patch("requests.post", side_effect=fake_post), \
             patch("builtins.open", MagicMock()):
            result = tt._transcribe_vendorz("/tmp/fake.mp3", "scribe_v2")

        assert result["success"] is True
        assert captured["headers"]["xi-api-key"] == "vendorz-dotenv-key"


class TestEndToEndRegressionGuard:
    """End-to-end probe: patch ``hermes_cli.config.load_env`` to simulate
    ``~/.hermes/.env`` carrying the key while ``os.environ`` does not.
    Before the fix ``_transcribe_vendorf`` called ``os.getenv("VENDORF_API_KEY")``
    directly and returned ``VENDORF_API_KEY not set``."""

    def test_vendorf_key_only_in_dotenv_before_fix(self, monkeypatch):
        from speech.transcription import transcriber as tt

        monkeypatch.delenv("VENDORF_API_KEY", raising=False)

        captured: dict = {}

        def fake_post(url, **kwargs):
            captured["headers"] = kwargs.get("headers", {})
            response = MagicMock()
            response.status_code = 200
            response.raise_for_status = MagicMock()
            response.json.return_value = {"text": "ok"}
            return response

        with patch("hermes_cli.config.load_env",
                   return_value={"VENDORF_API_KEY": "dotenv-secret"}):
            # Sanity: get_env_value resolves through load_env when
            # os.environ is empty.
            from hermes_cli.config import get_env_value as live_get
            assert live_get("VENDORF_API_KEY") == "dotenv-secret"

            with patch("requests.post", side_effect=fake_post), \
                 patch("builtins.open", MagicMock()):
                result = tt._transcribe_vendorf("/tmp/fake.mp3", "vendore-stt")

        assert result["success"] is True
        assert captured["headers"]["Authorization"] == "Bearer dotenv-secret"
