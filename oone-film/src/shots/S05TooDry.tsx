/**
 * S05 — "TOO DRY." (frames 222–240, panel P12).
 * Yellow world revealed by the page curl: bored office trio around a limp "Hi!" card.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C } from '../tokens';
import { ease } from '../cinetic';
import { Headline, InputBar, PaperSheet, Stage, Ticks } from '../components/primitives';
import { Man, Worker } from '../components/characters';

export const S05: React.FC = () => {
  const f = useCurrentFrame();
  const t = ease.out(Math.min(1, f / 10));
  return (
    <Stage bg={C.yellow}>
      <Headline text="TOO DRY." size={230} fill={C.black} x={0} y={90} align="center" />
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
          transform: `scale(${0.85 + 0.15 * t})`,
        }}
      />
      {/* three workers: curly man center, two others flanking */}
      <div style={{ position: 'absolute', left: 350, top: 430, transform: `scale(${0.85 + 0.15 * t})` }}>
        <Man mood="annoyed" />
      </div>
      <div style={{ position: 'absolute', left: 10, top: 480, transform: `scale(${0.8 + 0.2 * t})` }}>
        <Worker mood="doubt" scale={0.85} />
      </div>
      <div style={{ position: 'absolute', left: 620, top: 480, transform: `scale(${0.8 + 0.2 * t})` }}>
        <Worker mood="content" scale={0.85} flip />
      </div>
      {/* the limp Hi! card */}
      <div style={{ position: 'absolute', left: 430, top: 1180, transform: `rotate(${-6 + 3 * Math.sin(f / 6)}deg)` }}>
        <PaperSheet x={0} y={0} w={240} h={170} hi />
      </div>
      <Ticks x={700} y={1170} scale={0.9} />
      <InputBar y={1640} text="Hi!" caret send="gray" />
    </Stage>
  );
};
