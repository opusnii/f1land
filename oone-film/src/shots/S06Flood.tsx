/**
 * S06 — Office gags / paper flood (frames 240–360 global, local 0–120, P13–P19).
 *
 * Production motion-study pass. Choreography contract (see docs/s06-motion-study.md):
 *  - one continuous 4-second escalation — the camera pushes in on the document,
 *    the stamp slams, the document refolds, paper lifts off and floods the room;
 *  - loose sheets flow through the whole block via the seeded engine in
 *    s06/flow.ts — they shed from the document, fly seeded arcs, land once,
 *    and accumulate in the pile for the rest of the shot;
 *  - every beat hit (stamp, folds, clamp, monolith, phone) lands on an exact
 *    frame published in src/sync/s06-cues.json — the scratch audio track is
 *    generated from the same table;
 *  - all easing is Cinetic mechanics (ease.*, settle, accel, logMix, mix, clamp).
 *
 * Occlusion model per panel: background / behind-plane flow / characters /
 * hero paper / front-plane flow — never a sheet on the wrong plane.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C } from '../tokens';
import { accel, clamp, ease, logMix, mix, settle } from '../cinetic';
import { Headline, InputBar, PaperSheet, Ribbon, Stage, Stamp, Ticks } from '../components/primitives';
import { Finger, Man, Worker } from '../components/characters';
import { FONT_DISPLAY } from '../tokens';
import { FLOW_PAPERS, flowPose, type Plane } from './s06/flow';

// Panel boundaries in shot-local frames (from src/timing.ts: S06 = 240–360).
const P14 = 15;
const P15 = 30;
const P16 = 45;
const P17 = 60;
const P18 = 78;
const P19 = 99;

export const S06: React.FC = () => {
  const f = useCurrentFrame(); // 0..119
  const shake = f >= 92 && f < 102 ? clampShake(f) : { x: 0, y: 0 };
  return (
    <Stage bg={C.yellow}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${cameraScale(f)}) translate(${shake.x}px, ${shake.y}px)`,
          transformOrigin: '540px 960px',
        }}
      >
        {f < P14 && <P13 f={f} />}
        {f >= P14 && f < P15 && <P14Doc f={f - P14} />}
        {f >= P15 && f < P16 && <P15Stamp f={f - P15} />}
        {f >= P16 && f < P17 && <P16Accordion f={f - P16} />}
        {f >= P17 && f < P18 && <P17Swirl f={f - P17} />}
        {f >= P18 && f < P19 && <P18Buried f={f - P18} />}
        {f >= P19 && <P19Monolith f={f - P19} />}
      </div>
    </Stage>
  );
};

/** Deterministic decaying camera shake after the sheet clamp (local frame 92). */
const clampShake = (f: number) => {
  const amp = 12 * (1 - settle(f, 92, 5));
  return { x: Math.sin(f * 2.7) * amp, y: Math.cos(f * 3.3) * amp };
};

/**
 * Camera: hold wide for the presentation (P13), push in on the document
 * through P14 (logMix — multiplicative zoom, the Cinetic way), hold through
 * the stamp (P15), settle back out for the accordion (P16).
 */
const cameraScale = (f: number): number => {
  const push = ease.inOut(clamp((f - P14) / 12, 0, 1));
  const back = ease.out(clamp((f - P16) / 9, 0, 1));
  return logMix(push * (1 - back), 1, 1.16);
};

/** The loose-sheet layer at one depth plane. Sheets land once and persist. */
const FlowLayer: React.FC<{ lf: number; plane: Plane }> = ({ lf, plane }) => (
  <>
    {FLOW_PAPERS.filter((p) => p.plane === plane).map((p) => {
      const pose = flowPose(p, lf);
      if (!pose.visible) return null;
      return <PaperSheet key={p.seed} x={pose.x} y={pose.y} w={p.w} h={p.h} rot={pose.rot} lines={3} />;
    })}
  </>
);

/** Shared: white round table with three seated men (sketch-approved order). */
const TableScene: React.FC<{ armUp?: number; holdPaper?: boolean; paperY?: number; paperScale?: number }> = ({
  armUp = 0,
  holdPaper = false,
  paperY = 690,
  paperScale = 1,
}) => (
  <>
    <div style={{ position: 'absolute', left: 60, top: 1150, width: 960, height: 620, borderRadius: 70, background: C.white, border: `10px solid ${C.black}` }} />
    <FlowLayer lf={useCurrentFrame()} plane="behind" />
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
      <div style={{ position: 'absolute', left: 415, top: paperY, transform: `rotate(-4deg) scale(${paperScale})`, transformOrigin: '50% 20%' }}>
        <PaperSheet x={0} y={0} w={250} h={340} hi lines={5} />
      </div>
    )}
    <div style={{ position: 'absolute', left: 170, top: 1330, transform: 'rotate(3deg)' }}>
      <PaperSheet x={0} y={0} w={230} h={150} hi />
    </div>
    <Ticks x={640} y={1330} />
  </>
);

/** P13 (local 0–15): he presents the "Hi!" sheet — arm rises, paper lands in hand. */
const P13: React.FC<{ f: number }> = ({ f }) => {
  const arm = settle(f, 1, 4);
  const lift = settle(f, 2, 4);
  // Handoff to the P14 push-in: the sheet grows toward camera on the last frames.
  const handoff = clamp((f - 12) / 3, 0, 1);
  return (
    <Stage bg={C.yellow}>
      <TableScene armUp={arm} holdPaper={f > 3} paperY={mix(lift, 950, 660)} paperScale={1 + 0.25 * handoff} />
      {f > 7 && <Ticks x={300} y={560} />}
      <InputBar y={1660} text="Hi!" caret={false} send="yellow" />
    </Stage>
  );
};

/** P14 (local 15–30): overhead — the document unfurls; a hand reaches across. */
const P14Doc: React.FC<{ f: number }> = ({ f }) => {
  const len = mix(ease.out(clamp((f - 1) / 11, 0, 1)), 380, 1830);
  const reach = ease.inOut(clamp((f - 3) / 9, 0, 1));
  const lineCount = Math.max(2, Math.floor(len / 95));
  return (
    <Stage bg={C.yellow}>
      <FlowLayer lf={f + P14} plane="behind" />
      {/* another worker's head at the top edge */}
      <div style={{ position: 'absolute', left: 340, top: -420 }}>
        <Worker scale={0.55} mood="doubt" />
      </div>
      {/* the document itself — "Hi!!" header, body of text lines growing downward */}
      <svg width={660} height={len} viewBox={`0 0 660 ${len}`} style={{ position: 'absolute', left: 210, top: 220 }}>
        <rect x="5" y="5" width="650" height={len - 10} rx="12" fill={C.white} stroke={C.black} strokeWidth="8" />
        <text x={330} y={130} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={900} fontSize={120} fill={C.black}>
          Hi!!
        </text>
        {Array.from({ length: lineCount }).map((_, i) => (
          <line key={i} x1={70} x2={590} y1={210 + i * 88} y2={210 + i * 88} stroke={C.gray} strokeWidth="9" strokeLinecap="round" />
        ))}
      </svg>
      {/* his hand reaches across the endless paper */}
      <div style={{ position: 'absolute', left: mix(reach, 1150, 620), top: 560 }}>
        <Finger x={0} y={0} rot={-90} from="right" scale={0.9} />
      </div>
      <FlowLayer lf={f + P14} plane="front" />
      <InputBar y={1660} text="Hi!" caret={false} send="yellow" />
    </Stage>
  );
};

/** P15 (local 30–45): the stamp slams on beat (local 38 = global 278). */
const P15Stamp: React.FC<{ f: number }> = ({ f }) => {
  // Accelerating slam (Cinetic accel — ends at full speed), then a small rebound.
  const drop = accel(f, 0, 8, 1.6);
  const rebound = 1 - settle(f, 8, 3);
  const hit = f >= 8;
  const squash = hit ? 1 - 0.045 * rebound : 1;
  const labelPop = ease.back(clamp((f - 8) / 6, 0, 1));
  return (
    <Stage bg={C.yellow}>
      <FlowLayer lf={f + P15} plane="behind" />
      {/* the full-length document under the stamp */}
      <div style={{ position: 'absolute', left: 60, top: 240, width: 960, height: 1250, transform: `scaleY(${squash})`, transformOrigin: '50% 100%' }}>
        <PaperSheet x={0} y={0} w={960} h={1250} lines={13} />
      </div>
      {/* heads of the onlookers */}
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
      {/* impact motion lines, 5 frames from contact */}
      {hit && f < 14 && (
        <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }} viewBox="0 0 1080 1920">
          {[-40, 0, 40].map((dx, i) => (
            <line key={i} x1={540 + dx * 3} y1={690} x2={540 + dx * 4.4} y2={600} stroke={C.black} strokeWidth="14" strokeLinecap="round" />
          ))}
        </svg>
      )}
      {/* the verdict pops exactly on contact */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 1180,
          width: 920,
          padding: '40px 0',
          background: C.white,
          border: `10px solid ${C.black}`,
          transform: `rotate(-3deg) scale(${labelPop})`,
          transformOrigin: '50% 50%',
        }}
      >
        <Headline text="TOO LONG." size={115} fill={C.black} x={0} y={0} align="center" />
      </div>
      <Stamp x={330} y={-120 + 550 * drop + 14 * rebound} scale={1.35} />
      <FlowLayer lf={f + P15} plane="front" />
      <InputBar y={1660} text="Hi!" caret={false} send="yellow" />
    </Stage>
  );
};

/**
 * True accordion kinematics: each segment is nested inside the previous one,
 * so every fold rotates about the moving edge it shares with its parent.
 * At fold 0 the chain is a straight stack — the exact document of P15 — and
 * the folds snap in a settle cascade (cue clicks at global 287 + 2i).
 */
const foldChain = (i: number, n: number, segH: number, f: number): React.ReactElement => {
  const foldT = settle(f, 2 + i * 2, 3);
  const angle = foldT * 38 * (i % 2 ? -1 : 1);
  const transform = i === 0 ? `translate(210 240) rotate(${angle} 330 0)` : `translate(0 ${segH}) rotate(${angle} 330 0)`;
  return (
    <g key={i} transform={transform}>
      <rect x={0} y={0} width={660} height={segH - 4} fill={C.white} stroke={C.black} strokeWidth="9" />
      {Array.from({ length: 3 }).map((_, j) => (
        <line key={j} x1={70} x2={590} y1={60 + j * 55} y2={60 + j * 55} stroke={C.gray} strokeWidth="7" strokeLinecap="round" />
      ))}
      {i + 1 < n ? foldChain(i + 1, n, segH, f) : null}
    </g>
  );
};

/** P16 (local 45–60): the document refolds into a cascading accordion. */
const P16Accordion: React.FC<{ f: number }> = ({ f }) => {
  const drop = ease.out(clamp((f - 0) / 10, 0, 1));
  // The verdict label flies from its stamp position up to the pinned corner.
  const labelT = ease.out(clamp((f - 0) / 7, 0, 1));
  const SEG = 6;
  const segH = 233;
  return (
    <Stage bg={C.yellow}>
      <FlowLayer lf={f + P16} plane="behind" />
      <Headline text="TOO LONG." size={96} fill={C.black} x={mix(labelT, 80, 70)} y={mix(labelT, 1180, 140)} rotate={mix(labelT, -3, -6)} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <g transform={`translate(0 ${-80 + 80 * drop})`}>{foldChain(0, SEG, segH, f)}</g>
      </svg>
      <div style={{ position: 'absolute', left: -40, top: 1150 }}>
        <Worker scale={0.72} mood="annoyed" armUp={0.4 * drop} />
      </div>
      <div style={{ position: 'absolute', left: 380, top: 1220 }}>
        <Worker scale={0.62} mood="doubt" />
      </div>
      <div style={{ position: 'absolute', left: 700, top: 1180 }}>
        <Worker scale={0.66} mood="doubt" flip armUp={0.6 * drop} />
      </div>
      <FlowLayer lf={f + P16} plane="front" />
      <InputBar y={1680} text="Hi!" caret={false} send="yellow" />
    </Stage>
  );
};

/** P17 (local 60–78): the paper lifts off — ribbons swirl, the flow floods. */
const P17Swirl: React.FC<{ f: number }> = ({ f }) => {
  const lift = ease.expoOut(clamp((f - 2) / 8, 0, 1));
  const ph = f * 0.25; // the ribbons never freeze — continuous swirl phase
  const writersArm = 0.4 + 0.12 * Math.sin(f * 0.45);
  return (
    <Stage bg={C.yellow}>
      <FlowLayer lf={f + P17} plane="behind" />
      <Ribbon
        d={`M ${mix(lift, 520, -80)} ${mix(lift, 760, 380) + 42 * Math.sin(ph)} C 300 ${120 + 50 * Math.sin(ph + 1.3)}, 900 ${180 + 40 * Math.cos(ph)}, 950 ${440 + 30 * Math.sin(ph + 2.1)} S 500 ${760 - 40 * Math.sin(ph)}, 260 ${560 + 30 * Math.cos(ph + 0.7)} S 700 260, 1150 520`}
        strokeW={95}
        lines={16}
      />
      <Ribbon
        d={`M ${mix(lift, 620, 1150)} ${mix(lift, 900, 760) + 36 * Math.cos(ph + 0.9)} C 800 500, 300 ${560 + 40 * Math.sin(ph + 2.4)}, 200 ${860 + 30 * Math.cos(ph)} S 700 ${1150 - 30 * Math.sin(ph + 1.1)}, 950 950`}
        strokeW={80}
        lines={12}
      />
      <div style={{ position: 'absolute', left: 90, top: 1120 }}>
        <Worker scale={0.66} mood="doubt" armUp={writersArm} />
      </div>
      <div style={{ position: 'absolute', left: 660, top: 1120 }}>
        <Worker scale={0.66} mood="annoyed" flip armUp={writersArm} />
      </div>
      <div style={{ position: 'absolute', left: 370, top: 1060 }}>
        <Man scale={0.7} mood="content" armUp={0.5 * lift} />
      </div>
      <div style={{ position: 'absolute', left: 430, top: 1400, transform: 'rotate(-4deg)' }}>
        <PaperSheet x={0} y={0} w={220} h={140} hi />
      </div>
      <FlowLayer lf={f + P17} plane="front" />
      <InputBar y={1680} text="Hi!" caret={false} send="yellow" />
    </Stage>
  );
};

/** P18 (local 78–99): scale jump — giant sheets close in and clamp on the face. */
const P18Buried: React.FC<{ f: number }> = ({ f }) => {
  const slide = ease.expoOut(clamp((f - 0) / 10, 0, 1));
  // Final squeeze snaps 10→14; impact lands exactly on local 14 = global 332.
  const clampT = ease.out(clamp((f - 10) / 4, 0, 1));
  const faceScale = logMix(clamp((f - 0) / 12, 0, 1), 1.35, 2.1);
  return (
    <Stage bg={C.yellow}>
      <FlowLayer lf={f + P18} plane="behind" />
      {/* back sheet crosses behind the face */}
      <GiantSheet x={mix(slide, -660, -20) + 70 * clampT} y={60} rot={-8} />
      {/* his face wedged between — origin needs a real box or the scale
          pivots on the corner and the face flies off-center */}
      <div style={{ position: 'absolute', left: 300, top: 520, width: 700, height: 900, transform: `scale(${faceScale})`, transformOrigin: '50% 40%' }}>
        <Man mood="annoyed" armUp={0.85} />
      </div>
      {/* front sheet crosses in front — the clamp frame (global 332) */}
      <GiantSheet x={mix(slide, 1180, 420) - 70 * clampT} y={180} rot={14} flip />
      <FlowLayer lf={f + P18} plane="front" />
      <InputBar y={1680} text="Hi!" caret={false} send="gray" />
    </Stage>
  );
};

/** A giant folded sheet — two panels joined at a spine, gray text lines. */
const GiantSheet: React.FC<{ x: number; y: number; rot: number; flip?: boolean }> = ({ x, y, rot, flip = false }) => (
  <svg
    width={860}
    height={1100}
    viewBox="0 0 860 1100"
    style={{ position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)${flip ? ' scaleX(-1)' : ''}` }}
  >
    <path d="M70 30 L430 0 L500 1060 L140 1100 Z" fill={C.white} stroke={C.black} strokeWidth="14" strokeLinejoin="round" />
    <path d="M430 0 L790 30 L720 1100 L500 1060 Z" fill={C.white} stroke={C.black} strokeWidth="14" strokeLinejoin="round" />
    {Array.from({ length: 7 }).map((_, i) => (
      <line key={i} x1={140} x2={380} y1={140 + i * 130} y2={120 + i * 130} stroke={C.gray} strokeWidth="10" strokeLinecap="round" />
    ))}
    {Array.from({ length: 7 }).map((_, i) => (
      <line key={`r${i}`} x1={480} x2={700} y1={130 + i * 130} y2={150 + i * 130} stroke={C.gray} strokeWidth="10" strokeLinecap="round" />
    ))}
  </svg>
);

/** P19 (local 99–120): the flood resolves into the paper monolith. */
const P19Monolith: React.FC<{ f: number }> = ({ f }) => {
  // Heavy thing rising: quint-out (ease.soft); rise starts local 2 = global 341.
  const rise = ease.soft(clamp((f - 2) / 16, 0, 1));
  const towerH = 1300 * rise;
  const men = ease.out(clamp((f - 1) / 5, 0, 1));
  const phone = ease.back(clamp((f - 14) / 5, 0, 1)); // pop at local 14 = global 353
  const PAGES = 10;
  const PAGE_H = 130;
  return (
    <Stage bg={C.yellow}>
      <FlowLayer lf={f + P19} plane="behind" />
      {/* the monolith — fixed-size pages revealed from the top as the tower rises */}
      <div style={{ position: 'absolute', left: 290, top: 1540 - towerH, width: 500, height: towerH, overflow: 'hidden' }}>
        {Array.from({ length: PAGES }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: i % 2 ? 14 : 0,
              top: towerH - (i + 1) * PAGE_H,
              width: 470,
              height: PAGE_H,
              background: C.white,
              border: `8px solid ${C.black}`,
              transform: `rotate(${i % 2 ? 1.6 : -1.6}deg)`,
              boxSizing: 'border-box',
            }}
          >
            {Array.from({ length: 4 }).map((_, j) => (
              <div
                key={j}
                style={{ position: 'absolute', left: '12%', width: '76%', height: 7, top: `${18 + j * 22}%`, background: C.gray }}
              />
            ))}
          </div>
        ))}
      </div>
      {/* table the tower grows out of — its front edge occludes the base */}
      <div style={{ position: 'absolute', left: 40, top: 1540, width: 1000, height: 260, borderRadius: 60, background: C.white, border: `10px solid ${C.black}` }} />
      {/* tiny men below, arms raised */}
      <div style={{ position: 'absolute', left: 60, top: mix(men, 1660, 1560) }}>
        <Worker scale={0.34} mood="annoyed" armUp={0.8 * men} />
      </div>
      <div style={{ position: 'absolute', left: 430, top: mix(men, 1680, 1580) }}>
        <Man scale={0.32} mood="doubt" armUp={0.7 * men} />
      </div>
      <div style={{ position: 'absolute', left: 740, top: mix(men, 1660, 1560) }}>
        <Worker scale={0.34} mood="doubt" flip armUp={0.9 * men} />
      </div>
      {/* the tiny phone — the answer — pops in one raised hand */}
      <div style={{ position: 'absolute', left: 800, top: 1400, transform: `scale(${phone})`, transformOrigin: '50% 100%' }}>
        <div
          style={{
            width: 90,
            height: 150,
            borderRadius: 18,
            background: C.black,
            border: `5px solid ${C.white}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ width: 40, height: 40, borderRadius: 20, background: C.yellow }} />
        </div>
      </div>
      <FlowLayer lf={f + P19} plane="front" />
      <InputBar y={1700} text="" caret send="gray" />
    </Stage>
  );
};
