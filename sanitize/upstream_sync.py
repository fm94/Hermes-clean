#!/usr/bin/env python3
"""Keep this fork's provider sanitisation applied while tracking upstream.

Branch ``minimal`` is upstream ``main`` (real history) + the provider scrub: every
other provider plugin is deleted (only ``custom`` and the bundled
``github-copilot`` remain) and all other provider/model/vendor names and URLs are
replaced with neutral ``vendorX`` placeholders (``sanitize/scrub.py``).
``sanitize/overlay/`` holds the few hand-fixed files (Desktop icon maps) and
``sanitize/manifest.json`` the deleted paths, allowlist and blocked-term regex.

Commands (run from anywhere):

    python3 sanitize/upstream_sync.py apply    # deletions + scrub + overlay + verify
    python3 sanitize/upstream_sync.py verify   # blocked-term scan only (exit 1 on hits)
    python3 sanitize/upstream_sync.py sync     # fetch upstream, merge, apply, commit

On a merge, upstream edits land on disk first; ``apply`` then re-deletes the
provider plugins/catalogue, re-runs the scrub over the whole tree (renaming paths
too) and restores the overlay.  ``verify`` lists file:line for any real provider
term still present — add a scrub rule / overlay / deletion entry, re-run.
"""

from __future__ import annotations

import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

SAN = Path(__file__).resolve().parent
ROOT = SAN.parent
SKIP_DIRS = {".git", ".venv", "node_modules", "__pycache__", ".mypy_cache", ".pytest_cache"}


def load_manifest() -> dict:
    return json.loads((SAN / "manifest.json").read_text(encoding="utf-8"))


def _load_scrub():
    import importlib.util
    spec = importlib.util.spec_from_file_location("sanitize_scrub", SAN / "scrub.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def apply_deletions(manifest: dict) -> int:
    removed = 0
    for rel in manifest.get("deleted", []):
        target = ROOT / rel
        if target.exists() or target.is_symlink():
            if target.is_dir():
                shutil.rmtree(target)
            else:
                target.unlink()
            removed += 1
    # provider plugins other than the kept ones (catches new upstream plugins / whole dirs)
    kept = set(manifest.get("kept_provider_plugins", ["custom", "github-copilot"]))
    pm = ROOT / "plugins" / "model-providers"
    if pm.is_dir():
        for child in sorted(pm.iterdir()):
            if not child.is_dir() or child.name in kept or child.name.startswith("."):
                continue
            if child.name == "__pycache__":
                continue
            shutil.rmtree(child)
            removed += 1
    for gone in ("plugin-catalog", "contributors"):
        p = ROOT / gone
        if p.is_dir():
            shutil.rmtree(p)
            removed += 1
    return removed


def apply_overlay(manifest: dict) -> int:
    src_root = SAN / "overlay"
    copied = 0
    for rel in manifest.get("overlay", []):
        src = src_root / rel
        if not src.is_file():
            continue
        dst = ROOT / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        if not dst.exists() or dst.read_bytes() != src.read_bytes():
            shutil.copyfile(src, dst)
        copied += 1
    return copied


def scrub_tree(manifest: dict) -> tuple[int, int]:
    scrub = _load_scrub()
    allow_prefix = tuple(manifest.get("allow_paths", ["plugins/model-providers/github-copilot/"]))
    nfiles = 0
    for dp, dn, fn in os.walk(ROOT):
        dn[:] = [d for d in dn if d not in SKIP_DIRS]
        for f in fn:
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, ROOT).replace(os.sep, "/")
            if rel.startswith(allow_prefix) or rel.startswith("sanitize/"):
                continue
            try:
                data = open(p, "rb").read()
            except OSError:
                continue
            if b"\x00" in data[:2000]:
                continue
            try:
                text = data.decode("utf-8")
            except UnicodeDecodeError:
                continue
            new = scrub.transform(text)
            if new != text:
                open(p, "w", encoding="utf-8").write(new)
                nfiles += 1
    renamed = 0
    for dp, dn, fn in os.walk(ROOT, topdown=False):
        if any(x in dp.split(os.sep) for x in SKIP_DIRS):
            continue
        for name in fn + dn:
            nn = scrub.transform(name)
            if nn != name and nn.strip():
                src = os.path.join(dp, name)
                dst = os.path.join(dp, nn)
                if os.path.exists(dst):
                    continue
                os.rename(src, dst)
                renamed += 1
    return nfiles, renamed


def verify(manifest: dict) -> int:
    blocked = re.compile(manifest["blocked_regex"], re.IGNORECASE)
    allowed = [s.lower() for s in manifest.get("allow_substrings", [])]
    allow_paths = tuple(manifest.get("allow_paths", []))
    hits: list[tuple[str, int, str]] = []
    for dp, dn, fn in os.walk(ROOT):
        dn[:] = [d for d in dn if d not in SKIP_DIRS]
        for f in fn:
            p = Path(dp) / f
            rel = str(p.relative_to(ROOT)).replace(os.sep, "/")
            if rel.startswith("sanitize/") or rel.startswith(allow_paths):
                continue
            try:
                data = p.read_bytes()
            except OSError:
                continue
            if b"\x00" in data[:2000]:
                continue
            try:
                text = data.decode("utf-8", errors="ignore")
            except Exception:
                continue
            low = text.lower()
            if not any(low.count(a) for a in allowed) and not blocked.search(text):
                continue
            for lineno, line in enumerate(text.splitlines(), 1):
                for m in blocked.finditer(line):
                    ctx = line[max(0, m.start() - 24): m.end() + 24].lower()
                    if any(a in ctx for a in allowed):
                        continue
                    hits.append((rel, lineno, line.strip()[:160]))
    for rel, lineno, snip in hits[:120]:
        print(f"{rel}:{lineno}: {snip}")
    print(f"verify: {len(hits)} blocked-provider hit(s)")
    return 1 if hits else 0


def cmd_apply() -> int:
    manifest = load_manifest()
    removed = apply_deletions(manifest)
    nfiles, renamed = scrub_tree(manifest)
    copied = apply_overlay(manifest)
    print(f"deleted: {removed}; scrubbed: {nfiles} file(s), renamed: {renamed} path(s); overlay: {copied}")
    return verify(manifest)


def cmd_sync() -> int:
    def git(*args: str) -> subprocess.CompletedProcess:
        return subprocess.run(["git", *args], cwd=ROOT, text=True)

    print("fetching upstream…")
    if git("fetch", "upstream", "main").returncode != 0:
        print("git fetch upstream main failed — is the 'upstream' remote configured?", file=sys.stderr)
        return 1
    merge = git("merge", "--no-edit", "-X", "theirs", "upstream/main")
    if merge.returncode != 0:
        print("git merge needs manual resolution; resolve, then run: python3 sanitize/upstream_sync.py apply",
              file=sys.stderr)
        return 1
    rc = cmd_apply()
    git("add", "-A")
    if git("diff", "--cached", "--quiet").returncode != 0:
        git("commit", "-m", "sync upstream/main: re-apply provider sanitization")
        print("committed sanitised merge commit")
    return rc


def main(argv: list[str]) -> int:
    cmd = (argv[1] if len(argv) > 1 else "apply").strip().lower()
    if cmd == "apply":
        return cmd_apply()
    if cmd == "verify":
        return verify(load_manifest())
    if cmd == "sync":
        return cmd_sync()
    print(__doc__)
    return 2


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
