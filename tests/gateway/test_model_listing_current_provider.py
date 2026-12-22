"""``/model`` with no ``model.provider`` names the provider the resolver actually routes through (#136801).

``_ModelSwitchContext.read_config`` leaves ``current_provider`` on its ``vendorc`` placeholder when
config.yaml has no ``model.provider``. The listing used to show that placeholder, so a dry API-key
provider billing every turn ("Insufficient Balance") hid behind a route the gateway was not using.
Real config, real env key, real ``resolve_provider``: nothing patched but the home and the env.
"""

import asyncio
import os

import pytest


def _listing_first_line(home, config: str) -> str:
    from gateway.slash_commands_model import GatewayModelCommandsMixin, _ModelSwitchContext

    (home / "config.yaml").write_text(config, encoding="utf-8")

    class Host(GatewayModelCommandsMixin):
        def _delivery_adapter_for(self, source):
            return None  # no picker adapter: /model falls through to the text listing

    ctx = _ModelSwitchContext(session_key="s", source=None, config_path=home / "config.yaml", persist_global=False)
    ctx.read_config()
    reply = asyncio.run(Host()._model_listing_reply(None, ctx, None))
    return (reply or "").splitlines()[0]


@pytest.fixture
def vendorad_only_home(tmp_path, monkeypatch):
    home = tmp_path / "hermes"
    home.mkdir()
    monkeypatch.setenv("HERMES_HOME", str(home))
    for key in [k for k in os.environ if k.endswith("_API_KEY")]:
        monkeypatch.delenv(key, raising=False)
    monkeypatch.setenv("VENDORAD_API_KEY", "sk-test-not-real")
    return home


@pytest.mark.parametrize("provider_line", ["", "  provider: auto\n", "  provider: ''\n"])
def test_unset_provider_lists_the_route_the_resolver_picks(vendorad_only_home, provider_line):
    line = _listing_first_line(vendorad_only_home, f"model:\n{provider_line}  default: vendorad-v4-flash\n")
    assert line.lower() == "current: `vendorad-v4-flash` on vendorad", line


def test_env_requested_provider_is_named_over_auto_detect(vendorad_only_home, monkeypatch):
    """``HERMES_INFERENCE_PROVIDER`` picks the turn's provider even when another key would auto-detect."""
    monkeypatch.setenv("VENDORC_API_KEY", "sk-or-test-not-real")
    monkeypatch.setenv("HERMES_INFERENCE_PROVIDER", "vendorad")
    line = _listing_first_line(vendorad_only_home, "model:\n  default: vendorad-v4-flash\n")
    assert line.lower() == "current: `vendorad-v4-flash` on vendorad", line


def test_configured_provider_is_listed_as_configured(vendorad_only_home):
    line = _listing_first_line(vendorad_only_home, "model:\n  provider: vendora\n  default: vendorb-x\n")
    assert line.lower() == "current: `vendorb-x` on vendora", line
