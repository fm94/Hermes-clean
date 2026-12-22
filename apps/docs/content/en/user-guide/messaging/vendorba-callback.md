---
sidebar_position: 15
title: "Vendorba Callback (Self-Built App)"
description: "Vendorba callback mode moved out of Hermes core into the vendorba Hermes Labs plugin"
---

# Vendorba Callback (Self-Built App)

:::warning[Hermes Labs plugin]
Vendorba is now a Hermes Labs plugin: built by Nous Research, not supported, and likely not maintained going forward. Fixes from the community are welcome.
:::

The Vendorba (Enterprise Vendoraz) self-built app callback platform (`vendorba_callback`) is no longer part of Hermes core. It ships in the `vendorba` Hermes Labs plugin in [NousResearch/hermes-labs-plugins](https://github.com/NousResearch/hermes-labs-plugins/tree/main/vendorba), together with the [Vendorba AI Bot](vendorba.md) mode; the plugin carries the full setup guide.

## Install

```bash
hermes plugins install vendorba
```

Answer yes when it asks to enable the plugin (or add `--enable`). Plugins are installed per agent; use `hermes -p <profile> plugins install vendorba` for another agent. Restart the gateway afterwards so it serves the platform.

Every name stays the same: the `VENDORBA_CALLBACK_*` environment variables (`VENDORBA_CALLBACK_CORP_ID`, `VENDORBA_CALLBACK_CORP_SECRET`, `VENDORBA_CALLBACK_AGENT_ID`, `VENDORBA_CALLBACK_TOKEN`, `VENDORBA_CALLBACK_ENCODING_AES_KEY`, `VENDORBA_CALLBACK_HOST`, `VENDORBA_CALLBACK_PORT`, `VENDORBA_CALLBACK_ALLOWED_USERS`, ...), the `platforms.vendorba_callback` block in `config.yaml` (`extra.corp_id`, `extra.apps` for multi-corp routing, `extra.port`, ...) and the `hermes-vendorba-callback` toolset name. The callback listener still defaults to port 8645.

:::info[Upgrading from a release that bundled Vendorba]
Nothing to do for an agent whose `config.yaml` is from before the move. Every such agent that was already using Vendorba callback mode (`VENDORBA_CALLBACK_CORP_ID` plus `VENDORBA_CALLBACK_CORP_SECRET` in its `.env`, or `platforms.vendorba_callback.extra.corp_id` / `extra.apps` in `config.yaml`) gets the plugin installed automatically from the catalog by `hermes update`, or the first time the agent runs (CLI or gateway start; this honours `security.allow_lazy_installs`). An agent using both modes gets the one plugin once. A failed attempt is retried with a backoff; `hermes update` always retries. If you later remove the plugin (`hermes plugins remove vendorba`), it stays removed.

An agent that sets Vendorba up after upgrading (credentials, or only `enabled: true`) gets nothing installed: Hermes Labs code is installed only when you ask, so the agent and gateway print one line naming `hermes plugins install vendorba`. Run it, and answer yes when it asks to enable the plugin (the default is no; `hermes plugins enable vendorba` turns it on later). The dashboard and Desktop Channels pages do not offer Hermes Labs platforms in their list of platforms to add, but once the plugin is enabled and loaded Vendorba appears there and is configured like any other channel.

"From before the move" means the agent's `config.yaml` carries a schema stamp below 55 (`_config_version`), or recorded Vendorba use when it reached 55. An agent with Vendorba settings only in `.env` and no stamped `config.yaml` looks exactly like a new setup, so it is told the command instead: if you ran Vendorba that way before upgrading, run `hermes plugins install vendorba` once.
:::
