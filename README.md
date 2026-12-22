# Hermes Clean

A trimmed fork of the official Hermes Agent: agent runtime, bundled skills and optional skills, plugins (browser automation, computer use, memory providers, kanban, speech/voice TTS/STT, image/video generation, web search, dashboard auth, secret store, context engine, cron providers, delegation, security guidance, etc. — **messaging platform connectors are removed**), the web dashboard, the TUI, bots/bot mode, the ACP adapter and the Windows desktop app are kept. The only model providers are **GitHub Copilot (OAuth sign-in)** and a **custom OpenAI-compatible endpoint** — every other model provider, its catalogue entries and its company URLs/names have been removed. Tests, CI/release scripts, non-English locale files and large docs/media assets are stripped to keep the repository small.

## Start on Windows (PowerShell)

Prereqs: Windows 10/11, Git for Windows, **Python 3.14** (with `uv` or `py -3.14`), **Node.js 26+**, **pnpm 12.x** (`>= 12.15.0`, e.g. `npm install -g pnpm@12.15.0` or `npm install -g pnpm@12.30.1`). Run from the repo root unless a step says otherwise.

```powershell
git clone https://github.com/fm94/Hermes-clean.git
cd Hermes-clean

# 1) Python runtime for the agent (Electron uses .venv\Scripts\python.exe automatically)
uv venv .venv --python 3.14
uv pip install --python .venv\Scripts\python.exe -e .
#   without uv: py -3.14 -m venv .venv ; .venv\Scripts\python.exe -m pip install -e .

# 2) Desktop (Electron + Vite) workspace dependencies
pnpm install --frozen-lockfile

# 3) Start the Desktop app in dev mode
cd apps\desktop
pnpm run dev
```

`pnpm run dev` starts Vite on `http://127.0.0.1:5174`, builds Electron and opens the window. Electron boots the Python backend itself with `.venv\Scripts\python.exe -m hermes_cli.main serve` (set `HERMES_DESKTOP_PYTHON` to use another interpreter, `HERMES_DESKTOP_HERMES_ROOT` to point at another checkout).

For the **production build** (no Vite dev server):

```powershell
cd apps\desktop
pnpm run build
pnpm run start
```

The built app launched with `pnpm run start` runs unpackaged (`electron .`), so it detects this checkout's `.venv` and source tree just like `pnpm run dev` does.

Useful:
- `hermes` CLI: `.venv\Scripts\python.exe -m hermes_cli.main --help` (or add `.venv\Scripts` to PATH while in the repo)
- `$env:HERMES_HOME = "$env:TEMP\hermes-dev-home"` before launching to keep config/sessions isolated
- The first Windows run may fetch the optional `get-windows` binding for `read_window_below`; if it fails the app still starts.

## Start Hermes automatically when Windows starts

After the first successful build (`pnpm run build`), no virtualenv activation or pnpm commands are needed day-to-day:

- `start-hermes.cmd` launches the built Desktop app directly. It sets `HERMES_DESKTOP_HERMES_ROOT` / `HERMES_DESKTOP_PYTHON` to this checkout and checks `scripts/desktop-build-status.cjs`: if the bundle is missing or was built for an older commit / edited desktop sources, it runs `pnpm run build` (and `pnpm install` if needed) once before launching, so a stale production bundle can never open against a new checkout.
- `start-hermes.vbs` runs `start-hermes.cmd` with no console window (used by the startup shortcut).
- Run once to add Hermes to your Windows Startup folder:

```powershell
powershell -ExecutionPolicy Bypass -File .\install-startup.ps1
```

This creates `Hermes Agent.lnk` in the current user's Startup folder pointing at `wscript.exe "<repo>\start-hermes.vbs"`. From the next login Hermes opens automatically. Remove the shortcut with:

```powershell
powershell -ExecutionPolicy Bypass -File .\install-startup.ps1 -Uninstall
```

You can also double-click `start-hermes.cmd` (or create a desktop shortcut to it) for a manual launch without a terminal.

## Configure your model (only two options)

### 1) GitHub Copilot (OAuth)

- Desktop: **Settings → Accounts → GitHub Copilot → Sign in** (device-code flow: open the shown link, enter the code), or
- CLI: `.venv\Scripts\python.exe -m hermes_cli.main auth add copilot`

The Copilot provider is already bundled in `plugins/model-providers/github-copilot` — no separate plugin install is needed, and Hermes will not try to fetch it from the plugin catalog. Both the bundled plugin's Responses transport name and the catalog plugin's newer spelling are accepted and normalized at runtime, `copilot-acp` (external CLI) is hidden and saved selections are routed to the API provider, and model pickers always use the `/responses` wire for GPT-5+/GPT-6 models. After sign-in, pick **GitHub Copilot** in the model picker (or set `model.provider: copilot` and e.g. `model.default: gpt-4.1` in `%USERPROFILE%\.hermes\config.yaml`). `COPILOT_GITHUB_TOKEN` / `hermes auth add copilot --api-key <token>` also works without the browser flow.

### 2) Custom OpenAI-compatible endpoint

Desktop: **Settings → Model → Custom endpoint** (base URL, API key, model), or write `%USERPROFILE%\.hermes\config.yaml`:

```yaml
model:
  provider: custom
  base_url: https://your-endpoint.example/v1
  api_key: your-key
  default: your-model
```

Environment variables `OPENAI_BASE_URL`, `OPENAI_API_KEY`, `OPENAI_MODEL` work too.

## Use it

- **Chat & sessions**: Desktop chat window (session history in the sidebar) or `hermes chat` / `hermes --resume`.
- **Projects**: named multi-folder workspaces — Desktop or `hermes project …`; the agent runs inside the selected folders.
- **Agents / subagents**: `delegate_task` spawns isolated subagents (parallel workers, separate tool loops); configure in Desktop Settings → Model → Subagents.
- **Tools**: terminal, process management, read/write/patch files, file search, **web_search / web_extract** (works out of the box with the keyless `ddgs` backend; optional `SEARXNG_URL` for SearXNG), `browser_exec`, computer use, **text_to_speech / speech**, image/video generation, memory, kanban, skills, todo, session search, vision, `execute_code`, delegation, cron, clarification prompts.
- **Bundled skills** live in `skills/` and the optional catalogue in `optional-skills/`; the Desktop seeds the bundled skills into `%USERPROFILE%\.hermes\skills`. Web dashboard (`hermes dashboard`), TUI (`hermes tui`), bots/bot mode and the ACP adapter are included. Messaging platform connectors are intentionally not bundled.

## Add skills and plugins yourself later

- **Skills**: drop a folder `%USERPROFILE%\.hermes\skills\<name>\SKILL.md` (or `hermes skills install <name>` from a registry). The repo's bundled skills live in `skills/` and the optional catalogue in `optional-skills/`.
- **Plugins**: `hermes plugins install <git-url | owner/repo>` or copy a plugin folder (`plugin.yaml` + `__init__.py`) into `%USERPROFILE%\.hermes\plugins\<name>\`, then `hermes plugins enable <name>`. The bundled plugins live in `plugins/` (browser, computer use, memory, web search, image/video generation, kanban, speech, security guidance, etc.; messaging-platform connectors are omitted in this fork).

## What is removed in this fork

Compared with upstream Hermes Agent, these modules/features (and their tests, docs and assets) are removed:

- **All model provider integrations except GitHub Copilot and custom OpenAI-compatible endpoints.** Every upstream third-party model-provider plugin is gone from `plugins/model-providers/` (only `custom`, `github-copilot` and their README remain); provider OAuth login flows/catalogs/CLI pickers for the removed providers, provider-specific model catalogues/usage fetchers, provider overlay profiles and provider-routing fallbacks are removed or restricted to Copilot/custom. Provider/vendor company names, model family names and company URLs/domains are replaced across code, UI strings, locales, docs and skills with neutral placeholders or `redacted.invalid`; `OpenAI` remains only as the OpenAI-compatible API vocabulary.
- **All messaging-platform connectors** (`plugins/platforms/`): A2A, BlueBubbles, Buzz, Discord, Email, Google Chat, IRC, LINE, Matrix, Mattermost, Ntfy, Photon, Raft, Signal, SimpleX, Slack, SMS, Microsoft Teams, Telegram, WhatsApp, WhatsApp Cloud. Messaging catalog/onboarding APIs return no platforms and offer no installable channel suggestions; Telegram onboarding, WhatsApp Cloud setup, outbound platform senders, and the gateway Telegram BotFather asset are removed/disabled. The core gateway API server used by Desktop/CLI stays. Their Python dependency extras (`messaging`, `telegram`, `discord`, `slack`, `matrix`, `matrix-e2ee`, `google-chat`, `sms`, `teams`, `silk`) are removed from `pyproject.toml`, and the committed `uv.lock` matches the cleaned project so Plugin install works.
- **Plugin catalogue / contributor data**: prebuilt `plugin-catalog/` metadata and the `contributors/` contributor-email dataset are removed.
- **Tests, evaluations and CI**: `tests/`, `tests-js/`, `evals/`, desktop/Playwright E2E suites, `apps/shared` test files, app `*.test.*` / `*.spec.*` / `*-test-helpers.*` files, `.github/` (workflows, CodeQL, actions), `scripts/ci/`, `scripts/releases/`, `scripts/desktop_rig/`, `scripts/code_health/`, `scripts/termux/`, `scripts/desktop-update/`, `scripts/whatsapp-bridge/` and other CI/test/release helper scripts. `scripts/` keeps only desktop build helpers (`build/`, `bundles/`, `msix-shared.mjs`, `release-content-types.json`), `scripts/upstream_sync.py` and `scripts/desktop-build-status.cjs`.
- **Installer, packaging and dev-setup extras**: `apps/bootstrap-installer/` (Tauri setup app), `apps/desktop/packaging/` (macOS DMG artwork/volume icon), `Dockerfile`/`docker-compose`/`docker/`, `nix/`/`flake.*`, `justfile`, `lefthook.yml`, root `activate`/`activate.ps1`/`activate.fish`, `setup-hermes.*`, `batch_runner.py`, and root dev-lint configs (`.coderabbit.yaml`, `.dockerignore`, `.envrc`, `.hadolint.yaml`, `.nvmrc`, `oxlint.config.shared.mts`, `ruff.toml`). The pnpm version guard now lives in `pm/check-pnpm.cjs` and accepts pnpm 12.x ≥ 12.15.0.
- **Docs, website, assets and localization**: `website/`, `apps/docs/`, translated root READMEs, `contributors/`, `.mailmap`, top-level `assets/`, backend non-English locale files (`locales/` keeps `en.yaml` + `_keys.*.json` only), large docs images (achievements screenshots, unbroker image), optional-skill reference dumps (`llms-full.md`, `llms-txt.md`), paper-template PDFs, sample audio, and the gateway Telegram screenshot. Oversized decorative desktop public images (background, logo/sprite, loading frames) are replaced with tiny 1×1 placeholders so routes/imports stay valid; `apps/desktop/src/assets` UI artwork is retained.
- **One optional skill**: `optional-skills/security/godmode` (jailbreak/keylogger toolkit) is removed; the rest of `optional-skills/` and all bundled `skills/` are kept.
- **Not removed**: the agent runtime, all non-platform plugins listed above, MCP/connectors support, web dashboard, TUI, bots/bot mode, ACP adapter, speech/voice, browser automation, computer use, memory providers, kanban, image/video generation, shell/terminal backends, cron, sessions, projects, desktop app and CLI.

## Update from upstream

`main` is a normal linear branch carrying only this fork's own commits (upstream history is never pushed). `scripts/upstream_sync.py` brings in new upstream commits as additional commits on top of `main`:

```powershell
# optional; the script adds the upstream remote automatically if missing
git remote add upstream https://github.com/NousResearch/hermes-agent.git

# preview: fetch, merge, clean and scan without touching local main
.venv\Scripts\python.exe scripts\upstream_sync.py sync --dry-run

# update local main with a new commit and print the scan report
.venv\Scripts\python.exe scripts\upstream_sync.py sync

# when the scan is clean (or after fixing reported lines and amending), publish
.venv\Scripts\python.exe scripts\upstream_sync.py push

# or do sync + push in one step when clean
.venv\Scripts\python.exe scripts\upstream_sync.py sync --push
```

How it works:
- `.upstream-sync.json` records the upstream commit the snapshot corresponds to (`base_commit`).
- `sync` fetches upstream `main`, builds a temporary snapshot commit parented on that base and merges the new upstream commits with Git's 3-way merge (`-X ours`, so our fork's sanitized version wins conflicts).
- It then re-applies the fork's removal rules (extra provider plugins, messaging platforms, tests, docs, non-English locales, extra scripts, etc.), verifies the tree against the hashed policy in `.upstream/scan.json` (only SHA-256 hashes of blocked terms/URLs are stored, never the plain words), updates `.upstream-sync.json` to the new upstream commit, and commits the result **on top of local `main`** (history is kept).
- If the scan reports `banned term` or `non-allowlisted URL host` hits (new upstream lines mentioning a removed provider or an unknown URL), local `main` is updated so you can edit those files. Fix them, add a follow-up commit with `git add -A && git commit -m "Sanitise synced upstream changes"`, then `python scripts/upstream_sync.py push`. `push` refuses to publish while scan hits remain unless `--force` is passed for a known false positive (that only bypasses the scan, never Git history).
- `uv.lock` is committed for this fork's cleaned `pyproject.toml`. If an upstream sync ever changes dependencies in `pyproject.toml`, run `uv lock` and include the refreshed `uv.lock` in the same commit.
- `push` runs a normal `git push origin main` after the scan check. Upstream remote refs/history stay local; only this fork's commits are ever pushed to `origin` — no force push, no upstream history.
- `python scripts/upstream_sync.py status` shows the recorded base, local `main`, and the fetched `upstream/main`.

## CLI quick reference

```powershell
.venv\Scripts\python.exe -m hermes_cli.main chat
.venv\Scripts\python.exe -m hermes_cli.main model
.venv\Scripts\python.exe -m hermes_cli.main status
.venv\Scripts\python.exe -m hermes_cli.main auth add copilot
```

## Licence

MIT — see [LICENSE](LICENSE). Upstream copyright belongs to Nous Research; this fork removes provider integrations and company references.
