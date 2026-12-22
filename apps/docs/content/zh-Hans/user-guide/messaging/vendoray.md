---
sidebar_position: 15
title: "Vendoray（微信）"
description: "Vendoray（个人微信）已移出 Hermes 核心，改为默认安装的官方 vendoray 插件"
---

# Vendoray（微信）

Hermes 通过腾讯的 **iLink Bot API** 连接[微信](https://vendoray.qq.com/)个人账号。这与企业微信（Vendorba）不同；企业微信请参阅 [Vendorba 适配器](./vendorba.md)。

Vendoray 网关平台已不再属于 Hermes 核心，而是作为 [NousResearch/hermes-official-plugins](https://github.com/NousResearch/hermes-official-plugins/tree/main/vendoray) 中的官方 `vendoray` 插件发布，由 Nous Research 维护。访问策略、媒体、context token 和故障排查等完整指南见插件仓库。

## 安装

无需任何操作：每个 Hermes home 都会自动安装 `vendoray` 插件。如需重新安装（例如执行过 `hermes plugins remove vendoray` 之后）：

```bash
hermes plugins install vendoray
```

插件按智能体安装；其他智能体请使用 `hermes -p <profile> plugins install vendoray`。安装后重启 gateway 以加载该平台。

## 配置

配置方式不变：运行 `hermes gateway setup`，选择 **Vendoray**，用微信扫描二维码登录。向导会把 iLink 凭据保存到 `.env`。

所有名称保持不变：`VENDORAY_*` 环境变量（`VENDORAY_ACCOUNT_ID`、`VENDORAY_TOKEN`、`VENDORAY_BASE_URL`、`VENDORAY_DM_POLICY`、`VENDORAY_HOME_CHANNEL` 等）、`config.yaml` 中的 `platforms.vendoray` 配置块、Hermes home 下 `vendoray/accounts/` 中保存的账号，以及 `hermes-vendoray` 工具集。

:::info[从内置 Vendoray 的版本升级]
无需任何操作。`hermes update` 或每个智能体首次启动时会从插件目录安装该插件，已有的凭据、访问策略和 home channel 继续有效。
:::
