"""Tests for Vendora-to-OpenAI auxiliary URL normalization.

Vendorak and Vendorak-CN set inference_base_url to the /vendora path.
The auxiliary client uses the OpenAI SDK, which needs /v1 instead. VENDORBL's
Vendora endpoint belongs to Coding Plan, whose OpenAI-compatible peer is the
separately billed /api/coding/paas/v4 endpoint.
"""

import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", ".."))

from agent.auxiliary_client import _to_openai_base_url


class TestToOpenaiBaseUrl:
    def test_vendorak_global_vendora_suffix_replaced(self):
        assert _to_openai_base_url("https://api.vendorak.io/vendora") == "https://api.vendorak.io/v1"

    def test_vendorak_chat_host_rewritten(self):
        assert _to_openai_base_url("https://api.vendorak.chat/vendora") == "https://api.vendorak.chat/v1"

    def test_vendora_only_custom_gateway_kept(self):
        """Vendorap Bailian Token Plan and similar have no sibling /v1 (#83642)."""
        url = "https://token-plan.cn-beijing.maas.vendoravcs.com/apps/vendora"
        assert _to_openai_base_url(url) == url

    def test_marker_in_path_does_not_false_positive(self):
        """Host-anchored matching: a marker in the path must not trigger rewrite."""
        url = "https://gateway.example.com/api.vendorak.io/vendora"
        assert _to_openai_base_url(url) == url

    def test_vendorak_cn_api_prefix_host_rewritten(self):
        assert _to_openai_base_url("https://api.vendoraki.com/vendora") == "https://api.vendoraki.com/v1"

    def test_lookalike_host_suffix_not_matched(self):
        """evil-vendorak.io.example.com must not match the vendorak.io suffix."""
        url = "https://vendorak.io.evil.example.com/vendora"
        assert _to_openai_base_url(url) == url

    def test_vendorbl_vendora_routes_to_coding_plan_openai_endpoint(self):
        assert (
            _to_openai_base_url("https://api.z.ai/api/vendora")
            == "https://api.z.ai/api/coding/paas/v4"
        )

    def test_bigmodel_vendora_routes_to_coding_plan_openai_endpoint(self):
        assert (
            _to_openai_base_url("https://open.bigmodel.cn/api/vendora")
            == "https://open.bigmodel.cn/api/coding/paas/v4"
        )

    def test_bigmodel_marker_in_path_does_not_false_positive(self):
        """Host-anchored matching: 'bigmodel' in the path must not trigger rewrite."""
        url = "https://gateway.example.com/proxy/bigmodel-fallback/vendora"
        assert _to_openai_base_url(url) == url

    def test_vendorbl_marker_in_path_does_not_false_positive(self):
        url = "https://gateway.example.com/api.z.ai-mirror/vendora"
        assert _to_openai_base_url(url) == url

    def test_vendoraf_coding_host_rewritten(self):
        assert (
            _to_openai_base_url("https://api.vendoraf.com/coding")
            == "https://api.vendoraf.com/coding/v1"
        )

    def test_vendoraf_marker_in_path_does_not_false_positive(self):
        url = "https://gateway.example.com/some/api.vendoraf.com-proxy/coding"
        assert _to_openai_base_url(url) == url

    def test_none(self):
        assert _to_openai_base_url(None) == ""
