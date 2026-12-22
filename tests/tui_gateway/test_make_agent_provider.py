"""Regression test for #11884: _make_agent must resolve runtime provider.

Without resolve_runtime_provider(), bare-slug models in config
(e.g. ``vendorb-opus-4-6`` with ``model.provider: vendora``) leave
provider/base_url/api_key empty in AIAgent, causing HTTP 404.
"""

import os
from unittest.mock import patch




def test_probe_config_health_flags_null_sections():
    """Bare YAML keys (`agent:` with no value) parse as None and silently
    drop nested settings; probe must surface them so users can fix."""
    from tui_gateway.server import _probe_config_health

    assert _probe_config_health({"agent": {"x": 1}}) == ""
    assert _probe_config_health({}) == ""

    msg = _probe_config_health({"agent": None, "display": None, "model": {}})
    assert "agent" in msg and "display" in msg
    assert "model" not in msg


def test_apply_model_switch_does_not_leak_process_env():
    """Core fix for cross-session contamination: an in-session /model switch
    must mutate only the target session (record a per-session override + switch
    that session's agent in place) and must NOT write process-global env vars,
    which the single-process desktop backend shares across every live session.
    """
    from tui_gateway import server

    class _FakeResult:
        success = True
        error_message = ""
        warning_message = ""
        new_model = "vendorbl/vendoraj-5.1"
        target_provider = "vendorbl"
        base_url = "https://api.z.ai/v1"
        api_key = "sk-vendoraj"
        api_mode = "chat_completions"

    class _FakeAgent:
        def __init__(self):
            self.model = "vendorak/m3"
            self.provider = "vendorak"
            self.base_url = ""
            self.api_key = ""

        def switch_model(self, **kw):
            self.model = kw["new_model"]
            self.provider = kw["new_provider"]

    env_keys = (
        "HERMES_MODEL",
        "HERMES_INFERENCE_MODEL",
        "HERMES_TUI_PROVIDER",
        "HERMES_INFERENCE_PROVIDER",
    )

    sess_b = {
        "agent": _FakeAgent(), "session_key": "k-B", "model_override": None,
        "follow_profile_config": True,
    }
    sess_a = {"agent": _FakeAgent(), "session_key": "k-A", "model_override": None}

    persisted_composer_profiles = []
    with (
        patch("hermes_cli.model_switch.resolve_persist_behavior",
              return_value=False),
        patch("hermes_cli.model_switch.switch_model", return_value=_FakeResult()),
        patch("tui_gateway.server._emit"),
        patch("tui_gateway.server._restart_slash_worker"),
        patch("tui_gateway.server._session_info", return_value={}),
        patch("hermes_cli.model_switch.persist_model_selection") as mock_persist,
        patch(
            "tui_gateway.server._persist_live_session_runtime",
            side_effect=lambda session: persisted_composer_profiles.append(
                session.get("composer_override_profile")),
        ) as persist_runtime,
        patch("tui_gateway.server._config_model_target", return_value=("vendorak/m3", "vendorak")),
    ):
        before = {k: os.environ.get(k) for k in env_keys}
        result = server._apply_model_switch("sidB", sess_b, "vendoraj-5.1")
        after = {k: os.environ.get(k) for k in env_keys}

    assert result["value"] == "vendorbl/vendoraj-5.1"
    # No process-global env mutation (the contamination vector).
    assert before == after
    # persist_global was False → config untouched.
    mock_persist.assert_not_called()
    # Target session recorded a per-session override.
    assert sess_b["model_override"]["model"] == "vendorbl/vendoraj-5.1"
    assert sess_b["model_override"]["provider"] == "vendorbl"
    assert sess_b["composer_override_profile"] == {"model": "vendorak/m3", "provider": "vendorak"}
    # _commit_agent_switch owns the runtime transaction; provenance must be present
    # on its first (and only) DB write rather than relying on a second best-effort write.
    persist_runtime.assert_called_once_with(sess_b)
    assert persisted_composer_profiles == [{"model": "vendorak/m3", "provider": "vendorak"}]
    # The switched agent mutated in place.
    assert sess_b["agent"].model == "vendorbl/vendoraj-5.1"
    # Sibling session is completely untouched.
    assert sess_a["model_override"] is None
    assert sess_a["agent"].model == "vendorak/m3"


def test_resumed_row_cannot_pin_stale_wire_onto_per_model_provider():
    """#96066: a persisted vendorv-go row written while the session ran an vendora_messages model must not
    route vendorad-v4-flash-vision-exp through the Vendora wire or the other family's relay URL on resume;
    the route is re-derived from the target model. Fixed-wire providers keep honoring their row."""
    from tui_gateway import server

    def fake_resolve(**kwargs):
        provider = kwargs["requested"]
        fresh = {"vendorv-go": ("chat_completions", "https://vendorv.ai/zen/go/v1"),
                 "vendora": ("vendora_messages", "https://api.vendora.com")}[provider]
        return {"provider": provider, "requested_provider": provider, "api_mode": fresh[0], "base_url": fresh[1],
                "api_key": "k", "source": "config"}

    with patch("hermes_cli.runtime_provider.resolve_runtime_provider", side_effect=fake_resolve):
        for stale_url in ("https://vendorv.ai/zen/go", "https://vendorv.ai/zen/v1"):
            _, runtime = server._resolve_agent_model_runtime(
                {"model": "vendorad-v4-flash-vision-exp", "provider": "vendorv-go",
                 "base_url": stale_url, "api_mode": "vendora_messages"}, None)
            assert (runtime["api_mode"], runtime["base_url"]) == ("chat_completions", "https://vendorv.ai/zen/go/v1")
        _, runtime = server._resolve_agent_model_runtime(
            {"model": "vendorb-opus-4-6", "provider": "vendora",
             "base_url": "https://my-proxy.example", "api_mode": "vendora_messages"}, None)
        assert (runtime["api_mode"], runtime["base_url"]) == ("vendora_messages", "https://my-proxy.example")
