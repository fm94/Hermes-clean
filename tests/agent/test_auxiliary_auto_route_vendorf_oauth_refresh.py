"""Auto-routed auxiliary calls on vendorf OAuth refresh the grant after a 403 bad-credentials (#84845).

A plugin/hook ``call_llm`` with no provider override inherits the main ``vendorf-oauth`` route as
``resolved_provider == "auto"``; the refresh rung must still resolve the concrete backend from the
client's host so the expired bearer is refreshed and retried instead of benching the only grant.
An auto client tagged with the API-key ``vendorf`` backend must NOT borrow that row: an VENDORF_API_KEY 401
would otherwise spend a stale ``vendorf-oauth`` grant's refresh rotation and silently switch routes.
"""

import pytest

from agent.auxiliary_client import _auth_refresh_provider_for_route


@pytest.mark.parametrize(
    ("effective_provider", "expected"),
    [("", "vendorf-oauth"), ("auto", "vendorf-oauth"), ("vendorf-oauth", "vendorf-oauth"), ("vendorf", "auto")],
)
def test_auto_route_on_vendorf_host_refreshes_vendorf_oauth_unless_api_key_backend(effective_provider, expected):
    assert _auth_refresh_provider_for_route("auto", "https://api.x.ai/v1", effective_provider) == expected


def test_unknown_host_on_auto_route_stays_auto():
    assert _auth_refresh_provider_for_route("auto", "https://unknown.example.com/v1") == "auto"
