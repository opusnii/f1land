/**
 * S04 — "SAYING HI?" thread (frames 126–222 global; local P09 0–18,
 * P10 18–45, P11 45–96).
 *
 * Production pass. Motion design:
 *  - P09: he types for real — "H" (local 0), "i" (6), "!" (12) pop into the
 *    persistent bar letter by letter; the send button flips gray→yellow on
 *    completion (local 14) and the finger rises to it.
 *  - P10: the yellow question slab slams with weight (ease.in drop, squash +
 *    settle) — source P10 is BLACK type on YELLOW; the man below tips his
 *    head up to the narrator's voice.
 *  - P11 (doubt): RESOLVES the flagged page-curl ambiguity — the dark scene
 *    is a page being lifted from the top-right corner; the peel line sweeps
 *    diagonally, YELLOW is revealed underneath (leading directly into S05's
 *    yellow office world), and the peeled flap curls and exits at the corner.
 *    The white table of P12 ghosts in as the reveal completes. The bar stays
 *    pinned through the whole peel — the one asset the doubt doesn't touch.
 * All easing is Cinetic mechanics via src/cinetic.ts.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C } from '../tokens';
import { at, ease, mix, settle, springAt, springs } from '../cinetic';
import { Headline, InputBar, Stage, Ticks } from '../components/primitives';
import { Finger, Man } from '../components/characters';

export const S04: React.FC = () => {
  const f = useCurrentFrame();
  return f < 18 ? <P09 f={f} /> : f < 45 ? <P10 f={f - 18} /> : <P11 f={f - 45} />;
};

const P09: React.FC<{ f: number }> = ({ f }) => {
  const typed = f >= 12 ? 'Hi!' : f >= 6 ? 'Hi' : f >= 0 ? 'H' : '';
  const sendActive = f >= 14;
  const sendPop = sendActive ? springAt(f, 30, 14, springs.pop) : 1;
  const breathe = Math.sin(f / 7) * 4;
  return (
    <Stage bg={C.ink}>
      <div style={{ position: 'absolute', left: 260, top: 190, width: 620, height: 700, borderRadius: 320, background: C.yellow }} />
      <div style={{ position: 'absolute', left: 140, top: 230 + breathe }}>
        <Man x={0} y={0} scale={1.15} phone="logo" mood="content" />
      </div>
      <div style={{ transform: `scale(${sendPop})`, transformOrigin: '880px 1715px' }}>
        <InputBar y={1640} text={typed} caret send={sendActive ? 'yellow' : 'gray'} />
      </div>
      {f >= 8 && (
        <div style={{ position: 'absolute', left: 330, top: mix(at(f, 8, 8, ease.out), 1930, 1810) }}>
          <Finger x={0} y={0} scale={1.1} rot={-14} />
        </div>
      )}
    </Stage>
  );
};

const P10: React.FC<{ f: number }> = ({ f }) => {
  // Weighted slam: accelerating drop, contact at local 4, squash + settle.
  const drop = ease.in(at(f, 0, 4));
  const rebound = 1 - settle(f, 4, 4);
  const slabY = (1 - drop) * -1100;
  const squash = 1 - 0.03 * rebound;
  // The man tips his head up toward the question.
  const lookUp = settle(f, 2, 6);
  return (
    <Stage bg={C.ink}>
      {/* yellow slab slams in; black type on yellow per source P10 */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: slabY,
          width: 1080,
          height: 980,
          background: C.yellow,
          transform: `scaleY(${squash})`,
          transformOrigin: '50% 100%',
        }}
      >
        <Headline text={'SAYING\nHI?'} size={225} fill={C.black} x={90} y={170} align="left" />
      </div>
      <div style={{ position: 'absolute', left: 80, top: 620 + (1 - lookUp) * 60 }}>
        <Man scale={1.05} mood="content" phone={false} />
      </div>
      <InputBar y={1640} text="Hi!" caret send="gray" />
    </Stage>
  );
};

/**
 * P11 — doubt / page peel. The dark scene is a page; it lifts from the
 * top-right corner on a diagonal peel line and reveals the yellow world
 * underneath (ambiguity #2 resolved storyboard-plausibly: the curl exposes
 * the yellow office world of P12).
 */
const P11: React.FC<{ f: number }> = ({ f }) => {
  const peel = at(f, 5, 46, ease.inOut); // peel front 0..1
  const flapExit = at(f, 58, 14, ease.in); // the finished flap leaves the corner
  const look = settle(f, 0, 8);
  const tableHint = at(f, 40, 18, ease.out); // P12's table ghosts in

  // Peel line endpoints: A on the top edge, B on the right edge.
  const ax = mix(peel, 1080, -80);
  const bx = 1080;
  const by = mix(peel, 0, 1230);
  // The flap: the folded-back page corner, drawn as a curled lens between A and B.
  const curl = 1 - flapExit;

  return (
    <Stage bg={C.yellow}>
      {/* the yellow world revealed underneath; P12's table ghosts in late */}
      <div
        style={{
          position: 'absolute',
          left: 40,
          top: 1300,
          width: 1000,
          height: 500,
          borderRadius: 60,
          background: C.white,
          border: `10px solid ${C.black}`,
          transform: `translateY(${(1 - tableHint) * 700}px)`,
        }}
      />
      {/* the dark page, clipped to the not-yet-peeled region (below-left of the line) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          clipPath: `polygon(0 0, ${ax}px 0, ${bx}px ${by}px, 1080px 1920px, 0 1920px)`,
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: C.ink }} />
        {/* yellow blob behind, per source P11 */}
        <div style={{ position: 'absolute', left: 140, top: 320, width: 800, height: 800, borderRadius: 400, background: C.yellow }} />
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
      </div>
      {/* the peel front edge + curled flap, white page backside over the reveal */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', left: 0, top: 0 }}>
        {curl > 0.02 && (
          <path
            d={`M ${ax} 0 Q ${mix(curl, 1080, 780)} ${mix(curl, 0, 260)} ${bx} ${by} L 1080 0 Z`}
            fill={C.white}
            stroke={C.black}
            strokeWidth="8"
            strokeLinejoin="round"
          />
        )}
        {curl > 0.02 && (
          <path
            d={`M ${ax} 0 Q ${mix(curl, 1080, 780)} ${mix(curl, 0, 260)} ${bx} ${by}`}
            fill="none"
            stroke={C.black}
            strokeWidth="4"
            opacity={0.6}
          />
        )}
      </svg>
      <InputBar y={1640} text="Hi!" caret send="gray" />
      {f > 12 && f < 30 && <Ticks x={880} y={520} scale={0.7} />}
    </Stage>
  );
};
