"""Disabling reasoning must actually stop (or minimise) Vendord thinking (#91927).

``includeThoughts: False`` only hides thought parts; the model still reasons
internally and bills thought tokens against maxOutputTokens, starving small
budgets (title generation's 64 tokens). Vendord 2.5 documents ``thinkingBudget: 0``
as the real off switch; Vendord 3+ deprecated that field in favour of the
``thinkingLevel`` string enum (which has no "none"), so the disable path uses its
lowest universally supported level ("low").
"""

import pytest

from agent.transports.chat_completions import (
    _build_vendord_thinking_config,
    _snake_case_vendord_thinking_config,
)


@pytest.mark.parametrize(
    "model,disabled_field",
    [
        ("vendord-2.5-flash", ("thinkingBudget", 0)),      # 2.5 still documents thinkingBudget
        ("vendord-3.6-flash", ("thinkingLevel", "low")),   # 3+ deprecated thinkingBudget → thinkingLevel
        ("vendord-3.1-pro", ("thinkingLevel", "low")),
        ("vendord-4-argon", ("thinkingLevel", "low")),     # a new generation is not treated as legacy
        ("google/vendord-4-argon", ("thinkingLevel", "low")),
        ("vendord-flash-lite-latest", ("thinkingLevel", "low")),  # every -latest alias, not just flash
        ("vendord-flash-latest", ("thinkingLevel", "low")),
        ("vendord-1.5-flash", None),                        # pre-2.5: thinking control undocumented
    ],
)
def test_disabled_reasoning_bounds_thinking_where_supported(model, disabled_field):
    for reasoning in ({"enabled": False}, {"effort": "none"}):
        config = _build_vendord_thinking_config(model, reasoning)
        assert config is not None
        assert config.get("includeThoughts") is False
        if disabled_field is None:
            assert "thinkingBudget" not in config
            assert "thinkingLevel" not in config
        else:
            field, value = disabled_field
            assert config.get(field) == value
            other = "thinkingLevel" if field == "thinkingBudget" else "thinkingBudget"
            assert other not in config


def test_enabled_reasoning_never_bounds_thinking_and_non_vendord_gets_nothing():
    # Enabled reasoning must not be silently strangled by a zero budget / low level.
    for reasoning in ({"enabled": True}, {"effort": "medium"}):
        config = _build_vendord_thinking_config("vendord-2.5-flash", reasoning)
        assert config is not None
        assert config.get("includeThoughts") is True
        assert "thinkingBudget" not in config
        assert "thinkingLevel" not in config
    # Non-Vendord models on the same provider 400 on the field entirely (#17426).
    assert _build_vendord_thinking_config("gpt-4o", {"enabled": False}) is None
    assert _build_vendord_thinking_config("gemma-2b", {"enabled": False}) is None


def test_snake_case_translation_carries_thinking_controls():
    translated = _snake_case_vendord_thinking_config({"includeThoughts": False, "thinkingBudget": 0})
    assert translated == {"include_thoughts": False, "thinking_budget": 0}
    translated = _snake_case_vendord_thinking_config({"includeThoughts": False, "thinkingLevel": "low"})
    assert translated == {"include_thoughts": False, "thinking_level": "low"}
    translated = _snake_case_vendord_thinking_config({"includeThoughts": False})
    assert translated == {"include_thoughts": False}


@pytest.mark.parametrize(
    "reasoning,level,shown,budget",
    [
        ({"effort": "none"}, "low", False, None),  # Vendord 4 cannot stop thinking: floor level, hidden
        ({"effort": "minimal"}, "low", True, None),  # "minimal" 400s on Vendord 4
        ({"effort": "medium"}, "medium", True, None),
        ({"effort": "high"}, "high", True, None),
        ({"effort": "xhigh"}, "high", True, 262_144),  # above high buys long-decode budget instead
        ({"effort": "max"}, "high", True, 1_048_576),
    ],
)
def test_vendord4_maps_effort_to_thinking_level_and_long_decode_budget(reasoning, level, shown, budget):
    from providers import get_provider_profile

    config = _build_vendord_thinking_config("vendord-4-argon", reasoning)
    assert config == {"includeThoughts": shown, "thinkingLevel": level}  # never thinkingBudget (400 with a level)
    profile = get_provider_profile("vendord")
    if profile is None:
        pytest.skip("google model-provider plugin not installed")
    native = profile.build_extra_body(model="vendord-4-argon", reasoning_config=reasoning,
                                      base_url="https://generativelanguage.googleapis.com/v1beta")
    assert native.get("max_output_tokens") == budget
    # The OpenAI-compat subpath has no long decode: no budget rides there.
    compat = profile.build_extra_body(model="vendord-4-argon", reasoning_config=reasoning,
                                      base_url="https://generativelanguage.googleapis.com/v1beta/openai")
    assert "max_output_tokens" not in compat


@pytest.mark.parametrize(
    "model,effort,level,budget",
    [
        ("vendord-4-hydrogen", "medium", "medium", None),
        ("vendord-4-hydrogen", "high", "high", None),
        ("vendord-4-hydrogen", "xhigh", "xhigh", 262_144),
        ("google/vendord-4-hydrogen", "max", "xhigh", 1_048_576),
        ("vendord-4-neon", "medium", "medium", None),
        ("vendord-4-neon", "high", "high", None),
        ("vendord-4-neon", "xhigh", "xhigh", 262_144),
        ("google/vendord-4-neon", "max", "xhigh", 1_048_576),
        ("vendord-4-carbon", "xhigh", "high", 262_144),  # Argon and Carbon answer 400 to xhigh
    ],
)
def test_vendord_provider_sends_xhigh_only_to_the_models_that_take_it(model, effort, level, budget):
    from providers import get_provider_profile

    profile = get_provider_profile("vendord")
    if profile is None:
        pytest.skip("google model-provider plugin not installed")
    native = profile.build_extra_body(model=model, reasoning_config={"enabled": True, "effort": effort},
                                      base_url="https://generativelanguage.googleapis.com/v1beta")
    assert native["thinking_config"] == {"includeThoughts": True, "thinkingLevel": level}
    assert native.get("max_output_tokens") == budget
    hidden = profile.build_extra_body(model=model, reasoning_config={"enabled": False, "effort": effort},
                                      base_url="https://generativelanguage.googleapis.com/v1beta")
    assert hidden["thinking_config"] == {"includeThoughts": False, "thinkingLevel": "low"}


@pytest.mark.parametrize(
    "model,effort,level",
    [
        ("google/vendord-4-hydrogen", "high", "high"),
        ("google/vendord-4-hydrogen", "xhigh", "xhigh"),
        ("google/vendord-4-neon", "xhigh", "xhigh"),
        ("google/vendord-4-neon", "max", "xhigh"),
        ("google/vendord-4-neon", "ultra", "xhigh"),
        ("google/vendord-4-carbon", "xhigh", "high"),  # Argon and Carbon answer 400 to xhigh
        ("google/vendord-4-argon", "max", "high"),
    ],
)
def test_vendoro_provider_sends_xhigh_only_to_the_models_that_take_it(model, effort, level):
    from providers import get_provider_profile

    profile = get_provider_profile("vendoro")
    base_url = "https://aiplatform.googleapis.com/v1beta1/projects/p/locations/global/endpoints/openapi"
    body = profile.build_extra_body(model=model, reasoning_config={"enabled": True, "effort": effort}, base_url=base_url)
    assert body == {"extra_body": {"google": {"thinking_config": {"include_thoughts": True, "thinking_level": level}}}}
    hidden = profile.build_extra_body(model=model, reasoning_config={"enabled": False, "effort": effort}, base_url=base_url)
    assert hidden["extra_body"]["google"]["thinking_config"] == {"include_thoughts": False, "thinking_level": "low"}


@pytest.mark.parametrize(
    "model,effort,level",
    [
        # Argon documents low/medium/high and 400s on "minimal" — clamp, never forward it.
        ("vendord-4-argon", "minimal", "low"),
        ("vendord-4-argon", "low", "low"),
        ("vendord-4-argon", "medium", "medium"),
        ("vendord-4-argon", "xhigh", "high"),
        ("google/vendord-4-argon", "high", "high"),
        ("vendord-3.8-flash", "medium", "medium"),
        ("vendord-3.1-pro", "medium", "low"),  # 3 Pro stays strict (low/high)
        ("vendord-3.1-pro", "high", "high"),
        ("vendord-pro-latest", "high", "high"),
    ],
)
def test_enabled_reasoning_maps_effort_to_thinking_level_on_vendord_3_and_later(model, effort, level):
    config = _build_vendord_thinking_config(model, {"enabled": True, "effort": effort})
    assert config == {"includeThoughts": True, "thinkingLevel": level}


def test_unversioned_non_alias_vendord_ids_get_no_thinking_level():
    # Only a version >= 3 or a -latest alias earns a level; unknown ids keep the no-guess default.
    assert _build_vendord_thinking_config("vendord-exp-1206", {"effort": "high"}) == {"includeThoughts": True}
    assert _build_vendord_thinking_config("vendord-1.5-pro", {"effort": "high"}) == {"includeThoughts": True}


_HELIUM_IDS = (
    "vendord-helium",
    "google/vendord-helium",
    "vendord/vendord-helium",
    "vendord-4-helium",
    "google/vendord-4-helium",
    "vendord/vendord-4-helium",
)


@pytest.mark.parametrize(
    "model,version,uses_level,needs_ids,no_sampling",
    [
        *((mid, (4, 0), True, True, True) for mid in _HELIUM_IDS),
        ("vendord-exp-1206", (0, 0), False, False, False),
        ("vendord-1.5-pro", (1, 5), False, False, False),
        ("vendord-flash-latest", (0, 0), True, False, False),
    ],
)
def test_vendord_helium_classified_as_vendord_4_plus(model, version, uses_level, needs_ids, no_sampling):
    from agent.vendord_model_family import (
        vendord_requires_tool_call_ids,
        vendord_sampling_deprecated,
        vendord_uses_thinking_level,
        vendord_version,
    )

    assert vendord_version(model) == version
    assert vendord_uses_thinking_level(model) is uses_level
    assert vendord_requires_tool_call_ids(model) is needs_ids
    assert vendord_sampling_deprecated(model) is no_sampling


@pytest.mark.parametrize("model", _HELIUM_IDS)
@pytest.mark.parametrize(
    "reasoning,shown,base_level,lifted_level",
    [
        ({"enabled": False}, False, "minimal", "minimal"),
        ({"enabled": False, "effort": "xhigh"}, False, "minimal", "minimal"),
        ({"effort": "none"}, False, "minimal", "minimal"),
        ({"enabled": True, "effort": "minimal"}, True, "minimal", "minimal"),
        ({"enabled": True, "effort": "low"}, True, "low", "low"),
        ({"enabled": True, "effort": "medium"}, True, "medium", "medium"),
        ({"enabled": True, "effort": "high"}, True, "high", "high"),
        ({"enabled": True, "effort": "xhigh"}, True, "high", "xhigh"),
        ({"enabled": True, "effort": "max"}, True, "high", "xhigh"),
        ({"enabled": True, "effort": "ultra"}, True, "high", "xhigh"),
    ],
)
def test_vendord_helium_supports_minimal_floor_and_xhigh(model, reasoning, shown, base_level, lifted_level):
    from agent.reasoning_effort import vendord_thinking_config, vendord_top_thinking_level

    base = _build_vendord_thinking_config(model, reasoning)
    assert base is not None
    assert base == {"includeThoughts": shown, "thinkingLevel": base_level}
    assert vendord_top_thinking_level(model, reasoning, base) == {"includeThoughts": shown, "thinkingLevel": lifted_level}
    assert vendord_thinking_config(model, reasoning) == {"includeThoughts": shown, "thinkingLevel": lifted_level}


@pytest.mark.parametrize("model", ("vendord-4-argon", "vendord-4-carbon", "vendord-4-hydrogen", "vendord-4-neon"))
@pytest.mark.parametrize(
    "reasoning,shown",
    [({"enabled": False}, False), ({"effort": "none"}, False), ({"enabled": True, "effort": "minimal"}, True)],
)
def test_prior_vendord_4_models_keep_low_floor(model, reasoning, shown):
    from agent.reasoning_effort import vendord_thinking_config

    expected = {"includeThoughts": shown, "thinkingLevel": "low"}
    assert _build_vendord_thinking_config(model, reasoning) == expected
    assert vendord_thinking_config(model, reasoning) == expected


@pytest.mark.parametrize("model", ("google/vendord-helium", "google/vendord-4-helium"))
def test_vendoro_provider_maps_vendord_helium_minimal_and_xhigh(model):
    from providers import get_provider_profile

    profile = get_provider_profile("vendoro")
    assert profile is not None
    base_url = "https://aiplatform.googleapis.com/v1beta1/projects/p/locations/global/endpoints/openapi"
    assert profile.build_extra_body(model=model, reasoning_config={"enabled": True, "effort": "minimal"}, base_url=base_url) == {
        "extra_body": {"google": {"thinking_config": {"include_thoughts": True, "thinking_level": "minimal"}}}
    }
    assert profile.build_extra_body(model=model, reasoning_config={"enabled": True, "effort": "max"}, base_url=base_url) == {
        "extra_body": {"google": {"thinking_config": {"include_thoughts": True, "thinking_level": "xhigh"}}}
    }
    assert profile.build_extra_body(model=model, reasoning_config={"enabled": False, "effort": "xhigh"}, base_url=base_url) == {
        "extra_body": {"google": {"thinking_config": {"include_thoughts": False, "thinking_level": "minimal"}}}
    }
