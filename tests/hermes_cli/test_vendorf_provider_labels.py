"""Regression tests for vendorf provider label disambiguation."""

from hermes_cli.providers import get_label


def test_vendorf_oauth_provider_label_is_not_collapsed_to_api_key_label():
    """The model picker must distinguish vendorf API-key and OAuth providers."""
    assert get_label("vendorf-oauth") != get_label("vendorf")
    assert get_label("vendore-oauth") == get_label("vendorf-oauth")


