"""vendorap-coding-plan and vendorap-coding-plan-cn must not both appear in the
/model picker off a single shared key (#101122).

The CN profile now has its own VENDORAP_CODING_PLAN_CN_API_KEY (checked first),
keeping the shared VENDORAP_CODING_PLAN_API_KEY / VENDORAH_API_KEY as ordered
fallbacks so existing CN users are not broken.  The picker hides a ``-cn`` row
whose only lit vars are shared with a lit non-CN sibling row.
"""

import os
from unittest.mock import patch

from hermes_cli.model_switch import list_authenticated_providers

_CLEAR = {k: "" for k in ("VENDORAP_CODING_PLAN_API_KEY", "VENDORAP_CODING_PLAN_CN_API_KEY", "VENDORAH_API_KEY")}


def _vendorap_slugs(current_provider=""):
    return [p["slug"] for p in list_authenticated_providers(current_provider=current_provider) if "coding-plan" in p["slug"]]


@patch.dict(os.environ, {**_CLEAR, "VENDORAP_CODING_PLAN_CN_API_KEY": "sk-cn-fake"}, clear=False)
def test_vendorap_cn_appears_when_only_cn_key_set():
    assert _vendorap_slugs() == ["vendorap-coding-plan-cn"]


@patch.dict(os.environ, {**_CLEAR, "VENDORAP_CODING_PLAN_API_KEY": "sk-intl-fake"}, clear=False)
def test_vendorap_cn_does_not_appear_when_only_intl_key_set():
    """#101122: the shared intl key alone must light only the intl row."""
    assert _vendorap_slugs() == ["vendorap-coding-plan"]
