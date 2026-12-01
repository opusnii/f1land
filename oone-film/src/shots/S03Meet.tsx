/**
 * S03 — Meet the man (frames 90–126, panels P07–P08).
 * P07: curly man with OONE phone, yellow halo, empty input bar.
 * P08: dark map world — her avatar in a yellow ring, chat badge, pointing finger.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C, FONT_UI } from '../tokens';
import { ease } from '../cinetic';
import { InputBar, Stage } from '../components/primitives';
import { Finger, Man, WomanAvatar } from '../components/characters';

export const S03: React.FC = () => {
  const f = useCurrentFrame();
  return f < 18 ? <P07 f={f} /> : <P08 f={f - 18} />;
};

const P07: React.FC<{ f: number }> = ({ f }) => {
  const inT = ease.out(Math.min(1, f / 14));
  return (
    <Stage bg={C.ink}>
      {/* yellow halo behind the head */}
      <div
        style={{
          position: 'absolute',
          left: 240,
          top: 260,
          width: 620,
          height: 700,
          borderRadius: 320,
          background: C.yellow,
          transform: `scale(${0.8 + 0.2 * inT})`,
        }}
      />
      <Man x={140} y={300} scale={1.15} phone="logo" mood="content" />
      <InputBar y={1640} text="" caret send="gray" />
    </Stage>
  );
};

const P08: React.FC<{ f: number }> = ({ f }) => {
  const t = ease.out(Math.min(1, f / 12));
  return (
    <Stage bg={C.ink}>
      {/* map street network */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <g stroke="#3D3D3D" strokeWidth="26" fill="none">
          <path d="M-40 400 Q300 340 560 520 T1120 640" />
          <path d="M-40 900 Q360 830 640 1000 T1120 1120" />
          <path d="M-40 1420 Q420 1330 700 1520 T1120 1600" />
          <path d="M240 -40 Q300 500 180 1000 T320 1960" />
          <path d="M760 -40 Q700 560 860 1060 T780 1960" />
        </g>
        <g stroke="#2E2E2E" strokeWidth="12" fill="none">
          <path d="M-40 200 L1120 260" />
          <path d="M-40 660 L1120 760" />
          <path d="M-40 1180 L1120 1260" />
          <path d="M520 -40 L480 1960" />
        </g>
      </svg>
      {/* avatar in yellow ring */}
      <div style={{ position: 'absolute', left: 150, top: 330, transform: `scale(${0.7 + 0.3 * t})` }}>
        <WomanAvatar x={0} y={0} size={460} />
      </div>
      {/* chat badge */}
      <div
        style={{
          position: 'absolute',
          left: 430,
          top: 700,
          width: 260,
          height: 220,
          borderRadius: 60,
          background: C.black,
          border: `8px solid ${C.white}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${0.6 + 0.4 * ease.out(Math.min(1, Math.max(0, (f - 6) / 12)))})`,
        }}
      >
        <svg width={120} height={120} viewBox="0 0 24 24">
          <path
            d="M4 5 Q12 2 20 5 Q22 11 20 15 Q12 19 8 17 L4 20 Z"
            fill="none"
            stroke={C.white}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="8.5" cy="10" r="1.2" fill={C.white} />
          <circle cx="12" cy="10" r="1.2" fill={C.white} />
          <circle cx="15.5" cy="10" r="1.2" fill={C.white} />
        </svg>
        {/* notification dot */}
        <div
          style={{
            position: 'absolute',
            right: 22,
            top: 22,
            width: 52,
            height: 52,
            borderRadius: 26,
            background: C.yellow,
            border: `5px solid ${C.black}`,
          }}
        />
      </div>
      {/* label chip */}
      <div
        style={{
          position: 'absolute',
          left: 170,
          top: 830,
          padding: '14px 34px',
          borderRadius: 40,
          background: C.ink,
          border: `5px solid ${C.white}`,
          color: C.white,
          fontFamily: FONT_UI,
          fontWeight: 600,
          fontSize: 52,
          opacity: t,
        }}
      >
        SAYING HI?
      </div>
      {/* pointing finger from bottom-right */}
      <Finger x={430} y={1150} scale={1.7} rot={-38} from="bottom" />
    </Stage>
  );
};
