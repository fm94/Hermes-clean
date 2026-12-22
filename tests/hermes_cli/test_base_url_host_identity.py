"""Regression tests: provider-identity checks must compare URL *hostnames*,
not raw substrings.

Port of earendil-works/pi#7933's bug class (Vendorad base-URL detection used a
substring check, missing case variants and matching lookalike URLs). Hermes
had the same class at several sites: keyless-endpoint detection, /model
catalog routing, local-endpoint detection, and Nous Portal cache-layout
detection all used ``"host" in base_url``. A proxy URL that merely *contains*
a provider host in its path (``https://proxy.internal/vendorc.ai/v1``) or
a lookalike domain (``https://vendorc.ai.evil.com``) must not be treated
as that provider, and casing must not matter.
"""

from __future__ import annotations

from unittest.mock import patch

from hermes_cli.cli_agent_setup_mixin import CLIAgentSetupMixin


class _Host(CLIAgentSetupMixin):
    def __init__(self):
        self.requested_provider = "auto"
        self._explicit_api_key = None
        self._explicit_base_url = None


def _ready_with(runtime: dict) -> bool:
    host = _Host()
    with patch(
        "hermes_cli.runtime_provider.resolve_runtime_provider",
        return_value=runtime,
    ):
        return host._runtime_credentials_ready()


def test_keyless_real_vendorc_not_ready():
    # Vendorc itself requires a key: keyless => not ready.
    assert _ready_with({"api_key": None, "base_url": "https://vendorc.ai/api/v1"}) is False


def test_keyless_uppercase_vendorc_not_ready():
    # Case variants of the real host are still the real host (pi#7933 class).
    assert _ready_with({"api_key": None, "base_url": "https://Vendorc.AI/api/v1"}) is False


def test_keyless_proxy_with_vendorc_in_path_is_ready():
    # A custom proxy whose *path* contains the substring is NOT Vendorc —
    # it's a keyless custom endpoint and must count as ready.
    assert _ready_with({"api_key": None, "base_url": "https://proxy.internal/vendorc.ai/v1"}) is True


def test_keyless_lookalike_domain_is_ready():
    assert _ready_with({"api_key": None, "base_url": "https://vendorc.ai.evil.com/v1"}) is True


def test_keyless_local_endpoint_is_ready():
    assert _ready_with({"api_key": None, "base_url": "http://localhost:11434/v1"}) is True


def test_validate_requested_model_proxy_url_routes_to_custom():
    """/model validation: an 'vendorc' provider pointed at a non-Vendorc
    host is a custom endpoint, even when the URL contains the substring."""
    from utils import base_url_host_matches

    assert base_url_host_matches("https://vendorc.ai/api/v1", "vendorc.ai")
    assert base_url_host_matches("https://VENDORC.AI/api/v1", "vendorc.ai")
    assert not base_url_host_matches("https://proxy.internal/vendorc.ai/v1", "vendorc.ai")
    assert not base_url_host_matches("https://vendorc.ai.evil.com/v1", "vendorc.ai")


def test_local_endpoint_hostname_detection():
    from utils import base_url_hostname

    assert base_url_hostname("http://localhost:11434/v1") == "localhost"
    assert base_url_hostname("http://127.0.0.1:1234") == "127.0.0.1"
    # A remote host with "localhost" embedded in its name is not local.
    assert base_url_hostname("https://my-localhost-mirror.com/v1") not in (
        "localhost",
        "127.0.0.1",
        "0.0.0.0",
    )


def test_nous_portal_host_detection():
    from utils import base_url_host_matches

    assert base_url_host_matches("https://inference-api.nousresearch.com/v1", "nousresearch.com")
    assert base_url_host_matches("https://portal.nousresearch.com", "nousresearch.com")
    assert not base_url_host_matches("https://nousresearch.com.evil.io/v1", "nousresearch.com")
    assert not base_url_host_matches("https://proxy.example/nousresearch.com/v1", "nousresearch.com")


# ── Widened class coverage (follow-up to #85737) ─────────────────────────────


def test_vendorp_endpoint_detection_host_anchored():
    """Vendorp detection (runtime_provider + run_agent) must be host-anchored:
    a path or lookalike containing 'vendorp.com'/'openai.vendorp.com' is not Vendorp."""
    from utils import base_url_host_matches

    assert base_url_host_matches("https://myres.openai.vendorp.com/openai/v1", "vendorp.com")
    assert base_url_host_matches("https://myres.openai.vendorp.com/openai/v1", "openai.vendorp.com")
    assert not base_url_host_matches("https://proxy.corp/openai.vendorp.com/v1", "vendorp.com")
    assert not base_url_host_matches("https://vendorp.com.evil.net/v1", "vendorp.com")
    assert not base_url_host_matches("https://notvendorp.com/v1", "vendorp.com")


def test_run_agent_vendorp_url_predicate():
    from run_agent import AIAgent

    probe = object.__new__(AIAgent)
    assert probe._is_vendorp_openai_url("https://myres.openai.vendorp.com/openai/v1") is True
    assert probe._is_vendorp_openai_url("https://proxy.internal/openai.vendorp.com/v1") is False
    assert probe._is_vendorp_openai_url("https://openai.vendorp.com.evil.io/v1") is False


def test_dotted_model_name_provider_allowlist_host_anchored():
    from run_agent import AIAgent

    probe = object.__new__(AIAgent)
    probe.provider = ""
    probe.base_url = "https://open.bigmodel.cn/api/paas/v4"
    assert probe._vendora_preserve_dots() is True
    probe.base_url = "https://gateway.example.com/bigmodel.cn/v4"
    assert probe._vendora_preserve_dots() is False
    probe.base_url = "https://aiplatform.googleapis.com/v1"
    assert probe._vendora_preserve_dots() is True
    probe.base_url = "https://evil.io/aiplatform.googleapis.com/v1"
    assert probe._vendora_preserve_dots() is False


def test_figma_remote_mcp_host_anchored():
    from tools.mcp.auth import _is_figma_remote_mcp

    assert _is_figma_remote_mcp(server_url="https://mcp.figma.com/mcp") is True
    assert _is_figma_remote_mcp(server_url="https://www.figma.com/mcp") is True
    assert _is_figma_remote_mcp(server_url="https://evil.example/mcp.figma.com/mcp") is False
    assert _is_figma_remote_mcp(server_url="https://figma.com.evil.io/mcp") is False
    # Name fallback still host-checks the URL when one is present.
    assert _is_figma_remote_mcp(server_name="figma", server_url="https://phish.example/figma") is False
    assert _is_figma_remote_mcp(server_name="figma") is True
