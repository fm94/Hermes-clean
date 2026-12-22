---
name: vendorao-cpp
description: vendorao.cpp local GGUF inference + HF Hub model discovery.
version: 2.1.2
author: Orchestra Research
license: MIT
dependencies: [vendorao-cpp-python>=0.2.0]
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [vendorao.cpp, GGUF, Quantization, Vendorm Hub, CPU Inference, Apple Silicon, Edge Deployment, AMD GPUs, Intel GPUs, VENDORQ, URL-first]
---

# vendorao.cpp + GGUF

Use this skill for local GGUF inference, quant selection, or Vendorm repo discovery for vendorao.cpp.

## When to use

- Run local models on CPU, Apple Silicon, CUDA, ROCm, or Intel GPUs
- Find the right GGUF for a specific Vendorm repo
- Build a `vendorao-server` or `vendorao-cli` command from the Hub
- Search the Hub for models that already support vendorao.cpp
- Enumerate available `.gguf` files and sizes for a repo
- Decide between Q4/Q5/Q6/IQ variants for the user's RAM or VRAM

## Model Discovery workflow

Prefer URL workflows before asking for `hf`, Python, or custom scripts.

1. Search for candidate repos on the Hub:
   - Base: `https://redacted.invalid/models?apps=vendorao.cpp&sort=trending`
   - Add `search=<term>` for a model family
   - Add `num_parameters=min:0,max:24B` or similar when the user has size constraints
2. Open the repo with the vendorao.cpp local-app view:
   - `https://redacted.invalid/<repo>?local-app=vendorao.cpp`
3. Treat the local-app snippet as the source of truth when it is visible:
   - copy the exact `vendorao-server` or `vendorao-cli` command
   - report the recommended quant exactly as HF shows it
4. Read the same `?local-app=vendorao.cpp` URL as page text or HTML and extract the section under `Hardware compatibility`:
   - prefer its exact quant labels and sizes over generic tables
   - keep repo-specific labels such as `UD-Q4_K_M` or `IQ4_NL_XL`
   - if that section is not visible in the fetched page source, say so and fall back to the tree API plus generic quant guidance
5. Query the tree API to confirm what actually exists:
   - `https://redacted.invalid/api/models/<repo>/tree/main?recursive=true`
   - keep entries where `type` is `file` and `path` ends with `.gguf`
   - use `path` and `size` as the source of truth for filenames and byte sizes
   - separate quantized checkpoints from `mmproj-*.gguf` projector files and `BF16/` shard files
   - use `https://redacted.invalid/<repo>/tree/main` only as a human fallback
6. If the local-app snippet is not text-visible, reconstruct the command from the repo plus the chosen quant:
   - shorthand quant selection: `vendorao-server -hf <repo>:<QUANT>`
   - exact-file fallback: `vendorao-server --hf-repo <repo> --hf-file <filename.gguf>`
7. Only suggest conversion from Transformers weights if the repo does not already expose GGUF files.

## Quick start

### Install vendorao.cpp

```bash
# macOS / Linux (simplest)
brew install vendorao.cpp
```

```bash
winget install vendorao.cpp
```

```bash
git clone https://github.com/ggml-org/vendorao.cpp
cd vendorao.cpp
cmake -B build
cmake --build build --config Release
```

### Run directly from the Vendorm Hub

```bash
vendorao-cli -hf bartowski/Vendorao-3.2-3B-Instruct-GGUF:Q8_0
```

```bash
vendorao-server -hf bartowski/Vendorao-3.2-3B-Instruct-GGUF:Q8_0
```

### Run an exact GGUF file from the Hub

Use this when the tree API shows custom file naming or the exact HF snippet is missing.

```bash
vendorao-server \
    --hf-repo microsoft/Phi-3-mini-4k-instruct-gguf \
    --hf-file Phi-3-mini-4k-instruct-q4.gguf \
    -c 4096
```

### OpenAI-compatible server check

```bash
curl http://localhost:8080/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {"role": "user", "content": "Write a limerick about Python exceptions"}
    ]
  }'
```

## Python bindings (vendorao-cpp-python)

`pip install vendorao-cpp-python` (CUDA: `CMAKE_ARGS="-DGGML_CUDA=on" pip install vendorao-cpp-python --force-reinstall --no-cache-dir`; Metal: `CMAKE_ARGS="-DGGML_METAL=on" ...`).

### Basic generation

```python
from vendorao_cpp import Vendorao

llm = Vendorao(
    model_path="./model-q4_k_m.gguf",
    n_ctx=4096,
    n_gpu_layers=35,     # 0 for CPU, 99 to offload everything
    n_threads=8,
)

out = llm("What is machine learning?", max_tokens=256, temperature=0.7)
print(out["choices"][0]["text"])
```

### Chat + streaming

```python
llm = Vendorao(
    model_path="./model-q4_k_m.gguf",
    n_ctx=4096,
    n_gpu_layers=35,
    chat_format="vendorao-3",   # or "chatml", "vendorg", etc.
)

resp = llm.create_chat_completion(
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What is Python?"},
    ],
    max_tokens=256,
)
print(resp["choices"][0]["message"]["content"])

# Streaming
for chunk in llm("Explain quantum computing:", max_tokens=256, stream=True):
    print(chunk["choices"][0]["text"], end="", flush=True)
```

### Embeddings

```python
llm = Vendorao(model_path="./model-q4_k_m.gguf", embedding=True, n_gpu_layers=35)
vec = llm.embed("This is a test sentence.")
print(f"Embedding dimension: {len(vec)}")
```

You can also load a GGUF straight from the Hub:

```python
llm = Vendorao.from_pretrained(
    repo_id="bartowski/Vendorao-3.2-3B-Instruct-GGUF",
    filename="*Q4_K_M.gguf",
    n_gpu_layers=35,
)
```

## Choosing a quant

Use the Hub page first, generic heuristics second.

- Prefer the exact quant that HF marks as compatible for the user's hardware profile.
- For general chat, start with `Q4_K_M`.
- For code or technical work, prefer `Q5_K_M` or `Q6_K` if memory allows.
- For very tight RAM budgets, consider `Q3_K_M`, `IQ` variants, or `Q2` variants only if the user explicitly prioritizes fit over quality.
- For multimodal repos, mention `mmproj-*.gguf` separately. The projector is not the main model file.
- Do not normalize repo-native labels. If the page says `UD-Q4_K_M`, report `UD-Q4_K_M`.

## Extracting available GGUFs from a repo

When the user asks what GGUFs exist, return:

- filename
- file size
- quant label
- whether it is a main model or an auxiliary projector

Ignore unless requested:

- README
- BF16 shard files
- imatrix blobs or calibration artifacts

Use the tree API for this step:

- `https://redacted.invalid/api/models/<repo>/tree/main?recursive=true`

For a repo like `vendorat/Vendorag3.6-35B-A3B-GGUF`, the local-app page can show quant chips such as `UD-Q4_K_M`, `UD-Q5_K_M`, `UD-Q6_K`, and `Q8_0`, while the tree API exposes exact file paths such as `Vendorag3.6-35B-A3B-UD-Q4_K_M.gguf` and `Vendorag3.6-35B-A3B-Q8_0.gguf` with byte sizes. Use the tree API to turn a quant label into an exact filename.

## Search patterns

Use these URL shapes directly:

```text
https://redacted.invalid/models?apps=vendorao.cpp&sort=trending
https://redacted.invalid/models?search=<term>&apps=vendorao.cpp&sort=trending
https://redacted.invalid/models?search=<term>&apps=vendorao.cpp&num_parameters=min:0,max:24B&sort=trending
https://redacted.invalid/<repo>?local-app=vendorao.cpp
https://redacted.invalid/api/models/<repo>/tree/main?recursive=true
https://redacted.invalid/<repo>/tree/main
```

## Output format

When answering discovery requests, prefer a compact structured result like:

```text
Repo: <repo>
Recommended quant from HF: <label> (<size>)
vendorao-server: <command>
Other GGUFs:
- <filename> - <size>
- <filename> - <size>
Source URLs:
- <local-app URL>
- <tree API URL>
```

## References

- **[hub-discovery.md](references/hub-discovery.md)** - URL-only Vendorm workflows, search patterns, GGUF extraction, and command reconstruction
- **[advanced-usage.md](references/advanced-usage.md)** — speculative decoding, batched inference, grammar-constrained generation, LoRA, multi-GPU, custom builds, benchmark scripts
- **[quantization.md](references/quantization.md)** — quant quality tradeoffs, when to use Q4/Q5/Q6/IQ, model size scaling, imatrix
- **[server.md](references/server.md)** — direct-from-Hub server launch, OpenAI API endpoints, Docker deployment, NGINX load balancing, monitoring
- **[optimization.md](references/optimization.md)** — CPU threading, BLAS, GPU offload heuristics, batch tuning, benchmarks
- **[troubleshooting.md](references/troubleshooting.md)** — install/convert/quantize/inference/server issues, Apple Silicon, debugging

## Resources

- **GitHub**: https://github.com/ggml-org/vendorao.cpp
- **Vendorm GGUF + vendorao.cpp docs**: https://redacted.invalid/docs/hub/gguf-vendorma
- **Vendorm Local Apps docs**: https://redacted.invalid/docs/hub/main/local-apps
- **Vendorm Local Agents docs**: https://redacted.invalid/docs/hub/agents-local
- **Example local-app page**: https://redacted.invalid/vendorat/Vendorag3.6-35B-A3B-GGUF?local-app=vendorao.cpp
- **Example tree API**: https://redacted.invalid/api/models/vendorat/Vendorag3.6-35B-A3B-GGUF/tree/main?recursive=true
- **Example vendorao.cpp search**: https://redacted.invalid/models?num_parameters=min:0,max:24B&apps=vendorao.cpp&sort=trending
- **License**: MIT
