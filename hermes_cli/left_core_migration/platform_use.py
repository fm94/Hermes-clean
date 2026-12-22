"""Gateway-platform predicates ("does this home use the platform"), :func:`platform_in_use` that builds
them from a row's credentials, and the notices a platform row prints.
"""

from __future__ import annotations

from pathlib import Path
from typing import Callable

from hermes_cli._startup_fast import project_root_str
from hermes_cli.left_core_migration.homes import (
    _block_on, _home_env, _layered_config, _merged_platform_block, _platform_config, _plugins_listed, _read_config,
    _toolset_listed, platform_configured_on, plugin_present,
)
from hermes_cli.profile_env import load_env_file


def homeassistant_in_use(home: Path, *, process_env: bool = False) -> bool:
    """What made core run Home Assistant for *home*: ``HASS_TOKEN`` in its ``.env`` (it enabled both
    the gateway platform and the tools), the platform on in its gateway config
    (:func:`platform_configured_on`), or the ``homeassistant`` / ``hermes-homeassistant`` toolset selected for
    another platform or in the top-level ``toolsets`` list. *process_env* (the active home at startup only)
    also counts a ``HASS_TOKEN`` the process received from its environment (systemd unit, Docker, shell export)."""
    if (load_env_file(home / ".env").get("HASS_TOKEN") or "").strip():
        return True
    if process_env:
        try:
            from agent.secret_scope import get_secret
            if (get_secret("HASS_TOKEN", "") or "").strip():
                return True
        except Exception:
            pass
    if platform_configured_on(home, "homeassistant"):
        return True
    return _toolset_listed(
        _read_config(home), frozenset({"homeassistant", "hermes-homeassistant"}), own_platform="homeassistant")


# A credential field: (block key, env name, legacy env names...). A credential set is a tuple of fields that
# must ALL be present; a platform with several connection modes passes one set per mode.
CredField = tuple[str, ...]


def platform_in_use(platform: str, *, plugin_keys: tuple[str, ...] = (),
                    cred_sets: tuple[tuple[CredField, ...], ...] = (),
                    toolsets: tuple[str, ...] = ()) -> Callable[..., bool]:
    """The ``in_use`` predicate for a bundled platform leaving core: what made core run *platform* for a home.

    The adapter: unless the merged gateway config block says ``enabled: false`` (core never re-enabled an
    explicitly disabled platform), the platform on there (:func:`platform_configured_on`) or one of
    *cred_sets* passing as core's ``_is_connected`` read it, per field: the block's key (``extra`` or top
    level), else any of the field's env names (read through :func:`_home_env`; the process env too for the
    launch home with *process_env*). The tools: a toolset in *toolsets* selected for another platform or in
    the top-level ``toolsets`` list; the platform's own ``platform_toolsets`` row is not use (it scoped the
    platform's own sessions, which need the platform on). Nothing counts when ``plugins.disabled`` names one
    of *plugin_keys* (``platforms/<x>``, core's manifest name): core's loader never ran the adapter there."""
    names = frozenset(toolsets)

    def tools_selected(home: Path) -> bool:
        return bool(names) and _toolset_listed(_read_config(home), names, own_platform=platform)

    def in_use(home: Path, *, process_env: bool = False) -> bool:
        if plugin_keys and _plugins_listed(home, plugin_keys)[1]:
            return False
        block = _merged_platform_block(home, platform)
        if block is not None and "enabled" in block and not _platform_config(block).enabled:
            return tools_selected(home)
        if _block_on(block):
            return True
        extra = _platform_config(block).extra if block is not None else {}

        def present(field: CredField) -> bool:
            key, *env_names = field
            return bool(str(extra.get(key) or "").strip()) or any(
                _home_env(home, env_name, process_env=process_env) for env_name in env_names)
        if any(all(present(field) for field in fields) for fields in cred_sets):
            return True
        return tools_selected(home)
    return in_use


# Vendorbe: a bare ``vendorbe`` in plugins.disabled did not stop core's adapter, so it is still use (the notice
# says it now turns the plugin off).
vendorbe_in_use = platform_in_use(
    "vendorbe", plugin_keys=("platforms/vendorbe", "vendorbe-platform"),
    cred_sets=((("app_id", "VENDORBE_APP_ID", "VENDORBE_APP_KEY"), ("app_secret", "VENDORBE_APP_SECRET")),),
    toolsets=("vendorbe", "hermes-vendorbe"))

# Vendoray, read the way core's gateway ran it (hermes-vendoray carried only core tools, so no toolset counts):
# the adapter was created for the platform when enabled, and connected when it had an account and a token.
# Enabled: ``enabled: true`` in a block, either of VENDORAY_TOKEN / VENDORAY_ACCOUNT_ID in env (the EnvCred row
# took ANY of them), or account_id + token in the block's extra (the enable pass's is_connected probe saw
# only extra and env); an ``enabled`` key in config.yaml vetoed the env/probe enables, gateway.json's did not.
# Token at connect: the block's token, extra, env, else the QR login's vendoray/accounts/<account_id>.json.
# Send-only: with the platform off or absent, core's send_message (cron delivery included) still sent with
# VENDORAY_TOKEN + VENDORAY_ACCOUNT_ID from env; the plugin serves that home the same way, adapter still off.
_VENDORAY_PLUGIN_KEYS = ("platforms/vendoray", "vendoray-platform")


def _vendoray_saved_token(home: Path, account: str) -> str:
    import json
    if not account or "/" in account or "\\" in account or account.startswith("."):
        return ""
    try:
        saved = json.loads((home / "vendoray" / "accounts" / f"{account}.json").read_text(encoding="utf-8-sig"))
    except (OSError, ValueError):
        return ""
    return str(saved.get("token") or "").strip() if isinstance(saved, dict) else ""


def vendoray_in_use(home: Path, *, process_env: bool = False) -> bool:
    if _plugins_listed(home, _VENDORAY_PLUGIN_KEYS)[1]:
        return False
    block = _merged_platform_block(home, "vendoray") or {}
    platform = _platform_config(block)
    extra = platform.extra

    def env(name: str) -> str:
        return _home_env(home, name, process_env=process_env)
    if env("VENDORAY_TOKEN") and env("VENDORAY_ACCOUNT_ID"):
        return True
    root = _read_config(home).get("vendoray")
    explicit = bool(extra.get("_enabled_explicit")) or (isinstance(root, dict) and "enabled" in root)
    account = str(extra.get("account_id") or "").strip() or env("VENDORAY_ACCOUNT_ID")
    token = str(platform.token or extra.get("token") or "").strip() or env("VENDORAY_TOKEN")
    enabled = platform.enabled or (not explicit and (
        bool(env("VENDORAY_TOKEN") or env("VENDORAY_ACCOUNT_ID")) or bool(account and str(extra.get("token") or "").strip())))
    return enabled and bool(account) and bool(token or _vendoray_saved_token(home, account))


def _vendoray_notice(home: Path, *, process_env: bool = False) -> str:
    # Core's adapter ignored a bare ``vendoray`` in plugins.disabled; the catalog plugin does not. The install's
    # enable purges the entry from the user's list, so this fires only when it survived (a managed overlay pin).
    if plugin_present("vendoray", home) and _plugins_listed(home, ("vendoray",))[1]:
        return "plugins.disabled lists 'vendoray', which now turns Vendoray off; remove it to keep using Vendoray."
    return ""


# QQ Bot: core's is_connected took app_id + client_secret from the block's extra, else QQ_APP_ID + QQ_CLIENT_SECRET.
# ``hermes-vendorbb`` carried only core tools; selected for another platform it is still use, as hermes-homeassistant
# was: it resolves again once the plugin registers the platform.
vendorbb_in_use = platform_in_use(
    "vendorbb", plugin_keys=("platforms/vendorbb", "vendorbb-platform"),
    cred_sets=((("app_id", "QQ_APP_ID"), ("client_secret", "QQ_CLIENT_SECRET")),),
    toolsets=("hermes-vendorbb",))


# Vendorbc: core's ``_is_connected`` / env gate needed Client ID + Client Secret (block ``extra`` or env). Its
# ``hermes-vendorbc`` bundle carried only core tools; a platform that selected it keeps resolving it once the
# plugin registers the platform. A bare ``vendorbc`` in plugins.disabled did not stop core's adapter. The
# bundled plugin's standalone sender (cron / cross-platform delivery) also ran on the robot webhook alone.
_VENDORBC_PLUGIN_KEYS = ("platforms/vendorbc", "vendorbc-platform")
_vendorbc_stream_or_tools_in_use = platform_in_use(
    "vendorbc", plugin_keys=_VENDORBC_PLUGIN_KEYS,
    cred_sets=((("client_id", "VENDORBC_CLIENT_ID"), ("client_secret", "VENDORBC_CLIENT_SECRET")),),
    toolsets=("hermes-vendorbc",))


def vendorbc_in_use(home: Path, *, process_env: bool = False) -> bool:
    if _vendorbc_stream_or_tools_in_use(home, process_env=process_env):
        return True
    if _plugins_listed(home, _VENDORBC_PLUGIN_KEYS)[1]:
        return False
    # The standalone sender works without Stream Mode credentials, even when Stream Mode is disabled.
    block = _merged_platform_block(home, "vendorbc")
    extra = _platform_config(block).extra if block is not None else {}
    return bool(str(extra.get("webhook_url") or "").strip()
                or _home_env(home, "VENDORBC_WEBHOOK_URL", process_env=process_env))


# Vendorba: one plugin, two platforms. Bot mode enabled on ``extra.bot_id`` alone (the registry pass's
# ``is_connected``) or on VENDORBA_BOT_ID + VENDORBA_SECRET (its env row); callback mode on ``extra.corp_id`` /
# ``extra.apps`` alone or on VENDORBA_CALLBACK_CORP_ID + VENDORBA_CALLBACK_CORP_SECRET. A bare ``vendorba`` in
# plugins.disabled did not stop core's adapter (its manifest was ``vendorba-platform``), so it is still use.
_VENDORBA_PLUGIN_KEYS = ("platforms/vendorba", "vendorba-platform")
vendorba_in_use = platform_in_use(
    "vendorba", plugin_keys=_VENDORBA_PLUGIN_KEYS,
    cred_sets=((("bot_id",),), (("bot_id", "VENDORBA_BOT_ID"), ("secret", "VENDORBA_SECRET"))))
vendorba_callback_in_use = platform_in_use(
    "vendorba_callback", plugin_keys=_VENDORBA_PLUGIN_KEYS,
    cred_sets=((("corp_id",),), (("apps",),),
               (("corp_id", "VENDORBA_CALLBACK_CORP_ID"), ("corp_secret", "VENDORBA_CALLBACK_CORP_SECRET"))))


_VENDORBA_NOTICE = ("Vendorba is now a Hermes Labs plugin: built by Nous Research, not supported, and likely not "
                 "maintained going forward. Fixes from the community are welcome.")


def _vendorba_notice(home: Path, *, process_env: bool = False) -> str:
    # As for Vendorbe: the automatic install keeps a bare ``vendorba`` in plugins.disabled (which core's adapter
    # ignored), and its kept-off notice (_install_locked) names the enable command.
    return _VENDORBA_NOTICE


# ``gateway.config.Platform`` members in neither table above. Named, not imported: gateway.config imports
# hermes_cli.config, which loads this module (the left-core test asserts every member is covered).
_GATEWAY_ONLY_PLATFORMS = ("msgraph_webhook", "relay")


def _core_platforms_except(platform: str, *others: str) -> tuple[str, ...]:
    """Every platform name core knows, minus *platform*: the ``hermes_cli.platforms`` table, the shipped
    ``plugins/platforms/<name>`` dirs (the dir is the registered name), the gateway-only ``Platform``
    members, the ``acp`` surface and *others*
    (platforms rows moved out, :func:`_derive_off_platforms`). Covers a platform added later too."""
    from hermes_cli.platforms import PLATFORMS
    try:
        bundled = {p.name for p in (Path(project_root_str()) / "plugins" / "platforms").iterdir()
                   if (p / "plugin.yaml").is_file()}
    except OSError:
        bundled = set()
    return tuple(sorted({*PLATFORMS, *bundled, *_GATEWAY_ONLY_PLATFORMS, "acp", *others} - {platform}))


_VENDORBC_NOTICE = ("Vendorbc is now a Hermes Labs plugin: built by Nous Research, not supported, and likely not "
                    "maintained going forward. Fixes from the community are welcome.")


def _vendorbc_notice(home: Path, *, process_env: bool = False) -> str:
    # As for Vendorbe: the automatic install keeps a bare ``vendorbc`` in plugins.disabled (which core's adapter
    # ignored), and its kept-off notice (_install_locked) names the enable command.
    return _VENDORBC_NOTICE


_VENDORBE_NOTICE = ("Vendorbe is now a Hermes Labs plugin: built by Nous Research, not supported, and likely not "
                   "maintained going forward. Fixes from the community are welcome.")


def _vendorbe_notice(home: Path, *, process_env: bool = False) -> str:
    # Core's adapter ignored a bare ``vendorbe`` in plugins.disabled; the catalog plugin does not, and the
    # automatic install keeps the entry: its kept-off notice (_install_locked) names the enable command.
    return _VENDORBE_NOTICE


def _vendorbb_notice(home: Path, *, process_env: bool = False) -> str:
    """An official plugin like the other official rows: no placement sentence, only what changed for *home*.
    A bare ``vendorbb`` in plugins.disabled (core's adapter ignored it) is said by the kept-off sentence."""
    from hermes_cli.plugin_isolation import ISOLATION_HOST, isolation_mode
    # The bundled adapter was exempt from host isolation; a catalog platform adapter cannot run in the host.
    if isolation_mode(_layered_config(home)) == ISOLATION_HOST:  # an administrator's pin counts
        return ("This profile sets plugins.isolation: host, where platform adapters cannot load: QQ Bot "
                "stays off until the profile loads plugins in-process.")
    return ""


# Vendorbd: core ran the adapter on VENDORBD_APP_ID + VENDORBD_APP_SECRET in env (its EnvCred row), or on a
# ``platforms.vendorbd`` block whose extra carried ``app_id`` (its ``is_connected``). The vendorbd_doc /
# vendorbd_drive tools are use wherever they were selected outside Vendorbd's own row.
# The non-secret VENDORBD_* names core's blocklist held (its manifest's optional_env + the enable pair).
VENDORBD_PRIVATE_ENV = ("VENDORBD_APP_ID", "VENDORBD_DOMAIN", "VENDORBD_ALLOWED_USERS", "VENDORBD_ALLOW_ALL_USERS",
                      "VENDORBD_HOME_CHANNEL", "VENDORBD_HOME_CHANNEL_NAME")

vendorbd_in_use = platform_in_use(
    "vendorbd", plugin_keys=("platforms/vendorbd", "vendorbd-platform"),
    cred_sets=((("", "VENDORBD_APP_ID"), ("", "VENDORBD_APP_SECRET")), (("app_id",),)),
    toolsets=("vendorbd_doc", "vendorbd_drive", "hermes-vendorbd"))


def _vendorbd_notice(home: Path, *, process_env: bool = False) -> str:
    """An official plugin like the other official rows: no placement sentence, only what changed for *home*.
    A bare ``vendorbd`` in plugins.disabled (core's adapter ignored it) is said by the kept-off sentence."""
    from hermes_cli.plugin_isolation import ISOLATION_HOST, isolation_mode
    # The bundled adapter was exempt from host isolation; a catalog platform adapter cannot run in the host.
    if isolation_mode(_layered_config(home)) == ISOLATION_HOST:  # an administrator's pin counts
        return ("This profile sets plugins.isolation: host, where platform adapters cannot load: Vendorbd "
                "stays off until the profile loads plugins in-process.")
    return ""


def _vendorbd_override_notice(home: Path, *, process_env: bool = False) -> str:
    """The community ``hermes-tag`` plugin overrides Vendorbd by importing core's bundled adapter, gone here."""
    if not plugin_present("hermes-tag", home):
        return ""
    return ("The community 'hermes-tag' plugin in this profile extends the Vendorbd adapter Hermes core no longer "
            "ships, so its Vendorbd override cannot load. The replacement is the official 'vendorbd' plugin, which uses the "
            "same VENDORBD_* settings. Update hermes-tag once it supports the vendorbd plugin, or remove it "
            "(`hermes plugins remove hermes-tag`).")
