#!/usr/bin/env node
// Check that the pnpm running this install is compatible with pm/lock.json.
// Any pnpm with the same major version as the pinned version (and at least
// that version) is accepted; the pinned version is the minimum.
const fs = require('node:fs');
const path = require('node:path');

let pinned;
try {
  pinned = JSON.parse(fs.readFileSync(path.join(__dirname, 'lock.json'), 'utf8'))
    .packages.pnpm.version;
} catch (error) {
  console.error(`pm/lock.json pins no usable pnpm version (${error.code || error.message}): restore pm/lock.json from git.`);
  process.exit(1);
}

const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(String(pinned));
if (!match) {
  console.error(`pm/lock.json has an invalid pnpm pin: ${pinned}`);
  process.exit(1);
}
const [pinMajor, pinMinor, pinPatch] = match.slice(1).map(Number);

const userAgent = (process.env.npm_config_user_agent || '').split(' ')[0] || '';
const current = /^pnpm\/(\d+)\.(\d+)\.(\d+)/.exec(userAgent);
let compatible = false;
if (current) {
  const [major, minor, patch] = current.slice(1).map(Number);
  compatible =
    major === pinMajor &&
    (minor > pinMinor || (minor === pinMinor && patch >= pinPatch));
}

if (!compatible) {
  console.error(
    `This repository needs pnpm ${pinMajor}.x (minimum ${pinned}, pinned in pm/lock.json); ` +
      `found ${current ? current[0] : 'no pnpm user agent'}.\n` +
      `Install a compatible pnpm (e.g. npm install -g pnpm@${pinned} or npm install -g pnpm@${pinMajor}.30.1), ` +
      `then run pnpm install --frozen-lockfile again.`,
  );
  process.exit(1);
}
