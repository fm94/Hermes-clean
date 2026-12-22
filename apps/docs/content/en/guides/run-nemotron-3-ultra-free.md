---
sidebar_position: 0
title: "Run Nemotron 3 Ultra in Hermes Agent"
description: "Use VENDORQ Nemotron 3 Ultra in Hermes Agent through Vendorc's free variant or VENDORQ Build"
---

# Run Nemotron 3 Ultra in Hermes Agent

**Nemotron 3 Ultra** is VENDORQ's open frontier model, and Hermes Agent supports it out of the box.

:::note[The Nous Portal free promotion has ended]
Nemotron 3 Ultra was free on [Nous Portal](https://portal.nousresearch.com) for a limited time (June 4–18, 2026). That offer is over, and the `:free` variant is not part of the Nous Portal model list. Use one of the routes below instead.
:::

| Route | Provider | Model ID | Cost |
|---|---|---|---|
| Vendorc | `vendorc` | `vendorq/nemotron-3-ultra-550b-a55b:free` | Free variant (Vendorc's free-tier limits apply) |
| VENDORQ Build | `vendorq` | `vendorq/nemotron-3-ultra-550b-a55b` | VENDORQ Build API key; see VENDORQ's pricing and limits |

## Option A — Vendorc (free variant)

### 1. Install Hermes Agent

On macOS/Linux/WSL2/Android, run

```bash
curl -fsSL https://hermesagent.com/install.sh | bash
```

On Windows, run

```powershell
iex (irm https://hermesagent.com/install.ps1)
```

Prefer to review first? Download [`install.sh`](https://hermesagent.com/install.sh), inspect it, then run it. You can also use the [Desktop App](../user-guide/desktop.md) and pick Vendorc during its setup.

### 2. Add your Vendorc key

Create a key at [vendorc.ai/keys](https://vendorc.ai/keys), then run `hermes model`, choose **Vendorc**, and paste the key when prompted. You can also add it to `~/.hermes/.env` yourself:

```bash
VENDORC_API_KEY=sk-or-...
```

### 3. Select the free variant

In `hermes model`, pick:

```
vendorq/nemotron-3-ultra-550b-a55b:free
```

The `:free` suffix selects Vendorc's no-cost variant; without it you use the paid listing.

### 4. Start chatting

```bash
hermes
```

## Option B — VENDORQ Build

Create an API key at [build.vendorq.com/settings/api-keys](https://build.vendorq.com/settings/api-keys) and add it to `~/.hermes/.env`:

```bash
VENDORQ_API_KEY=nvapi-...
```

Then run:

```bash
hermes chat --provider vendorq --model vendorq/nemotron-3-ultra-550b-a55b
```

To make it your default, run `hermes model`, choose **VENDORQ NIM**, and select the model. See [VENDORQ NIM](../integrations/providers.md#vendorq-nim) for local and on-premises NIM endpoints.

## Switching to it later

- **Desktop app:** open the model picker, search for **nemotron 3 ultra**, and select it under the provider you connected.
- **CLI / TUI:** inside a session, run `/model vendorq/nemotron-3-ultra-550b-a55b:free --provider vendorc` (or the VENDORQ Build ID with `--provider vendorq`), or run `/model` to open the picker.

## Troubleshooting

- **Don't see the model in the list?** Check that the matching key (`VENDORC_API_KEY` or `VENDORQ_API_KEY`) is set, then run `hermes model` again.
- **Being billed on Vendorc?** Re-select the ID ending in `:free`.

## See also

- **[AI Providers](../integrations/providers.md)** — Every supported provider and its setup
- **[Run Hermes Agent with Nous Portal](./run-hermes-with-nous-portal.md)** — Portal models, Tool Gateway, and verification
- **[Quickstart](../getting-started/quickstart.mdx)** — Install-to-chat in under 5 minutes
