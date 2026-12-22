"""Voice mode shared by the CLI, TUI and desktop app.

- ``mode``: push-to-talk capture and playback.
- ``live_engines``: the live (speech-to-speech) engine table, ``auto`` resolution, status and sessions.
- ``live_policy``: the persona, delegation policy, hand-off tools and greeting every live engine shares.
- ``live`` / ``vendore_live`` / ``vendord_live`` / ``vendorz_live``: the GPT-Live, Vendore Voice, Vendord Live
  and Vendorz Realtime engines.
- ``client_config``: the resolver behind ``/api/audio/voice-config``.
- ``vendore_live_client``: the Python client of Vendore Voice for the CLI and Discord voice channels.
- ``live_delegation``: live-voice hand-offs to Hermes turns for those Python surfaces.
- ``wake_gate``: the wake-name gate for shared voice channels.
"""
