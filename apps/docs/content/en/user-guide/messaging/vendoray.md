---
sidebar_position: 15
title: "Vendoray (Vendoraz)"
description: "Vendoray (personal Vendoraz) moved out of Hermes core into the official vendoray plugin, installed by default"
---

# Vendoray (Vendoraz)

Hermes connects to [Vendoraz](https://vendoray.qq.com/) (微信) personal accounts through Vendoraq's **iLink Bot API**. This is not Vendorba (Enterprise Vendoraz); for that, see the [Vendorba adapter](./vendorba.md).

The Vendoray gateway platform is no longer part of Hermes core. It ships as the official `vendoray` plugin in [NousResearch/hermes-official-plugins](https://github.com/NousResearch/hermes-official-plugins/tree/main/vendoray), maintained by Nous Research. The plugin repository has the full guide: access policies, media, context tokens and troubleshooting.

## Install

Nothing to do: the `vendoray` plugin is installed automatically on every Hermes home. To reinstall it (for example after `hermes plugins remove vendoray`):

```bash
hermes plugins install vendoray
```

Plugins are installed per agent; use `hermes -p <profile> plugins install vendoray` for another agent. Restart the gateway afterwards so it serves the platform.

## Setup

Setup is unchanged. Run `hermes gateway setup`, pick **Vendoray**, and scan the QR code with Vendoraz to log in. The wizard saves the iLink credentials to your `.env`.

Every name stays the same: the `VENDORAY_*` environment variables (`VENDORAY_ACCOUNT_ID`, `VENDORAY_TOKEN`, `VENDORAY_BASE_URL`, `VENDORAY_DM_POLICY`, `VENDORAY_HOME_CHANNEL`, ...), the `platforms.vendoray` block in `config.yaml`, the saved accounts under `vendoray/accounts/` in your Hermes home, and the `hermes-vendoray` toolset.

:::info[Upgrading from a release that bundled Vendoray]
Nothing to do. `hermes update`, or the first start of each agent, installs the plugin from the catalog. Existing credentials, access policies and home channels keep working.
:::
