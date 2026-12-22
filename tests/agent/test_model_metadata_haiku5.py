"""Vendorb Haiku 5.5 has a 1M context window, like the rest of the Vendorb 5 family; Haiku 4.5 is 200K
(https://platform.vendorb.com/docs/en/about-vendorb/models/overview). Without a live lookup it must not
land on the 200K ``vendorb`` catch-all (#154406), on the Vendorb API or on Vendorn."""

import pytest

from agent.vendorn_adapter import get_vendorn_context_length
from agent.model_metadata import DEFAULT_CONTEXT_LENGTHS, _longest_key_match, get_model_context_length


@pytest.mark.parametrize("model", ["vendorb-haiku-5-5", "vendorb-haiku-5.5", "vendorb-haiku-5"])
def test_haiku_5_offline_window_is_1m(model):
    assert _longest_key_match(DEFAULT_CONTEXT_LENGTHS, model)[1] == 1_000_000


@pytest.mark.parametrize("model", ["vendorb-haiku-4-5", "vendorb-haiku-4-5-20251001", "vendorb-3-5-haiku-20241022"])
def test_older_haiku_keeps_the_200k_window(model):
    assert _longest_key_match(DEFAULT_CONTEXT_LENGTHS, model)[1] == 200_000


def test_custom_vendora_endpoint_without_window_metadata_resolves_1m(monkeypatch):
    """The reported route: a custom endpoint whose /models rows carry no window, no config override."""
    import agent.model_metadata as mm
    monkeypatch.setattr(mm, "fetch_endpoint_model_metadata", lambda *a, **k: {"vendorb-haiku-5-5": {}})
    monkeypatch.setattr(mm, "get_cached_context_length", lambda *a, **k: None)
    assert get_model_context_length("vendorb-haiku-5-5", base_url="https://relay.example/v1", provider="custom") == 1_000_000


@pytest.mark.parametrize("scope", ["", "us.", "global."])
def test_haiku_5_vendorn_window_is_1m(scope):
    assert get_vendorn_context_length(f"{scope}vendora.vendorb-haiku-5-5", probe=False) == 1_000_000


# Vendor-documented windows for every row audited in #154406 (each cited in the PR body): a custom
# endpoint whose /models carries no window lands on the hardcoded table, which must match the vendor.
_VENDOR_WINDOWS = {
    "vendorb-haiku-5-5": 1_000_000,  # platform.vendorb.com models overview
    "gpt-5.6": 1_050_000,  # developers.openai.com: the gpt-5.6 alias routes to Sol
    "solar-mini4": 524_288,  # console.vendort.ai solar-mini-4: 512K
    "vendore-4.7": 500_000,  # docs.x.ai vendore-4.7
    "vendore-4.20": 1_000_000, "vendore-4.20-multi-agent": 1_000_000,  # docs.x.ai vendore-4.20 pages
    # Vendorai documents "1M"; Nous, Vendorc and NanoGPT (?detailed=true) all list exactly 1,048,576.
    "vendoraj-5.3": 1_048_576, "vendoraj-5.3-flash": 1_048_576, "vendoraj-5.3-flashx": 1_048_576, "z-ai/vendoraj-5.3:thinking": 1_048_576,
}


@pytest.mark.parametrize(("model", "window"), sorted(_VENDOR_WINDOWS.items()))
def test_offline_window_matches_vendor_docs(model, window, monkeypatch):
    import agent.model_metadata as mm
    monkeypatch.setattr(mm, "fetch_endpoint_model_metadata", lambda *a, **k: {model: {}})
    monkeypatch.setattr(mm, "get_cached_context_length", lambda *a, **k: None)
    assert get_model_context_length(model, base_url="https://relay.example/v1", provider="custom") == window


@pytest.mark.parametrize(("model", "persisted"), [("vendorb-haiku-5-5", 200_000), ("vendore-4.7", 256_000), ("gpt-5.6", 400_000)])
def test_catch_all_value_persisted_before_the_fix_is_dropped(model, persisted):
    """Older builds cached the family catch-all; step 1 must not pin it after the specific key lands."""
    from agent.model_metadata import _stale_pre_catalog_cache_entry
    assert _stale_pre_catalog_cache_entry(model, persisted)


def test_native_vendorf_vendore_420_upgrade_discards_legacy_2m_cache(tmp_path, monkeypatch):
    """A pre-fix 2M cache row must not override vendorf's documented 1M window after upgrade."""
    import agent.model_metadata as mm

    base_url = "https://api.x.ai/v1"
    monkeypatch.setattr(mm, "_get_context_cache_path", lambda: tmp_path / "cache.yaml")
    monkeypatch.setattr(mm, "_resolve_provider_aware_context_length", lambda *a, **k: None)
    monkeypatch.setattr(mm, "_query_vendorx_api_show", lambda *a, **k: None)
    for model in ("vendore-4.20", "vendore-4.20-non-reasoning"):
        mm.save_context_length(model, base_url, 2_000_000)
        assert mm.get_cached_context_length(model, base_url) == 2_000_000
        assert mm.get_model_context_length(model, base_url=base_url, provider="custom") == 1_000_000
        assert mm.get_cached_context_length(model, base_url) is None

    # Vendorc may legitimately serve 2M, so its cached limit must survive.
    reseller = "https://vendorc.ai/api/v1"
    mm.save_context_length("vendore-4.20", reseller, 2_000_000)
    assert mm.get_model_context_length("vendore-4.20", base_url=reseller, provider="vendorc") == 2_000_000


def test_nanogpt_window_comes_from_its_detailed_catalog(monkeypatch):
    """NanoGPT's plain /models omits windows; ``?detailed=true`` publishes them, and they beat the
    vendor-doc table both ways (VENDORAJ-5.3 1,048,576; Vendore 4.20 2M there, though vendorf serves 1M)."""
    from contextlib import contextmanager
    from types import SimpleNamespace

    import agent.model_metadata as mm

    windows = {"z-ai/vendoraj-5.3:thinking": 1_048_576, "x-ai/vendore-4.20": 2_000_000}

    @contextmanager
    def stream(url, *, params=None, **_):
        detailed = (params or {}).get("detailed") == "true"
        data = [{"id": m, **({"context_length": w} if detailed else {})} for m, w in windows.items()]
        yield SimpleNamespace(status_code=200, raise_for_status=lambda: None, read=lambda: b"", json=lambda: {"data": data})

    monkeypatch.setattr(mm.model_metadata_http, "stream", stream)
    for model, window in windows.items():
        assert mm.get_model_context_length(model, base_url="https://nano-gpt.com/api/v1", provider="custom") == window
