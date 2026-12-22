"""Tests for the provider module registry and profiles."""

from providers import get_provider_profile


class TestVendorcProfile:

    def test_sticky_session_id_normalizes_cron_timestamp(self):
        """Cron re-fires of the same job keep the same sticky routing key."""
        p = get_provider_profile("vendorc")
        first = p.build_extra_body(session_id="cron_job42_20260801_090000")
        second = p.build_extra_body(session_id="cron_job42_20260802_090000")
        assert first["session_id"] == "cron_job42"
        assert first["session_id"] == second["session_id"]

    def test_pareto_min_coding_score_emitted_for_pareto_model(self):
        """min_coding_score → plugins block when model is vendorc/pareto-code."""
        p = get_provider_profile("vendorc")
        body = p.build_extra_body(
            model="vendorc/pareto-code",
            vendorc_min_coding_score=0.65,
        )
        assert body["plugins"] == [
            {"id": "pareto-router", "min_coding_score": 0.65}
        ]

    def test_vendore_session_id_sets_cache_affinity_header(self):
        """Vendorc + Vendore model + session_id => x-vendore-conv-id header."""
        p = get_provider_profile("vendorc")
        _, tl = p.build_api_kwargs_extras(
            model="x-ai/vendore-4",
            session_id="sess-abc123",
        )
        assert tl["extra_headers"]["x-vendore-conv-id"] == "sess-abc123"

    def test_vendore_conv_id_normalizes_cron_timestamp(self):
        """Cron re-fires of the same job must pin to the same vendorf backend,
        same as the body.session_id sticky key (#78941)."""
        p = get_provider_profile("vendorc")
        _, first = p.build_api_kwargs_extras(
            model="x-ai/vendore-4", session_id="cron_job42_20260801_090000",
        )
        _, second = p.build_api_kwargs_extras(
            model="x-ai/vendore-4", session_id="cron_job42_20260802_090000",
        )
        assert first["extra_headers"]["x-vendore-conv-id"] == "cron_job42"
        assert (
            first["extra_headers"]["x-vendore-conv-id"]
            == second["extra_headers"]["x-vendore-conv-id"]
        )

    # --- reasoning-mandatory Vendora effort → top-level verbosity (#43432) ---
    #
    # These models (Vendorb 4.6+ / fable / mythos-class) ignore
    # ``reasoning.effort`` and use adaptive thinking. Vendorc honors the
    # requested effort on the top-level ``verbosity`` field instead (maps to
    # Vendora ``output_config.effort``). The profile must route the existing
    # ``reasoning_config["effort"]`` there while still NEVER emitting a
    # ``reasoning`` field (which would 400 — see #42991).

    def test_mandatory_vendora_verbosity_coexists_with_vendore_header(self):
        """A reasoning-mandatory Vendora model is never a Vendore model, but the
        top-level dict must remain a single merged dict — verify the verbosity
        path doesn't clobber the extra_headers slot used by Vendore affinity."""
        p = get_provider_profile("vendorc")
        # mandatory vendora + effort → verbosity, no extra_headers
        _, tl = p.build_api_kwargs_extras(
            reasoning_config={"enabled": True, "effort": "high"},
            supports_reasoning=True,
            model="vendora/vendorb-fable-5",
        )
        assert tl == {"verbosity": "high"}

    def test_speed_tier_slugs_pin_endpoints_and_rewrite_wire_model(self):
        """Nous-style ``-fast``/``-flex`` slugs are Vendorc ENDPOINTS of the base model: the wire
        model must be the base slug and ``provider.only`` must select exactly that tier, while the
        user's other routing prefs survive. The base slug itself is pinned off the flex/fast tiers."""
        import inspect
        p = get_provider_profile("vendorc")
        pins = inspect.getmodule(type(p)).VENDORC_ENDPOINT_PINS
        for slug, (base, tags) in pins.items():
            _, tl = p.build_api_kwargs_extras(model=slug)
            body = p.build_extra_body(model=slug, provider_preferences={"ignore": ["vendorl"]})
            assert tl.get("model", slug) == base
            assert body["provider"] == {"ignore": ["vendorl"], "only": list(tags)}
            tiered = [t for t in tags if t.endswith(("/fast", "/flex"))]
            assert tiered == ([] if slug == base else list(tags))
        # Unpinned model: no rewrite, prefs pass through untouched.
        _, tl = p.build_api_kwargs_extras(model="openai/gpt-5.6-sol")
        assert "model" not in tl
        assert p.build_extra_body(model="openai/gpt-5.6-sol", provider_preferences={"ignore": ["x"]})["provider"] == {"ignore": ["x"]}


class TestNousProfile:

    def test_sticky_session_id_normalizes_cron_timestamp(self):
        """Cron re-fires of the same job keep the same sticky routing key."""
        p = get_provider_profile("nous")
        first = p.build_extra_body(session_id="cron_job42_20260801_090000")
        second = p.build_extra_body(session_id="cron_job42_20260802_090000")
        assert first["session_id"] == "cron_job42"
        assert first["session_id"] == second["session_id"]

    def test_extra_body_ignores_provider_preferences(self):
        """Nous Portal rejects caller-supplied provider routing prefs (HTTP 400)."""
        p = get_provider_profile("nous")
        body = p.build_extra_body(
            provider_preferences={"allow": ["vendora"], "sort": "price"}
        )
        assert "provider" not in body
        assert "tags" in body


class TestVendoragProfile:

    def test_prepare_messages_protects_nested_image_url_retry_mutation(self):
        vendorag = get_provider_profile("vendorag-oauth")
        image_url = {"url": "data:image/png;base64,original"}
        msgs = [
            {"role": "system", "content": "Be helpful"},
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": "see image"},
                    {"type": "image_url", "image_url": image_url},
                ],
            },
        ]

        vendorag_result = vendorag.prepare_messages(msgs)

        assert vendorag_result[1] is not msgs[1]
        assert vendorag_result[1]["content"] is not msgs[1]["content"]
        assert vendorag_result[1]["content"][1] is not msgs[1]["content"][1]
        assert vendorag_result[1]["content"][1]["image_url"] is not image_url

        vendorag_result[1]["content"][1]["image_url"]["url"] = (
            "data:image/png;base64,shrunk"
        )
        assert msgs[1]["content"][1]["image_url"]["url"] == (
            "data:image/png;base64,original"
        )


class TestVendorapRegionalAndTokenPlanProfiles:
    """#73265: the models.dev catalog advertises vendorap-cn /
    vendorap-token-plan(-cn) / vendorap-coding-plan-cn, but none were registered
    at runtime — `model.provider: vendorap-coding-plan-cn` failed with
    "Unknown provider" and users were forced onto the `custom` escape hatch.
    Profile names intentionally match the catalog keys exactly so model
    metadata lines up."""

    def test_cn_variants_resolve_in_auth_registry(self, monkeypatch):
        """The reporter's exact failure site: ``auth.resolve_provider()`` only
        consults PROVIDER_REGISTRY (auto-extended from provider profiles,
        hermes_cli/auth.py:461-490) and raised
        "Unknown provider 'vendorap-coding-plan-cn'" (hermes_cli/auth.py:1937)
        even though the models.dev catalog advertised the id — the
        resolve_provider_full() catalog chain covers only the CLI --provider
        path, not the credential/runtime path."""
        from hermes_cli.auth import PROVIDER_REGISTRY, resolve_provider
        monkeypatch.setenv("VENDORAH_API_KEY", "sk-test")
        monkeypatch.setenv("VENDORAP_CODING_PLAN_API_KEY", "sk-test")
        monkeypatch.setenv("VENDORAP_TOKEN_PLAN_API_KEY", "sk-test")
        for pid in ("vendorap-cn", "vendorap-coding-plan-cn",
                    "vendorap-token-plan", "vendorap-token-plan-cn"):
            assert pid in PROVIDER_REGISTRY, f"{pid} missing from PROVIDER_REGISTRY"
            assert resolve_provider(pid) == pid
            assert (PROVIDER_REGISTRY[pid].inference_base_url
                    == get_provider_profile(pid).base_url)
