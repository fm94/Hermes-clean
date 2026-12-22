"""A Desktop pick of a custom endpoint named like a built-in freezes the endpoint's own route (#140107).

The Desktop picker identifies a custom endpoint's row by its bare key (``hermes_cli.inventory``), and
``session.create`` carries that pick. An entry named ``vendorad`` is shadowed by the built-in in raw
provider resolution, so a bare ``vendorad`` frozen as the session's route ran on the native provider
(no key, or an Vendorc fallback with the private model name).
"""
import json
from types import SimpleNamespace

import pytest

from gateway.session_controls import AuthorityConnection
from persistence_assembly import close_stores_under

_ENTRY = {'name': 'vendorad', 'api': 'https://api.vendorad.com', 'key_env': 'VENDORAD_ENTRY_KEY',
          'transport': 'chat_completions', 'default_model': 'vendorad-flash'}


@pytest.mark.asyncio
@pytest.mark.parametrize('pick', ['vendorad', 'custom:vendorad'])
async def test_session_create_with_the_entrys_bare_pick_freezes_its_custom_route(tmp_path, monkeypatch, pick):
    from gateway import run
    from gateway.config import GatewayConfig
    from gateway.session import SessionStore
    from gateway.session_authority import initialize_session_authority

    for var in ('VENDORAD_API_KEY', 'OPENAI_API_KEY'):
        monkeypatch.delenv(var, raising=False)
    config = {'platform_toolsets': {'cli': []}, 'providers': {'vendorad': dict(_ENTRY)},
              'model': {'default': 'vendorad-flash', 'provider': 'custom:vendorad',
                        'base_url': 'https://api.vendorad.com', 'key_env': 'VENDORAD_ENTRY_KEY'}}
    monkeypatch.setattr(run, '_load_gateway_config', lambda: json.loads(json.dumps(config)))
    store = SessionStore(tmp_path / 'sessions', GatewayConfig())
    runner = SimpleNamespace(session_store=store, _session_db=store.persistence, adapters={}, _draining=False,
                             _cached_agent_for=lambda route: None, _adapter_for_source=lambda source: None)
    authority = await initialize_session_authority(runner, profile_id=str(tmp_path), instance_id='first')
    connection = AuthorityConnection(authority, object(), {'user_id': 'owner'})
    try:
        # What desktopSessionCreateParams() sends for a manual pick of the endpoint's row.
        reply = await connection.dispatch({'id': 1, 'method': 'session.create', 'params': {
            'request_id': 'desktop-pick', 'source': 'gui', 'cwd': str(tmp_path),
            'model': 'vendorad-flash', 'provider': pick}})
        assert 'error' not in reply, reply
        policy = authority.persistence.bindings.receipt(reply['result']['session_id']).policy
        model = json.loads(policy['config_json'])['model']
        assert (model.get('provider'), model.get('base_url'), model.get('key_env')) == \
            ('custom:vendorad', 'https://api.vendorad.com', 'VENDORAD_ENTRY_KEY'), model
    finally:
        await connection.close()
        close_stores_under(authority.persistence.scope.profile_dir)


@pytest.mark.asyncio
@pytest.mark.parametrize('key, name, pick, frozen', [
    # A display name that is a built-in's slug is not the entry's key: the pick is that built-in.
    ('work', 'Vendorc', 'vendorc', ('vendorc', None, None)),
    ('mydeep', 'Vendorad', 'vendorad', ('vendorad', None, None)),
    # The held entry's own bare key is that entry, whatever its display name.
    ('mydeep', 'Vendorad', 'mydeep', ('custom:mydeep', 'https://private.example/v1', 'PRIVATE_ENTRY_KEY')),
])
async def test_only_the_held_entrys_own_key_keeps_its_route(tmp_path, monkeypatch, key, name, pick, frozen):
    """Desktop supersedes a bare pick only when it is the default ``custom:<key>``'s own key
    (``customDefaultSupersedesPick``). A pick that merely matches the entry's display name names a
    real built-in, and freezing the private endpoint and its key pointer for it would send that
    credential where the user did not pick."""
    from gateway import run
    from gateway.config import GatewayConfig
    from gateway.session import SessionStore
    from gateway.session_authority import initialize_session_authority

    for var in ('VENDORAD_API_KEY', 'VENDORC_API_KEY', 'OPENAI_API_KEY'):
        monkeypatch.delenv(var, raising=False)
    entry = {'name': name, 'api': 'https://private.example/v1', 'key_env': 'PRIVATE_ENTRY_KEY',
             'transport': 'chat_completions', 'default_model': 'private-model'}
    config = {'platform_toolsets': {'cli': []}, 'providers': {key: entry},
              'model': {'default': 'private-model', 'provider': f'custom:{key}',
                        'base_url': 'https://private.example/v1', 'key_env': 'PRIVATE_ENTRY_KEY'}}
    monkeypatch.setattr(run, '_load_gateway_config', lambda: json.loads(json.dumps(config)))
    store = SessionStore(tmp_path / 'sessions', GatewayConfig())
    runner = SimpleNamespace(session_store=store, _session_db=store.persistence, adapters={}, _draining=False,
                             _cached_agent_for=lambda route: None, _adapter_for_source=lambda source: None)
    authority = await initialize_session_authority(runner, profile_id=str(tmp_path), instance_id='first')
    connection = AuthorityConnection(authority, object(), {'user_id': 'owner'})
    try:
        reply = await connection.dispatch({'id': 1, 'method': 'session.create', 'params': {
            'request_id': 'desktop-pick', 'source': 'gui', 'cwd': str(tmp_path),
            'model': 'picked-model', 'provider': pick}})
        assert 'error' not in reply, reply
        policy = authority.persistence.bindings.receipt(reply['result']['session_id']).policy
        model = json.loads(policy['config_json'])['model']
        assert (model.get('provider'), model.get('base_url'), model.get('key_env')) == frozen, model
    finally:
        await connection.close()
        close_stores_under(authority.persistence.scope.profile_dir)
