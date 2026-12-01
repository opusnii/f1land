/**
 * S06 — Office gags / paper flood (frames 240–360, panels P13–P19).
 * The escalation: presented document → unfurling → "TOO LONG." stamp →
 * accordion → swirl → buried → the monolith. Yellow world throughout.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C } from '../tokens';
import { ease, settle } from '../cinetic';
import { Headline, InputBar, PaperSheet, Ribbon, Stage, Stamp, Ticks } from '../components/primitives';
import { Man, Worker } from '../components/characters';

export const S06: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 15) return <P13 f={f} />;
  if (f < 30) return <P14 f={f - 15} />;
  if (f < 45) return <P15 f={f - 30} />;
  if (f < 60) return <P16 f={f - 45} />;
  if (f < 78) return <P17 f={f - 60} />;
  if (f < 99) return <P18 f={f - 78} />;
  return <P19 f={f - 99} />;
};

/** Shared: white round table with three seated men. */
const TableScene: React.FC<{ armUp?: number; holdPaper?: boolean }> = ({ armUp = 0, holdPaper = false }) => (
  <>
    <div style={{ position: 'absolute', left: 60, top: 1150, width: 960, height: 620, borderRadius: 70, background: C.white, border: `10px solid ${C.black}` }} />
    <div style={{ position: 'absolute', left: 40, top: 700 }}>
      <Worker scale={0.72} mood="doubt" />
    </div>
    <div style={{ position: 'absolute', left: 640, top: 700 }}>
      <Worker scale={0.72} mood="annoyed" flip />
    </div>
    <div style={{ position: 'absolute', left: 330, top: 640 }}>
      <Man scale={0.78} mood="content" armUp={armUp} />
    </div>
    {holdPaper && (
      <div style={{ position: 'absolute', left: 415, top: 690, transform: 'rotate(-4deg)' }}>
        <PaperSheet x={0} y={0} w={250} h={340} hi lines={5} />
      </div>
    )}
    <div style={{ position: 'absolute', left: 170, top: 1330, transform: 'rotate(3deg)' }}>
      <PaperSheet x={0} y={0} w={230} h={150} hi />
    </div>
    <Ticks x={640} y={1330} />
  </>
);

const P13: React.FC<{ f: number }> = ({ f }) => {
  const t = ease.out(Math.min(1, f / 9));
  return (
    <Stage bg={C.yellow}>
      <TableScene armUp={t} holdPaper={f > 4} />
      <InputBar y={1660} text="Hi!" caret={false} send="yellow" />
    </Stage>
  );
};

const P14: React.FC<{ f: number }> = ({ f }) => {
  const t = ease.inOut(Math.min(1, f / 12));
  const len = 300 + 1500 * t;
  return (
    <Stage bg={C.yellow}>
      {/* overhead document unfurling downward */}
      <div style={{ position: 'absolute', left: 210, top: 240, width: 660, height: 1400, overflow: 'hidden' }}>
        <PaperSheet x={0} y={0} w={660} h={1400} hi lines={16} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 190,
          top: 250 + len,
          width: 700,
          height: 160,
          borderRadius: 40,
          background: C.white,
          border: `8px solid ${C.black}`,
        }}
      />
      <Headline text="Hi!!" size={130} fill={C.black} x={0} y={330} align="center" />
      <InputBar y={1660} text="Hi!" caret={false} send="yellow" />
    </Stage>
  );
};

const P15: React.FC<{ f: number }> = ({ f }) => {
  // stamp rises, slams at f≈8, motion lines on impact
  const press = f < 8 ? -ease.in(Math.min(1, f / 8)) : Math.max(0, 1 - (f - 8) / 10);
  const hit = f >= 8 && f < 14;
  return (
    <Stage bg={C.yellow}>
      <div style={{ position: 'absolute', left: 60, top: 240, width: 960, height: 1250, overflow: 'hidden' }}>
        <PaperSheet x={0} y={0} w={960} h={1250} lines={13} />
      </div>
      {hit && (
        <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }} viewBox="0 0 1080 1920">
          {[-40, 0, 40].map((dx, i) => (
            <line key={i} x1={540 + dx * 3} y1={690} x2={540 + dx * 4.4} y2={600} stroke={C.black} strokeWidth="14" strokeLinecap="round" />
          ))}
        </svg>
      )}
      <Stamp x={330} y={430 + 420 * press} scale={1.35} />
      {/* verdict label */}
      <div style={{ position: 'absolute', left: 150, top: 1180, width: 780, padding: '40px 0', background: C.white, border: `10px solid ${C.black}`, transform: `rotate(-3deg) scale(${hit ? 1.06 : 1})` }}>
        <Headline text="TOO LONG." size={140} fill={C.black} x={0} y={0} align="center" />
      </div>
      {f > 2 && (
        <div style={{ position: 'absolute', left: 250, top: 30, transform: `scale(${0.6 + 0.1 * Math.min(1, f / 6)})` }}>
          <Worker scale={0.5} mood="annoyed" />
        </div>
      )}
      {f > 2 && (
        <div style={{ position: 'absolute', left: 650, top: 30, transform: `scale(${0.6 + 0.1 * Math.min(1, f / 6)})` }}>
          <Worker scale={0.5} mood="doubt" flip />
        </div>
      )}
    </Stage>
  );
};

const P16: React.FC<{ f: number }> = ({ f }) => {
  const t = ease.out(Math.min(1, f / 12));
  const fold = Math.sin(f / 3) * 0;
  return (
    <Stage bg={C.yellow}>
      <Headline text="TOO LONG." size={96} fill={C.black} x={70} y={140} />
      {/* accordion zigzag cascading down */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i} transform={`translate(${120 + (i % 2) * 420 + (1 - t) * -300} ${180 + i * 210})`}>
            <path
              d={`M0 0 L420 60 L400 190 L-20 130 Z`}
              fill={C.white}
              stroke={C.black}
              strokeWidth="9"
              transform={`rotate(${(i % 2 ? -4 : 4) + fold})`}
            />
            {Array.from({ length: 3 }).map((_, j) => (
              <line key={j} x1={40 + j * 24} x2={360 + j * 18} y1={55 + j * 42} y2={95 + j * 42} stroke={C.gray} strokeWidth="7" strokeLinecap="round" />
            ))}
          </g>
        ))}
      </svg>
      <div style={{ position: 'absolute', left: -40, top: 1150 }}>
        <Worker scale={0.72} mood="annoyed" armUp={0.4 * t} />
      </div>
      <div style={{ position: 'absolute', left: 380, top: 1220 }}>
        <Worker scale={0.62} mood="doubt" />
      </div>
      <div style={{ position: 'absolute', left: 700, top: 1180 }}>
        <Worker scale={0.66} mood="doubt" flip armUp={0.6 * t} />
      </div>
      <InputBar y={1680} text="Hi!" caret={false} send="yellow" />
    </Stage>
  );
};

const P17: React.FC<{ f: number }> = ({ f }) => {
  const t = ease.out(Math.min(1, f / 14));
  return (
    <Stage bg={C.yellow}>
      {/* ribbons swirling in loops above the writers */}
      <Ribbon
        d={`M ${-100 + 200 * t} 380 C 300 60, 900 120, 950 420 S 500 760, 260 560 S 700 260, 1150 520`}
        strokeW={95}
        lines={16}
      />
      <Ribbon
        d={`M ${1150 - 200 * t} 760 C 800 500, 300 560, 200 860 S 700 1150, 950 950`}
        strokeW={80}
        lines={12}
      />
      {/* seated writers at the table */}
      <div style={{ position: 'absolute', left: 90, top: 1120 }}>
        <Worker scale={0.66} mood="doubt" />
      </div>
      <div style={{ position: 'absolute', left: 660, top: 1120 }}>
        <Worker scale={0.66} mood="annoyed" flip />
      </div>
      <div style={{ position: 'absolute', left: 370, top: 1060 }}>
        <Man scale={0.7} mood="content" armUp={0.5 * t} />
      </div>
      <div style={{ position: 'absolute', left: 430, top: 1400, transform: 'rotate(-4deg)' }}>
        <PaperSheet x={0} y={0} w={220} h={140} hi />
      </div>
      <InputBar y={1680} text="Hi!" caret={false} send="yellow" />
    </Stage>
  );
};

const P18: React.FC<{ f: number }> = ({ f }) => {
  const t = settle(f, 0, 7);
  return (
    <Stage bg={C.yellow}>
      {/* giant crossed sheets squeezing the face */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <g transform={`translate(${-140 - 60 * (1 - t)} ${-200 - 80 * (1 - t)})`}>
          <path d="M-50 900 L700 250 L820 420 L70 1070 Z" fill={C.white} stroke={C.black} strokeWidth="12" />
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={i} x1={120 + i * 100} y1={430 + i * -60} x2={330 + i * 100} y2={560 + i * -60} stroke={C.gray} strokeWidth="8" />
          ))}
        </g>
        <g transform={`translate(${240 + 60 * (1 - t)} ${-150 - 60 * (1 - t)}) rotate(14)`}>
          <path d="M-50 1100 L520 260 L700 380 L130 1220 Z" fill={C.white} stroke={C.black} strokeWidth="12" />
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={i} x1={90 + i * 80} y1={560 + i * -60} x2={280 + i * 80} y2={700 + i * -60} stroke={C.gray} strokeWidth="8" />
          ))}
        </g>
      </svg>
      {/* his face wedged between */}
      <div style={{ position: 'absolute', left: 90, top: 700, transform: `scale(${1.5 * (0.9 + 0.1 * t)})` }}>
        <Man mood="annoyed" armUp={0.85} />
      </div>
      <InputBar y={1680} text="Hi!" caret={false} send="gray" />
    </Stage>
  );
};

const P19: React.FC<{ f: number }> = ({ f }) => {
  const t = ease.out(Math.min(1, f / 16));
  const stackH = 300 + 1200 * t;
  return (
    <Stage bg={C.yellow}>
      {/* the monolith: tower of pages */}
      <div style={{ position: 'absolute', left: 290, top: 1560 - stackH, width: 500, height: stackH }}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: (i % 2 ? 14 : 0),
              top: (stackH / 10) * i,
              width: 470,
              height: stackH / 10,
              background: C.white,
              border: `8px solid ${C.black}`,
              transform: `rotate(${(i % 2 ? 1.6 : -1.6)}deg)`,
            }}
          >
            {Array.from({ length: 4 }).map((_, j) => (
              <div
                key={j}
                style={{
                  position: 'absolute',
                  left: '12%',
                  width: '76%',
                  height: 7,
                  top: `${18 + j * 22}%`,
                  background: C.gray,
                }}
              />
            ))}
          </div>
        ))}
      </div>
      {/* tiny men below */}
      <div style={{ position: 'absolute', left: 60, top: 1560 }}>
        <Worker scale={0.34} mood="annoyed" armUp={0.8} />
      </div>
      <div style={{ position: 'absolute', left: 430, top: 1580 }}>
        <Man scale={0.32} mood="doubt" armUp={0.7} />
      </div>
      <div style={{ position: 'absolute', left: 740, top: 1560 }}>
        <Worker scale={0.34} mood="doubt" flip armUp={0.9} />
      </div>
      {/* the tiny phone in one raised hand */}
      <div style={{ position: 'absolute', left: 800, top: 1400, transform: `scale(${t})` }}>
        <div style={{ width: 90, height: 150, borderRadius: 18, background: C.black, border: `5px solid ${C.white}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 40, height: 40, borderRadius: 20, background: C.yellow }} />
        </div>
      </div>
      <InputBar y={1700} text="" caret send="gray" />
    </Stage>
  );
};
