#!/usr/bin/env node
/**
 * Scratch sync track for the S06 motion study — procedurally synthesized,
 * zero-licensing. Reads the cue table straight from src/sync/s06-cues.json
 * (the same table src/sync.ts exports to the film), so audio and picture
 * cannot drift: if a cue frame moves, the track moves with it.
 *
 * Output: public/audio/s06-scratch.wav — 4.0 s (120 frames @ 30 fps),
 * mono 16-bit 44.1 kHz. Deterministic: same cues in, same bytes out.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const cues = JSON.parse(readFileSync(join(here, '../src/sync/s06-cues.json'), 'utf8'));

const SR = 44100;
const STUDY_START = 240; // global frame of S06's first frame
const DUR = 4.0;
const N = Math.round(SR * DUR);
const buf = new Float64Array(N);

const secOf = (globalFrame) => (globalFrame - STUDY_START) / 30;

// Seeded noise — the generator is fully deterministic (same cues in, same bytes out).
let noiseSeed = 12345;
const noise = () => {
  noiseSeed = (noiseSeed * 1103515245 + 12345) % 2147483648;
  return noiseSeed / 2147483648;
};
const white = () => noise() * 2 - 1;

/** Add a sample-wise synthesized event at time t. */
const add = (t, render) => {
  const start = Math.round(t * SR);
  for (let i = start; i < N; i++) buf[i] += render((i - start) / SR);
};

const sounds = {
  // sharp sync marker
  tick: (s) => (s < 0.05 ? Math.sin(2 * Math.PI * 1800 * s) * Math.exp(-s * 90) * 0.22 : 0),
  // fold snap
  click: (s) => (s < 0.04 ? (white()) * Math.exp(-s * 160) * 0.3 : 0),
  // paper slide
  slide: (s) => (s < 0.2 ? (white()) * Math.exp(-s * 18) * 0.16 : 0),
  // rubber stamp impact
  thud: (s) => (s < 0.25 ? Math.sin(2 * Math.PI * (130 - 340 * s) * s) * Math.exp(-s * 22) * 0.85 : 0),
  // stamp ink squelch
  'stamp-ink': (s) => (s < 0.1 ? Math.sin(2 * Math.PI * 200 * s) * Math.exp(-s * 45) * 0.4 : 0),
  // big air movement
  whoosh: (s) => {
    if (s >= 0.5) return 0;
    const env = Math.pow(Math.sin((Math.PI * s) / 0.5), 2);
    return (white()) * env * 0.32;
  },
  'whoosh-soft': (s) => {
    if (s >= 0.35) return 0;
    const env = Math.pow(Math.sin((Math.PI * s) / 0.35), 2);
    return (white()) * env * 0.2;
  },
  // heavy paper drag
  'paper-drag': (s) => {
    if (s >= 0.3) return 0;
    const gate = Math.sin(2 * Math.PI * 38 * s) > 0 ? 1 : 0.35;
    return (white()) * Math.exp(-s * 7) * gate * 0.28;
  },
  // sheets clamping shut
  'thud-heavy': (s) => (s < 0.3 ? Math.sin(2 * Math.PI * (90 - 180 * s) * s) * Math.exp(-s * 16) * 0.95 : 0),
  // long low rise
  rumble: (s) => {
    if (s >= 0.6) return 0;
    const trem = 0.7 + 0.3 * Math.sin(2 * Math.PI * 9 * s);
    return Math.sin(2 * Math.PI * 52 * s) * Math.exp(-s * 4) * trem * 0.5;
  },
  // UI pop
  pop: (s) => (s < 0.09 ? Math.sin(2 * Math.PI * (400 + 5500 * s) * s) * Math.exp(-s * 40) * 0.5 : 0),
};

for (const cue of cues) {
  const fn = sounds[cue.sound];
  if (!fn) throw new Error(`scratch-s06-audio: unknown sound '${cue.sound}' for cue ${cue.id}`);
  add(secOf(cue.frame), fn);
}

// normalize to 0.85 peak
const peak = buf.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1;
const gain = 0.85 / peak;

const pcm = Buffer.alloc(44 + N * 2);
pcm.write('RIFF', 0);
pcm.writeUInt32LE(36 + N * 2, 4);
pcm.write('WAVE', 8);
pcm.write('fmt ', 12);
pcm.writeUInt32LE(16, 16);
pcm.writeUInt16LE(1, 20); // PCM
pcm.writeUInt16LE(1, 22); // mono
pcm.writeUInt32LE(SR, 24);
pcm.writeUInt32LE(SR * 2, 28);
pcm.writeUInt16LE(2, 32);
pcm.writeUInt16LE(16, 34);
pcm.write('data', 36);
pcm.writeUInt32LE(N * 2, 40);
for (let i = 0; i < N; i++) pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, buf[i] * gain)) * 32767), 44 + i * 2);

const outDir = join(here, '../public/audio');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 's06-scratch.wav'), pcm);
console.log(`scratch-s06-audio: wrote public/audio/s06-scratch.wav (${cues.length} cues, ${DUR}s, peak ${peak.toFixed(3)})`);
