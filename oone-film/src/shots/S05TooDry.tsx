/**
 * S05 — "TOO DRY." (frames 222–240 global, panel P12, local 0–18).
 *
 * Production pass. Motion design:
 *  - the headline slams with weight (ease.in drop, contact at local 3, squash
 *    + settle) — the verdict voice of the film lands as a hit;
 *  - the trio slumps in on a settle; the center man sinks into his chin-hand
 *    (boredom idle), the flanking workers sag;
 *  - the limp "Hi!" card drops flat with a damped wobble — the joke's prop;
 *  - exit (last 4 frames): the camera pushes toward the card (ease.in zoom) —
 *    a MATCH-CUT into S06, which opens with the same "Hi!" paper presented
 *    at the office table (designed transition T-P12→P13).
 * All easing is Cinetic mechanics via src/cinetic.ts.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C } from '../tokens';
import { at, clamp, ease, mix, settle } from '../cinetic';
import { Headline, InputBar, PaperSheet, Stage, Ticks } from '../components/primitives';
import { Man, Worker } from '../components/characters';

export const S05: React.FC = () => {
  const f = useCurrentFrame(); // 0..17

  // Headline slam (contact local 3).
  const drop = ease.in(at(f, 0, 3));
  const rebound = 1 - settle(f, 3, 4);
  const squash = 1 - 0.03 * rebound;

  // The trio slumps in; the center man sinks into his hand.
  const slump = settle(f, 1, 7);
  const sink = settle(f, 5, 9);

  // The limp card: drops flat with a damped wobble.
  const cardDrop = settle(f, 3, 6);
  const wobble = (1 - settle(f, 4, 8)) * Math.sin((f - 3) * 1.9) * 7;

  // Exit: push toward the card for the match-cut into S06.
  const exitZoom = ease.in(clamp((f - 14) / 4, 0, 1));

  return (
    <Stage bg={C.yellow}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${1 + exitZoom * 0.1})`,
          transformOrigin: '55% 68%',
        }}
      >
        <div style={{ transform: `translateY(${(1 - drop) * -600}px) scaleY(${squash})`, transformOrigin: '50% 20%' }}>
          <Headline text="TOO DRY." size={230} fill={C.black} x={0} y={90} align="center" />
        </div>
        {/* white table */}
        <div
          style={{
            position: 'absolute',
            left: 40,
            top: 700,
            width: 1000,
            height: 900,
            borderRadius: 60,
            background: C.white,
            border: `10px solid ${C.black}`,
            transform: `scale(${0.85 + 0.15 * slump})`,
          }}
        />
        {/* three workers: curly man center, two others flanking */}
        <div style={{ position: 'absolute', left: 350, top: mix(slump, 430, 470) + (1 - sink) * -14, transform: `scale(${0.85 + 0.15 * slump})` }}>
          <Man mood="annoyed" />
        </div>
        <div style={{ position: 'absolute', left: 10, top: mix(slump, 480, 505), transform: `scale(${0.8 + 0.2 * slump})` }}>
          <Worker mood="doubt" scale={0.85} />
        </div>
        <div style={{ position: 'absolute', left: 620, top: mix(slump, 480, 505), transform: `scale(${0.8 + 0.2 * slump})` }}>
          <Worker mood="content" scale={0.85} flip />
        </div>
        {/* the limp Hi! card */}
        <div
          style={{
            position: 'absolute',
            left: 430,
            top: mix(cardDrop, 1100, 1180),
            transform: `rotate(${-6 + wobble}deg)`,
          }}
        >
          <PaperSheet x={0} y={0} w={240} h={170} hi />
        </div>
        {f > 6 && <Ticks x={700} y={1170} scale={0.9} />}
        <InputBar y={1640} text="Hi!" caret send="gray" />
      </div>
    </Stage>
  );
};
