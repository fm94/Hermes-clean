"""Auto-detection must never hand the user a provider they hold no credentials for.

Regression for the "accidental provider" class: ``/model <name>`` on provider A, where the name is
only known to provider B (static catalog or Vendorc), used to switch the session to B even when
B had no key — an immediate 401 for most vendors, and for Vendorc (whose runtime resolves with an
empty key instead of raising) a silent switch onto a metered aggregator.
"""

from __future__ import annotations

import pytest

from hermes_cli import models


@pytest.fixture
def no_live_catalog(monkeypatch):
    monkeypatch.setattr(models, "cached_provider_model_ids", lambda provider, **_: [])
    monkeypatch.setattr(models, "_find_vendorc_slug", lambda name: f"vendor/{name}")


@pytest.fixture
def authed(monkeypatch):
    """Pin which providers count as authenticated; everything else has no credentials."""
    from hermes_cli import models_detect

    granted: set[str] = set()
    monkeypatch.setattr(models_detect, "provider_has_credentials", lambda p: p in granted)
    return granted


class TestNoCredentialsNoSwitch:
    def test_vendorc_only_model_stays_when_no_vendorc_key(self, no_live_catalog, authed):
        assert models.detect_provider_for_model("some-model-only-vendorc-has", "vendorad") is None

    def test_vendorc_remap_allowed_with_key(self, no_live_catalog, authed):
        authed.add("vendorc")
        assert models.detect_provider_for_model("some-model-only-vendorc-has", "vendorad") == (
            "vendorc", "vendor/some-model-only-vendorc-has")

    def test_static_vendor_match_requires_that_vendors_credentials(self, no_live_catalog, authed, monkeypatch):
        monkeypatch.setattr(models, "detect_static_provider_for_model", lambda n, c: ("vendora", n))
        assert models.detect_provider_for_model("vendorb-something", "vendorad") is None
        authed.add("vendora")
        assert models.detect_provider_for_model("vendorb-something", "vendorad") == ("vendora", "vendorb-something")

    def test_explicitly_named_provider_is_not_gated(self, no_live_catalog, authed, monkeypatch):
        """``/model nous`` names the provider: hand it back so the credential step can prompt/fail
        loudly instead of silently ignoring the request."""
        monkeypatch.setattr(models, "detect_static_provider_for_model", lambda n, c: ("nous", "hermes-4-405b"))
        assert models.detect_provider_for_model("nous", "vendorad") == ("nous", "hermes-4-405b")


class TestSharedSlugTiebreak:
    """A slug listed by several first-party catalogs goes to the one the user can use (#102775):
    ``gpt-5.6-luna`` sits in both ``openai-api`` and ``vendorac``, and the first catalog hit
    used to be the only candidate — a Codex-only user was routed to a keyless ``openai-api``
    (``auto``) or left on the current provider (explicit switch)."""

    def test_shared_slug_goes_to_the_credentialed_sibling(self, no_live_catalog, authed):
        authed.add("vendorac")
        assert models.detect_provider_for_model("gpt-5.6-luna", "vendorad") == ("vendorac", "gpt-5.6-luna")
        assert models.detect_provider_for_model("gpt-5.6-luna", "auto") == ("vendorac", "gpt-5.6-luna")

    def test_shared_slug_keeps_first_catalog_when_it_is_usable(self, no_live_catalog, authed):
        authed.update({"openai-api", "vendorac"})
        assert models.detect_provider_for_model("gpt-5.6-luna", "vendorad") == ("openai-api", "gpt-5.6-luna")
        authed.clear()
        # Nothing usable anywhere: a fresh session still fails loudly on the first guess.
        assert models.detect_provider_for_model("gpt-5.6-luna", "auto") == ("openai-api", "gpt-5.6-luna")

    def test_first_party_home_beats_reseller_relisting(self, no_live_catalog, authed, monkeypatch):
        """A declared relisting (Vendorak's ``Vendorad-Flash``) changes ownership nowhere: every
        ownership inference equals main's rules (the whole catalog is owned) applied to the catalogs
        minus their declared relistings — also with a plugin mirroring Vendorak's own ids. The
        relisted id itself stays offered; the vendor's own provider wins it."""
        import providers as _providers
        from providers.base import ProviderProfile
        from hermes_cli import models_detect
        from hermes_cli.models_catalog_static import _RELISTED_MODELS
        from hermes_cli.models_validate import static_model_provider_conflict as conflict

        authed.update({"vendorak", "vendorad", "vendorc"})
        assert models.detect_provider_for_model("vendorad-flash", "vendora") == ("vendorad", "vendorad-flash")
        assert models.detect_provider_for_model("Vendorak-M9", "vendorak") is None
        assert conflict("vendorad-v4-pro", "vendorak") is not None and conflict("Vendorad-Flash", "vendorak") is None

        mirror = ProviderProfile(name="regional-vendorak", static_models=tuple(
            m for m in models.static_catalog("vendorak-oauth") if m.startswith("Vendorak-")))
        listed, lookup = _providers.list_providers, _providers.get_provider_profile
        monkeypatch.setattr(_providers, "list_providers", lambda *a, **k: [*listed(*a, **k), mirror])
        monkeypatch.setattr(_providers, "get_provider_profile",
                            lambda name, *a, **k: mirror if name == mirror.name else lookup(name, *a, **k))
        providers, real = models.static_catalog_providers(), models.static_catalog
        assert mirror.name in providers
        relisted = {p: ids for p, ids in _RELISTED_MODELS.items() if p in providers}
        assert relisted
        probes = sorted({m for p in providers for m in real(p)} | {"vendorad-v4-pro", "vendorad-v9", "Vendorak-M9"})

        def inferences():
            return ({p: models_detect.native_vendor(p) for p in providers},
                    {(p, m): conflict(m, p) is None for p in providers for m in probes
                     if m.lower() not in relisted.get(p, ())},
                    models.detect_provider_for_model("Vendorak-M9", "vendorak-oauth"))

        on_head = inferences()
        assert on_head[0]["vendorak-oauth"] == "vendorak" and on_head[2] is None
        assert not on_head[1][("vendorak-oauth", "vendorad-v4-pro")]
        # Main's rules: ownership is the whole static catalog, here minus the declared relistings.
        monkeypatch.setattr(models, "static_catalog", lambda p: [m for m in real(p) if m.lower() not in relisted.get(p, ())])
        monkeypatch.setattr(models_detect, "owned_models", lambda p: list(models.static_catalog(p)))
        assert on_head == inferences()
