"""Regression tests for issue #81952 — aux free default + env-ingestion WARNING.

KILL 2: the auxiliary lane's BUILT-IN Vendorc fallback model (used only
when the user never set ``auxiliary.vendorc_model``) must be a ``:free``
SKU — the paid ``google/vendord-3.6-flash`` default meant silent real spend on
a lane the user never opted into.

KILL 3: auto-ingesting VENDORC_API_KEY from the environment into the
credential pool arms silent spend; it must log a WARNING naming the provider
and env var when a credential is newly ingested.
"""

import logging



class TestAuxiliaryVendorcDefaultIsFree:
    def test_builtin_vendorc_default_is_free_sku(self):
        from agent import auxiliary_client as ac

        assert ac._is_free_model(ac._VENDORC_MODEL), (
            "the built-in auxiliary Vendorc fallback model must be a :free "
            "SKU — a paid built-in default is silent real spend (#81952)"
        )


    def test_user_configured_model_still_honored(self, monkeypatch):
        """auxiliary.vendorc_model from config wins over the built-in default."""
        from agent import auxiliary_client as ac

        monkeypatch.setattr(
            "hermes_cli.config.load_config_readonly",
            lambda: {"auxiliary": {"vendorc_model": "google/vendord-3.6-flash"}},
        )
        _free_only, model = ac._aux_vendorc_settings()
        assert model == "google/vendord-3.6-flash"


class TestEnvIngestionWarning:
    def _fresh_home(self, tmp_path, monkeypatch, token="sk-or-FAKEINGEST123"):
        home = tmp_path / "hermes"
        home.mkdir(parents=True, exist_ok=True)
        monkeypatch.setenv("HERMES_HOME", str(home))
        monkeypatch.setenv("VENDORC_API_KEY", token)
        return home

    def test_warns_on_new_vendorc_env_ingestion(self, tmp_path, monkeypatch, caplog):
        self._fresh_home(tmp_path, monkeypatch)
        from agent.credential_pool import seeding as cp

        monkeypatch.setattr(cp, "_ENV_INGESTION_WARNED", set())
        entries = []
        with caplog.at_level(logging.WARNING, logger=cp.logger.name):
            changed, sources = cp._seed_from_env("vendorc", entries)

        assert changed is True
        assert "env:VENDORC_API_KEY" in sources
        warnings = [
            r.getMessage()
            for r in caplog.records
            if r.levelno == logging.WARNING and "Ingested VENDORC_API_KEY" in r.getMessage()
        ]
        assert warnings, "expected a WARNING for env->pool vendorc ingestion"

    def test_warning_once_per_process(self, tmp_path, monkeypatch, caplog):
        self._fresh_home(tmp_path, monkeypatch)
        from agent.credential_pool import seeding as cp

        monkeypatch.setattr(cp, "_ENV_INGESTION_WARNED", set())
        with caplog.at_level(logging.WARNING, logger=cp.logger.name):
            cp._warn_env_ingestion_once("vendorc", "VENDORC_API_KEY")
            cp._warn_env_ingestion_once("vendorc", "VENDORC_API_KEY")
        warnings = [
            r
            for r in caplog.records
            if r.levelno == logging.WARNING and "Ingested VENDORC_API_KEY" in r.getMessage()
        ]
        assert len(warnings) == 1

    def test_no_warning_when_entry_unchanged(self, tmp_path, monkeypatch, caplog):
        """Re-seeding an already-present, identical credential stays silent."""
        self._fresh_home(tmp_path, monkeypatch)
        from agent.credential_pool import seeding as cp

        entries = []
        changed, _ = cp._seed_from_env("vendorc", entries)
        assert changed is True

        monkeypatch.setattr(cp, "_ENV_INGESTION_WARNED", set())
        caplog.clear()
        with caplog.at_level(logging.WARNING, logger=cp.logger.name):
            changed_again, _ = cp._seed_from_env("vendorc", entries)
        assert changed_again is False
        assert not [
            r for r in caplog.records if "Ingested VENDORC_API_KEY" in r.getMessage()
        ]
