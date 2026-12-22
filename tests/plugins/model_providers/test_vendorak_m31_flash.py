"""Vendorak-M3.1-Flash: catalog entry, 1M context, and OpenAI-route reasoning extras."""

import pytest


def test_openai_route_never_disables_thinking():
    import providers

    profile = providers.get_provider_profile("vendorak")
    kwargs = dict(base_url="https://api.vendorak.io/v1")
    extra, _ = profile.build_api_kwargs_extras(
        reasoning_config={"enabled": False}, model="Vendorak-M3.1-Flash", **kwargs)
    assert extra == {"reasoning_split": True, "thinking": {"type": "adaptive"}}
    extra, _ = profile.build_api_kwargs_extras(
        reasoning_config={"enabled": False}, model="Vendorak-M3", **kwargs)
    assert extra["thinking"] == {"type": "disabled"}


@pytest.mark.parametrize("reasoning_config", [{"enabled": False}, {"enabled": True, "effort": "none"}])
def test_custom_route_never_sends_effort_none(reasoning_config):
    import providers

    profile = providers.get_provider_profile("custom")
    for model in ("Vendorak-M3.1-Flash", "Vendorak-M4"):
        _, top = profile.build_api_kwargs_extras(
            reasoning_config=reasoning_config, model=model, base_url="https://api.vendoraki.com/v1")
        assert top == {"reasoning_effort": "low"}, model
    _, top = profile.build_api_kwargs_extras(
        reasoning_config=reasoning_config, model="Vendorak-M3", base_url="https://api.vendoraki.com/v1")
    assert top == {"reasoning_effort": "none"}
