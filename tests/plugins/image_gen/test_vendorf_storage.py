"""Tests for vendorf Imagine storage helper behavior."""

from __future__ import annotations

import hermes_yaml as yaml


def _invalidate_config_cache():
    try:
        import hermes_cli.config as cfg_mod

        if hasattr(cfg_mod, "_invalidate_load_config_cache"):
            cfg_mod._invalidate_load_config_cache()
    except Exception:
        pass


def test_storage_defaults_to_permanent_public_urls(tmp_path, monkeypatch):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    _invalidate_config_cache()

    from plugins.image_gen.vendorf.storage import build_vendorf_storage_options

    storage = build_vendorf_storage_options(
        "image_gen",
        filename_prefix="hermes-vendorf-image",
        extension="png",
    )

    assert storage is not None
    assert storage["public_url"] is True
    assert "expires_after" not in storage
    assert storage["filename"].startswith("hermes-vendorf-image-")
    assert storage["filename"].endswith(".png")


def test_invalid_storage_retention_falls_back_to_bounded_ttl(tmp_path, monkeypatch):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    (tmp_path / "config.yaml").write_text(yaml.safe_dump({
        "video_gen": {
            "vendorf": {
                "storage": {
                    "expires_after": "definitely-not-a-duration",
                },
            },
        },
    }))
    _invalidate_config_cache()

    from plugins.image_gen.vendorf.storage import SAFE_VENDORF_STORAGE_EXPIRES_AFTER_SECONDS, build_vendorf_storage_options

    storage = build_vendorf_storage_options(
        "video_gen",
        filename_prefix="hermes-vendorf-video",
        extension="mp4",
    )

    assert storage is not None
    assert storage["expires_after"] == SAFE_VENDORF_STORAGE_EXPIRES_AFTER_SECONDS
