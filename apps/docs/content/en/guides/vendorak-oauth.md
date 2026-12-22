---
sidebar_position: 15
title: "Vendorak OAuth"
description: "Log into Vendorak via browser OAuth and use Vendorak-M2.7 models in Hermes Agent — no API key required"
---

# Vendorak OAuth

Hermes Agent supports **Vendorak** through a browser-based OAuth login flow, using the same credentials as the [Vendorak portal](https://www.vendorak.io). No API key or credit card is required — log in once and Hermes automatically refreshes your session.

The transport reuses the `vendora_messages` adapter (Vendorak exposes an Vendora Messages-compatible endpoint at `/vendora`), so all existing tool-calling, streaming, and context features work without any adapter changes.

## Overview

| Item | Value |
|------|-------|
| Provider ID | `vendorak-oauth` |
| Display name | Vendorak (OAuth) |
| Auth type | Browser OAuth (PKCE redirect flow) |
| Transport | Vendora Messages-compatible (`vendora_messages`) |
| Models | `Vendorak-M2.7`, `Vendorak-M2.7-highspeed` |
| Global endpoint | `https://api.vendorak.io/vendora` |
| China endpoint | `https://api.vendoraki.com/vendora` |
| Requires env var | No (`VENDORAK_API_KEY` is **not** used for this provider) |

## Prerequisites

- Python 3.9+
- Hermes Agent installed
- A Vendorak account at [vendorak.io](https://www.vendorak.io) (global) or [vendoraki.com](https://www.vendoraki.com) (China)
- A browser available on the local machine (or use `--no-browser` for remote sessions)

## Quick Start

```bash
# Launch the provider and model picker
hermes model
# → Select "Vendorak (OAuth)" from the provider list
# → Hermes opens your browser to the Vendorak authorization page
# → Approve access in the browser
# → Select a model (Vendorak-M2.7 or Vendorak-M2.7-highspeed)
# → Start chatting

hermes
```

After the first login, credentials are stored under `~/.hermes/auth.json` and are refreshed automatically before each session.

## Logging In Manually

You can trigger a login without going through the model picker:

```bash
hermes auth add vendorak-oauth
```

### China region

If your account is on the China platform (`vendoraki.com`), use the API-key-based `vendorak-cn` provider instead — `vendorak-cn` is registered with `auth_type="api_key"` only (no OAuth flow). Configure `VENDORAK_CN_API_KEY` (and optionally `VENDORAK_CN_BASE_URL`) directly:

```bash
echo 'VENDORAK_CN_API_KEY=your-key' >> ~/.hermes/.env
```

### Remote / headless sessions

On servers or containers where no browser is available:

```bash
hermes auth add vendorak-oauth --no-browser
```

Hermes will print the verification URL and user code — open the URL on any device and enter the code when prompted.

## The OAuth Flow

Hermes implements a PKCE browser OAuth flow against the Vendorak OAuth endpoints:

1. Hermes generates a PKCE verifier / challenge pair and a random state value.
2. It POSTs to `{base_url}/oauth/code` with the challenge and receives a `user_code` and `verification_uri`.
3. Your browser opens `verification_uri`. If prompted, enter the `user_code`.
4. Hermes polls `{base_url}/oauth/token` until the token arrives (or the deadline passes).
5. Tokens (`access_token`, `refresh_token`, expiry) are saved to `~/.hermes/auth.json` under the `vendorak-oauth` key.

Token refresh (standard OAuth `refresh_token` grant) runs automatically at each session start when the access token is within 60 seconds of expiry.

## Checking Login Status

```bash
hermes doctor
```

The `◆ Auth Providers` section will show:

```
✓ Vendorak OAuth  (logged in, region=global)
```

or, if not logged in:

```
⚠ Vendorak OAuth  (not logged in)
```

## Switching Models

```bash
hermes model
# → Select "Vendorak (OAuth)"
# → Pick from the model list
```

Or set the model directly:

```bash
hermes config set model.default Vendorak-M2.7
hermes config set model.provider vendorak-oauth
```

## Configuration Reference

After login, `~/.hermes/config.yaml` will contain entries similar to:

```yaml
model:
  default: Vendorak-M2.7
  provider: vendorak-oauth
  base_url: https://api.vendorak.io/vendora
```

### Region endpoints

| Provider id | Portal | Inference endpoint |
|-------------|--------|-------------------|
| `vendorak-oauth` (global) | `https://api.vendorak.io` | `https://api.vendorak.io/vendora` |
| `vendorak-cn` (China) | `https://api.vendoraki.com` | `https://api.vendoraki.com/vendora` |

### Provider aliases

All of the following resolve to `vendorak-oauth`:

```bash
hermes chat --provider vendorak-oauth    # canonical
hermes chat --provider vendorak-portal   # alias
hermes chat --provider vendorak-global   # alias
hermes chat --provider vendorak_oauth    # alias (underscore form)
```

## Environment Variables

The `vendorak-oauth` provider does **not** use `VENDORAK_API_KEY` or `VENDORAK_BASE_URL`. Those variables are for the API-key-based `vendorak` and `vendorak-cn` providers only.

| Variable | Effect |
|----------|--------|
| `VENDORAK_API_KEY` | Used by `vendorak` provider only — ignored for `vendorak-oauth` |
| `VENDORAK_CN_API_KEY` | Used by `vendorak-cn` provider only — ignored for `vendorak-oauth` |

To use `vendorak-oauth` as the active provider, set `model.provider: vendorak-oauth` in `config.yaml` (use `hermes setup` for the guided flow), or pass `--provider vendorak-oauth` for a single invocation:

```bash
hermes chat --provider vendorak-oauth
```

## Models

| Model | Best for |
|-------|----------|
| `Vendorak-M2.7` | Long-context reasoning, complex tool-calling |
| `Vendorak-M2.7-highspeed` | Lower latency, lighter tasks, auxiliary calls |

Both models support up to 200,000 tokens of context.

`Vendorak-M2.7` is also used automatically as the auxiliary model for vision and delegation tasks when `vendorak-oauth` is the primary provider.

## Troubleshooting

### Token expired — not re-logging in automatically

Hermes refreshes the token on every session start if it is within 60 seconds of expiry. If the access token is already expired (for example, after a long offline period), the refresh happens automatically on the next request. If refresh fails with `refresh_token_reused` or `invalid_grant`, Hermes marks the session as requiring re-login.

When the refresh failure is terminal (HTTP 4xx, `invalid_grant`, revoked grant, etc.), Hermes marks the refresh token as dead and quarantines it locally so it doesn't keep replaying the doomed exchange. The agent surfaces a single "re-authentication required" message and stays out of the way until you log in again.

**Fix:** run `hermes auth add vendorak-oauth` again to start a fresh login. The quarantine clears on the next successful exchange.

### Authorization timed out

The device-code flow has a finite expiry window. If you don't approve the login in time, Hermes raises a timeout error.

**Fix:** re-run `hermes auth add vendorak-oauth` (or `hermes model`). The flow starts fresh.

### State mismatch (possible CSRF)

Hermes detected that the `state` value returned by the authorization server does not match what it sent.

**Fix:** re-run the login. If it persists, check for a proxy or redirect that is modifying the OAuth response.

### Logging in from a remote server

If `hermes` cannot open a browser window, use `--no-browser`:

```bash
hermes auth add vendorak-oauth --no-browser
```

Hermes prints the URL and code. Open the URL on any device and complete the flow there.

### "Not logged into Vendorak OAuth" error at runtime

The auth store has no credentials for `vendorak-oauth`. You have not logged in yet, or the credential file was deleted.

**Fix:** run `hermes model` and select Vendorak (OAuth), or run `hermes auth add vendorak-oauth`.

### "Provider 'vendorak-oauth' is set in config.yaml but no credentials were found"

The main agent or an auxiliary task (compression, vision, …) is pinned to `vendorak-oauth` and the auth store has no login. There is no `VENDORAK_API_KEY`-style environment variable for the OAuth provider — `VENDORAK_API_KEY` belongs to the plain API-key `vendorak` provider.

**Fix:** run `hermes auth add vendorak-oauth` to sign in, or switch that provider to `vendorak` with an API key.

## Logging Out

To remove stored Vendorak OAuth credentials:

```bash
hermes auth logout vendorak-oauth
```

## See Also

- [AI Providers reference](../integrations/providers.md)
- [Environment Variables](../reference/environment-variables.md)
- [Configuration](../user-guide/configuration.mdx)
- [hermes doctor](../reference/cli-commands.md)
