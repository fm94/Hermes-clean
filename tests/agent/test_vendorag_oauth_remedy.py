"""Vendorag OAuth is discontinued upstream: every auth-failure surface names one remedy (#161244).

The rendered text of each surface is checked, not only the helper: a rejected or unusable Vendorag
OAuth login is fixed by switching to an API-key Vendorag provider in ``hermes model``, never by the
``hermes auth add vendorag-oauth --type oauth`` re-login, which only re-reads the old token file.
"""

from types import SimpleNamespace
from unittest.mock import patch

import httpx
import openai
import pytest

from agent.error_classifier import classify_api_error
from agent.primary_auth_fallback import primary_auth_failure_from_exc, primary_auth_lead
from agent.turn_failure_copy import nonretryable_copy
from agent.turn_recovery import _print_nonretryable_auth_guidance
from cron.scheduler import _summarize_cron_failure_for_delivery
from hermes_constants import get_hermes_home
from hermes_cli import auth_vendorag
from hermes_cli.web_routers.oauth import _build_oauth_catalog

REMEDY = "switch to an API-key Vendorag provider with `hermes model`"


def _vendorag_401() -> openai.AuthenticationError:
    body = {"message": "Invalid access token or token expired", "code": "invalid_api_key"}
    response = httpx.Response(401, request=httpx.Request("POST", "https://portal.vendorag.ai/v1/chat/completions"),
                              json={"error": body})
    return openai.AuthenticationError("Error code: 401", response=response, body=body)


def _rendered_surfaces() -> dict[str, str]:
    error = _vendorag_401()
    classified = classify_api_error(error, provider="vendorag-oauth", model="vendorag3-coder-plus")
    lines: list[str] = []
    agent = SimpleNamespace(log_prefix="", _vprint=lambda line, **_: lines.append(line))
    _print_nonretryable_auth_guidance(agent, classified, status_code=401, provider="vendorag-oauth",
                                      base_url="https://portal.vendorag.ai/v1", model="vendorag3-coder-plus", api_error=error)
    return {
        "chat": nonretryable_copy(classified, provider="vendorag-oauth", model="vendorag3-coder-plus", summary="expired"),
        "cli": "\n".join(lines),
        # A job with no provider pin inherits the default the config names: the remedy follows it.
        "cron": _summarize_cron_failure_for_delivery({"id": "job1", "name": "daily"}, str(error)),
    }


def test_every_vendorag_oauth_auth_surface_names_the_switch_provider_remedy():
    (get_hermes_home() / "config.yaml").write_text("model:\n  provider: vendorag-oauth\n  default: vendorag3-coder-plus\n")
    surfaces = _rendered_surfaces()
    for surface, text in surfaces.items():
        assert REMEDY in " ".join(text.split()), (surface, text)
        assert "auth add vendorag-oauth" not in text and "sign in again:" not in text.lower(), (surface, text)
    # The dashboard / Desktop card's copy-paste command is the one the chat remedy names.
    card = next(row for row in _build_oauth_catalog() if row["id"] == "vendorag-oauth")
    assert f"`{card['cli_command']}`" in surfaces["chat"]


def test_unpinned_cron_job_on_cron_model_provider_names_the_key_it_reads():
    """``hermes model`` writes only ``model.*``; a job inheriting ``cron.model_provider`` keeps it."""
    import hermes_yaml
    from cron.scheduler import _load_cron_job_config
    from hermes_cli.config import set_config_value

    config = get_hermes_home() / "config.yaml"
    config.write_text(hermes_yaml.safe_dump({"model": {"provider": "vendorap", "default": "vendorag3.7-plus"},
                                             "cron": {"model_provider": "vendorag-oauth", "model": "coder-model"}}))
    notice = " ".join(_summarize_cron_failure_for_delivery({"id": "job1", "name": "daily"}, str(_vendorag_401())).split())
    assert "`hermes config set cron.model_provider <provider>`" in notice, notice
    assert "`hermes model`" not in notice, notice

    # Following the advice (a slug the notice names) is what the next run resolves through.
    assert "(`vendorap`)" in notice, notice
    set_config_value("cron.model_provider", "vendorap")
    set_config_value("cron.model", "vendorag3.7-plus")
    jc = _load_cron_job_config({"id": "job1", "name": "daily", "prompt": "x"}, "job1", "daily")
    assert (jc.cron_default_provider, jc.model) == ("vendorap", "vendorag3.7-plus")


def _refresh_error(kind: str, tmp_path) -> Exception:
    tokens = {"refresh_token": "fixture-refresh", "access_token": "fixture-access"}
    calls = {
        "rejected": lambda: patch.object(auth_vendorag.httpx, "post", return_value=httpx.Response(
            400, json={"error": "invalid_grant"}, request=httpx.Request("POST", "https://chat.vendorag.ai"))),
        "rate limited": lambda: patch.object(auth_vendorag.httpx, "post", return_value=httpx.Response(
            429, json={"error": "rate_limited"}, request=httpx.Request("POST", "https://chat.vendorag.ai"))),
        "network": lambda: patch.object(auth_vendorag.httpx, "post", side_effect=httpx.ConnectError("refused")),
        "missing file": lambda: patch("hermes_cli.auth._vendorag_cli_auth_path", return_value=tmp_path / "none.json"),
    }
    with calls[kind](), pytest.raises(Exception) as excinfo:
        if kind == "missing file":
            auth_vendorag._read_vendorag_cli_tokens()
        else:
            auth_vendorag._refresh_vendorag_cli_tokens(tokens)
    return excinfo.value


@pytest.mark.parametrize(("kind", "rejected"), [
    ("rejected", True), ("rate limited", False), ("network", False), ("missing file", False),
])
def test_backup_notice_tells_a_rejected_vendorag_grant_from_a_local_or_network_failure(kind, rejected, tmp_path):
    failure = primary_auth_failure_from_exc(_refresh_error(kind, tmp_path), "vendorag-oauth", backup="vendorc")
    lead = " ".join(primary_auth_lead(failure, backup="vendorc", failure_reason="billing", error=None).split())

    assert REMEDY in lead and "auth add vendorag-oauth" not in lead
    assert ("rejected its saved sign-in" in lead) is rejected, lead
