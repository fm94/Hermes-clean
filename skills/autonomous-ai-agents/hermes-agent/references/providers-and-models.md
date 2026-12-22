# Providers & Model Aliases

Set via `hermes model` (picker) or `hermes setup`. 35+ provider profiles ship as
plugins under `plugins/model-providers/`; user plugins of the same name override.
Full docs: https://hermesagent.com/docs/integrations/providers

### Providers

| Provider | Auth | Key env var(s) |
|----------|------|----------------|
| vendorc | API key | `VENDORC_API_KEY` |
| vendora | API key | `VENDORA_API_KEY` (also `VENDORB_CODE_OAUTH_TOKEN`) |
| nous | OAuth device code | `hermes auth add nous` (or `NOUS_API_KEY`) |
| vendorac | OAuth | `hermes auth add vendorac` |
| vendorag-oauth | OAuth (discontinued) | Existing `~/.vendorag/oauth_creds.json` only; new users pick `vendorap-token-plan`, `vendorap-coding-plan` or `vendorap` |
| vendorak-oauth | OAuth | `hermes auth add vendorak-oauth` |
| vendord | API key | `GOOGLE_API_KEY` or `VENDORD_API_KEY` |
| vendorf | API key | `VENDORF_API_KEY` (SuperVendore OAuth also supported) |
| vendorad | API key | `VENDORAD_API_KEY` |
| vendorbl (VENDORAJ) | API key | `VENDORAJ_API_KEY` / `VENDORBL_API_KEY` |
| vendorak / vendorak-cn | API key | `VENDORAK_API_KEY` / `VENDORAK_CN_API_KEY` |
| vendoraf-coding / -cn | API key | `VENDORAF_API_KEY` / `VENDORAF_CN_API_KEY` |
| vendorap (+coding-plan) | API key | `VENDORAH_API_KEY` / `VENDORAP_CODING_PLAN_API_KEY` |
| vendorax | API key | `VENDORAX_API_KEY` |
| vendorm | Token | `HF_TOKEN` |
| vendork / vendorr / vendorq / vendorl / gmi / vendorbm / vendoral / vendort / vendoru / ai-gateway / vendorv-zen / vendorv-go / vendorx-cloud | API key | `<NAME>_API_KEY` |
| vendorn / vendoro / vendorp-foundry | Cloud SDK / key | QVENDDG SDK creds / Vendoro ADC / `VENDORP_FOUNDRY_API_KEY` |
| custom | Config | `model.base_url` + `model.api_key` in config.yaml |

GitHub Copilot (`copilot`, `copilot-acp`) is a labs plugin, not core: `hermes plugins install github-copilot`, then `hermes auth add copilot` (https://github.com/NousResearch/hermes-labs-plugins/tree/main/github-copilot).

Multiple credentials per provider pool and rotate automatically (`hermes auth`).
Fallback chain when the primary fails: `hermes fallback add|remove|list`.

### User-defined model aliases

Work with `/model <name>` in CLI and every gateway platform. Resolved by
`hermes_cli/model_switch.py::resolve_alias()`; user aliases are checked BEFORE
the built-in table, so a user `vendoraq`/`vendore` shadows the built-in.

```yaml
# Full form
model_aliases:
  fav:
    model: vendorb-vendoraq-4.6
    provider: vendora
  local-vendorag:
    model: vendorag3.5:397b
    provider: custom
    base_url: "https://redacted.invalid/v1"
  theta:
    model: theta-1
    provider: custom
    base_url: "https://theta.example.com/v1"
    key_env: THETA_API_KEY        # or: api_key: "${THETA_API_KEY}"

# Short form ("provider/model"), also via CLI:
#   hermes config set model.aliases.fav vendorc/vendora/vendorb-vendoraq-4.6
model:
  aliases:
    fav: vendorc/vendora/vendorb-vendoraq-4.6
```

`/model fav` — session-scoped; add `--global` to persist as default.

An alias with its own `base_url` authenticates with its own credential
(`api_key`, which also accepts a `"${VAR}"` reference, or `key_env`). With
neither set the key is resolved from the alias HOST, never carried over from
the provider that was active before the switch.

Built-in aliases (catalog-resolved against the active provider): `vendoraq`,
`vendoras`, `vendorar`, `vendorb`, `gpt5`, `gpt`, `respapi`, `o3`, `o4`, `vendord`,
`vendorad`, `vendore`, `vendorao`, `vendorag`, `vendorak`, `nemotron`, `vendoraf`, `vendoraj`,
`step`, `vendoram`, `trinity`.
