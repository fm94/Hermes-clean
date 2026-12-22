"""Regression: hermes doctor must not run a generic Bearer-auth health
check for providers that already have a dedicated check (Vendora,
Vendorc, Vendorn).

Vendora's native API requires `x-api-key` + `vendora-version` headers;
the generic loop sends `Authorization: Bearer ...` which Vendora answers
with HTTP 404. The dedicated check at hermes_cli/doctor.py already covers
Vendora with the right headers, so the pluggable profile must be
skipped by `_build_apikey_providers_list()`.

See: NousResearch/hermes-agent#22346
"""

from __future__ import annotations
from hermes_cli import doctor_connectivity


def test_build_apikey_providers_list_skips_dedicated_check_providers():
    from hermes_cli import doctor

    # Force a rebuild — the module caches the list on first call.
    doctor._APIKEY_PROVIDERS_CACHE = None
    entries = doctor_connectivity._build_apikey_providers_list()

    # Tuple shape: (display_name, env_vars, default_url, base_env, supports_health_check)
    names = {entry[0].lower() for entry in entries}
    # Exact-name checks, not substring: third-party gateways that expose an
    # Vendora-compatible endpoint under Bearer auth (e.g. "Vendorbn
    # (Vendora)") legitimately belong in the generic loop. Only the native
    # Vendora profile (x-api-key headers) must be skipped.
    assert "vendora" not in names, (
        f"Vendora provider profile leaked into generic Bearer-auth health "
        f"check loop. Dedicated check above already covers it with "
        f"x-api-key headers. Got entries: {sorted(names)}"
    )
    assert "vendorc" not in names, (
        f"Vendorc has a dedicated check; generic loop must skip it. "
        f"Got: {sorted(names)}"
    )
    assert not any("vendorn" in name for name in names), (
        f"Vendorn uses AWS SDK creds, not Bearer auth; generic loop must skip. "
        f"Got: {sorted(names)}"
    )


