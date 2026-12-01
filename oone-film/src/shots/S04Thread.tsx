/**
 * S04 — "SAYING HI?" thread (frames 126–222, panels P09–P11).
 * P09: types "Hi!", send activates yellow. P10: headline split-frame.
 * P11: doubt — page corner curls away top-right.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C } from '../tokens';
import { ease, settle } from '../cinetic';
import { Headline, InputBar, Stage } from '../components/primitives';
import { Finger, Man } from '../components/characters';

export const S04: React.FC = () => {
  const f = useCurrentFrame();
  return f < 18 ? <P09 f={f} /> : f < 45 ? <P10 f={f - 18} /> : <P11 f={f - 45} />;
};

const P09: React.FC<{ f: number }> = ({ f }) => (
  <Stage bg={C.ink}>
    <div style={{ position: 'absolute', left: 260, top: 190, width: 620, height: 700, borderRadius: 320, background: C.yellow }} />
    <Man x={140} y={230} scale={1.15} phone="logo" mood="content" />
    <InputBar y={1640} text="Hi!" caret send={f > 6 ? 'yellow' : 'gray'} />
    {f > 6 && <Finger x={330} y={1810} scale={1.1} rot={-14} />}
  </Stage>
);

const P10: React.FC<{ f: number }> = ({ f }) => {
  const t = ease.back(Math.min(1, f / 7));
  return (
    <Stage bg={C.ink}>
      <div style={{ position: 'absolute', left: 0, top: (1 - t) * -900, width: 1080, height: 980, background: C.yellow }}>
        <Headline text={'SAYING\nHI?'} size={300} fill={C.black} x={0} y={140} align="center" />
      </div>
      <div style={{ position: 'absolute', left: 80, top: 620 }}>
        <Man scale={1.05} mood="content" phone={false} />
      </div>
      <InputBar y={1640} text="Hi!" caret send="gray" />
    </Stage>
  );
};

const P11: React.FC<{ f: number }> = ({ f }) => {
  const curl = Math.min(1, Math.max(0, (f - 8) / 40));
  const look = settle(f, 0, 8);
  return (
    <Stage bg={C.black}>
      {/* close-up, looking up thoughtful */}
      <div
        style={{
          position: 'absolute',
          left: -120,
          top: -40 + (1 - look) * 60,
          transform: `scale(${2.1 + 0.05 * look})`,
          transformOrigin: '50% 40%',
        }}
      >
        <Man mood="doubt" />
      </div>
      {/* page curl from top-right */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', left: 0, top: 0 }}>
        <path
          d={`M1080 0 L${1080 - 1050 * curl} 0 Q${1080 - 830 * curl} ${300 * curl} ${1080 - 260 * curl} ${760 * curl} L1080 ${880 * curl} Z`}
          fill={C.white}
          stroke={C.black}
          strokeWidth="0"
        />
        <path
          d={`M${1080 - 1050 * curl} 0 Q${1080 - 830 * curl} ${300 * curl} ${1080 - 260 * curl} ${760 * curl} L1080 ${880 * curl} Z`}
          fill="none"
          stroke={C.yellow}
          strokeWidth={8 * (1 - curl) + 2}
          opacity={0.9}
        />
      </svg>
      <InputBar y={1640} text="Hi!" caret send="gray" />
    </Stage>
  );
};
