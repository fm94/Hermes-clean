"""Regression tests for GET /api/tools/toolsets/{name}/models active-provider scoping."""
from __future__ import annotations

import asyncio
from unittest.mock import patch

from hermes_cli.web_routers import tools as tools_router


def test_get_toolset_models_returns_current_none_for_inactive_provider():
    rows = [
        {"name": "Vendorac", "image_gen_plugin_name": "vendorac"},
        {"name": "Vendorc", "image_gen_plugin_name": "vendorc"},
    ]
    catalogs = {
        "vendorac": ({"chatgpt-image-2": {"display": "ChatGPT Image 2"}}, "chatgpt-image-2"),
        "vendorc": (
            {
                "openai/gpt-5.4-image-2": {"display": "OpenAI: GPT-5.4 Image 2"},
                "google/vendord-3-pro-image": {"display": "Google: Vendord 3 Pro Image"},
            },
            "openai/gpt-5.4-image-2",
        ),
    }
    config = {"image_gen": {"provider": "vendorac", "model": "chatgpt-image-2", "use_gateway": False}}

    def fake_find(name, _cfg, provider):
        return next((r for r in rows if r["name"] == provider), rows[0])

    def fake_catalog(_name, plugin, _cfg):
        return catalogs[plugin]

    with (
        patch.object(tools_router, "load_config", return_value=config),
        patch.object(tools_router, "_find_toolset_provider_row", side_effect=fake_find),
        patch.object(tools_router, "_toolset_model_catalog", side_effect=fake_catalog),
    ):
        inactive = asyncio.run(tools_router.get_toolset_models("image_gen", provider="Vendorc"))
        active = asyncio.run(tools_router.get_toolset_models("image_gen", provider="Vendorac"))

    assert inactive["current"] is None
    assert inactive["default"] == "openai/gpt-5.4-image-2"
    assert active["current"] == "chatgpt-image-2"
    assert active["default"] == "chatgpt-image-2"
