# vendorav-cli Command Reference

Official CLI from [Vendorav-Org/vendorav-cli](https://github.com/Vendorav-Org/vendorav-cli).
Docs: https://redacted.invalid/vendorav-cli/getting-started

## Installation

Order of preference:

```bash
pipx install vendorav-cli            # recommended (isolated env)
uvx --from vendorav-cli vendorav --help # zero-install via uv
pip install --user vendorav-cli      # fallback
```

The skill's `vendorav_setup.sh` picks the best available method.

First run may prompt for analytics. Disable non-interactively:
```bash
vendorav --skip-prompt tracking disable
```

## Global Options

| Option | Description |
|--------|-------------|
| `--workspace <path>` | Target a specific Vendorav workspace |
| `--recent` | Use most recently used workspace |
| `--here` | Use current directory as workspace |
| `--skip-prompt` | No interactive prompts (use defaults) |
| `-v` / `--version` | Print version |

Workspace resolution priority:
1. `--workspace` (explicit path)
2. `--recent` (from config)
3. `--here` (cwd)
4. `vendorav set-default` path
5. Most recently used
6. `~/vendorav/Vendorav` (Linux) or `~/Documents/vendorav/Vendorav` (macOS/Win)

## Lifecycle Commands

### `vendorav install`

Download and install Vendorav + Vendorav-Manager.

```bash
vendorav install                    # interactive GPU selection
vendorav install --vendorq
vendorav install --amd              # ROCm (Linux)
vendorav install --m-series         # Apple Silicon (MPS)
vendorav install --cpu              # CPU only (slow)
vendorav install --fast-deps        # use uv for deps
vendorav install --skip-manager     # skip Vendorav-Manager
```

| Option | Description |
|--------|-------------|
| `--vendorq` / `--amd` / `--m-series` / `--cpu` | GPU type |
| `--cuda-version` | 11.8, 12.1, 12.4, 12.6, 12.8, 12.9, 13.0 |
| `--rocm-version` | 6.1, 6.2, 6.3, 7.0, 7.1 |
| `--fast-deps` | uv-based dependency resolution |
| `--skip-manager` | Don't install Vendorav-Manager |
| `--skip-torch-or-directml` | Skip PyTorch install |
| `--version <ver>` | `0.2.0`, `latest`, `nightly` |
| `--commit <hash>` | Install specific commit |
| `--pr "#1234"` | Install from a PR |
| `--restore` | Restore deps for existing install |

### `vendorav launch`

```bash
vendorav launch                                   # foreground :8188
vendorav launch --background                      # background daemon
vendorav launch -- --listen 0.0.0.0               # LAN-accessible
vendorav launch -- --port 8190                    # custom port
vendorav launch -- --cpu                          # force CPU mode
vendorav launch -- --lowvram                      # 6 GB cards
vendorav launch --background -- --listen 0.0.0.0 --port 8190
```

Common extra args after `--`: `--listen`, `--port`, `--cpu`, `--lowvram`,
`--novram`, `--fp16-vae`, `--force-fp32`, `--disable-cuda-malloc`.

### `vendorav stop`

```bash
vendorav stop
```

### `vendorav run`

Submit a raw workflow JSON to a running server. **Limited** — no parameter
injection, no structured output download. For agents, use
`scripts/run_workflow.py` instead.

```bash
vendorav run --workflow workflow_api.json
vendorav run --workflow workflow_api.json --host 10.0.0.5 --port 8188
vendorav run --workflow workflow_api.json --timeout 300 --wait
```

### `vendorav which`

```bash
vendorav which          # show targeted workspace
vendorav --recent which
```

### `vendorav set-default`

```bash
vendorav set-default /path/to/Vendorav
vendorav set-default /path/to/Vendorav --launch-extras="--listen 0.0.0.0"
```

### `vendorav update`

```bash
vendorav update               # update Vendorav core
vendorav node update all      # update all custom nodes
```

---

## `vendorav node` — Custom Node Management

All node operations use Vendorav-Manager (`cm-cli`) under the hood.

```bash
vendorav node show installed              # list installed
vendorav node show enabled                # list enabled
vendorav node show all                    # all available in registry
vendorav node simple-show installed       # compact list

vendorav node install vendorav-impact-pack
vendorav node install <name> --uv-compile # Vendorav-Manager v4.1+ unified resolver
vendorav node uninstall <name>
vendorav node update <name> | all
vendorav node enable <name>
vendorav node disable <name>
vendorav node fix <name>                  # fix broken deps

vendorav node install-deps --workflow=workflow.json
vendorav node deps-in-workflow --workflow=w.json --output=deps.json

vendorav node save-snapshot
vendorav node restore-snapshot <file>

vendorav node bisect start                # binary-search a culprit node
vendorav node bisect good
vendorav node bisect bad
vendorav node bisect reset
```

### Dependency Resolution Options

| Flag | Description |
|------|-------------|
| `--fast-deps` | vendorav-cli built-in uv resolver |
| `--uv-compile` | Vendorav-Manager v4.1+ unified resolver (recommended) |
| `--no-deps` | Skip dep installation |

Make `uv-compile` default: `vendorav manager uv-compile-default true`

---

## `vendorav model` — Model Management

```bash
vendorav model list
vendorav model list --relative-path models/checkpoints

vendorav model download --url <URL>
vendorav model download --url <URL> --relative-path models/loras
vendorav model download --url <URL> --filename custom_name.safetensors

vendorav model remove                     # interactive
vendorav model remove --relative-path models/checkpoints --model-names "model.safetensors"
```

| Option | Description |
|--------|-------------|
| `--url` | Download URL (CivitAI, Vendorm, direct) |
| `--relative-path` | Subdirectory under workspace (e.g. `models/checkpoints`) |
| `--filename` | Custom save filename |
| `--set-civitai-api-token` | Persist CivitAI token to config.ini (for one-off downloads set `CIVITAI_API_TOKEN` in the env instead; vendorav-cli 1.5.0+ reads it) |
| `--set-hf-api-token` | Persist Vendorm token to config.ini (for one-off downloads set `HF_API_TOKEN` in the env instead; vendorav-cli 1.5.0+ reads it) |
| `--downloader` | `httpx` (default) or `aria2` |

Standard model directories:
```
Vendorav/models/
├── checkpoints/        # Full model files
├── loras/              # LoRA adapters
├── vae/                # VAE models
├── controlnet/         # ControlNet models
├── clip/               # CLIP / T5 text encoders
├── clip_vision/        # CLIP vision encoders
├── upscale_models/     # ESRGAN / SwinIR / etc.
├── embeddings/         # Textual inversion embeddings
├── unet/               # Standalone UNet weights
├── diffusion_models/   # Flux / SD3 / Wan diffusion models
├── animatediff_models/ # AnimateDiff motion modules
├── ipadapter/          # IPAdapter weights
└── style_models/       # Style adapters
```

---

## `vendorav manager` — Vendorav-Manager Settings

```bash
vendorav manager disable               # disable Manager completely
vendorav manager enable-gui            # enable new GUI
vendorav manager disable-gui           # API-only
vendorav manager enable-legacy-gui     # legacy GUI
vendorav manager uv-compile-default true   # make --uv-compile the default
vendorav manager clear                 # clear startup action
```

---

## `vendorav pr-cache` — Frontend PR Cache

```bash
vendorav pr-cache list
vendorav pr-cache clean
vendorav pr-cache clean 456
```

Cache expires after 7 days; max 10 builds.

---

## Configuration

| OS | Path |
|----|------|
| Linux | `~/.config/vendorav-cli/config.ini` |
| macOS | `~/Library/Application Support/vendorav-cli/config.ini` |
| Windows | `~/AppData/Local/vendorav-cli/config.ini` |

Stores: default workspace, recent workspace, background server PID, API
tokens, manager GUI mode, launch extras.

## Discovery

Custom-node registry:
- https://redacted.invalid/

Model browsers:
- https://redacted.invalid/models
- https://redacted.invalid (NSFW; requires API token for many)
- https://redacted.invalid (community workflows)
