#!/usr/bin/env node
/**
 * Film-wide soundtrack — procedurally synthesized, zero-licensing (pure Node,
 * no samples, no stock). Deterministic: same inputs, same bytes out.
 *
 * Inputs (the two halves of the film-wide sync map):
 *  - src/sync/film-cues.json — every SFX hit, each tied to the exact global
 *    frame its motion lands on (cues move only with the shot code).
 *  - SECTIONS below — the score: a minimal electronic pulse at 120 BPM
 *    (30 frames/beat at 30 fps), sectioned to the film's acts.
 *
 * Output: public/audio/oone-film.wav — 24.000 s (720 frames @ 30 fps),
 * stereo 16-bit 44.1 kHz.
 *
 * Regenerate: npm run audio:generate
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const cues = JSON.parse(readFileSync(join(here, '../src/sync/film-cues.json'), 'utf8'));

const SR = 44100;
const FPS = 30;
const FRAMES = 720;
const DUR = FRAMES / FPS; // 24.000 s
const N = Math.round(SR * DUR);
const L = new Float64Array(N);
const R = new Float64Array(N);

const secOf = (frame) => frame / FPS;

// Seeded LCG noise — fully deterministic.
let seed = 987654321;
const noise = () => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
};
const white = () => noise() * 2 - 1;

/** Add a rendered event at global frame f with pan p (-1..1) and gain g. */
const add = (f, pan, gain, render) => {
  const t0 = secOf(f);
  const start = Math.round(t0 * SR);
  if (start >= N) return;
  const gl = Math.cos(((pan + 1) * Math.PI) / 4) * gain;
  const gr = Math.sin(((pan + 1) * Math.PI) / 4) * gain;
  for (let i = start; i < N; i++) {
    const s = render((i - start) / SR);
    L[i] += s * gl;
    R[i] += s * gr;
  }
};

// ---------------------------------------------------------------------------
// SFX voices (superset of the S06 scratch set — names must match film-cues.json)
// ---------------------------------------------------------------------------
const sounds = {
  // sharp sync marker
  tick: (s) => (s < 0.05 ? Math.sin(2 * Math.PI * 1800 * s) * Math.exp(-s * 90) : 0),
  // fold snap / key press contact
  click: (s) => (s < 0.04 ? white() * Math.exp(-s * 160) : 0),
  // paper slide
  slide: (s) => (s < 0.2 ? white() * Math.exp(-s * 18) * 0.6 : 0),
  // rubber stamp impact
  thud: (s) => (s < 0.25 ? Math.sin(2 * Math.PI * (130 - 340 * s) * s) * Math.exp(-s * 22) : 0),
  // stamp ink squelch
  'stamp-ink': (s) => (s < 0.1 ? Math.sin(2 * Math.PI * 200 * s) * Math.exp(-s * 45) * 0.4 : 0),
  // big air movement
  whoosh: (s) => {
    if (s >= 0.5) return 0;
    return white() * Math.pow(Math.sin((Math.PI * s) / 0.5), 2);
  },
  'whoosh-soft': (s) => {
    if (s >= 0.35) return 0;
    return white() * Math.pow(Math.sin((Math.PI * s) / 0.35), 2) * 0.6;
  },
  // heavy paper drag
  'paper-drag': (s) => {
    if (s >= 0.3) return 0;
    const gate = Math.sin(2 * Math.PI * 38 * s) > 0 ? 1 : 0.35;
    return white() * Math.exp(-s * 7) * gate * 0.9;
  },
  // sheets clamping shut
  'thud-heavy': (s) => (s < 0.3 ? Math.sin(2 * Math.PI * (90 - 180 * s) * s) * Math.exp(-s * 16) : 0),
  // long low rise
  rumble: (s) => {
    if (s >= 0.6) return 0;
    const trem = 0.7 + 0.3 * Math.sin(2 * Math.PI * 9 * s);
    return Math.sin(2 * Math.PI * 52 * s) * Math.exp(-s * 4) * trem;
  },
  // UI pop
  pop: (s) => (s < 0.09 ? Math.sin(2 * Math.PI * (400 + 5500 * s) * s) * Math.exp(-s * 40) : 0),
  // camera punch / zoom sweep (rising)
  zoom: (s) => {
    if (s >= 0.18) return 0;
    const f = 300 + 2400 * (s / 0.18);
    return Math.sin(2 * Math.PI * f * s) * Math.exp(-s * 14) * 0.5;
  },
  // path arrowhead blip
  blip: (s) => (s < 0.08 ? Math.sin(2 * Math.PI * (900 + 5000 * s) * s) * Math.exp(-s * 55) * 0.5 : 0),
  // parked clunk (low, dead)
  clunk: (s) => (s < 0.12 ? Math.sin(2 * Math.PI * (85 - 40 * s) * s) * Math.exp(-s * 30) * 0.9 : 0),
  // halo spring (upward chirp)
  spring: (s) => (s < 0.14 ? Math.sin(2 * Math.PI * (300 + 4200 * s) * s) * Math.exp(-s * 26) * 0.5 : 0),
  // keyboard key
  key: (s) => (s < 0.03 ? (Math.sin(2 * Math.PI * 1200 * s) * 0.6 + white() * 0.4) * Math.exp(-s * 220) * 0.7 : 0),
  // send button (two-tone confirm)
  send: (s) => {
    if (s >= 0.16) return 0;
    const f = s < 0.07 ? 700 : 1050;
    return Math.sin(2 * Math.PI * f * s) * Math.exp(-s * 18) * 0.6;
  },
  // annoyed huff (band-ish noise puff)
  huff: (s) => (s < 0.12 ? white() * Math.exp(-s * 30) * (0.5 + 0.5 * Math.sin(2 * Math.PI * 90 * s)) * 0.5 : 0),
  // the sliver snaps shut — the film's sharpest transient
  snap: (s) => (s < 0.06 ? (white() * 0.7 + Math.sin(2 * Math.PI * 200 * s) * 0.5) * Math.exp(-s * 130) : 0),
  // end sparkle (bell arpeggio)
  sparkle: (s) => {
    if (s >= 1.2) return 0;
    const bells = [880, 1108.7, 1318.5, 1760];
    let v = 0;
    bells.forEach((f, i) => {
      const st = i * 0.09;
      if (s >= st) v += Math.sin(2 * Math.PI * f * (s - st)) * Math.exp(-(s - st) * 3.5) * (1 - i * 0.15);
    });
    return v * 0.5;
  },
};

// ---------------------------------------------------------------------------
// Score — minimal electronic pulse, 120 BPM = 30 frames/beat, 15 frames/8th.
// Sections match the film's acts; every hit sits on the 30 fps frame grid.
// ---------------------------------------------------------------------------
const NOTE = { A1: 55, G1: 49, E2: 82.41, A2: 110, G2: 98, C3: 130.81, E3: 164.81, A3: 220 };
const beat = 30; // frames

const kick = (s) => (s < 0.14 ? Math.sin(2 * Math.PI * (150 - 110 * s) * s) * Math.exp(-s * 30) * 0.75 : 0);
const hat = (s) => (s < 0.03 ? white() * Math.exp(-s * 260) * 0.16 : 0);
const bassN = (f) => (s) => (s < 0.24 ? Math.sin(2 * Math.PI * f * s) * Math.exp(-s * 9) * (1 + 0.3 * Math.sin(2 * Math.PI * f * 2 * s)) * 0.5 : 0);
const chordN = (freqs) => (s) => {
  if (s >= 0.9) return 0;
  let v = 0;
  for (const f of freqs) v += Math.sin(2 * Math.PI * f * s + Math.sin(2 * Math.PI * f * 1.003 * s) * 0.5);
  return (v / freqs.length) * Math.exp(-s * 3.2) * 0.55;
};

/** Score section: [fromFrame, toFrame, {kickEvery (beats), hatEvery (8ths), bass (8th-note seq of NOTE keys or null), drone}] */
const SECTIONS = [
  { from: 0, to: 66, kickEvery: 2, hatEvery: 2, bass: null }, // establish — sparse pulse
  { from: 66, to: 240, kickEvery: 1, hatEvery: 1, bass: ['A1', 'A1', 'A2', 'G1'] }, // groove
  { from: 240, to: 360, kickEvery: 2, hatEvery: 0, bass: ['A1', null, 'A1', null], drone: NOTE.A1 }, // tension
  { from: 360, to: 476, kickEvery: 1, hatEvery: 1, bass: ['A1', 'A1', 'G1', 'E2'] }, // storm
  { from: 476, to: 492, kickEvery: 0, hatEvery: 0, bass: null }, // blackout — near silence
  { from: 492, to: 630, kickEvery: 1, hatEvery: 1, bass: ['A1', 'E2', 'A1', 'G2'] }, // retype groove
  { from: 630, to: 720, kickEvery: 0, hatEvery: 0, bass: null, pad: [NOTE.A2, NOTE.C3, NOTE.E3] }, // end pad
];

for (const sec of SECTIONS) {
  let bi = 0;
  for (let f = sec.from; f < sec.to; f += beat) {
    if (sec.kickEvery && bi % sec.kickEvery === 0) add(f, 0, 0.9, kick);
    if (sec.hatEvery) add(f + beat / 2, 0.25, 0.8, hat);
    if (sec.bass) {
      const n = sec.bass[(bi * 2) % sec.bass.length];
      if (n) add(f, 0, 0.7, bassN(NOTE[n]));
      const n2 = sec.bass[(bi * 2 + 1) % sec.bass.length];
      if (n2) add(f + beat / 2, 0, 0.5, bassN(NOTE[n2]));
    }
    bi++;
  }
  if (sec.drone) {
    // continuous low drone with slow tremolo across the section
    const start = Math.round(secOf(sec.from) * SR);
    const end = Math.min(N, Math.round(secOf(sec.to) * SR));
    for (let i = start; i < end; i++) {
      const s = (i - start) / SR;
      const trem = 0.75 + 0.25 * Math.sin(2 * Math.PI * 1.7 * s);
      const v = Math.sin(2 * Math.PI * sec.drone * s) * trem * 0.22;
      L[i] += v;
      R[i] += v;
    }
  }
  if (sec.pad) {
    const start = Math.round(secOf(sec.from) * SR);
    const end = Math.min(N, Math.round(secOf(sec.to) * SR));
    for (let i = start; i < end; i++) {
      const s = (i - start) / SR;
      const dur = (end - start) / SR;
      const env = Math.min(1, s / 0.4) * Math.exp(-Math.max(0, s - dur * 0.6) * 2.2);
      let v = 0;
      for (const f of sec.pad) v += Math.sin(2 * Math.PI * f * s + Math.sin(2 * Math.PI * 0.6 * s) * 0.7);
      v = (v / sec.pad.length) * env * 0.3;
      L[i] += v * 0.95;
      R[i] += v * 1.05;
    }
  }
}

// Chord stabs on the picture's big landings.
const STABS = [
  { frame: 70, freqs: [NOTE.A2, NOTE.C3, NOTE.E3] }, // EASY.
  { frame: 148, freqs: [NOTE.A2, NOTE.C3, NOTE.E3] }, // SAYING HI?
  { frame: 225, freqs: [NOTE.G1, NOTE.A2, NOTE.C3] }, // TOO DRY. (darkened)
  { frame: 527, freqs: [NOTE.C3, NOTE.E3, NOTE.A3] }, // send goes yellow (lift)
  { frame: 594, freqs: [NOTE.C3, NOTE.E3, NOTE.A3] }, // reply lands
];
for (const st of STABS) add(st.frame, 0, 0.8, chordN(st.freqs));

// Riser into the compression (frames 420–468), sub-drop at the blackout.
{
  const start = Math.round(secOf(420) * SR);
  const end = Math.round(secOf(468) * SR);
  for (let i = start; i < end; i++) {
    const s = (i - start) / SR;
    const dur = (end - start) / SR;
    const f = 80 + 900 * Math.pow(s / dur, 2);
    const v = (Math.sin(2 * Math.PI * f * s) * 0.3 + white() * 0.12) * Math.pow(s / dur, 2);
    L[i] += v;
    R[i] += v;
  }
  const dStart = Math.round(secOf(468) * SR);
  for (let i = dStart; i < Math.min(N, dStart + Math.round(0.7 * SR)); i++) {
    const s = (i - dStart) / SR;
    const f = 55 * Math.exp(-s * 2.2);
    const v = Math.sin(2 * Math.PI * f * s) * Math.exp(-s * 4) * 0.8;
    L[i] += v;
    R[i] += v;
  }
}

// SFX cues from the sync map (single source of truth, shared with the film).
for (const cue of cues) {
  const fn = sounds[cue.sound];
  if (!fn) throw new Error(`generate-audio: unknown sound '${cue.sound}' for cue ${cue.id}`);
  add(cue.frame, cue.pan ?? 0, 0.8, fn);
}

// Master: soft-clip, fade the last 8 frames out, normalize to 0.9 peak.
const fadeN = 8 * (SR / FPS);
for (let i = 0; i < N; i++) {
  const fade = i < N - fadeN ? 1 : (N - i) / fadeN;
  L[i] = Math.tanh(L[i] * 1.1) * fade;
  R[i] = Math.tanh(R[i] * 1.1) * fade;
}
let peak = 0;
for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
const gain = 0.9 / (peak || 1);

// 16-bit stereo WAV
const pcm = Buffer.alloc(44 + N * 4);
pcm.write('RIFF', 0);
pcm.writeUInt32LE(36 + N * 4, 4);
pcm.write('WAVE', 8);
pcm.write('fmt ', 12);
pcm.writeUInt32LE(16, 16);
pcm.writeUInt16LE(1, 20); // PCM
pcm.writeUInt16LE(2, 22); // stereo
pcm.writeUInt32LE(SR, 24);
pcm.writeUInt32LE(SR * 4, 28);
pcm.writeUInt16LE(4, 32);
pcm.writeUInt16LE(16, 34);
pcm.write('data', 36);
pcm.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * gain)) * 32767), 44 + i * 4);
  pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * gain)) * 32767), 46 + i * 4);
}

const outDir = join(here, '../public/audio');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'oone-film.wav'), pcm);
console.log(`generate-audio: wrote public/audio/oone-film.wav (${cues.length} SFX cues, ${DUR}s stereo, peak ${peak.toFixed(3)})`);
