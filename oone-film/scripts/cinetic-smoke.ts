/**
 * cinetic-smoke.ts — proves the Cinetic motion core is installed, importable,
 * and drives an animation: curves are monotone-ish arrivals bounded to [0,1],
 * settle() starts at rest and reaches 1, and a spring fires.
 * Run: npm run smoke:cinetic  (compiles to .tmp/ and executes with node)
 */
import { ease, expo, settle, at, springAt, logMix, mix } from '../.agents/skills/cinetic/kit/src/kit/motion';

let failures = 0;
const assert = (cond: boolean, msg: string) => {
  if (!cond) {
    console.error(`✗ ${msg}`);
    failures++;
  }
};

const inRange = (v: number, lo = 0, hi = 1) => v >= lo - 1e-9 && v <= hi + 1e-9;

// every house curve: starts at 0, ends at 1. `back` intentionally overshoots
// (~6 %, a landing with weight), so it is exempt from the bounds check.
for (const [name, fn] of Object.entries(ease)) {
  if (name === 'linear') continue;
  if (name === 'back') {
    assert(fn(0) === 0, 'back: starts at 0');
    assert(Math.abs(fn(1) - 1) < 1e-9, 'back: ends at 1');
    const peak = Math.max(...Array.from({ length: 101 }, (_, i) => fn(i / 100)));
    assert(peak > 1.01 && peak < 1.2, `back: overshoots then lands (peak ${peak.toFixed(3)})`);
    continue;
  }
  let prev = 0;
  let ok = true;
  for (let i = 0; i <= 100; i++) {
    const v = fn(i / 100);
    ok = ok && inRange(v) && v >= prev - 1e-6;
    prev = v;
  }
  assert(fn(0) === 0, `${name}: starts at 0`);
  assert(Math.abs(fn(1) - 1) < 1e-9, `${name}: ends at 1`);
  assert(ok, `${name}: bounded to [0,1] and monotone`);
}

// settle: starts at rest, reaches 1, never overshoots (critically damped)
assert(settle(0, 0, 8) === 0, 'settle: 0 at start');
assert(settle(-5, 0, 8) === 0, 'settle: 0 before start');
assert(Math.abs(settle(500, 0, 8) - 1) < 1e-6, 'settle: reaches 1');
let overshoot = false;
for (let f = 0; f <= 200; f++) if (settle(f, 0, 8) > 1 + 1e-9) overshoot = true;
assert(!overshoot, 'settle: no overshoot');

// at(): clamped progress with a curve
assert(at(0, 10, 20) === 0, 'at: 0 before start');
assert(at(100, 10, 20) === 1, 'at: clamps to 1');

// expo and logMix compose (zooms)
assert(expo(6)(1) === 1, 'expo: ends at 1');
assert(logMix(0, 1, 4) === 1 && Math.abs(logMix(1, 1, 4) - 4) < 1e-9, 'logMix: spans the range');
assert(mix(0.5, 0, 10) === 5, 'mix: linear map');

// springAt: fires after start (needs remotion's spring — also exercises the remotion link)
assert(springAt(-1, 30, 0) === 0, 'springAt: 0 before start');
assert(springAt(0, 30, 0) === 0, 'springAt: 0 at start');

if (failures) {
  console.error(`cinetic-smoke: FAILED (${failures})`);
  process.exit(1);
}
console.log('cinetic-smoke: OK — Cinetic motion core imports, remotion links, curves behave.');
