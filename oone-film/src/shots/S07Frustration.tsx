/**
 * S07 — Frustration (frames 360–405, panels P20–P21).
 * P20: annoyed man with the phone, papers at the edges.
 * P21: macro UI — "H|" draft, white X clear key, finger about to delete.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C, FONT_UI } from '../tokens';
import { ease } from '../cinetic';
import { InputBar, PaperSheet, Keyboard, Stage } from '../components/primitives';
import { Finger, Man } from '../components/characters';

export const S07: React.FC = () => {
  const f = useCurrentFrame();
  return f < 21 ? <P20 f={f} /> : <P21 f={f - 21} />;
};

const P20: React.FC<{ f: number }> = ({ f }) => (
  <Stage bg={C.yellow}>
    {/* papers still present but backgrounded at the edges */}
    <PaperSheet x={-80} y={180} w={300} h={420} rot={-18} lines={4} />
    <PaperSheet x={840} y={240} w={320} h={460} rot={16} lines={4} />
    <PaperSheet x={-110} y={980} w={280} h={380} rot={10} lines={3} />
    <div style={{ position: 'absolute', left: 180, top: 380, transform: `scale(${1 + 0.03 * Math.sin(f / 4)})` }}>
      <Man mood="annoyed" phone="logo" scale={1.0} />
    </div>
    <InputBar y={1640} text="Hi!" caret send="gray" />
  </Stage>
);

const P21: React.FC<{ f: number }> = ({ f }) => {
  const pressT = ease.inOut(Math.min(1, Math.max(0, (f - 8) / 10)));
  return (
    <Stage bg={C.yellow}>
      {/* paper sheets across the top half */}
      <PaperSheet x={120} y={60} w={360} h={500} rot={-8} lines={5} />
      <PaperSheet x={600} y={100} w={340} h={460} rot={9} lines={5} />
      {/* keyboard + input macro */}
      <div style={{ position: 'absolute', left: 0, top: 900, width: 1080, height: 1020, background: C.ink }}>
        <InputBar y={1050} text={f > 4 ? (f > 20 ? '' : 'H') : 'H'} caret send="gray" textSize={72} />
        <div style={{ position: 'absolute', left: 90, top: 1330 }}>
          <Keyboard x={90} y={0} keyW={170} showX />
        </div>
        <Finger x={210} y={2050 - 560 - 200 * pressT} scale={1.25} rot={12} />
      </div>
      {/* X key highlighted */}
      <div
        style={{
          position: 'absolute',
          left: 660,
          top: 1030,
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
          transform: `scale(${1 - 0.08 * pressT})`,
        }}
      >
        ⌫
      </div>
    </Stage>
  );
};
