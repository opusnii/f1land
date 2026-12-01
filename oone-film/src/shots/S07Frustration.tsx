/**
 * S07 — Frustration (frames 360–405 global; local P20 0–21, P21 21–45).
 *
 * Production pass. Motion design:
 *  - P20: the papers at the frame edges FLUTTER (per-sheet phase, slowly
 *    drifting inward — the paper world won't leave him alone) while he shakes
 *    the phone in annoyance; a huff tick pops by his head.
 *  - T-P20→P21: the camera pushes INTO the phone (last 4 frames, ease.in) —
 *    the macro keyboard view is literally inside his device.
 *  - P21: the finger rises and PRESSES the X key (contact local 14 =
 *    global 395): the key squashes, the camera micro-shakes, and the "H"
 *    draft pops off the field (local 16) — the long way is being undone.
 *    (The sketch pass never actually cleared the text — its vanish frame sat
 *    outside the panel range; fixed here.)
 *  - exit: the edge papers sweep outward — the whip of P22 originates from
 *    them (cut on the leaving motion).
 * All easing is Cinetic mechanics via src/cinetic.ts.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C, FONT_UI } from '../tokens';
import { at, clamp, ease, mix, settle } from '../cinetic';
import { InputBar, PaperSheet, Keyboard, Stage } from '../components/primitives';
import { Finger, Man } from '../components/characters';

export const S07: React.FC = () => {
  const f = useCurrentFrame();
  return f < 21 ? <P20 f={f} /> : <P21 f={f - 21} />;
};

const P20: React.FC<{ f: number }> = ({ f }) => {
  // Edge papers flutter with per-sheet phase and drift slowly inward.
  const paper = (x: number, y: number, w: number, h: number, rot: number, phase: number, drift: number) => {
    const flut = Math.sin(f / 3.1 + phase) * 4;
    const inward = at(f, 0, 21, ease.glide) * drift;
    return { x: x + inward, y: y + flut, w, h, rot: rot + flut * 0.6 };
  };
  const p1 = paper(-80, 180, 300, 420, -18, 0, 30);
  const p2 = paper(840, 240, 320, 460, 16, 2.1, -30);
  const p3 = paper(-110, 980, 280, 380, 10, 4.2, 40);
  const shake = Math.sin(f / 1.8) * (1 - settle(f, 2, 14)) * 3; // annoyed phone shake
  const huff = f >= 8 ? 1 - settle(f, 8, 6) : 0;

  // Exit: push into the phone across the last 4 frames.
  const zoom = 1 + ease.in(clamp((f - 17) / 4, 0, 1)) * 0.7;

  return (
    <Stage bg={C.yellow}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '620px 800px' }}>
        <PaperSheet x={p1.x} y={p1.y} w={p1.w} h={p1.h} rot={p1.rot} lines={4} />
        <PaperSheet x={p2.x} y={p2.y} w={p2.w} h={p2.h} rot={p2.rot} lines={4} />
        <PaperSheet x={p3.x} y={p3.y} w={p3.w} h={p3.h} rot={p3.rot} lines={3} />
        <div style={{ position: 'absolute', left: 180, top: 380, transform: `scale(${1 + 0.03 * Math.sin(f / 4)}) rotate(${shake}deg)`, transformOrigin: '50% 80%' }}>
          <Man mood="annoyed" phone="logo" scale={1.0} />
        </div>
        {/* huff tick */}
        {huff > 0 && (
          <svg width={120} height={120} viewBox="0 0 120 120" style={{ position: 'absolute', left: 580, top: 380 - huff * 30, opacity: huff }}>
            <line x1="30" y1="90" x2="30" y2="50" stroke={C.black} strokeWidth="10" strokeLinecap="round" />
            <line x1="60" y1="100" x2="60" y2="40" stroke={C.black} strokeWidth="10" strokeLinecap="round" />
          </svg>
        )}
        <InputBar y={1640} text="Hi!" caret send="gray" />
      </div>
    </Stage>
  );
};

const P21: React.FC<{ f: number }> = ({ f }) => {
  const pressT = at(f, 8, 6, ease.inOut); // the X press lands at local 14
  const hit = f >= 14;
  const keySquash = hit ? 1 - 0.08 * (1 - settle(f, 14, 3)) : 1 - 0.08 * pressT * 0;
  const shakeAmp = hit ? 8 * (1 - settle(f, 14, 4)) : 0;
  const shakeX = Math.sin(f * 3.1) * shakeAmp;
  const hGone = f >= 16; // the draft pops off two frames after contact
  const hPop = f >= 16 && f < 22 ? 1 - at(f, 16, 6, ease.in) : hGone ? 0 : 1;
  // Exit: the edge papers sweep outward (the whip originates from them).
  const sweep = ease.in(clamp((f - 21) / 3, 0, 1));

  return (
    <Stage bg={C.yellow}>
      {/* paper sheets across the top half, sweeping out at the exit */}
      <PaperSheet x={mix(sweep, 120, -500)} y={60} w={360} h={500} rot={-8 - sweep * 14} lines={5} />
      <PaperSheet x={mix(sweep, 600, 1240)} y={100} w={340} h={460} rot={9 + sweep * 14} lines={5} />
      {/* keyboard + input macro (local coords inside the ink block) */}
      <div style={{ position: 'absolute', left: shakeX, top: 900, width: 1080, height: 1020, background: C.ink }}>
        <InputBar y={120} text={hPop > 0 ? 'H' : ''} caret send="gray" textSize={72} />
        {/* the "H" draft pops off the field on delete */}
        {f >= 16 && f < 22 && (
          <div
            style={{
              position: 'absolute',
              left: 150,
              top: 120 - at(f, 16, 6, ease.in) * 160,
              fontFamily: FONT_UI,
              color: C.white,
              opacity: 1 - at(f, 16, 6, ease.in),
              fontSize: 72,
              fontWeight: 600,
            }}
          >
            H
          </div>
        )}
        <Keyboard x={90} y={430} keyW={170} />
        {/* X (delete) key, pressed by the finger */}
        <div
          style={{
            position: 'absolute',
            left: 660,
            top: 130,
            width: 190,
            height: 190,
            borderRadius: 40,
            background: C.white,
            border: `9px solid ${C.black}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONT_UI,
            fontWeight: 600,
            fontSize: 110,
            color: C.black,
            transform: `scale(${keySquash})`,
          }}
        >
          ⌫
        </div>
        <Finger x={700} y={700 - 260 * pressT} scale={1.25} rot={-8} />
      </div>
    </Stage>
  );
};
