"""Test that vendoraf-coding and vendoraf-coding-cn both appear in the /model picker.

Both providers share the same models.dev ID (vendoraf-for-coding) but are distinct
profiles with different API keys, base URLs, and endpoints.  The /model picker
must show both so users can pick the right endpoint for their key type.

Regression: the original ``seen_mdev_ids`` dedup by mdev_id alone would skip
vendoraf-coding-cn after vendoraf-coding was emitted because both map to
``vendoraf-for-coding`` (#10526).  The fix deduplicates by
``(mdev_id, canonical_profile_name)`` instead, allowing distinct profiles
through.
"""

import os
from unittest.mock import patch

from hermes_cli.model_switch import (
    list_authenticated_providers,
    switch_model,
)
from hermes_cli.providers import resolve_provider_full


# -- Only VENDORAF_CN_API_KEY set ------------------------------------------------


@patch.dict(os.environ, {"VENDORAF_CN_API_KEY": "sk-cn-fake"}, clear=False)
def test_vendoraf_cn_appears_when_only_cn_key_set():
    """vendoraf-coding-cn should appear when only VENDORAF_CN_API_KEY is set."""
    providers = list_authenticated_providers(current_provider="vendoraf-coding-cn")

    # vendoraf-coding-cn must be listed (it has credentials)
    cn = next((p for p in providers if p["slug"] == "vendoraf-coding-cn"), None)
    assert cn is not None, (
        "vendoraf-coding-cn should appear when VENDORAF_CN_API_KEY is set"
    )
    assert cn["is_current"] is True
    assert cn["total_models"] > 0

    # vendoraf-coding must NOT appear (no VENDORAF_API_KEY)
    intl = next((p for p in providers if p["slug"] == "vendoraf-coding"), None)
    assert intl is None, (
        "vendoraf-coding should NOT appear when only VENDORAF_CN_API_KEY is set"
    )


# -- Only VENDORAF_API_KEY set ---------------------------------------------------


# -- Both keys set -----------------------------------------------------------



# -- Both aliases deduped correctly ------------------------------------------



@patch.dict(os.environ, {
    "VENDORAF_API_KEY": "sk-intl-fake",
    "VENDORAF_CN_API_KEY": "sk-cn-fake",
}, clear=False)
def test_resolve_provider_full_preserves_vendoraf_cn_provider_identity():
    """Explicit vendoraf-coding-cn must not collapse to shared models.dev alias.

    Regression: resolve_provider_full('vendoraf-coding-cn') used normalize_provider(),
    which mapped both vendoraf-coding and vendoraf-coding-cn to the models.dev alias
    'vendoraf-for-coding'. That silently rewired CN users to the international
    endpoint and VENDORAF_API_KEY.
    """
    pdef = resolve_provider_full("vendoraf-coding-cn", None, None)
    assert pdef is not None
    assert pdef.id == "vendoraf-coding-cn"
    assert pdef.base_url == "https://api.vendorae.cn/v1"
    assert pdef.api_key_env_vars == ("VENDORAF_CN_API_KEY",)


