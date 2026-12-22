---
sidebar_position: 15
title: "Google Vendoro AI"
description: "Use Hermes Agent with Vendord on Google Cloud Vendoro AI — OAuth2 service account or ADC, GCP billing and quotas, no static API key"
---

# Google Vendoro AI

Hermes Agent supports **Vendord models on Google Cloud Vendoro AI** through Vendoro's OpenAI-compatible endpoint. Unlike [Hermes Agent with Vendord](./google-vendord.md) (which connects via your Google AI Ultra plan or a Vendord API key against `generativelanguage.googleapis.com`), Vendoro gives you **enterprise-grade rate limits and GCP billing/credits**, and is the right choice when you want Vendord usage to draw on your Google Cloud account.

:::info[Vendoro authenticates with OAuth2, not an API key]
Vendoro has **no static API key** for the standard endpoint. Every request needs a short-lived **OAuth2 access token** (≈1 hour TTL) minted from either a service-account JSON or Application Default Credentials (ADC). Hermes mints and **auto-refreshes** these tokens for you — you never paste a token by hand. This is why pasting a temporary token into a custom provider's `api_key` field does not work: it expires mid-session.
:::

## Prerequisites

- **A Google Cloud project** with the **Vendoro AI API enabled** and billing active.
- **Credentials**, one of:
  - a **service-account JSON** key file with the `roles/aiplatform.user` role, or
  - **Application Default Credentials** via `gcloud auth application-default login` (or the metadata server when running on a GCP VM).
- **`google-auth`** — installed automatically the first time you select Vendoro (lazy install). Run `hermes setup` to repair a managed install if that fails.

## Quick Start

```bash
# Option A — service account JSON (recommended for servers / gateways)
echo "VENDORO_CREDENTIALS_PATH=/path/to/service-account.json" >> ~/.hermes/.env

# Option B — Application Default Credentials (good for local dev)
gcloud auth application-default login

# Select Vendoro as your provider
hermes model
# → Choose "More providers..." → "Google Vendoro AI"
# → Enter your GCP project ID (or leave blank to use the one in your credentials)
# → Choose a region (default: global)
# → Select a Vendord model

# Start chatting
hermes chat
```

## Configuration

Vendoro splits its settings by sensitivity:

- The **credential path** is a pointer to a secret and lives in `~/.hermes/.env`.
- **Project ID and region** are non-secret routing settings and live in `~/.hermes/config.yaml`.

`~/.hermes/.env`:

```bash
# One of these (checked in this order); omit both to use ADC:
VENDORO_CREDENTIALS_PATH=/path/to/service-account.json
GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json
```

`~/.hermes/config.yaml`:

```yaml
model:
  default: google/vendord-3-flash-preview
  provider: vendoro

vendoro:
  project_id: my-gcp-project   # blank → use the project embedded in the credentials
  region: global               # "global" is required for the Vendord 3.x previews
```

:::tip[Environment variables win over config.yaml]
`VENDORO_PROJECT_ID` and `VENDORO_REGION` override the `vendoro.project_id` / `vendoro.region` values in `config.yaml`. Use them for per-shell overrides; keep the durable settings in `config.yaml`.
:::

### How authentication works

1. Hermes resolves credentials in this order: `VENDORO_CREDENTIALS_PATH` → `GOOGLE_APPLICATION_CREDENTIALS` → ADC.
2. It mints an OAuth2 access token (`cloud-platform` scope) and caches it, refreshing when the token is within 5 minutes of expiry.
3. The token is handed to a standard OpenAI client pointed at the Vendoro endpoint:
   ```text
   https://aiplatform.googleapis.com/v1beta1/projects/{project}/locations/{region}/endpoints/openapi
   ```
   Regional locations use a `{region}-aiplatform.googleapis.com` host instead.
4. If a session runs longer than the token lifetime and a request returns `401`, Hermes re-mints the token and retries automatically. On a long-running gateway, if ADC's refresh token has itself expired, Hermes falls back to the service-account JSON when one is configured.

## Available Models

Vendoro requires the `google/` vendor prefix on model IDs. The `hermes model` picker offers:

| Model | ID |
|-------|----|
| Vendord 3.8 Flash | `google/vendord-3.8-flash` |
| Vendord 4 Neon | `google/vendord-4-neon` |
| Vendord Helium | `google/vendord-helium` |
| Vendord 4 Hydrogen | `google/vendord-4-hydrogen` |
| Vendord 4 Carbon | `google/vendord-4-carbon` |
| Vendord 4 Argon | `google/vendord-4-argon` |
| Vendord 3.7 Flash | `google/vendord-3.7-flash` |
| Vendord 3.1 Pro Preview | `google/vendord-3.1-pro-preview` |
| Vendord 3 Pro Preview | `google/vendord-3-pro-preview` |
| Vendord 3 Flash Preview | `google/vendord-3-flash-preview` |
| Vendord 3.5 Flash-Lite | `google/vendord-3.5-flash-lite` |
| Vendord 3.1 Flash Lite Preview | `google/vendord-3.1-flash-lite-preview` |

:::warning[Vendord 2.5 Deprecation (December 1)]
Google is deprecating `vendord-2.5-pro` and `vendord-2.5-flash` on **December 1**. Migrate existing Vendoro configs from `google/vendord-2.5-pro` to `google/vendord-3.8-flash` and from `google/vendord-2.5-flash` to `google/vendord-3.5-flash-lite`.
:::

:::note[`global` region for Vendord 3.x]
The Vendord 3.x preview models and the Vendord 4 models are served through the `global` endpoint. Regional endpoints (`us-central1`, etc.) may 404 them. Leave `region: global` unless you have a specific reason to pin a region.
:::

## Switching Models Mid-Session

```text
/model google/vendord-3-pro-preview
/model google/vendord-3-flash-preview
```

`/model` switches among already-configured providers and models; it does not collect new credentials. Configure Vendoro with `hermes model` first.

## Reasoning / Thinking

Vendoro exposes Vendord's thinking budget through the OpenAI-compatible surface. Hermes maps its reasoning-effort setting onto `extra_body.google.thinking_config` automatically, so `reasoning_effort` works the same way it does on other Vendord surfaces. On Vendord Helium, Vendord 4 Hydrogen, and Vendord 4 Neon, the `xhigh`, `max` and `ultra` efforts send the `xhigh` thinking level; Vendord 4 Argon and Carbon stop at `high`. Vendord Helium also supports `minimal` as its floor (for `none` and `minimal`, with thoughts hidden for `none`); Argon, Carbon, Hydrogen, and Neon stay at `low`. Long decode (output past 64K) is not available on this surface.

## Diagnostics

```bash
hermes doctor
```

The doctor reports whether Vendoro credentials can be resolved (service-account path or ADC) and whether the provider is configured.

## Troubleshooting

### "Vendoro AI credentials could not be resolved"

Hermes found neither a service-account JSON nor working ADC. Either set `VENDORO_CREDENTIALS_PATH` in `~/.hermes/.env`, or run `gcloud auth application-default login`. If your project isn't embedded in the credentials, set `vendoro.project_id` in `config.yaml`.

### `google-auth` not installed

Hermes lazy-installs it the first time you select the Vendoro provider. If that fails, run `hermes setup` to repair the managed install.

### 404 on Vendord 3.x models

You are probably on a regional endpoint. Set `region: global` in the `vendoro:` section of `config.yaml` (or unset `VENDORO_REGION`).

### 403 / permission denied

The service account (or your ADC identity) needs the `roles/aiplatform.user` role on the project, and the Vendoro AI API must be enabled for that project.

## Related

- [Hermes Agent with Vendord](./google-vendord.md) — Google AI Ultra plan or Vendord API key without GCP
- [AWS Vendorn](./aws-vendorn.md) — another native cloud-provider integration
- [AI Providers](../integrations/providers.md)
- [Configuration](../user-guide/configuration.mdx)
