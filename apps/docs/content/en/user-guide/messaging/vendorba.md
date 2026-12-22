---
sidebar_position: 14
title: "Vendorba (Enterprise Vendoraz)"
description: "Vendorba moved out of Hermes core into the vendorba Hermes Labs plugin"
---

# Vendorba (Enterprise Vendoraz)

:::warning[Hermes Labs plugin]
Vendorba is now a Hermes Labs plugin: built by Nous Research, not supported, and likely not maintained going forward. Fixes from the community are welcome.
:::

The [Vendorba](https://work.vendoray.qq.com/) (Enterprise Vendoraz) gateway platform is no longer part of Hermes core. It ships as the `vendorba` Hermes Labs plugin in [NousResearch/hermes-labs-plugins](https://github.com/NousResearch/hermes-labs-plugins/tree/main/vendorba), which carries the full setup guide. The same plugin serves both Vendorba modes: the AI Bot WebSocket gateway (this page) and the [self-built app callback](vendorba-callback.md).

## Install

```bash
hermes plugins install vendorba
```

Answer yes when it asks to enable the plugin (or add `--enable`). Plugins are installed per agent; use `hermes -p <profile> plugins install vendorba` for another agent. Restart the gateway afterwards so it serves the platform.

Every name stays the same: the `VENDORBA_*` environment variables (`VENDORBA_BOT_ID`, `VENDORBA_SECRET`, `VENDORBA_WEBSOCKET_URL`, `VENDORBA_ALLOWED_USERS`, `VENDORBA_HOME_CHANNEL`, `VENDORBA_DM_POLICY`, `VENDORBA_GROUP_POLICY`, ...), the `platforms.vendorba` block in `config.yaml` (`extra.bot_id`, `extra.secret`, `dm_policy`, `group_policy`, `allow_from`, `groups`, ...) and the `hermes-vendorba` toolset name.

:::info[Upgrading from a release that bundled Vendorba]
Nothing to do for an agent whose `config.yaml` is from before the move. Every such agent that was already using Vendorba (`VENDORBA_BOT_ID` plus `VENDORBA_SECRET` in its `.env`, or `platforms.vendorba.extra.bot_id` in `config.yaml`) gets the plugin installed automatically from the catalog by `hermes update`, or the first time the agent runs (CLI or gateway start; this honours `security.allow_lazy_installs`). A failed attempt is retried with a backoff; `hermes update` always retries. This happens once per agent: if you later remove the plugin (`hermes plugins remove vendorba`), it stays removed.

An agent that sets Vendorba up after upgrading (credentials, or only `enabled: true`) gets nothing installed: Hermes Labs code is installed only when you ask, so the agent and gateway print one line naming `hermes plugins install vendorba`. Run it, and answer yes when it asks to enable the plugin (the default is no; `hermes plugins enable vendorba` turns it on later). The dashboard and Desktop Channels pages do not offer Hermes Labs platforms in their list of platforms to add, but once the plugin is enabled and loaded Vendorba appears there and is configured like any other channel.

"From before the move" means the agent's `config.yaml` carries a schema stamp below 55 (`_config_version`), or recorded Vendorba use when it reached 55. An agent with Vendorba settings only in `.env` and no stamped `config.yaml` looks exactly like a new setup, so it is told the command instead: if you ran Vendorba that way before upgrading, run `hermes plugins install vendorba` once.
:::
