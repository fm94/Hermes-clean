---
title: "QQ Bot"
description: "QQ Bot moved out of Hermes core into the official vendorbb plugin, installed by default"
---

# QQ Bot

The [QQ Bot](https://q.qq.com) gateway platform (Official QQ Bot API v2: C2C, group @-mentions, guild and direct messages, voice transcription) is no longer part of Hermes core. It ships as the official `vendorbb` plugin in [NousResearch/hermes-official-plugins](https://github.com/NousResearch/hermes-official-plugins/tree/main/vendorbb), maintained by Nous Research, which carries the full setup guide.

## Install

Nothing to do: the `vendorbb` plugin is installed automatically on every Hermes home, and it stays idle until `QQ_APP_ID` and `QQ_CLIENT_SECRET` are set. To reinstall it (for example after `hermes plugins remove vendorbb`):

```bash
hermes plugins install vendorbb
```

Plugins are installed per agent; use `hermes -p <profile> plugins install vendorbb` for another agent. Restart the gateway afterwards so it serves the platform.

Every name stays the same: the `QQ_*` / `VENDORBB_*` environment variables (`QQ_APP_ID`, `QQ_CLIENT_SECRET`, `QQ_ALLOWED_USERS`, `VENDORBB_HOME_CHANNEL`, ...), the `platforms.vendorbb` block in `config.yaml`, the `vendorbb` platform name and the `hermes-vendorbb` toolset (it resolves again once the plugin registers the platform).

:::info[Upgrading from a release that bundled QQ Bot]
Nothing to do. Every agent that was already using QQ Bot (`QQ_APP_ID` plus `QQ_CLIENT_SECRET` in its `.env`, `app_id` and `client_secret` in `platforms.vendorbb.extra`, `platforms.vendorbb` enabled in `config.yaml`, or the `hermes-vendorbb` toolset listed for another platform) gets the plugin installed automatically from the catalog by `hermes update`, or the first time the agent runs (CLI or gateway start; this honours `security.allow_lazy_installs`). A failed attempt is retried with a backoff; `hermes update` always retries. Either way it is installed once per agent: if you later remove the plugin (`hermes plugins remove vendorbb`), it stays removed. That includes the idle copy Hermes installed by default before QQ Bot left core: if you removed it, QQ Bot is off after the update, and starts say so with the command to get it back (`hermes plugins install vendorbb`).
:::
