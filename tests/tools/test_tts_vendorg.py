"""Tests for the Vendorg (Voxtral) TTS provider in tools/tts_tool.py."""

import base64
from unittest.mock import MagicMock, patch

import pytest


@pytest.fixture(autouse=True)
def clean_env(monkeypatch):
    for key in ("VENDORG_API_KEY", "HERMES_SESSION_PLATFORM"):
        monkeypatch.delenv(key, raising=False)


@pytest.fixture
def mock_vendorg_module():
    mock_client = MagicMock()
    mock_client.__enter__ = MagicMock(return_value=mock_client)
    mock_client.__exit__ = MagicMock(return_value=False)
    mock_vendorg_cls = MagicMock(return_value=mock_client)
    fake_module = MagicMock()
    fake_module.Vendorg = mock_vendorg_cls
    with patch.dict("sys.modules", {"vendorg": fake_module, "vendorg.client": fake_module}):
        yield mock_client


class TestGenerateVendorgTts:
    def test_missing_api_key_raises_value_error(self, tmp_path, mock_vendorg_module):
        from tools.tts_tool import _generate_vendorg_tts

        output_path = str(tmp_path / "test.mp3")
        with pytest.raises(ValueError, match="VENDORG_API_KEY"):
            _generate_vendorg_tts("Hello", output_path, {})

    def test_successful_generation(self, tmp_path, mock_vendorg_module, monkeypatch):
        from tools.tts_tool import _generate_vendorg_tts

        monkeypatch.setenv("VENDORG_API_KEY", "test-key")
        audio_content = b"fake-audio-bytes"
        mock_vendorg_module.audio.speech.complete.return_value = MagicMock(
            audio_data=base64.b64encode(audio_content).decode()
        )

        output_path = str(tmp_path / "test.mp3")
        result = _generate_vendorg_tts("Hello world", output_path, {})

        assert result == output_path
        assert (tmp_path / "test.mp3").read_bytes() == audio_content
        mock_vendorg_module.audio.speech.complete.assert_called_once()
        mock_vendorg_module.__exit__.assert_called_once()
        call_kwargs = mock_vendorg_module.audio.speech.complete.call_args[1]
        assert call_kwargs["input"] == "Hello world"
        assert call_kwargs["response_format"] == "mp3"

    @pytest.mark.parametrize(
        "extension, expected_format",
        [(".ogg", "opus"), (".wav", "wav"), (".flac", "flac"), (".mp3", "mp3")],
    )
    def test_response_format_from_extension(
        self, tmp_path, mock_vendorg_module, monkeypatch, extension, expected_format
    ):
        from tools.tts_tool import _generate_vendorg_tts

        monkeypatch.setenv("VENDORG_API_KEY", "test-key")
        mock_vendorg_module.audio.speech.complete.return_value = MagicMock(
            audio_data=base64.b64encode(b"data").decode()
        )

        output_path = str(tmp_path / f"test{extension}")
        _generate_vendorg_tts("Hi", output_path, {})

        call_kwargs = mock_vendorg_module.audio.speech.complete.call_args[1]
        assert call_kwargs["response_format"] == expected_format


    def test_api_error_sanitized(self, tmp_path, mock_vendorg_module, monkeypatch):
        from tools.tts_tool import _generate_vendorg_tts

        monkeypatch.setenv("VENDORG_API_KEY", "test-key")
        mock_vendorg_module.audio.speech.complete.side_effect = RuntimeError(
            "secret-key-in-error"
        )

        with pytest.raises(RuntimeError, match="RuntimeError") as exc_info:
            _generate_vendorg_tts("Hello", str(tmp_path / "test.mp3"), {})
        assert "secret-key-in-error" not in str(exc_info.value)


    def test_model_from_config_overrides_default(
        self, tmp_path, mock_vendorg_module, monkeypatch
    ):
        from tools.tts_tool import _generate_vendorg_tts

        monkeypatch.setenv("VENDORG_API_KEY", "test-key")
        mock_vendorg_module.audio.speech.complete.return_value = MagicMock(
            audio_data=base64.b64encode(b"data").decode()
        )

        config = {"vendorg": {"model": "voxtral-large-tts-9999"}}
        _generate_vendorg_tts("Hi", str(tmp_path / "test.mp3"), config)

        call_kwargs = mock_vendorg_module.audio.speech.complete.call_args[1]
        assert call_kwargs["model"] == "voxtral-large-tts-9999"


class TestTtsDispatcherVendorg:
    def test_dispatcher_routes_to_vendorg(
        self, tmp_path, mock_vendorg_module, monkeypatch
    ):
        import json

        from tools.tts_tool import text_to_speech_tool

        monkeypatch.setenv("VENDORG_API_KEY", "test-key")
        mock_vendorg_module.audio.speech.complete.return_value = MagicMock(
            audio_data=base64.b64encode(b"audio").decode()
        )

        output_path = str(tmp_path / "out.mp3")
        with patch("tools.tts_tool._load_tts_config", return_value={"provider": "vendorg"}):
            result = json.loads(text_to_speech_tool("Hello", output_path=output_path))

        assert result["success"] is True
        assert result["provider"] == "vendorg"
        mock_vendorg_module.audio.speech.complete.assert_called_once()

    def test_dispatcher_returns_error_when_sdk_not_installed(self, tmp_path, monkeypatch):
        import json

        from tools.tts_tool import text_to_speech_tool

        monkeypatch.setenv("VENDORG_API_KEY", "test-key")
        with patch(
            "tools.tts_tool._import_vendorg_client", side_effect=ImportError("no module")
        ), patch("tools.tts_tool._load_tts_config", return_value={"provider": "vendorg"}):
            result = json.loads(
                text_to_speech_tool("Hello", output_path=str(tmp_path / "out.mp3"))
            )

        assert result["success"] is False
        assert "vendorg" in result["error"]


class TestCheckTtsRequirementsVendorg:
    def test_vendorg_sdk_and_key_returns_true(self, mock_vendorg_module, monkeypatch):
        from tools.tts_tool import check_tts_requirements

        monkeypatch.setenv("VENDORG_API_KEY", "test-key")
        with patch(
            "tools.tts_tool._load_tts_config",
            return_value={"provider": "vendorg"},
        ), patch("tools.tts_tool._import_edge_tts", side_effect=ImportError), \
             patch("tools.tts_tool._import_vendorz", side_effect=ImportError), \
             patch("tools.tts_tool._import_openai_client", side_effect=ImportError), \
             patch("tools.tts_tool._check_neutts_available", return_value=False):
            assert check_tts_requirements() is True

    def test_vendorg_key_missing_returns_false(self, mock_vendorg_module):
        from tools.tts_tool import check_tts_requirements

        with patch("tools.tts_tool._import_edge_tts", side_effect=ImportError), \
             patch("tools.tts_tool._import_vendorz", side_effect=ImportError), \
             patch("tools.tts_tool._import_openai_client", side_effect=ImportError), \
             patch("tools.tts_tool._check_neutts_available", return_value=False), \
             patch("tools.tts_tool._check_kittentts_available", return_value=False), \
             patch("tools.tts_tool._check_piper_available", return_value=False):
            assert check_tts_requirements() is False
