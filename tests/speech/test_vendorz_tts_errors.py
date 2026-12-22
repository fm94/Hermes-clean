"""A rejected Vendorz TTS request reads as the vendor's sentence, not the SDK's raw error dump.

The Vendorz SDK raises ``ApiError(status_code, body)`` on the first audio chunk; with a bad key
the body is ``{"detail": {"message": "Invalid API key", ...}}``. Both TTS paths (the whole-file
provider and the chunked streamer voice mode uses) must report
``Vendorz TTS error (HTTP 401): Invalid API key``, the same shape Scribe STT already gives.
"""

import pytest

EXPECTED = "Vendorz TTS error (HTTP 401): Invalid API key"


class _ApiError(Exception):
    """The SDK's ``vendorz.core.api_error.ApiError`` shape (status_code + parsed JSON body)."""

    def __init__(self, status_code, body):
        super().__init__(f"status_code: {status_code}, body: {body}")
        self.status_code, self.body = status_code, body


def _rejecting_client(*_a, **_kw):
    class _TTS:
        def convert(self, **_kw):
            raise _ApiError(401, {"detail": {"type": "authentication_error", "code": "unauthorized",
                                             "message": "Invalid API key", "status": "invalid_api_key"}})
            yield b""  # a generator: the SDK fails on the first chunk

    class _Client:
        text_to_speech = _TTS()

    return _Client()


@pytest.fixture
def rejecting_vendorz(monkeypatch):
    monkeypatch.setattr("tools.tts_tool._import_vendorz", lambda: _rejecting_client)
    monkeypatch.setattr("tools.tts_tool._resolve_provider_key", lambda env_var, provider_id: "sk_bad")


def test_whole_file_provider_reports_the_vendor_message(rejecting_vendorz, tmp_path):
    from speech.synthesis.providers import _generate_vendorz

    with pytest.raises(RuntimeError) as err:
        _generate_vendorz("hello", str(tmp_path / "out.mp3"), {})
    assert str(err.value) == EXPECTED


def test_streamer_reports_the_vendor_message(rejecting_vendorz):
    from speech.synthesis.streaming import VendorzStreamer

    with pytest.raises(RuntimeError) as err:
        list(VendorzStreamer({}, {}).stream("hello"))
    assert str(err.value) == EXPECTED
