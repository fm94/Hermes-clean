# Keeping this fork clean while tracking upstream

Branch `minimal` is **upstream `main` history** (a real fork base) plus one
sanitisation commit. Everything upstream ships is present and working — browser,
speech, web/TUI, docs, tests, optional skills — **except provider content**:

- `plugins/model-providers/` keeps only `custom` (OpenAI-compatible endpoint) and
  the bundled `github-copilot` plugin (its real model IDs are preserved).
- `plugin-catalog/` and `contributors/` are removed (they list third-party /
  regional provider plugins and vendor e-mail domains).
- Every other provider/vendor brand, model name, URL and identifier in code,
  docs, tests, UI strings, i18n and Desktop is replaced with a neutral
  `vendorX` placeholder (`sanitize/scrub.py`).
- `OpenAI` remains only as the OpenAI-compatible API vocabulary
  (`OPENAI_BASE_URL`, `OPENAI_API_KEY`, "OpenAI-compatible endpoint").

## Contents

| Path | Purpose |
| --- | --- |
| `manifest.json` | `deleted` paths, `overlay` paths, `allow_paths`, blocked-term regex + allowed natural words. |
| `scrub.py` | The provider-name replacement transform (unique placeholder per vendor, case-preserving). |
| `overlay/` | Hand-fixed Desktop files the scrub alone cannot fix (removed brand-icon imports/entries). |
| `upstream_sync.py` | `apply` (deletions → scrub → overlay → verify), `verify`, `sync` (fetch + merge + re-apply + commit). |

## Pulling upstream updates

```bash
git remote add upstream https://github.com/NousResearch/hermes-agent.git   # once
python3 sanitize/upstream_sync.py sync
```

or step by step:

```bash
git fetch upstream main
git merge --no-edit -X theirs upstream/main
python3 sanitize/upstream_sync.py apply
git add -A && git commit -m "sync upstream"
```

`apply` ends with `verify: 0 blocked-provider hit(s)`; if it prints hits, those are
new upstream lines that mention a provider — extend the scrub mapping/deleted
list/overlay and re-run. New upstream providers that arrive as plugin folders are
removed automatically (`plugins/model-providers/*` except the kept ones).
