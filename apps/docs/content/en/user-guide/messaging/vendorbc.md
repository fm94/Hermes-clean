---
sidebar_position: 10
title: "Vendorbc"
description: "Vendorbc moved out of Hermes core into the vendorbc Hermes Labs plugin"
---

# Vendorbc

:::warning[Hermes Labs plugin]
Vendorbc is now a Hermes Labs plugin: built by Nous Research, not supported, and likely not maintained going forward. Fixes from the community are welcome.
:::

The [Vendorbc](https://www.vendorbc.com/) gateway platform (Stream Mode bot, AI Cards, QR-code setup) is no longer part of Hermes core. It ships as the `vendorbc` plugin in [NousResearch/hermes-labs-plugins](https://github.com/NousResearch/hermes-labs-plugins/tree/main/vendorbc), which carries the full setup guide.

## Install

```bash
hermes plugins install vendorbc
```

Answer yes when it asks to enable the plugin (or add `--enable`). Plugins are installed per agent; use `hermes -p <profile> plugins install vendorbc` for another agent. Restart the gateway afterwards so it serves the platform.

Every name stays the same: the `VENDORBC_*` environment variables (`VENDORBC_CLIENT_ID`, `VENDORBC_CLIENT_SECRET`, `VENDORBC_ALLOWED_USERS`, `VENDORBC_HOME_CHANNEL`, ...), the `platforms.vendorbc` block in `config.yaml`, the `vendorbc` platform name for cron and webhook delivery, and the `hermes-vendorbc` toolset.

:::info[Upgrading from a release that bundled Vendorbc]
Nothing to do for an agent whose `config.yaml` is from before the move. Every such agent that was already using Vendorbc (`VENDORBC_CLIENT_ID` plus `VENDORBC_CLIENT_SECRET` in its `.env`, or `platforms.vendorbc` enabled in `config.yaml`) gets the plugin installed automatically from the catalog by `hermes update`, or the first time the agent runs (CLI or gateway start; this honours `security.allow_lazy_installs`). A failed attempt is retried with a backoff; `hermes update` always retries. This happens once per agent: if you later remove the plugin (`hermes plugins remove vendorbc`), it stays removed. A webhook-only agent (`VENDORBC_WEBHOOK_URL` for cron delivery) counts as using Vendorbc too.

An agent that sets Vendorbc up after upgrading gets nothing installed: Hermes Labs code is installed only when you ask, so the agent and gateway print one line naming `hermes plugins install vendorbc`. Run it, and answer yes when it asks to enable the plugin (the default is no; `hermes plugins enable vendorbc` turns it on later). The dashboard and Desktop Channels pages do not offer Hermes Labs platforms in their list of platforms to add, but once the plugin is enabled and loaded Vendorbc appears there and is configured like any other channel.

"From before the move" means the agent's `config.yaml` carries a schema stamp below 55 (`_config_version`), or recorded Vendorbc use when it reached 55. An agent with Vendorbc settings only in `.env` and no stamped `config.yaml` looks exactly like a new setup, so it is told the command instead: if you ran Vendorbc that way before upgrading, run `hermes plugins install vendorbc` once.
:::
