#!/usr/bin/env node
'use strict';
// ADR 0760 item 5: fail closed unless every GitHub Actions `uses:` in this repository's workflows is pinned to a
// 40-character commit SHA. A tag (@v4) or branch (@main) is a moving ref an attacker can repoint, so it is refused.
// Self-contained (no dependency), because this repository carries no application source. The matching is a bounded
// regex over each `uses:` line, so no crafted value makes it backtrack.

import fs from 'node:fs';
import path from 'node:path';

const WF = path.join('.github', 'workflows');
const USES = /^\s*-?\s*uses:\s*([^\s@]+)@([^\s#]+)/;   // owner/repo@ref ...
const SHA40 = /^[0-9a-f]{40}$/;

// Pure core, so a test can run the real rule on synthetic lines.
export function unpinned(lines) {
  const bad = [];
  for (const ln of lines) {
    const m = USES.exec(ln);
    if (!m) continue;
    const ref = m[2];
    if (!SHA40.test(ref)) bad.push({ action: m[1], ref });
  }
  return bad;
}

export function run(root = '.') {
  const dir = path.join(root, WF);
  let files;
  try { files = fs.readdirSync(dir).filter((f) => f.endsWith('.yml') || f.endsWith('.yaml')); }
  catch (e) { console.error('check_pins: cannot read ' + dir + ' (' + e.message + '); fail closed'); return 2; }
  if (!files.length) { console.error('check_pins: no workflow files under ' + dir + ' (fail closed)'); return 2; }
  let bad = [];
  for (const f of files) {
    const lines = fs.readFileSync(path.join(dir, f), 'utf8').split(/\r?\n/);
    for (const b of unpinned(lines)) bad.push({ file: f, ...b });
  }
  if (bad.length) {
    console.error('FAIL: ' + bad.length + ' unpinned action(s):');
    for (const b of bad) console.error('    - ' + b.file + ': ' + b.action + '@' + b.ref + ' (pin to a 40-char commit SHA)');
    return 1;
  }
  console.log('OK: every action in ' + files.length + ' workflow file(s) is pinned to a commit SHA.');
  return 0;
}

import { fileURLToPath } from 'node:url';
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  process.exit(run('.'));
}
