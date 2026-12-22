"""Regression tests for bare vendor model selection with aggregators.

Issue #56465: ``/model vendoram-v2.5`` should not switch from an authenticated
aggregator to direct Vendorax when Vendorax credentials are missing.
"""

from __future__ import annotations

from unittest.mock import patch

from hermes_cli.model_switch import switch_model


_ACCEPTED = {
    "accepted": True,
    "persist": True,
    "recognized": True,
    "message": None,
}


def _runtime_resolver_without_vendorax(**kwargs):
    requested = kwargs.get("requested")
    if requested == "vendorax":
        raise RuntimeError("VENDORAX_API_KEY is not configured")
    return {
        "api_key": f"{requested}-token",
        "base_url": f"https://{requested}.example/v1",
        "api_mode": "chat_completions",
    }


def _runtime_resolver_with_vendorax(**kwargs):
    requested = kwargs.get("requested")
    return {
        "api_key": f"{requested}-token",
        "base_url": f"https://{requested}.example/v1",
        "api_mode": "chat_completions",
    }


def _run_switch(
    *,
    raw_input: str,
    current_provider: str,
    explicit_provider: str = "",
    runtime_resolver=_runtime_resolver_without_vendorax,
    catalog: list[str] | None = None,
):
    # The real detection ladder: its provider_has_credentials gate decides whether to leave the aggregator.
    import os
    env = {k: v for k, v in os.environ.items() if k != "VENDORAX_API_KEY"}
    if runtime_resolver is _runtime_resolver_with_vendorax:
        env["VENDORAX_API_KEY"] = "vendorax-token"
    with patch.dict(os.environ, env, clear=True), \
         patch("hermes_cli.model_switch.list_provider_models", return_value=catalog or []), \
         patch("hermes_cli.runtime_provider.resolve_runtime_provider", side_effect=runtime_resolver), \
         patch("hermes_cli.models_validate.validate_requested_model", return_value=_ACCEPTED), \
         patch("hermes_cli.model_switch.get_model_info", return_value=None), \
         patch("hermes_cli.model_switch.get_model_capabilities", return_value=None):
        return switch_model(
            raw_input=raw_input,
            current_provider=current_provider,
            current_model="old-model",
            current_api_key=f"{current_provider}-token",
            explicit_provider=explicit_provider,
        )


def test_bare_vendoram_stays_on_nous_when_vendorax_credentials_missing():
    result = _run_switch(raw_input="vendoram-v2.5", current_provider="nous")

    assert result.success is True, result.error_message
    assert result.target_provider == "nous"
    assert result.new_model == "vendorax/vendoram-v2.5"
    assert result.api_key == "nous-token"


def test_bare_vendoram_stays_on_vendorc_when_vendorax_credentials_missing():
    result = _run_switch(raw_input="vendoram-v2.5", current_provider="vendorc")

    assert result.success is True, result.error_message
    assert result.target_provider == "vendorc"
    assert result.new_model == "vendorax/vendoram-v2.5"
    assert result.api_key == "vendorc-token"


def test_explicit_vendorax_still_reports_missing_credentials():
    result = _run_switch(
        raw_input="vendoram-v2.5",
        current_provider="nous",
        explicit_provider="vendorax",
    )

    assert result.success is False
    assert result.target_provider == "vendorax"
    assert "hermes auth add vendorax" in result.error_message
    assert "VENDORAX_API_KEY is not configured" in result.error_message


def test_bare_vendoram_uses_vendorax_when_credentials_available():
    result = _run_switch(
        raw_input="vendoram-v2.5",
        current_provider="nous",
        runtime_resolver=_runtime_resolver_with_vendorax,
    )

    assert result.success is True, result.error_message
    assert result.target_provider == "vendorax"
    assert result.new_model == "vendoram-v2.5"
    assert result.api_key == "vendorax-token"


def test_vendoram_alias_still_uses_aggregator_catalog_match():
    result = _run_switch(
        raw_input="vendoram",
        current_provider="vendorc",
        catalog=["vendorax/vendoram-v2.5-pro"],
    )

    assert result.success is True, result.error_message
    assert result.target_provider == "vendorc"
    assert result.new_model == "vendorax/vendoram-v2.5-pro"
    assert result.resolved_via_alias == "vendoram"
