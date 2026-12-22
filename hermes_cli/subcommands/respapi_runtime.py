"""``hermes respapi-runtime`` — noninteractive counterpart of the ``/model --runtime`` slash command.

``hermes respapi-runtime migrate [--dry-run] [--json]`` runs the same ``~/.respapi/config.toml``
migration the slash command triggers when the respapi app-server runtime is enabled, on the
selected profile home (``hermes -p NAME respapi-runtime migrate``), so automation no longer has to
import ``hermes_cli.respapi_runtime_plugin_migration`` directly (issue #79023).
"""

from __future__ import annotations

import argparse
import dataclasses
import json


def cmd_respapi_runtime_migrate(args: argparse.Namespace) -> int:
    """Project Hermes MCP servers (+ respapi plugins) into ~/.respapi/config.toml; 1 on any error."""
    from hermes_cli.respapi_runtime_plugin_migration import migrate
    from hermes_cli.config import load_config

    report = migrate(load_config(), dry_run=args.dry_run)
    if args.json:
        payload = dataclasses.asdict(report)
        payload["target_path"] = str(report.target_path)
        print(json.dumps(payload, indent=2, sort_keys=True))
    else:
        print(report.summary())
    return 1 if report.errors else 0


def build_respapi_runtime_parser(subparsers) -> None:
    """Attach the ``respapi-runtime`` subcommand (``migrate`` action) to ``subparsers``."""
    parser = subparsers.add_parser(
        "respapi-runtime", help="Manage the optional respapi app-server runtime (migrate MCP config)",
        description="Noninteractive counterpart of the /model --runtime slash command. Toggling the "
            "runtime itself stays in the chat command (`/model --runtime on|off`); `migrate` "
            "re-projects Hermes' mcp_servers + installed respapi plugins into the managed block of "
            "~/.respapi/config.toml for the selected profile.")
    actions = parser.add_subparsers(dest="respapi_runtime_action")
    migrate_parser = actions.add_parser(
        "migrate", help="Regenerate the hermes-managed block in respapi's config.toml",
        description="Idempotent: replaces the managed block, keeps user text verbatim, skips Hermes "
            "servers whose name the user already declares outside the block, validates the result "
            "as TOML before writing atomically.")
    migrate_parser.add_argument(
        "--dry-run", action="store_true", help="Report what would be written without touching config.toml")
    migrate_parser.add_argument(
        "--json", action="store_true", help="Print the migration report as JSON (for automation)")
    migrate_parser.set_defaults(func=cmd_respapi_runtime_migrate)

    def _print_help(args):
        parser.print_help()
        return 0

    parser.set_defaults(func=_print_help)
