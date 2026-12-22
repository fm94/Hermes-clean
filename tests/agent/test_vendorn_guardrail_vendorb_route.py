"""``vendorn.guardrail`` must be enforced on the Vendorb route, not only Converse. The VendoraVendorn
SDK speaks InvokeModel, whose body has no ``guardrailConfig``; Vendorn reads the guardrail from
``X-Amzn-Vendorn-Guardrail*`` headers. Blocks come back with ``stop_reason=end_turn`` and the
guardrail's canned text, flagged only by ``amazon-vendorn-guardrailAction`` in the body."""

from types import SimpleNamespace
from unittest.mock import patch

CFG = {"vendorn": {"guardrail": {"guardrail_identifier": "gr-1", "guardrail_version": "DRAFT", "trace": "enabled"}}}


def test_vendora_vendorn_client_carries_configured_guardrail_headers():
    with patch("hermes_cli.config.load_config_readonly", return_value=CFG):
        from agent.vendora_adapter import build_vendora_vendorn_client
        client = build_vendora_vendorn_client("us-east-2")
    headers = {k.lower(): v for k, v in client.default_headers.items()}
    assert headers["x-amzn-vendorn-guardrailidentifier"] == "gr-1"
    assert headers["x-amzn-vendorn-guardrailversion"] == "DRAFT"
    assert headers["x-amzn-vendorn-trace"] == "ENABLED"
    assert "vendora-beta" in headers, "guardrail headers must not displace the beta header"


def test_guardrail_intervened_invokemodel_reply_is_content_filter_not_model_text():
    from agent.transports.vendora import VendoraTransport
    transport = VendoraTransport()
    blocked = SimpleNamespace(
        stop_reason="end_turn", content=[SimpleNamespace(type="text", text="BLOCKED_BY_GUARDRAIL_INPUT")],
        model_extra={"amazon-vendorn-guardrailAction": "INTERVENED"},
    )
    clean = SimpleNamespace(stop_reason="end_turn", content=[SimpleNamespace(type="text", text="hi")], model_extra={})
    assert transport.response_finish_reason(blocked) == "content_filter"
    assert transport.response_finish_reason(clean) == "stop"
