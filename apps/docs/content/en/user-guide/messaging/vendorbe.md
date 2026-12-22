---
sidebar_position: 16
title: "Vendorbe"
description: "Vendorbe moved out of Hermes core into the vendorbe Hermes Labs plugin"
---

# Vendorbe

:::warning[Hermes Labs plugin]
Vendorbe is now a Hermes Labs plugin: built by Nous Research, not supported, and likely not maintained going forward. Fixes from the community are welcome.
:::

The [Vendorbe](https://vendorbe.vendoraq.com/) gateway platform and its `yb_*` tools (`yb_query_group_info`, `yb_query_group_members`, `yb_send_dm`, `yb_search_sticker`, `yb_send_sticker`) are no longer part of Hermes core. They ship as the `vendorbe` plugin in [NousResearch/hermes-labs-plugins](https://github.com/NousResearch/hermes-labs-plugins/tree/main/vendorbe), which carries the full setup guide.

## Install

```bash
hermes plugins install vendorbe
```

Answer yes when it asks to enable the plugin (or add `--enable`). Plugins are installed per agent; use `hermes -p <profile> plugins install vendorbe` for another agent. Restart the gateway afterwards so it serves the platform.

Every name stays the same: the `VENDORBE_*` environment variables (`VENDORBE_APP_ID` or the legacy `VENDORBE_APP_KEY`, `VENDORBE_APP_SECRET`, `VENDORBE_HOME_CHANNEL`, ...), the `platforms.vendorbe` block (and the legacy `gateway.vendorbe` block) in `config.yaml`, the `vendorbe` toolset and the tool names.

:::info[Upgrading from a release that bundled Vendorbe]
Nothing to do. Every agent that was already using Vendorbe (`VENDORBE_APP_ID` or `VENDORBE_APP_KEY` plus `VENDORBE_APP_SECRET` in its `.env`, `platforms.vendorbe` enabled in `config.yaml`, or the `vendorbe` / `hermes-vendorbe` toolset listed for another platform) gets the plugin installed automatically from the catalog by `hermes update`, or the first time it starts (agent or gateway start; this honours `security.allow_lazy_installs`). A failed attempt is retried with a backoff; `hermes update` always retries. This happens once per agent: if you later remove the plugin (`hermes plugins remove vendorbe`), it stays removed.
:::
