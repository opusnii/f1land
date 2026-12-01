#!/usr/bin/env node
/**
 * validate-mapping.mjs — asserts that SOURCE_SPEC.md's "Panel → shot mapping"
 * table and src/timing.ts's PANELS agree, and that together they cover frames
 * 0–720 contiguously in panel order: 36 panels, no gaps, no overlaps.
 * Exits non-zero naming the first bad row on any failure.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const spec = readFileSync(join(here, '..', 'SOURCE_SPEC.md'), 'utf8');
const timingSrc = readFileSync(join(here, '..', 'src', 'timing.ts'), 'utf8');

const TOTAL = 720;
const errors = [];
const fail = (msg) => errors.push(msg);

// --- 1. Parse SOURCE_SPEC.md's mapping table -------------------------------
// Row shape: | P01 | 00.00 | S01 | 0–10 | 11 |   (frames use an en dash)
const rows = [];
for (const line of spec.split('\n')) {
  const m = line.match(/^\|\s*(P\d{2})\s*\|\s*[^|]+?\s*\|\s*(S\d{2})\s*\|\s*(\d+)\s*[–-]\s*(\d+)\s*\|/);
  if (m) rows.push({ panel: m[1], shot: m[2], from: Number(m[3]), to: Number(m[4]) });
}

if (rows.length !== 36) fail(`SOURCE_SPEC table: expected 36 rows, found ${rows.length}`);
const ids = rows.map((r) => r.panel);
const expectedIds = Array.from({ length: 36 }, (_, i) => `P${String(i + 1).padStart(2, '0')}`);
if (ids.join(',') !== expectedIds.join(',')) {
  fail(`SOURCE_SPEC table: panel order broken. Got: ${ids.join(' ')}`);
}

let cursor = 0;
for (const r of rows) {
  if (r.from !== cursor) {
    fail(`${r.panel}: expected to start at frame ${cursor}, table says ${r.from} (gap or overlap)`);
    break;
  }
  if (r.to <= r.from) fail(`${r.panel}: non-positive duration (${r.from}–${r.to})`);
  cursor = r.to;
}
if (rows.length && cursor !== TOTAL) fail(`coverage ends at frame ${cursor}, expected ${TOTAL}`);

// --- 2. Parse src/timing.ts's PANELS and compare ----------------------------
const tsRows = [];
for (const line of timingSrc.split('\n')) {
  const m = line.match(/panel:\s*'(P\d{2})',\s*shot:\s*'(S\d{2})',\s*from:\s*(\d+),\s*to:\s*(\d+)/);
  if (m) tsRows.push({ panel: m[1], shot: m[2], from: Number(m[3]), to: Number(m[4]) });
}
if (tsRows.length !== 36) fail(`timing.ts: expected 36 PANELS entries, found ${tsRows.length}`);

for (let i = 0; i < Math.min(rows.length, tsRows.length); i++) {
  const a = rows[i];
  const b = tsRows[i];
  if (a.panel !== b.panel || a.shot !== b.shot || a.from !== b.from || a.to !== b.to) {
    fail(
      `row ${i + 1} (${a.panel}): SOURCE_SPEC ${a.panel}/${a.shot}/${a.from}–${a.to} != timing.ts ${b.panel}/${b.shot}/${b.from}–${b.to}`
    );
  }
}

// --- report ------------------------------------------------------------------
if (errors.length) {
  for (const e of errors) console.error(`✗ ${e}`);
  console.error(`validate-mapping: FAILED (${errors.length} error${errors.length > 1 ? 's' : ''})`);
  process.exit(1);
}
console.log(`validate-mapping: OK — 36 panels, frames 0–${TOTAL} contiguous, SOURCE_SPEC.md and timing.ts agree.`);
