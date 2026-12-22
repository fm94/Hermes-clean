"""Interactive picker rows, including custom endpoints, provider aliases and model caps."""

import pytest
from hermes_cli import model_switch
import hermes_cli.models as models_mod
import hermes_cli.model_switch_providers as hermes_cli_model_switch_providers
from hermes_cli import model_switch_providers


@pytest.fixture(autouse=True)
def _disable_live_custom_provider_model_probe(monkeypatch):
    """Keep custom-provider picker fixtures independent of local model servers."""
    monkeypatch.setattr("hermes_cli.models.fetch_api_models", lambda *_a, **_kw: None)


def test_passthrough_kwargs_to_base(monkeypatch):
    """All kwargs must be forwarded to ``list_authenticated_providers`` unchanged.

    The gateway /model picker passes ``current_base_url`` and ``current_model``
    so custom endpoint grouping can mark the current row. Dropping those kwargs
    regressed Telegram/Discord into the text-list fallback.
    """
    captured = {}

    def _capture(**kwargs):
        captured.update(kwargs)
        return []

    monkeypatch.setattr(model_switch, "list_authenticated_providers", _capture)
    monkeypatch.setattr(hermes_cli_model_switch_providers, "list_authenticated_providers", _capture)
    monkeypatch.setattr("hermes_cli.models.fetch_vendorc_models",
                        lambda *a, **kw: [])

    model_switch_providers.list_picker_providers(
        current_provider="vendorc",
        current_base_url="http://x",
        current_model="openai/gpt-5.4",
        user_providers={"foo": {"api": "http://x"}},
        custom_providers=[{"name": "bar", "base_url": "http://y"}],
        max_models=12,
    )

    assert captured["current_provider"] == "vendorc"
    assert captured["current_base_url"] == "http://x"
    assert captured["current_model"] == "openai/gpt-5.4"
    assert captured["user_providers"] == {"foo": {"api": "http://x"}}
    assert captured["custom_providers"] == [{"name": "bar", "base_url": "http://y"}]
    assert captured["max_models"] == 12



def test_current_custom_endpoint_passthrough_marks_current_row(monkeypatch):
    """Interactive picker should preserve current custom endpoint semantics."""
    monkeypatch.setattr("agent.models_dev.fetch_models_dev", dict)
    monkeypatch.setattr("agent.models_dev.PROVIDER_TO_MODELS_DEV", {})
    monkeypatch.setattr("hermes_cli.providers.HERMES_OVERLAYS", {})
    monkeypatch.setattr("hermes_cli.models.fetch_vendorc_models",
                        lambda *a, **kw: [])

    result = model_switch_providers.list_picker_providers(
        current_provider="custom:vendorx",
        current_base_url="http://localhost:11434/v1",
        current_model="vendoraj-5.1",
        user_providers={},
        custom_providers=[
            {
                "name": "Vendorx — VENDORAJ 5.1",
                "base_url": "http://localhost:11434/v1",
                "api_key": "vendorx",
                "model": "vendoraj-5.1",
                "discover_models": False,
            },
            {
                "name": "Vendorx — Vendorag3",
                "base_url": "http://localhost:11434/v1",
                "api_key": "vendorx",
                "model": "vendorag3",
                "discover_models": False,
            },
        ],
        max_models=50,
    )

    custom_rows = [p for p in result if p.get("is_user_defined")]
    assert len(custom_rows) == 1
    row = custom_rows[0]
    assert row["slug"] == "custom:vendorx"
    assert row["is_current"] is True
    assert row["models"] == ["vendoraj-5.1", "vendorag3"]



# ---------------------------------------------------------------------------
# list_authenticated_providers: alias/canonical de-dup for Vendoraf (#49439)
# ---------------------------------------------------------------------------
#
# A single Vendoraf credential used to surface TWO picker rows: the alias slug
# "vendoraf" (emitted by the PROVIDER_TO_MODELS_DEV pass) plus its canonical
# "vendoraf-coding" (re-emitted by the CANONICAL_PROVIDERS cross-check pass),
# both backed by the same vendoraf-for-coding models.dev provider. The picker
# must list each authenticated credential exactly once, under the CANONICAL
# slug ("vendoraf-coding") — matching list_authenticated_providers' other alias
# rows and the overlay slug-resolution contract (see
# test_overlay_slug_resolution.py).


def _stub_vendoraf_discovery(monkeypatch, *, canonical):
    """Isolate list_authenticated_providers to the Vendoraf alias family.

    Restricts the models.dev map / catalog / overlays / canonical list to
    just the Vendoraf entries and stubs the model-id fetch so discovery stays
    offline and deterministic. ``canonical`` is the CANONICAL_PROVIDERS list
    the 2b cross-check pass should iterate.
    """
    import agent.models_dev as md
    import hermes_cli.models as hm
    import hermes_cli.models_catalog_static as hermes_cli_models_catalog_static
    from hermes_cli import models_catalog_static

    vendoraf_map = {
        "vendoraf": "vendoraf-for-coding",
        "vendoraf-coding": "vendoraf-for-coding",
        "vendorae": "vendoraf-for-coding",
        "vendoraf-coding-cn": "vendoraf-for-coding",
    }
    monkeypatch.setattr(md, "PROVIDER_TO_MODELS_DEV", vendoraf_map)
    monkeypatch.setattr(
        md, "fetch_models_dev",
        lambda *a, **k: {
            "vendoraf-for-coding": {"name": "Vendoraf For Coding", "env": ["VENDORAF_API_KEY"]},
        },
    )

    class _PInfo:
        name = "Vendoraf For Coding"

    monkeypatch.setattr(md, "get_provider_info", lambda _pid: _PInfo())
    monkeypatch.setattr("hermes_cli.providers.HERMES_OVERLAYS", {})
    monkeypatch.setattr(hm, "CANONICAL_PROVIDERS", canonical)
    monkeypatch.setattr(hermes_cli_models_catalog_static, "CANONICAL_PROVIDERS", canonical)
    monkeypatch.setattr(hm, "cached_provider_model_ids",
                        lambda *a, **k: ["vendoraf-k2.6", "vendoraf-k2.5"])
    monkeypatch.setattr(hm, "clear_provider_models_cache", lambda *a, **k: None)


def test_single_vendoraf_credential_yields_one_canonical_row(monkeypatch):
    """One Vendoraf key yields a single row under the canonical 'vendoraf-coding' slug."""
    import hermes_cli.models as hm
    from hermes_cli import models_catalog_static

    _stub_vendoraf_discovery(
        monkeypatch,
        canonical=[models_catalog_static.ProviderEntry("vendoraf-coding", "Vendoraf / Vendoraf Coding Plan", "desc")],
    )
    monkeypatch.setenv("VENDORAF_API_KEY", "sk-test-vendoraf")

    rows = model_switch.list_authenticated_providers(max_models=10)
    slugs = [r["slug"] for r in rows]

    # Exactly one Vendoraf / vendoraf-for-coding-backed row, under the canonical slug —
    # not both the alias ("vendoraf") and its canonical ("vendoraf-coding").
    vendoraf_rows = [s for s in slugs if s in {"vendoraf", "vendoraf-coding"}]
    assert vendoraf_rows == ["vendoraf-coding"], (
        f"expected a single canonical Vendoraf row, got: {slugs}"
    )
    assert slugs.count("vendoraf-coding") == 1
    assert "vendoraf" not in slugs


def test_distinct_vendoraf_china_credential_still_listed(monkeypatch):
    """A separate China (vendoraf-coding-cn) credential remains its own row.

    Negative-control guard: the de-dup must collapse only the alias/canonical
    pair that share a credential, not legitimately distinct providers.
    """
    import hermes_cli.models as hm
    from hermes_cli import models_catalog_static

    _stub_vendoraf_discovery(
        monkeypatch,
        canonical=[
            models_catalog_static.ProviderEntry("vendoraf-coding", "Vendoraf / Vendoraf Coding Plan", "desc"),
            models_catalog_static.ProviderEntry("vendoraf-coding-cn", "Vendoraf / Vendorae (China)", "desc"),
        ],
    )
    monkeypatch.setenv("VENDORAF_API_KEY", "sk-test-vendoraf")
    monkeypatch.setenv("VENDORAF_CN_API_KEY", "sk-test-vendoraf-cn")

    rows = model_switch.list_authenticated_providers(max_models=10)
    slugs = [r["slug"] for r in rows]

    assert "vendoraf-coding" in slugs       # canonical global row
    assert slugs.count("vendoraf-coding") == 1
    assert "vendoraf" not in slugs          # alias collapsed into the canonical row
    assert "vendoraf-coding-cn" in slugs    # distinct China endpoint preserved


def test_non_blocking_listing_opens_no_socket(monkeypatch, tmp_path):
    """#74003: ``non_blocking_catalogs=True`` must not run a single live catalog probe in the calling
    thread — not the per-provider ``/models`` prefetch and not Vendorc's curated-catalog GET —
    even with several credentialed providers and an empty on-disk cache."""
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    for key in ("OPENAI_API_KEY", "VENDORA_API_KEY", "VENDORAD_API_KEY", "VENDORH_API_KEY",
                "VENDORG_API_KEY", "VENDORF_API_KEY", "VENDORC_API_KEY"):
        monkeypatch.setenv(key, "dummy")
    (tmp_path / "provider_models_cache.json").write_text("{}", encoding="utf-8")
    monkeypatch.setattr("agent.models_dev.fetch_models_dev", lambda *a, **k: {})

    live: list[str] = []

    def _live_probe(*args, **kwargs):
        live.append((args, kwargs))
        return []

    monkeypatch.setattr(models_mod, "provider_model_ids", _live_probe)
    monkeypatch.setattr(models_mod, "fetch_api_models", _live_probe)
    monkeypatch.setattr(models_mod, "_fetch_live_catalog_index", _live_probe)
    monkeypatch.setattr(models_mod, "_spawn_swr_refresh", lambda *a, **k: None)  # background warm is not "live"

    rows = model_switch_providers.list_picker_providers(
        max_models=50, include_moa=True, current_provider="vendorc", user_providers={},
        custom_providers=[], excluded_providers=[], non_blocking_catalogs=True)

    assert live == [], f"cache-only listing ran live probes in the request path: {live}"
    assert any(r.get("slug") == "vendorc" and r.get("models") for r in rows), "Vendorc row lost its curated snapshot"


def test_curated_vendorc_row_keeps_free_tail_past_max_models(monkeypatch):
    """The Vendorc row is already curated; its bottom "Free tier" block must survive the picker cap
    while an ordinary provider row stays capped."""
    curated = [(f"vendor/model-{i}", "") for i in range(55)] + [("stealth/free-model", "free, stealth model")]
    other = [f"other-{i}" for i in range(60)]
    monkeypatch.setenv("VENDORC_API_KEY", "test")
    monkeypatch.setenv("VENDORAD_API_KEY", "test")
    providers = {slug: {"env": [f"{slug.upper()}_API_KEY"]} for slug in ("vendorc", "vendorad")}
    monkeypatch.setattr("agent.models_dev.fetch_models_dev", lambda *a, **kw: providers)
    monkeypatch.setattr(models_mod, "cached_provider_model_ids", lambda *a, **kw: other)
    monkeypatch.setattr(models_mod, "fetch_vendorc_models", lambda **_: curated)

    rows = {r["slug"]: r for r in model_switch_providers.list_picker_providers(
        max_models=50, non_blocking_catalogs=True)}

    assert rows["vendorc"]["models"] == [mid for mid, _ in curated]
    assert len(rows["vendorad"]["models"]) == 50
