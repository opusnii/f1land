/**
 * S08 — Paper storm wipe (frames 405–492 global; local P22 0–30, P23 30–63,
 * P24 63–75, P25 75–87).
 *
 * Production pass. Motion design:
 *  - P22: the last giant scroll WHIPS across (fast in, faster out); the three
 *    men flinch under it; exclamation ticks pop at the whip's peak. The bar
 *    is EMPTY with a gray send from here on — the draft was deleted in S07.
 *  - P23: RESOLVES the flagged repetition ambiguity — the three shrinking men
 *    are a stylized accordion of himself: three clones pop in a staggered
 *    settle cascade (global 437/442/447) inside the zigzag folds, locked to
 *    the diagonal, and all shrink together.
 *  - P23→P24 (RESOLVES the sliver ambiguity): the paper world COMPRESSES —
 *    in the last 8 frames the folds and clones squeeze horizontally toward a
 *    single vertical fold edge (scaleX → 0.02, ease.in) while the yellow
 *    field drains to black. The sliver IS that last fold edge, its yellow
 *    lower edge the last of the brand color.
 *  - P24: the sliver hangs with flicking tick marks, then SNAPS shut (global
 *    476) — the world closes like a book.
 *  - P25: a small shard of the sliver shrinks away; emptiness; the bar (the
 *    persistent asset) holds alone on black — S09 opens around it.
 * All easing is Cinetic mechanics via src/cinetic.ts.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C } from '../tokens';
import { at, ease, settle, springAt, springs } from '../cinetic';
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
  // One fast whip: in on ease.inOut, then accelerating OUT (the energy leaves).
  const whip = ease.inOut(at(f, 0, 12)) + ease.in(at(f, 14, 16));
  const flinch = f < 10 ? 0 : 1 - settle(f, 10, 5); // the men recoil under it
  const ticksPop = f >= 8 && f < 18;
  return (
    <Stage bg={C.yellow}>
      <Ribbon
        d={`M ${-500 + 2100 * whip} 200 C 250 ${100 - 200 * (1 - whip)}, 800 ${80 + 240 * whip}, ${1200 + 400 * whip} 480`}
        strokeW={130}
        lines={18}
      />
      <div style={{ position: 'absolute', left: 60, top: 1120 + flinch * 60 }}>
        <Worker scale={0.66} mood="doubt" armUp={0.9 - flinch * 0.5} />
      </div>
      <div style={{ position: 'absolute', left: 660, top: 1120 + flinch * 60 }}>
        <Worker scale={0.66} mood="annoyed" flip armUp={0.8 - flinch * 0.5} />
      </div>
      <div style={{ position: 'absolute', left: 370, top: 1060 + flinch * 50 }}>
        <Man scale={0.7} mood="doubt" armUp={1 - flinch * 0.6} />
      </div>
      <div style={{ position: 'absolute', left: 430, top: 1400 }}>
        <PaperSheet x={0} y={0} w={220} h={140} hi />
      </div>
      {ticksPop && (
        <>
          <Ticks x={130} y={980} />
          <Ticks x={850} y={960} />
        </>
      )}
      <InputBar y={1680} text="" caret send="gray" />
    </Stage>
  );
};

const P23: React.FC<{ f: number }> = ({ f }) => {
  // Three clones pop in a staggered cascade, locked to the diagonal, then all
  // shrink together (the "accordion of himself").
  const clonePop = (i: number) => springAt(f, 30, 2 + i * 5, springs.pop);
  const shrink = ease.inOut(at(f, 12, 20));
  // Compression: the paper world squeezes into one fold edge (last 8 frames).
  const compress = ease.in(at(f, 25, 8));
  const bgDrain = compress; // yellow drains to black with the same beat

  return (
    <Stage bg={C.yellow}>
      <div style={{ position: 'absolute', inset: 0, background: C.ink, opacity: bgDrain }} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scaleX(${Math.max(0.02, 1 - compress)})`,
          transformOrigin: '900px 50%',
        }}
      >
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
        {/* the three shrinking clones, diagonal, staggered pops */}
        {[0, 1, 2].map((i) => {
          const pop = clonePop(i);
          const scale = (1.5 - 0.45 * i * shrink - 0.55 * shrink) * pop * 0.9;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 220 + i * 210 - (700 * scale) / 2 + 100,
                top: 1150 - i * 330 - (900 * scale) / 2,
                transform: `scale(${scale}) rotate(${(i - 1) * 8}deg)`,
              }}
            >
              <Man mood="annoyed" armUp={0.7} />
            </div>
          );
        })}
        <Ticks x={80} y={1700} />
      </div>
      <InputBar y={1700} text="" caret send="gray" />
    </Stage>
  );
};

/** The sliver: the last fold edge, hanging on black, then snapping shut. */
const P24: React.FC<{ f: number }> = ({ f }) => {
  const hang = ease.out(at(f, 0, 3));
  const snap = f >= 8 ? ease.in(at(f, 8, 3)) : 0; // snaps shut at global 476
  const tickFlick = Math.sin(f * 2.2) > 0 ? 1 : 0.3;
  return (
    <Stage bg={C.black}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <g transform={`translate(${900 - 200 * hang} 620) rotate(14) scale(${Math.max(0.001, 1 - snap)} 1)`}>
          <rect x={-18} y={0} width={36} height={620} fill={C.white} />
          <rect x={-18} y={560} width={36} height={60} fill={C.yellow} />
        </g>
        <g opacity={snap > 0 ? 1 - snap : tickFlick}>
          <line x1={700} y1={900} x2={760} y2={870} stroke={C.white} strokeWidth="10" strokeLinecap="round" />
          <line x1={700} y1={960} x2={745} y2={960} stroke={C.white} strokeWidth="10" strokeLinecap="round" />
        </g>
      </svg>
      <InputBar y={1640} text="" caret send="gray" />
    </Stage>
  );
};

/** P25: a shard of the sliver shrinks away; emptiness holds. */
const P25: React.FC<{ f: number }> = ({ f }) => {
  const t = at(f, 0, 6, ease.in);
  return (
    <Stage bg={C.black}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <g transform={`translate(560 800) rotate(14) scale(${1 - 0.75 * t})`} opacity={1 - 0.8 * t}>
          <rect x={0} y={0} width={30} height={300} fill={C.white} />
          <rect x={0} y={270} width={30} height={30} fill={C.yellow} />
        </g>
        <g opacity={1 - t}>
          <line x1={430} y1={830} x2={470} y2={810} stroke={C.white} strokeWidth="9" strokeLinecap="round" />
          <line x1={430} y1={870} x2={462} y2={870} stroke={C.white} strokeWidth="9" strokeLinecap="round" />
        </g>
      </svg>
      <InputBar y={1640} text="" caret send="gray" />
    </Stage>
  );
};
