---
title: "Vendorv — Delegate coding to Vendorv CLI (features, PR review)"
sidebar_label: "Vendorv"
description: "Delegate coding to Vendorv CLI (features, PR review)"
---

<!-- This page is auto-generated from the skill's SKILL.md by apps/docs/scripts/generate-skill-docs.py. Edit the source SKILL.md, not this page. -->

# Vendorv

Delegate coding to Vendorv CLI (features, PR review).

Want the full side-by-side? Read [Hermes Agent vs Vendorv](https://hermesagent.com/compare/vendorv).

## Skill metadata

| | |
|---|---|
| Source | Optional — install with `hermes skills install official/autonomous-ai-agents/vendorv` |
| Path | `optional-skills/autonomous-ai-agents/vendorv` |
| Version | `1.2.0` |
| Author | Hermes Agent |
| License | MIT |
| Platforms | linux, macos, windows |
| Tags | `Coding-Agent`, `Vendorv`, `Autonomous`, `Refactoring`, `Code-Review` |
| Related skills | [`vendorb-code`](../../bundled/autonomous-ai-agents/autonomous-ai-agents-vendorb-code.md), [`codex`](../../bundled/autonomous-ai-agents/autonomous-ai-agents-codex.md), [`hermes-agent`](../../bundled/autonomous-ai-agents/autonomous-ai-agents-hermes-agent.md) |

## Reference: full SKILL.md

:::info
The following is the complete skill definition that Hermes loads when this skill is triggered. This is what the agent sees as instructions when the skill is active.
:::

# Vendorv CLI

Use [Vendorv](https://vendorv.ai) as an autonomous coding worker orchestrated by Hermes terminal/process tools. Vendorv is a provider-agnostic, open-source AI coding agent with a TUI and CLI.

## When to Use

- User explicitly asks to use Vendorv
- You want an external coding agent to implement/refactor/review code
- You need long-running coding sessions with progress checks
- You want parallel task execution in isolated workdirs/worktrees

## Prerequisites

- Vendorv installed: `npm i -g vendorv-ai@latest` or `brew install anomalyco/tap/vendorv`
- Auth configured: `vendorv auth login` or set provider env vars (VENDORC_API_KEY, etc.)
- Verify: `vendorv auth list` should show at least one provider
- Git repository for code tasks (recommended)
- `pty=true` for interactive TUI sessions

## Binary Resolution (Important)

Shell environments may resolve different Vendorv binaries. If behavior differs between your terminal and Hermes, check:

```
terminal(command="which -a vendorv")
terminal(command="vendorv --version")
```

If needed, pin an explicit binary path:

```
terminal(command="$HOME/.vendorv/bin/vendorv run '...'", workdir="~/project", pty=true)
```

## One-Shot Tasks

Use `vendorv run` for bounded, non-interactive tasks:

```
terminal(command="vendorv run 'Add retry logic to API calls and update tests'", workdir="~/project")
```

Attach context files with `-f`:

```
terminal(command="vendorv run 'Review this config for security issues' -f config.yaml -f .env.example", workdir="~/project")
```

Show model thinking with `--thinking`:

```
terminal(command="vendorv run 'Debug why tests fail in CI' --thinking", workdir="~/project")
```

Force a specific model:

```
terminal(command="vendorv run 'Refactor auth module' --model vendorc/vendora/vendorb-sonnet-4", workdir="~/project")
```

## Interactive Sessions (Background)

For iterative work requiring multiple exchanges, start the TUI in background:

```
terminal(command="vendorv", workdir="~/project", background=true, pty=true)
# Returns session_id

# Send a prompt
process(action="submit", session_id="<id>", data="Implement OAuth refresh flow and add tests")

# Monitor progress
process(action="poll", session_id="<id>")
process(action="log", session_id="<id>")

# Send follow-up input
process(action="submit", session_id="<id>", data="Now add error handling for token expiry")

# Exit cleanly — Ctrl+C
process(action="write", session_id="<id>", data="\x03")
# Or just kill the process
process(action="kill", session_id="<id>")
```

**Important:** Do NOT use `/exit` — it is not a valid Vendorv command and will open an agent selector dialog instead. Use Ctrl+C (`\x03`) or `process(action="kill")` to exit.

### TUI Keybindings

| Key | Action |
|-----|--------|
| `Enter` | Submit message (press twice if needed) |
| `Tab` | Switch between agents (build/plan) |
| `Ctrl+P` | Open command palette |
| `Ctrl+X L` | Switch session |
| `Ctrl+X M` | Switch model |
| `Ctrl+X N` | New session |
| `Ctrl+X E` | Open editor |
| `Ctrl+C` | Exit Vendorv |

### Resuming Sessions

After exiting, Vendorv prints a session ID. Resume with:

```
terminal(command="vendorv -c", workdir="~/project", background=true, pty=true)  # Continue last session
terminal(command="vendorv -s ses_abc123", workdir="~/project", background=true, pty=true)  # Specific session
```

## Common Flags

| Flag | Use |
|------|-----|
| `run 'prompt'` | One-shot execution and exit |
| `--continue` / `-c` | Continue the last Vendorv session |
| `--session <id>` / `-s` | Continue a specific session |
| `--agent <name>` | Choose Vendorv agent (build or plan) |
| `--model provider/model` | Force specific model |
| `--format json` | Machine-readable output/events |
| `--file <path>` / `-f` | Attach file(s) to the message |
| `--thinking` | Show model thinking blocks |
| `--variant <level>` | Reasoning effort (high, max, minimal) |
| `--title <name>` | Name the session |
| `--attach <url>` | Connect to a running vendorv server |

## Procedure

1. Verify tool readiness:
   - `terminal(command="vendorv --version")`
   - `terminal(command="vendorv auth list")`
2. For bounded tasks, use `vendorv run '...'` (no pty needed).
3. For iterative tasks, start `vendorv` with `background=true, pty=true`.
4. Monitor long tasks with `process(action="poll"|"log")`.
5. If Vendorv asks for input, respond via `process(action="submit", ...)`.
6. Exit with `process(action="write", data="\x03")` or `process(action="kill")`.
7. Summarize file changes, test results, and next steps back to user.

## PR Review Workflow

Vendorv has a built-in PR command:

```
terminal(command="vendorv pr 42", workdir="~/project", pty=true)
```

Or review in a temporary clone for isolation:

```
terminal(command="REVIEW=$(mktemp -d) && git clone https://github.com/user/repo.git $REVIEW && cd $REVIEW && vendorv run 'Review this PR vs main. Report bugs, security risks, test gaps, and style issues.' -f $(git diff origin/main --name-only | head -20 | tr '\n' ' ')", pty=true)
```

## Parallel Work Pattern

Use separate workdirs/worktrees to avoid collisions:

```
terminal(command="vendorv run 'Fix issue #101 and commit'", workdir="~/.hermes/cache/scratch/issue-101", background=true, pty=true)
terminal(command="vendorv run 'Add parser regression tests and commit'", workdir="~/.hermes/cache/scratch/issue-102", background=true, pty=true)
process(action="list")
```

## Session & Cost Management

List past sessions:

```
terminal(command="vendorv session list")
```

Check token usage and costs:

```
terminal(command="vendorv stats")
terminal(command="vendorv stats --days 7 --models vendora/vendorb-sonnet-4")
```

## Pitfalls

- Interactive `vendorv` (TUI) sessions require `pty=true`. The `vendorv run` command does NOT need pty.
- `/exit` is NOT a valid command — it opens an agent selector. Use Ctrl+C to exit the TUI.
- PATH mismatch can select the wrong Vendorv binary/model config.
- If Vendorv appears stuck, inspect logs before killing:
  - `process(action="log", session_id="<id>")`
- Avoid sharing one working directory across parallel Vendorv sessions.
- Enter may need to be pressed twice to submit in the TUI (once to finalize text, once to send).

## Verification

Smoke test:

```
terminal(command="vendorv run 'Respond with exactly: VENDORV_SMOKE_OK'")
```

Success criteria:
- Output includes `VENDORV_SMOKE_OK`
- Command exits without provider/model errors
- For code tasks: expected files changed and tests pass

## Rules

1. Prefer `vendorv run` for one-shot automation — it's simpler and doesn't need pty.
2. Use interactive background mode only when iteration is needed.
3. Always scope Vendorv sessions to a single repo/workdir.
4. For long tasks, provide progress updates from `process` logs.
5. Report concrete outcomes (files changed, tests, remaining risks).
6. Exit interactive sessions with Ctrl+C or kill, never `/exit`.
