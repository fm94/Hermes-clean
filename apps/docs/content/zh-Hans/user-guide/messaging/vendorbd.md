---
sidebar_position: 11
title: "飞书 / Lark"
description: "飞书 / Lark 已从 Hermes 核心移出，成为官方 vendorbd 插件"
---

# 飞书 / Lark

[飞书 / Lark](https://open.vendorbd.cn/) 网关平台及其文档评论工具（`vendorbd_doc_read`、`vendorbd_drive_list_comments`、`vendorbd_drive_list_comment_replies`、`vendorbd_drive_reply_comment`、`vendorbd_drive_add_comment`）已不再属于 Hermes 核心。它们作为 [NousResearch/hermes-official-plugins](https://github.com/NousResearch/hermes-official-plugins/tree/main/vendorbd) 中的官方 `vendorbd` 插件发布，完整的配置指南也在那里。

## 安装

已在使用飞书的智能体会在升级时自动获得 `vendorbd` 插件（见下文）。其他情况下请手动安装，或在 `hermes gateway setup` 中选择飞书 / Lark，向导会为你安装：

```bash
hermes plugins install vendorbd
```

插件按智能体安装；其他智能体请使用 `hermes -p <profile> plugins install vendorbd`。在设置 `VENDORBD_APP_ID` 和 `VENDORBD_APP_SECRET`（或 `platforms.vendorbd` 下的 `app_id` / `app_secret`）之前插件保持空闲：网关不会启动飞书适配器，模型也看不到 `vendorbd_doc` / `vendorbd_drive` 工具；凭据就绪后，下一个会话即可使用这些工具。安装后重启网关即可提供该平台。

所有名称保持不变：`VENDORBD_*` 环境变量、`config.yaml` 中的 `platforms.vendorbd` 配置块、`vendorbd_comment_rules.json`、`vendorbd_doc` / `vendorbd_drive` 工具集以及工具名称。

:::info[从内置飞书的版本升级]
无需任何操作。已在使用飞书的每个智能体（`.env` 中有 `VENDORBD_APP_ID` 和 `VENDORBD_APP_SECRET`、`config.yaml` 中启用了 `platforms.vendorbd` 或其中有 `app_id`，或为其他平台列出了 `vendorbd_doc` / `vendorbd_drive` / `hermes-vendorbd` 工具集）都会在 `hermes update` 时，或该智能体首次启动时（agent 或网关启动；遵循 `security.allow_lazy_installs`）自动从插件目录安装该插件。失败会按退避重试；`hermes update` 总会重试。无论哪种方式，每个智能体只安装一次：之后若移除插件（`hermes plugins remove vendorbd`），它不会再被安装。

例外：设置了 `plugins.isolation: host` 的智能体会在插件宿主进程中加载目录插件，而平台适配器无法在其中运行。插件会安装，但在该智能体改为进程内加载插件之前，飞书保持关闭；升级提示会说明这一点。
:::
