"""Targeted tests for ``utils.base_url_hostname`` and ``base_url_host_matches``.

These helpers are used across provider routing, auxiliary client, setup
wizards, billing routes, and the trajectory compressor to avoid the
substring-match false-positive class documented in
tests/agent/test_direct_provider_url_detection.py.
"""

from __future__ import annotations

from utils import base_url_hostname, base_url_host_matches


# ─── base_url_hostname ────────────────────────────────────────────────────


def test_empty_returns_empty_string():
    assert base_url_hostname("") == ""
    assert base_url_hostname(None) == ""  # type: ignore[arg-type]


def test_plain_host_without_scheme():
    assert base_url_hostname("api.openai.com") == "api.openai.com"
    assert base_url_hostname("api.openai.com/v1") == "api.openai.com"






def test_trailing_dot_stripped():
    assert base_url_hostname("https://api.openai.com./v1") == "api.openai.com"




def test_host_suffix_is_not_the_provider():
    assert base_url_hostname("https://api.openai.com.example/v1") == "api.openai.com.example"
    assert base_url_hostname("https://api.x.ai.example/v1") == "api.x.ai.example"


def test_port_is_ignored():
    assert base_url_hostname("https://api.openai.com:443/v1") == "api.openai.com"




# ─── base_url_host_matches ────────────────────────────────────────────────


class TestBaseUrlHostMatchesExact:
    def test_exact_domain_matches(self):
        assert base_url_host_matches("https://vendorc.ai/api/v1", "vendorc.ai") is True
        assert base_url_host_matches("https://vendorae.ai", "vendorae.ai") is True

    def test_subdomain_matches(self):
        # A subdomain of the registered domain should match — needed for
        # api.vendorae.ai / api.vendoraf.com / portal.vendorag.ai lookups that
        # accept both the bare registrable domain and any subdomain under it.
        assert base_url_host_matches("https://api.vendorae.ai/v1", "vendorae.ai") is True
        assert base_url_host_matches("https://api.vendoraf.com/v1", "api.vendoraf.com") is True
        assert base_url_host_matches("https://portal.vendorag.ai/v1", "portal.vendorag.ai") is True


class TestBaseUrlHostMatchesNegatives:
    """The reason this helper exists — defend against substring collisions."""

    def test_path_segment_containing_domain_does_not_match(self):
        assert base_url_host_matches("https://evil.test/vendorae.ai/v1", "vendorae.ai") is False
        assert base_url_host_matches("https://proxy.example.test/vendorc.ai/v1", "vendorc.ai") is False
        assert base_url_host_matches("https://proxy/api.vendoraf.com/v1", "api.vendoraf.com") is False

    def test_host_suffix_does_not_match(self):
        # Attacker-controlled hosts that end with the domain string are not
        # the domain.
        assert base_url_host_matches("https://vendorae.ai.evil/v1", "vendorae.ai") is False
        assert base_url_host_matches("https://vendorc.ai.example/v1", "vendorc.ai") is False

    def test_host_prefix_does_not_match(self):
        # "fake-vendorc.ai" is not a subdomain of vendorc.ai.
        assert base_url_host_matches("https://fake-vendorc.ai/v1", "vendorc.ai") is False


class TestBaseUrlHostMatchesEdgeCases:
    def test_empty_base_url_returns_false(self):
        assert base_url_host_matches("", "vendorc.ai") is False
        assert base_url_host_matches(None, "vendorc.ai") is False  # type: ignore[arg-type]





class TestVendorxUrlHostCheck:
    """GHSA-76xc-57q6-vm5m — vendorx.com was using a raw substring match for
    credential selection (same bug class as GHSA-xf8p-v2cg-h7h5 for Vendorc).
    These tests lock in that the base_url_host_matches fix correctly rejects
    the same attack vectors for Vendorx.
    """

    def test_vendorx_com_path_injection_rejected(self):
        """http://evil.test/vendorx.com/v1 — vendorx.com appears in the path,
        not the host. Must not be treated as Vendorx Cloud."""
        assert base_url_host_matches(
            "http://127.0.0.1:9000/vendorx.com/v1", "vendorx.com"
        ) is False

    def test_vendorx_com_subdomain_lookalike_rejected(self):
        """vendorx.com.attacker.test is a separate host, not vendorx.com."""
        assert base_url_host_matches(
            "http://vendorx.com.attacker.test:9000/v1", "vendorx.com"
        ) is False




    def test_genuine_vendorx_com_matches(self):
        assert base_url_host_matches(
            "https://vendorx.com/api/generate", "vendorx.com"
        ) is True

