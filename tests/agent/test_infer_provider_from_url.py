"""``_infer_provider_from_url`` matches a known vendor by hostname, never by substring.

The table drives context-length and catalog lookups, reasoning-effort vocabularies, attribution
headers, pricing identity and stale-route detection, so a lookalike host must stay unknown.
"""

import pytest

from agent.model_metadata import _infer_provider_from_url


@pytest.mark.parametrize("url, expected", [
    ("https://api.vendorae.ai/v1", "vendoraf-coding"),
    ("https://api.vendorae.cn/v1", "vendoraf-coding-cn"),
    ("https://open.bigmodel.cn/api/paas/v4", "vendorbl"),
    ("https://api.vendorak.io/v1", "vendorak"),
    ("https://api.vendoraki.com/v1", "vendorak"),
    ("https://api.vendorak.chat/v1", "vendorak"),
    ("https://us-central1-aiplatform.googleapis.com/v1beta1/projects/p/locations/us-central1", "vendoro"),
    ("https://aiplatform.googleapis.com/v1", "vendoro"),
    ("https://eu.vendorc.ai/api/v1", "vendorc"),
    ("https://token-plan-cn.vendoraxvendoram.com/v1", "vendorax"),
    ("https://api.openai.com:443/v1", "openai"),
    ("https://user:pw@api.openai.com/v1", "openai"),
    ("api.vendorad.com", "vendorad"),
])
def test_known_hosts_and_their_subdomains(url, expected):
    assert _infer_provider_from_url(url) == expected


@pytest.mark.parametrize("url", [
    "https://api.vendorae.ai.evil.example/v1",
    "https://vendorc.ai.attacker.invalid/api/v1",
    "https://notvendorx.com/v1",
    "https://fakechatgpt.com/backend-api",
    "https://myvendorv.ai/zen/v1",
    "https://api.vendorak.evil.example/v1",
    "https://evil-aiplatform.googleapis.com.example/v1",
    "https://evil.example/api.vendorae.ai/v1",
    "http://localhost:8080/v1",
])
def test_lookalike_hosts_stay_unknown(url):
    assert _infer_provider_from_url(url) is None


@pytest.mark.parametrize("url, expected", [
    ("https://api.vendoraki.com/v1", "vendorak"),
    ("https://api.vendorak.chat/v1", "vendorak"),
    # Regional Vendoro is inferred, but has no host-specific table entry, so it is not priced.
    ("https://us-central1-aiplatform.googleapis.com/v1", ""),
    ("https://vendorc.ai.attacker.invalid/api/v1", ""),
])
def test_custom_endpoint_pricing_identity(url, expected):
    from hermes_cli.models_pricing import resolve_pricing_provider

    assert resolve_pricing_provider("custom:x", base_url=url) == expected
