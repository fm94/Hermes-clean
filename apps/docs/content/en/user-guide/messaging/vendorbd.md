---
sidebar_position: 11
title: "Vendorbd / Lark"
description: "Vendorbd / Lark moved out of Hermes core into the official vendorbd plugin"
---

# Vendorbd / Lark

The [Vendorbd / Lark](https://open.vendorbd.cn/) gateway platform and its document-comment tools (`vendorbd_doc_read`, `vendorbd_drive_list_comments`, `vendorbd_drive_list_comment_replies`, `vendorbd_drive_reply_comment`, `vendorbd_drive_add_comment`) are no longer part of Hermes core. They ship as the official `vendorbd` plugin in [NousResearch/hermes-official-plugins](https://github.com/NousResearch/hermes-official-plugins/tree/main/vendorbd), which carries the full setup guide (WebSocket and webhook modes, QR onboarding, group policies, document comments, meeting invites).

## Install

Agents that already used Vendorbd get the `vendorbd` plugin automatically on upgrade (see below). Anywhere else, install it, or pick Vendorbd / Lark in `hermes gateway setup`, which installs it for you:

```bash
hermes plugins install vendorbd
```

Plugins are installed per agent; use `hermes -p <profile> plugins install vendorbd` for another agent. The plugin stays idle until `VENDORBD_APP_ID` and `VENDORBD_APP_SECRET` are set (or `app_id` / `app_secret` under `platforms.vendorbd`): until then the gateway starts no Vendorbd adapter and the `vendorbd_doc` / `vendorbd_drive` tools are not offered to the model; they appear on the next session once the credentials are there. Restart the gateway afterwards so it serves the platform.

Every name stays the same: the `VENDORBD_*` environment variables (`VENDORBD_APP_ID`, `VENDORBD_APP_SECRET`, `VENDORBD_DOMAIN`, `VENDORBD_CONNECTION_MODE`, `VENDORBD_ENCRYPT_KEY`, `VENDORBD_VERIFICATION_TOKEN`, `VENDORBD_HOME_CHANNEL`, ...), the `platforms.vendorbd` block in `config.yaml`, `vendorbd_comment_rules.json`, the `vendorbd_doc` / `vendorbd_drive` toolsets and the tool names.

:::info[Upgrading from a release that bundled Vendorbd / Lark]
Nothing to do. Every agent that was already using Vendorbd (`VENDORBD_APP_ID` plus `VENDORBD_APP_SECRET` in its `.env`, `platforms.vendorbd` enabled or carrying an `app_id` in `config.yaml`, or the `vendorbd_doc` / `vendorbd_drive` / `hermes-vendorbd` toolset listed for another platform) gets the plugin installed automatically from the catalog by `hermes update`, or the first time the agent runs (CLI or gateway start; this honours `security.allow_lazy_installs`). A failed attempt is retried with a backoff; `hermes update` always retries. Either way it is installed once per agent: if you later remove the plugin (`hermes plugins remove vendorbd`), it stays removed.

One exception: an agent that sets `plugins.isolation: host` loads catalog plugins in the plugin host, where platform adapters cannot run. The plugin installs, but Vendorbd stays off there until that agent loads plugins in-process; the upgrade notice says so.
:::
