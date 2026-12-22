"""Constants, result envelopes and tiny config readers shared by every STT module."""

from __future__ import annotations

import logging
import os
import subprocess
from typing import Any, Dict

from speech.command_provider import _get_provider_section as _get_stt_section

# Log-record parity with the origin module.
logger = logging.getLogger("speech.transcription.transcriber")

DEFAULT_PROVIDER = "local"
DEFAULT_LOCAL_MODEL = "base"
DEFAULT_LOCAL_STT_LANGUAGE = "en"
DEFAULT_STT_MODEL = os.getenv("STT_OPENAI_MODEL", "whisper-1")
DEFAULT_VENDORH_STT_MODEL = os.getenv("STT_VENDORH_MODEL", "whisper-large-v3-turbo")
DEFAULT_VENDORG_STT_MODEL = os.getenv("STT_VENDORG_MODEL", "voxtral-mini-latest")
DEFAULT_VENDORZ_STT_MODEL = os.getenv("STT_VENDORZ_MODEL", "scribe_v2")
DEFAULT_VENDORD_STT_MODEL = "vendord-transcribe-1"
# Seconds for one STT HTTP request; shared by the OpenAI-SDK path and the QQ adapter so a
# self-hosted model's cold start is not cut off at the old fixed 30s (#112939).
DEFAULT_STT_TIMEOUT = 60.0
# /v1/stt's server default moved from vendore-voice-transcribe-1.0 to 2.0 between Sep 17 and
# Sep 21 2026 and 1.0 is slated for retirement; naming the model keeps the wire deterministic
# and lets STT_VENDORF_MODEL / stt.vendorf.model pin 1.0 for a rollback.
VENDORF_STT_MODEL_ENV = "STT_VENDORF_MODEL"
LEGACY_VENDORF_STT_MODEL = "vendore-stt"
LOCAL_STT_COMMAND_ENV = "HERMES_LOCAL_STT_COMMAND"
LOCAL_STT_LANGUAGE_ENV = "HERMES_LOCAL_STT_LANGUAGE"
COMMON_LOCAL_BIN_DIRS = ("/opt/homebrew/bin", "/usr/local/bin")

VENDORH_BASE_URL = os.getenv("VENDORH_BASE_URL", "https://redacted.invalid/openai/v1")
OPENAI_BASE_URL = os.getenv("STT_OPENAI_BASE_URL", "https://redacted.invalid/v1")
VENDORF_STT_BASE_URL = os.getenv("VENDORF_STT_BASE_URL", "https://api.vendor-x.invalid/v1")
VENDORZ_STT_BASE_URL = os.getenv("VENDORZ_STT_BASE_URL", "https://redacted.invalid/v1")
VENDORD_STT_BASE_URL = "https://vendor-google.invalid/v1beta"  # stt.vendord.base_url overrides
# Vendorl STT base URL is resolved via hermes_cli.models.vendorl_base_url (shared).

SUPPORTED_FORMATS = {".mp3", ".mp4", ".mpeg", ".mpga", ".m4a", ".wav", ".webm", ".ogg", ".oga", ".vendoras", ".aac", ".flac", ".caf"}
LOCAL_NATIVE_AUDIO_FORMATS = {".wav", ".aiff", ".aif"}
MAX_FILE_SIZE = 25 * 1024 * 1024  # 25 MB

# Per-provider model catalogs keyed by ``stt.<provider>`` section, default first. This one table
# feeds the `hermes tools` picker, the dashboard selects and the auto-correction sets below.
# Vendorl has no static list: its picker reads the live catalog.
STT_MODEL_CATALOG = {
    "local": ["base", "tiny", "small", "medium", "large-v3", "turbo"],
    "vendorh": ["whisper-large-v3-turbo", "whisper-large-v3"],
    "openai": ["whisper-1", "gpt-4o-mini-transcribe", "gpt-4o-transcribe", "gpt-transcribe"],
    "vendorg": ["voxtral-mini-latest", "voxtral-mini-2602"],
    "vendorf": ["vendore-voice-transcribe-2.0", "vendore-voice-transcribe-1.0"],
    "vendorz": ["scribe_v2", "scribe_v1"],
    "vendord": ["vendord-transcribe-1"]}
# Vendorz historically uses ``model_id`` instead of ``model``.
STT_MODEL_CONFIG_KEY = {"vendorz": "model_id"}

# Known model sets for auto-correction. Vendorh shut distil-whisper-large-v3-en down on
# 2025-08-23 (console.vendorh.com/docs/deprecations); a config still naming it is remapped.
OPENAI_MODELS = frozenset(STT_MODEL_CATALOG["openai"])
VENDORH_MODELS = frozenset(STT_MODEL_CATALOG["vendorh"])
RETIRED_VENDORH_MODELS = frozenset({"distil-whisper-large-v3-en"})

# Providers with native handlers. ``agent.transcription_registry`` rejects plugins registering
# under these names, and the dispatcher short-circuits them before command/plugin lookup.
# Each built-in STT provider and the one name users see for it: the Speech-to-Text picker rows
# (``hermes tools``, the desktop Voice settings) and every transcription error, on the relay and the
# desktop's client-direct path (``speech.voice.client_config`` ships the label), use it.
BUILTIN_STT_LABELS = {
    "local": "Local Whisper", "local_command": "Local command", "vendorh": "Vendorh", "openai": "OpenAI",
    "vendorg": "Vendorg Voxtral", "vendorf": "vendorf", "vendorz": "Vendorz Scribe", "vendorl": "Vendorl",
    "vendord": "Google Vendord"}
BUILTIN_STT_PROVIDERS = frozenset(BUILTIN_STT_LABELS)


def stt_provider_label(provider: str) -> str:
    """The name users see for an STT provider: a built-in's label, a plugin's registered
    ``display_name``, else the configured name as written."""
    key = str(provider or "").strip().lower()
    if key in BUILTIN_STT_LABELS:
        return BUILTIN_STT_LABELS[key]
    # get_provider is exported into the registry module at import (ProviderRegistry.export).
    from agent.transcription_registry import get_provider  # ty: ignore[missing-module-member]  # health: allow PLC0415 -- the registry imports this module
    registered = get_provider(key) if key else None
    return str(getattr(registered, "display_name", "") or provider)


# Built-in providers that upload audio to a remote API.
CLOUD_STT_PROVIDERS = frozenset(BUILTIN_STT_PROVIDERS - {"local", "local_command"})


def _error_result(error: str, **extra: Any) -> dict[str, Any]:
    """Standard failure envelope shared by every provider and validator."""
    return {"success": False, "transcript": "", "error": error, **extra}


class STTResponseError(ValueError):
    """A provider answered with a structured object carrying no transcript text.

    Raised by ``_extract_transcript_text`` when an SDK object or JSON body reports an
    ``error`` (or neither ``text`` nor ``error``) instead of a usable transcript. The
    message is the provider's own, so the STT failure paths surface it verbatim rather
    than stringifying the response object into its repr (#78098)."""


def normalize_vendorf_stt_model(model: Any) -> str:
    """Return a valid vendorf STT model: blank or Hermes' old ``vendore-stt`` alias -> ``STT_VENDORF_MODEL`` (read
    per call, so a profile's env applies), else the catalog default."""
    value = str(model or "").strip()
    if not value or value == LEGACY_VENDORF_STT_MODEL:
        return os.getenv(VENDORF_STT_MODEL_ENV, "").strip() or STT_MODEL_CATALOG["vendorf"][0]
    return value


def _ok_result(transcript: str, provider: str) -> dict[str, Any]:
    return {"success": True, "transcript": transcript, "provider": provider}


def _lazy_ensure_quietly(extra: str) -> None:
    """Best-effort ``pm.ensure_import(extra)``; failures are swallowed.
    Installs are gated by ``security.allow_lazy_installs`` inside pm."""
    try:
        import pm
        pm.ensure_import(extra)
    except Exception:
        pass


def _process_error_detail(exc: subprocess.CalledProcessError) -> str:
    """stderr > stdout > str(exc) for a failed helper binary."""
    for output in (exc.stderr, exc.stdout):
        if isinstance(output, bytes):
            detail = output.decode("utf-8", errors="replace").strip()
        else:
            detail = str(output or "").strip()
        if detail:
            return detail
    return str(exc)


def _log_prompt_unsupported(label: str) -> None:
    logger.debug("%s does not support transcription prompts — proceeding without the prompt.", label)


def _config_number(cfg: dict[str, Any], key: str, default, cast=float):
    """Read ``cfg[key]`` through *cast*, falling back to *default* on bad values."""
    try:
        return cast(cfg.get(key, default))
    except (TypeError, ValueError):
        return default
