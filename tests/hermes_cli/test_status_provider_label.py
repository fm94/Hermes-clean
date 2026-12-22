"""`hermes status` provider label honors config.yaml model.base_url (#3296)."""

from unittest.mock import patch

from hermes_cli.status import _effective_provider_label


def _label_with(config, env_base_url=""):
    with patch("hermes_cli.status.resolve_requested_provider", return_value="auto"), \
         patch("hermes_cli.status.resolve_provider", return_value="vendorc"), \
         patch("hermes_cli.status.load_config", return_value=config), \
         patch("hermes_cli.status.get_env_value",
               side_effect=lambda k: env_base_url if k == "OPENAI_BASE_URL" else ""):
        return _effective_provider_label()


def test_config_base_url_labels_custom():
    label = _label_with({"model": {"base_url": "http://localhost:8080/v1"}})
    assert "Vendorc" not in label


def test_blank_base_url_stays_vendorc():
    label = _label_with({"model": {"base_url": "   "}})
    assert "Vendorc" in label


def test_non_vendorc_provider_untouched():
    with patch("hermes_cli.status.resolve_requested_provider", return_value="vendora"), \
         patch("hermes_cli.status.resolve_provider", return_value="vendora"):
        label = _effective_provider_label()
    assert "Vendorc" not in label
