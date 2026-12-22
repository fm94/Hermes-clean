#!/usr/bin/env python3
"""Synchronise this single-commit, sanitized fork with upstream Hermes.

The remote `main` branch of this fork is always ONE orphan commit (no upstream
history).  That keeps clones small and clean, but it means a normal
`git merge upstream/main` cannot be run directly on `main`.

This tool bridges the two worlds:

  1. It records the upstream commit our snapshot currently corresponds to in
     `.upstream-sync.json` (base_commit).
  2. `sync` fetches upstream `main`, builds a temporary commit whose parent is
     that base commit and whose tree is our current `main`, and asks Git's
     3-way merge (`merge-tree -X ours`) to bring the new upstream commits into
     that tree.  Conflicts keep our fork's version (`ours`).
  3. It re-applies the fork's exclusions (tests, docs, platform plugins, extra
     model-provider plugins, non-English locales, CI/release scripts, ...),
     re-checks the tree against the hashed banned-term/URL policy in
     `.upstream/scan.json` (the policy file stores only SHA-256 hashes, never
     the blocked words), rewrites `.upstream-sync.json`, and writes a new
     single orphan commit to local `main`.
  4. `push` (or `sync --push`) force-pushes only `main` with `--force-with-lease`.
     Upstream history never leaves this machine.

Typical use (from the repo root, with the Python venv):

    python scripts/upstream_sync.py sync          # prepare local main
    python scripts/upstream_sync.py sync --push   # prepare + push if clean
    python scripts/upstream_sync.py push          # push reviewed local main
    python scripts/upstream_sync.py status

If `sync` reports scan hits, local main has still been updated so you can edit
the files.  Fix them, then:

    git add -A && git commit --amend --no-edit
    python scripts/upstream_sync.py push

`push` refuses to publish while the scan still reports hits (use `--force` only
if a hit is a deliberate false positive).  The script never creates branches on
the remote and never pushes tags or upstream history.
"""

from __future__ import annotations

import argparse
import base64
import fnmatch
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tarfile
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STATE_FILE = ".upstream-sync.json"
SCAN_FILE = ".upstream/scan.json"
DEFAULT_UPSTREAM = "https://github.com/NousResearch/hermes-agent.git"
SKIP_DIRS = {".git", ".venv", "venv", "node_modules", "__pycache__", ".mypy_cache", ".pytest_cache", "dist", "build"}

TINY_PNG = base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNgYGBgAAAABQABpfZFQAAAAABJRU5ErkJggg==")
TINY_JPG = base64.b64decode("/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDxOiiigD//2Q==")

# Paths (relative to repo root) that are deliberately absent from this fork.
REMOVE_PATHS = [
    ".github", ".mailmap", "AGENTS.md", "CONTRIBUTING.md", "SECURITY.md",
    ".coderabbit.yaml", ".dockerignore", ".envrc", ".hadolint.yaml", ".nvmrc",
    "oxlint.config.shared.mts", "ruff.toml",
    "activate", "activate.fish", "activate.ps1", "setup-hermes.ps1", "setup-hermes.sh",
    "batch_runner.py", "Dockerfile", "docker-compose.yml", "docker-compose.yaml",
    "flake.nix", "flake.lock", "justfile", "lefthook.yml",
    "tests", "tests-js", "evals", "website", "apps/docs", "apps/bootstrap-installer",
    "contributors", "docker", "nix", "plugin-catalog", "assets",
    "plugins/platforms", "plugins/AGENTS.md", "plugins/hermes-achievements/docs",
    "apps/desktop/packaging", "optional-skills/security/godmode",
    "gateway/assets/telegram-botfather-threads-settings.jpg",
    "optional-skills/security/unbroker/assets/unbroker.png",
]
REMOVE_GLOBS = [
    "README.*.md", "README_*.md", "docs", "CHANGELOG*", "CODE_OF_CONDUCT*",
    "plugins/model-providers/*/.*",
    "optional-skills/**/llms-full.md", "optional-skills/**/llms-txt.md",
    "**/__pycache__",
]
APP_TEST_RE = re.compile(r"(?:^|/)(?:.*\.(?:test|spec)\.[^/]+|.*test-helpers\.[^/]+)$")
KEEP_SCRIPTS = {"build", "bundles", "msix-shared.mjs", "release-content-types.json", "upstream_sync.py"}
KEEP_MODEL_PROVIDERS = {"custom", "github-copilot", "README.md"}
KEEP_LOCALES = {"en.yaml"}
PLACEHOLDER_SHRINKS = {
    "apps/desktop/public/ds-assets/filler-bg0.jpg": TINY_JPG,
    "apps/desktop/public/hermes.png": TINY_PNG,
    "apps/desktop/public/hermes-sprite.png": TINY_PNG,
}


def git(*args: str, cwd: Path | str = ROOT, check: bool = True, env: dict | None = None) -> subprocess.CompletedProcess:
    return subprocess.run(["git", *args], cwd=str(cwd), check=check, text=True, capture_output=True, env=env)


def git_out(*args: str, **kwargs) -> str:
    return git(*args, **kwargs).stdout.strip()


def fail(message: str, code: int = 1) -> None:
    print(f"error: {message}", file=sys.stderr)
    raise SystemExit(code)


def load_state() -> dict:
    if not (ROOT / STATE_FILE).is_file():
        fail(f"missing {STATE_FILE}")
    return json.loads((ROOT / STATE_FILE).read_text(encoding="utf-8"))


def ensure_clean_tracked() -> None:
    status = git_out("status", "--porcelain", "--untracked-files=no")
    if status:
        fail("working tree has uncommitted changes to tracked files; commit or stash them first")


def ensure_on_main() -> None:
    branch = git_out("symbolic-ref", "--short", "HEAD")
    if branch != "main":
        fail(f"checkout main first (currently on {branch!r})")


def ensure_upstream_remote(url: str) -> None:
    remotes = git_out("remote").splitlines()
    if "upstream" not in remotes:
        git("remote", "add", "upstream", url)
        return
    current = git_out("remote", "get-url", "upstream")
    if url and current != url:
        # Honour an explicitly supplied --upstream-url for this repo (useful for mirrors/tests).
        git("remote", "set-url", "upstream", url)


def remove_path(path: Path) -> bool:
    if not (path.exists() or path.is_symlink()):
        return False
    if path.is_dir() and not path.is_symlink():
        shutil.rmtree(path)
    else:
        path.unlink()
    return True


def cleanup_tree(dest: Path) -> None:
    # Explicit removed paths (dirs/files)
    for rel in REMOVE_PATHS:
        remove_path(dest / rel)
    # Globbed removals
    for pattern in REMOVE_GLOBS:
        for p in list(dest.glob(pattern)):
            remove_path(p)
    # Root docs translated variants etc.
    for p in list(dest.iterdir()):
        if p.is_file() and p.name.startswith("README.") and p.name != "README.md":
            remove_path(p)
    # Model provider plugins: keep only our two providers (+ README)
    pm = dest / "plugins" / "model-providers"
    if pm.is_dir():
        for child in list(pm.iterdir()):
            if child.name not in KEEP_MODEL_PROVIDERS:
                remove_path(child)
    # Scripts: only desktop build helpers + this sync tool
    scripts = dest / "scripts"
    if scripts.is_dir():
        for child in list(scripts.iterdir()):
            if child.name not in KEEP_SCRIPTS:
                remove_path(child)
    # Locales: English strings + key maps only
    loc = dest / "locales"
    if loc.is_dir():
        for child in list(loc.iterdir()):
            if child.is_file() and child.suffix in {".yaml", ".yml"} and child.name not in KEEP_LOCALES:
                remove_path(child)
    # Desktop/app test files (upstream tests live in apps/*/tests or *.test.*)
    for dirpath, dirnames, filenames in os.walk(dest):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        rel_dir = Path(dirpath).relative_to(dest).as_posix()
        if rel_dir.startswith("apps/"):
            for fn in filenames:
                rel = f"{rel_dir}/{fn}"
                if APP_TEST_RE.search(rel):
                    remove_path(Path(dirpath) / fn)
    # Tiny placeholders for oversized decorative public images (keep paths/routes valid)
    for rel, data in PLACEHOLDER_SHRINKS.items():
        p = dest / rel
        if p.exists():
            p.write_bytes(data)
    frames = dest / "apps/desktop/public/hermes-frames"
    if frames.is_dir():
        for p in frames.glob("*.png"):
            p.write_bytes(TINY_PNG)
    # Update policy file from the repo's current version so the new tree carries it
    scan_src = ROOT / SCAN_FILE
    scan_dst = dest / SCAN_FILE
    scan_dst.parent.mkdir(parents=True, exist_ok=True)
    if scan_src.is_file():
        shutil.copyfile(scan_src, scan_dst)


def load_scan_policy() -> tuple[set[str], set[str]]:
    data = json.loads((ROOT / SCAN_FILE).read_text(encoding="utf-8"))
    return set(data.get("banned_term_sha256", [])), set(data.get("allowed_host_sha256", []))


TOKEN_RE = re.compile(r"[A-Za-z][A-Za-z0-9_+.-]{2,}")
URL_RE = re.compile(r"(?i)\b(?:https?|wss?)://([A-Za-z0-9._-]+)")
SKIP_SCAN_PREFIXES = ("plugins/model-providers/github-copilot/", ".upstream/", ".git/")


def sha(text: str) -> str:
    return hashlib.sha256(text.lower().encode("utf-8")).hexdigest()


def scan_tree(base: Path, rel_paths: list[str] | None = None) -> list[str]:
    banned, allowed_hosts = load_scan_policy()
    hits: list[str] = []
    if rel_paths is None:
        rel_paths = []
        for dp, dn, fn in os.walk(base):
            dn[:] = [d for d in dn if d not in SKIP_DIRS]
            for f in fn:
                rel_paths.append((Path(dp) / f).relative_to(base).as_posix())
    for rel in rel_paths:
        if rel.startswith(SKIP_SCAN_PREFIXES) or rel in {SCAN_FILE, STATE_FILE}:
            continue
        if rel == "scripts/upstream_sync.py":
            continue
        p = base / rel
        try:
            data = p.read_bytes()
        except OSError:
            continue
        if b"\x00" in data[:2000]:
            continue
        try:
            text = data.decode("utf-8")
        except UnicodeDecodeError:
            continue
        for lineno, line in enumerate(text.splitlines(), 1):
            toks = [m.group(0) for m in TOKEN_RE.finditer(line)]
            lowered = [t.lower() for t in toks]
            found = False
            for i, tok in enumerate(lowered):
                candidates = [tok]
                if i + 1 < len(lowered):
                    nxt = lowered[i + 1]
                    candidates += [f"{tok} {nxt}", f"{tok}-{nxt}", f"{tok}_{nxt}"]
                for cand in candidates:
                    if hashlib.sha256(cand.encode("utf-8")).hexdigest() in banned:
                        hits.append(f"{rel}:{lineno}: banned term")
                        found = True
                        break
                if found:
                    break
            if found:
                continue
            for m in URL_RE.finditer(line):
                host = m.group(1).lower().strip(".")
                if hashlib.sha256(host.encode("utf-8")).hexdigest() not in allowed_hosts:
                    hits.append(f"{rel}:{lineno}: non-allowlisted URL host")
                    break
    return hits


def extract_tree(tree: str, dest: Path) -> None:
    proc = subprocess.Popen(["git", "archive", "--format=tar", tree], cwd=str(ROOT), stdout=subprocess.PIPE)
    assert proc.stdout is not None
    try:
        with tarfile.open(fileobj=proc.stdout, mode="r|") as tf:
            tf.extractall(dest, filter="data")
    finally:
        proc.stdout.close()
    rc = proc.wait()
    if rc != 0:
        raise RuntimeError(f"git archive {tree} failed with exit code {rc}")


def write_tree(dest: Path, tmp: Path) -> str:
    index = tmp / "new-index"
    env = {
        **os.environ,
        "GIT_DIR": str(ROOT / ".git"),
        "GIT_WORK_TREE": str(dest),
        "GIT_INDEX_FILE": str(index),
    }
    subprocess.run(["git", "add", "-A", "-f", "--", "."], cwd=str(dest), env=env, check=True, capture_output=True)
    out = subprocess.run(["git", "write-tree"], cwd=str(dest), env=env, check=True, capture_output=True, text=True)
    return out.stdout.strip()


def merge_messages(proc: subprocess.CompletedProcess) -> list[str]:
    return [line for line in (proc.stdout + proc.stderr).splitlines() if line.strip()]


def do_push(force: bool = False) -> None:
    ensure_clean_tracked()
    ensure_on_main()
    count = git_out("rev-list", "--count", "main")
    if count != "1":
        fail(f"local main has {count} commits; the fork must publish exactly one orphan commit")
    if not force:
        tracked = git_out("ls-files").splitlines()
        hits = scan_tree(ROOT, tracked)
        if hits:
            for h in hits[:50]:
                print(h)
            fail(f"scan found {len(hits)} item(s) in the working tree; fix them (or use --force for false positives) before pushing")
    git("fetch", "origin", "main")
    res = git("push", "--force-with-lease", "origin", "main", check=False)
    if res.returncode != 0:
        print(res.stdout + res.stderr, file=sys.stderr)
        fail("push failed (was origin/main changed by someone else?)")
    print("pushed single orphan commit to origin/main")


def cmd_sync(args: argparse.Namespace) -> int:
    ensure_clean_tracked()
    ensure_on_main()
    state = load_state()
    upstream_url = args.upstream_url or state.get("upstream_url") or DEFAULT_UPSTREAM
    ensure_upstream_remote(upstream_url)
    print(f"fetching upstream main from {upstream_url} ...")
    fetch = git("fetch", "--no-tags", "upstream", "main", check=False)
    if fetch.returncode != 0:
        print(fetch.stderr, file=sys.stderr)
        fail("git fetch upstream main failed")
    upstream_commit = git_out("rev-parse", "FETCH_HEAD")
    base = state.get("base_commit")
    if not base:
        fail(f"{STATE_FILE} has no base_commit")
    if upstream_commit == base:
        print("already up to date with upstream")
        return 0
    anc = git("merge-base", "--is-ancestor", base, upstream_commit, check=False)
    if anc.returncode != 0:
        fail("recorded base_commit is not an ancestor of fetched upstream main (upstream rewrote history or base is wrong); update .upstream-sync.json base_commit manually if needed")

    old_main = git_out("rev-parse", "main")
    main_tree = git_out("rev-parse", "main^{tree}")
    snapshot = git_out("commit-tree", main_tree, "-p", base, "-m", "temporary fork snapshot for upstream merge")
    print(f"merging upstream {upstream_commit[:12]} into snapshot {old_main[:12]} ...")
    merge = git("merge-tree", "--write-tree", "-X", "ours", snapshot, upstream_commit, check=False)
    lines = merge_messages(merge)
    if merge.returncode != 0:
        print("\n".join(lines[:40]), file=sys.stderr)
        fail("git merge-tree could not complete the merge; resolve manually or update the sync tool")
    merged_tree = merge.stdout.splitlines()[0].strip()
    if not re.fullmatch(r"[0-9a-f]{40,64}", merged_tree):
        print("\n".join(lines[:40]), file=sys.stderr)
        fail("unexpected git merge-tree output")

    with tempfile.TemporaryDirectory(prefix="hermes-upstream-sync-") as td:
        tmp = Path(td)
        dest = tmp / "tree"
        dest.mkdir()
        extract_tree(merged_tree, dest)
        cleanup_tree(dest)
        new_state = dict(state)
        new_state["base_commit"] = upstream_commit
        (dest / STATE_FILE).write_text(json.dumps(new_state, indent=2) + "\n", encoding="utf-8")

        hits = scan_tree(dest)
        print(f"scan: {len(hits)} hit(s)")
        for h in hits[:50]:
            print("  " + h)
        if len(hits) > 50:
            print(f"  ... and {len(hits) - 50} more")

        new_tree = write_tree(dest, tmp)
        message = f"Hermes-clean: sync upstream {upstream_commit[:12]} (single-commit snapshot)"
        new_commit = git_out("commit-tree", new_tree, "-m", message)
        files = len(git_out("ls-tree", "-r", "--name-only", new_commit).splitlines())

    if args.dry_run:
        print(f"dry-run: would replace main {old_main[:12]} with single commit {new_commit[:12]} ({files} files), base {upstream_commit[:12]}")
        return 2 if hits else 0

    git("update-ref", "refs/heads/main", new_commit, old_main)
    git("reset", "--hard", "main")
    print(f"local main updated: {old_main[:12]} -> {new_commit[:12]} ({files} files), upstream base {upstream_commit[:12]}")
    if hits:
        print("scan found items needing sanitisation; edit the listed files, then run:")
        print("  git add -A && git commit --amend --no-edit")
        print("  python scripts/upstream_sync.py push")
        if args.push:
            print("refusing to push while scan hits remain")
        return 2
    if args.push:
        do_push()
    else:
        print("review the result, then push with: python scripts/upstream_sync.py push")
    return 0


def cmd_push(args: argparse.Namespace) -> int:
    do_push(force=args.force)
    return 0


def cmd_status(args: argparse.Namespace) -> int:
    state = load_state()
    print(f"upstream url : {state.get('upstream_url')}")
    print(f"upstream base: {state.get('base_commit')}")
    print(f"local main   : {git_out('rev-parse', '--short=12', 'main')} ({git_out('rev-list', '--count', 'main')} commit)")
    try:
        remote = git_out("rev-parse", "--short=12", "upstream/main")
        print(f"upstream/main: {remote}")
    except subprocess.CalledProcessError:
        print("upstream/main: (not fetched yet)")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Sync this single-commit fork with upstream while keeping sanitisation and one-commit main.")
    sub = parser.add_subparsers(dest="command", required=True)
    p_sync = sub.add_parser("sync", help="fetch upstream, merge, clean, scan, update local main (and optionally push)")
    p_sync.add_argument("--push", action="store_true", help="push with --force-with-lease if scan is clean")
    p_sync.add_argument("--dry-run", action="store_true", help="build the merged snapshot but do not update local main")
    p_sync.add_argument("--upstream-url", help="override upstream repository URL (default from .upstream-sync.json)")
    p_sync.set_defaults(func=cmd_sync)
    p_push = sub.add_parser("push", help="force-with-lease push local single-commit main after scan check")
    p_push.add_argument("--force", action="store_true", help="push even if the scan reports hits (false positives)")
    p_push.set_defaults(func=cmd_push)
    p_status = sub.add_parser("status", help="show upstream base and local main commit")
    p_status.set_defaults(func=cmd_status)
    args = parser.parse_args(argv)
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
