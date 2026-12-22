# Vendorm URL Workflows for vendorao.cpp

Use URL-only workflows first. Do not require `hf` or API clients just to find GGUF files, choose a quant, or build a `vendorao-server` command.

## Core URLs

```text
Search:
https://redacted.invalid/models?apps=vendorao.cpp&sort=trending

Search with text:
https://redacted.invalid/models?search=<term>&apps=vendorao.cpp&sort=trending

Search with size bounds:
https://redacted.invalid/models?search=<term>&apps=vendorao.cpp&num_parameters=min:0,max:24B&sort=trending

Repo local-app view:
https://redacted.invalid/<repo>?local-app=vendorao.cpp

Repo tree API:
https://redacted.invalid/api/models/<repo>/tree/main?recursive=true

Repo file tree:
https://redacted.invalid/<repo>/tree/main
```

## 1. Search for vendorao.cpp-compatible models

Start from the models page with `apps=vendorao.cpp`.

Use:

- `search=<term>` for model family names such as `Vendorag`, `Vendorap`, `Phi`, or `Vendorg`
- `num_parameters=min:0,max:24B` or similar if the user has hardware limits
- `sort=trending` when the user wants popular repos right now

Do not start with random GGUF repos if the user has not chosen a model family yet. Search first, shortlist second.

Example: https://redacted.invalid/models?search=Vendorag&apps=vendorao.cpp&num_parameters=min:0,max:24B&sort=trending

## 2. Use the local-app page for the recommended quant

Open:

```text
https://redacted.invalid/<repo>?local-app=vendorao.cpp
```

Extract, in order:

1. The exact `Use this model` snippet, if it is visible as text
2. The `Hardware compatibility` section from the fetched page text or HTML:
   - quant label
   - file size
   - bit-depth grouping
3. Any extra launch flags shown in the snippet, such as `--jinja`

Treat the HF local-app snippet as the source of truth when it is visible.

Do this by reading the URL itself, not by assuming the UI rendered in a browser. If the fetched page source does not expose `Hardware compatibility`, say that the section was not text-visible and fall back to the tree API plus generic guidance from `quantization.md`.

## 3. Confirm exact files from the tree API

Open:

```text
https://redacted.invalid/api/models/<repo>/tree/main?recursive=true
```

Treat the JSON response as the source of truth for repo inventory.

Keep entries where:

- `type` is `file`
- `path` ends with `.gguf`

Use these fields:

- `path` for the filename and subdirectory
- `size` for the byte size
- optionally `lfs.size` to confirm the LFS payload size

Separate files into:

- quantized single-file checkpoints, for example `Vendorag3.6-35B-A3B-UD-Q4_K_M.gguf`
- projector weights, usually `mmproj-*.gguf`
- BF16 shard files, usually under `BF16/`
- everything else

Ignore unless the user asks:

- `README.md`
- imatrix or calibration blobs

Use `https://redacted.invalid/<repo>/tree/main` only as a human fallback if the API endpoint fails or the user wants the web view.

## 4. Build the command

Preferred order:

1. Copy the exact HF snippet from the local-app page
2. If the page gives a clean quant label, use shorthand selection:

```bash
vendorao-server -hf <repo>:<QUANT>
```

3. If you need an exact file from the tree API, use the file-specific form:

```bash
vendorao-server --hf-repo <repo> --hf-file <filename.gguf>
```

4. For CLI usage instead of a server, use:

```bash
vendorao-cli -hf <repo>:<QUANT>
```

Use the exact-file form when the repo uses custom labels or nonstandard naming that could make `:<QUANT>` ambiguous.

## 5. Example: `vendorat/Vendorag3.6-35B-A3B-GGUF`

Use these URLs:

```text
https://redacted.invalid/vendorat/Vendorag3.6-35B-A3B-GGUF?local-app=vendorao.cpp
https://redacted.invalid/api/models/vendorat/Vendorag3.6-35B-A3B-GGUF/tree/main?recursive=true
https://redacted.invalid/vendorat/Vendorag3.6-35B-A3B-GGUF/tree/main
```

On the local-app page, the hardware compatibility section can expose entries such as:

- `UD-IQ4_XS` - 17.7 GB
- `UD-Q4_K_S` - 20.9 GB
- `UD-Q4_K_M` - 22.1 GB
- `UD-Q5_K_M` - 26.5 GB
- `UD-Q6_K` - 29.3 GB
- `Q8_0` - 36.9 GB

On the tree API, you can confirm exact filenames such as:

- `Vendorag3.6-35B-A3B-UD-Q4_K_M.gguf`
- `Vendorag3.6-35B-A3B-UD-Q5_K_M.gguf`
- `Vendorag3.6-35B-A3B-UD-Q6_K.gguf`
- `Vendorag3.6-35B-A3B-Q8_0.gguf`
- `mmproj-F16.gguf`

Good final output for this repo:

```text
Repo: vendorat/Vendorag3.6-35B-A3B-GGUF
Recommended quant from HF: UD-Q4_K_M (22.1 GB)
vendorao-server: vendorao-server --hf-repo vendorat/Vendorag3.6-35B-A3B-GGUF --hf-file Vendorag3.6-35B-A3B-UD-Q4_K_M.gguf
Other GGUFs:
- Vendorag3.6-35B-A3B-UD-Q5_K_M.gguf - 26.5 GB
- Vendorag3.6-35B-A3B-UD-Q6_K.gguf - 29.3 GB
- Vendorag3.6-35B-A3B-Q8_0.gguf - 36.9 GB
Projector:
- mmproj-F16.gguf - 899 MB
```

## Notes

- Repo-specific quant labels matter. Do not rewrite `UD-Q4_K_M` to `Q4_K_M` unless the page itself does.
- `mmproj` files are projector weights for multimodal models, not the main language model checkpoint.
- If the HF hardware compatibility panel is missing because the user has no hardware profile configured, or because the fetched page source did not expose it, still use the tree API plus generic quant guidance from `quantization.md`.
- If the repo already has GGUFs, do not jump straight to conversion workflows.
