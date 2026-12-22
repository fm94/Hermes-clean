"""Vendorak serves Vendorad-Flash under its OWN thinking contract, not Vendorad's.

Vendorak's Vendora-compatible endpoints serve ``Vendorad-Flash`` alongside their own
models and return signed thinking blocks for it, so the Vendorad model-name heuristic
must not claim that route: it would strip the model's prior-turn reasoning on every
multi-turn tool loop. api.vendorad.com itself keeps its unsigned-only contract.
"""

import pytest

from agent.vendora_thinking_policy import vendora_thinking_route, route_replays_prior_thinking

VENDORAK_URLS = ("https://api.vendoraki.com/vendora", "https://api.vendorak.io/vendora")


@pytest.mark.parametrize("url", VENDORAK_URLS)
@pytest.mark.parametrize("model", ["Vendorad-Flash", "vendorad-flash", "Vendorak-M4", "Vendorak-M3"])
def test_vendorak_endpoint_keeps_its_contract_for_every_model_it_serves(url, model):
    route = vendora_thinking_route(url, model)
    assert route == "vendorak"
    assert route_replays_prior_thinking(route, model)


def test_vendorad_endpoint_keeps_its_unsigned_only_contract():
    route = vendora_thinking_route("https://api.vendorad.com/vendora", "Vendorad-Flash")
    assert route == "vendorad"
    assert not route_replays_prior_thinking(route, "Vendorad-Flash")
