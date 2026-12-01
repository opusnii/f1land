/**
 * S08 — Paper storm wipe (frames 405–492, panels P22–P25).
 * P22: last giant scroll whip. P23: man folded into zigzag paper, shrinking.
 * P24→P25: everything collapses to black — a thin white sliver, then the
 * empty reset bar. Wipe to black is the reset device into S09.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C } from '../tokens';
import { ease, expo } from '../cinetic';
import { InputBar, PaperSheet, Ribbon, Stage, Ticks } from '../components/primitives';
import { Man, Worker } from '../components/characters';

export const S08: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 30) return <P22 f={f} />;
  if (f < 63) return <P23 f={f - 30} />;
  if (f < 75) return <P24 f={f - 63} />;
  return <P25 f={f - 75} />;
};

const P22: React.FC<{ f: number }> = ({ f }) => {
  // one fast whip of the giant scroll across the upper frame
  const whip = ease.inOut(Math.min(1, f / 14));
  return (
    <Stage bg={C.yellow}>
      <Ribbon
        d={`M ${-400 + 1500 * whip} 200 C 250 ${100 - 200 * (1 - whip)}, 800 ${80 + 240 * whip}, ${1000 + 300 * whip} 480`}
        strokeW={130}
        lines={18}
      />
      <div style={{ position: 'absolute', left: 60, top: 1120 }}>
        <Worker scale={0.66} mood="doubt" armUp={0.9} />
      </div>
      <div style={{ position: 'absolute', left: 660, top: 1120 }}>
        <Worker scale={0.66} mood="annoyed" flip armUp={0.8} />
      </div>
      <div style={{ position: 'absolute', left: 370, top: 1060 }}>
        <Man scale={0.7} mood="doubt" armUp={1} />
      </div>
      <div style={{ position: 'absolute', left: 430, top: 1400 }}>
        <PaperSheet x={0} y={0} w={220} h={140} hi />
      </div>
      <Ticks x={130} y={980} />
      <Ticks x={850} y={960} />
      <InputBar y={1680} text="Hi!" caret={false} send="yellow" />
    </Stage>
  );
};

const P23: React.FC<{ f: number }> = ({ f }) => {
  // three shrinking repetitions of the man caught in zigzag folds
  const t = ease.inOut(Math.min(1, f / 18));
  const s = 1.6 - 1.1 * t;
  return (
    <Stage bg={C.yellow}>
      {/* zigzag fold backdrop */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <path
            key={i}
            d={`M${-100 + i * 300} ${-100 + i * 430} L${260 + i * 300} ${140 + i * 430} L${60 + i * 300} ${420 + i * 430} L${420 + i * 300} ${660 + i * 430} L${220 + i * 300} ${940 + i * 430}`}
            fill="none"
            stroke={C.white}
            strokeWidth={150}
            strokeLinejoin="round"
          />
        ))}
      </svg>
      {/* the three shrinking men, diagonal */}
      {[0, 1, 2].map((i) => {
        const ph = Math.max(0, Math.min(1, (t - i * 0.22) / 0.5));
        const scale = (1.5 - 1.0 * ph) * s * 0.9;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 120 + i * 210 - (700 * scale) / 2 + 100,
              top: 1150 - i * 330 - (900 * scale) / 2,
              transform: `scale(${scale}) rotate(${(i - 1) * 8}deg)`,
            }}
          >
            <Man mood="annoyed" armUp={0.7} />
          </div>
        );
      })}
      <Ticks x={80} y={1700} />
      <InputBar y={1700} text="" caret send="gray" />
    </Stage>
  );
};

const P24: React.FC<{ f: number }> = ({ f }) => {
  // near-black: the thin white sliver with a yellow lower edge, ticks beside it
  const t = expo(5)(Math.min(1, f / 8));
  return (
    <Stage bg={C.black}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <g transform={`translate(${900 - 200 * t} 620) rotate(14)`}>
          <rect x={0} y={0} width={36} height={620} fill={C.white} />
          <rect x={0} y={560} width={36} height={60} fill={C.yellow} />
        </g>
        <line x1={700} y1={900} x2={760} y2={870} stroke={C.white} strokeWidth="10" strokeLinecap="round" />
        <line x1={700} y1={960} x2={745} y2={960} stroke={C.white} strokeWidth="10" strokeLinecap="round" />
      </svg>
      <InputBar y={1640} text="" caret send="gray" />
    </Stage>
  );
};

const P25: React.FC<{ f: number }> = ({ f }) => {
  const t = Math.min(1, f / 6);
  return (
    <Stage bg={C.black}>
      {/* the fragment shrinks away */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <g transform={`translate(560 800) rotate(14) scale(${1 - 0.75 * t})`} opacity={1 - 0.8 * t}>
          <rect x={0} y={0} width={30} height={300} fill={C.white} />
          <rect x={0} y={270} width={30} height={30} fill={C.yellow} />
        </g>
        <line x1={430} y1={830} x2={470} y2={810} stroke={C.white} strokeWidth="9" strokeLinecap="round" opacity={1 - t} />
        <line x1={430} y1={870} x2={462} y2={870} stroke={C.white} strokeWidth="9" strokeLinecap="round" opacity={1 - t} />
      </svg>
      <InputBar y={1640} text="" caret send="gray" />
    </Stage>
  );
};
