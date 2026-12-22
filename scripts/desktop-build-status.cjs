#!/usr/bin/env node
// Exit 0 when apps/desktop/dist was built from this checkout's current HEAD.
// Exit 1 (with the reason on stdout) when start-hermes.cmd should run `pnpm run build`.
// Keeps `start-hermes.cmd` from launching a stale production bundle that predates
// a `git pull` (old main bundles can lack backend/detection fixes).
const fs = require('node:fs')
const path = require('node:path')
const { execFileSync } = require('node:child_process')

const root = path.resolve(process.argv[2] || path.join(__dirname, '..'))
const desktop = path.join(root, 'apps', 'desktop')
const required = [
  path.join(desktop, 'dist', 'electron-main.mjs'),
  path.join(desktop, 'dist', 'index.html'),
  path.join(desktop, 'build', 'install-stamp.json'),
]
for (const file of required) {
  if (!fs.existsSync(file)) {
    console.log(`missing ${path.relative(root, file)}`)
    process.exit(1)
  }
}

function git(args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
}

let head
try {
  head = git(['rev-parse', 'HEAD'])
} catch {
  process.exit(0) // no git metadata (e.g. archive checkout): trust the existing stamp
}

let stamp
try {
  stamp = JSON.parse(fs.readFileSync(required[2], 'utf8'))
} catch (error) {
  console.log(`unreadable build stamp: ${error.message}`)
  process.exit(1)
}
if (stamp.commit !== head) {
  console.log(`build is for ${String(stamp.commit || 'unknown').slice(0, 12)}, checkout is ${head.slice(0, 12)}`)
  process.exit(1)
}

// Uncommitted edits to the desktop/compiler sources also stale the bundle.
const watched = [
  'apps/desktop/electron',
  'apps/desktop/src',
  'apps/desktop/scripts',
  'apps/desktop/package.json',
  'apps/desktop/vite.config.ts',
  'apps/shared',
  'scripts/build',
  'scripts/bundles',
]
let dirty = ''
try {
  dirty = git(['status', '--porcelain', '-uno', '--', ...watched])
} catch {
  dirty = ''
}
if (dirty) {
  console.log('desktop sources have uncommitted changes')
  process.exit(1)
}
process.exit(0)
