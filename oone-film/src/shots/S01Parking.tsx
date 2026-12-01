/**
 * S01 — Parking (frames 0–66 global, local panels P01 0–10, P02 10–21,
 * P03 21–33, P04 33–46, P05 46–66).
 *
 * Production pass. Motion design:
 *  - P01: establishing drift (slow glide settle), the white car creeps toward
 *    the slot; last frames punch-zoom INTO the car — the cut to P02 lands on
 *    the wheel macro it motivates (designed transition T-P01→P02).
 *  - P02: the rim spins down (the maneuver, seen macro) with a slow drift.
 *  - P03: the turn — car reverses along the dashed arc, which DRAWS itself
 *    (SVG pathLength trick), arrowhead popping on arrival (designed T-P02→P03
 *    cut on the wheel's last spin step).
 *  - P04: the car straightens into the bracket and settles with overshoot.
 *  - P05: logMix push-in to the locked fit; a final alignment correction
 *    (−2° → 0) on a settle — the storyboard's INFERRED settle-overshoot.
 *  - Exit: the yellow bracket flashes as S02's "EASY." slab covers it —
 *    shared-color continuity handoff (designed T-P05→S02).
 * All easing is Cinetic mechanics via src/cinetic.ts.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C } from '../tokens';
import { at, clamp, ease, logMix, mix, settle } from '../cinetic';
import { CarTop, ParkingBracket, Stage, Ticks } from '../components/primitives';

// Dashed lane lines of the top-down road.
const Lane: React.FC<{ x: number }> = ({ x }) => (
  <svg width={40} height={1920} viewBox="0 0 40 1920" style={{ position: 'absolute', left: x, top: 0 }}>
    {Array.from({ length: 6 }).map((_, i) => (
      <rect key={i} x={12} y={i * 340 + 40} width={16} height={190} rx={8} fill={C.roadLine} opacity={0.8} />
    ))}
  </svg>
);

/** Wheel close-up insert (P02) with a decelerating rim spin. */
const WheelMacro: React.FC<{ f: number }> = ({ f }) => {
  const spin = ease.out(at(f, 0, 11)); // rim rotation amount 0..1
  const drift = at(f, 0, 11, ease.glide);
  return (
    <Stage bg={C.ink}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <circle cx="420" cy="820" r="560" fill={C.black} />
        <circle cx="420" cy="820" r="380" fill="#232323" />
        <g transform={`rotate(${spin * 84} 420 820)`}>
          <circle cx="420" cy="820" r="290" fill="#3C3C3C" stroke={C.black} strokeWidth="16" />
          <circle cx="420" cy="820" r="120" fill="#2A2A2A" stroke={C.black} strokeWidth="12" />
          {Array.from({ length: 7 }).map((_, i) => {
            const a = (i / 7) * Math.PI * 2;
            return (
              <ellipse
                key={i}
                cx={420 + Math.cos(a) * 200}
                cy={820 + Math.sin(a) * 200}
                rx="52"
                ry="86"
                fill="#4A4A4A"
                stroke={C.black}
                strokeWidth="8"
                transform={`rotate(${(a * 180) / Math.PI + 90} ${420 + Math.cos(a) * 200} ${820 + Math.sin(a) * 200})`}
              />
            );
          })}
        </g>
        {/* white body edge top-left, drifting with the macro camera */}
        <path
          d={`M${-40 - drift * 60} ${120 - drift * 40} Q240 190 520 60 L520 -60 L-60 -60 Z`}
          fill={C.white}
          stroke={C.black}
          strokeWidth="14"
        />
        {/* yellow wedge lower-right */}
        <path d="M700 1920 L1080 1150 L1080 1920 Z" fill={C.yellow} />
      </svg>
    </Stage>
  );
};

export const S01: React.FC = () => {
  const f = useCurrentFrame();

  // Panels (shot-relative): P01 0-10, P02 10-21, P03 21-33, P04 33-46, P05 46-66.
  const p = f < 10 ? 0 : f < 21 ? 1 : f < 33 ? 2 : f < 46 ? 3 : 4;

  if (p === 1) return <WheelMacro f={f - 10} />;

  // P01: gentle establishing drift; then the punch-zoom into the white car
  // across the last 4 frames (accelerating ease.in — the cut lands on P02).
  const establish = at(f, 0, 10, ease.glide);
  const punch = ease.in(clamp((f - 6) / 4, 0, 1));
  const p01Zoom = logMix(establish * 0.04, 1.04, 1) * (p === 0 ? 1 : 0) + punch * 0.9;
  const p01PanX = mix(establish, 20, 0) + punch * 260;
  const p01PanY = mix(establish, -14, 0) + punch * -520;

  // P05 push-in on the parked fit (logMix — multiplicative zoom).
  const pushT = at(f, 46, 16, ease.soft);
  const p05Zoom = logMix(pushT, 1, 1.24);

  const zoom = p === 0 ? p01Zoom : p === 4 ? p05Zoom : 1;
  const panX = p === 0 ? p01PanX : p === 4 ? mix(pushT, 0, -50) : 0;
  const panY = p === 0 ? p01PanY : p === 4 ? mix(pushT, 0, -110) : 0;

  // Car path: lower-left street position → into the yellow slot (P03→P05).
  // Two-stage maneuver per P03/P04: back-and-rotate (P03), straighten+settle (P04).
  const turnT = at(f, 21, 14, ease.inOut); // rotation into the slot
  const slideT = at(f, 23, 16, ease.inOut); // travel along the arc
  const alignT = settle(f, 40, 7); // P04 straightening overshoot
  const finalAlign = settle(f, 50, 6); // P05 last −2° correction
  const parkBounce = f >= 52 ? 1 - settle(f, 52, 5) : 0; // the small "parked" bump

  const driveT = f < 21 ? 0 : Math.min(1, slideT + (turnT - slideT) * 0.25);
  const carX = mix(driveT, 190, 640);
  const carY = mix(driveT, 1350, 430) + parkBounce * 14;
  const angle = f < 21 ? -18 : mix(turnT, -18, 40) - mix(alignT, 0, 4) - mix(finalAlign, 0, 2) + parkBounce * 3;

  // P03: the dashed arc draws itself; arrowhead pops when the path completes.
  const arcT = at(f, 22, 9, ease.inOut);
  const arrowPop = f >= 30 ? ease.back(at(f, 30, 4)) : 0;

  return (
    <Stage bg={C.road}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
          transformOrigin: p === 0 ? '42% 62%' : '55% 40%',
        }}
      >
        {/* sidewalk band right */}
        <rect x={760} y={-40} width={360} height={2000} fill={C.sidewalk} />
        <rect x={760} y={-40} width={26} height={2000} fill="#8E8E8E" />
        {/* lane dashes */}
        <Lane x={130} />
        <Lane x={430} />
        {/* dark parked cars: above and below the slot */}
        <CarTop x={800} y={-140} angle={4} color="dark" />
        <CarTop x={800} y={900} angle={4} color="dark" scale={1.05} />
        {/* dark car lower-left (street) */}
        <CarTop x={330} y={1560} angle={-16} color="dark" />
        {/* the yellow slot on the curb line; it flashes on the S02 handoff */}
        <div style={{ transform: `scale(${1 + (p === 4 ? ease.in(clamp((f - 62) / 4, 0, 1)) * 0.06 : 0)})`, transformOrigin: '880px 515px' }}>
          <ParkingBracket x={812} y={300} w={210} h={430} rot={-6} />
        </div>
        {/* the white car */}
        <div style={{ position: 'absolute', left: carX - 110, top: carY - 200 }}>
          <CarTop x={0} y={0} angle={angle} color="white" />
        </div>
        {/* dashed maneuver arc (P03): draws along the reverse path */}
        {p === 2 && (
          <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }} viewBox="0 0 1080 1920">
            <path
              d="M 250 1450 Q 380 1000 780 780"
              fill="none"
              stroke={C.white}
              strokeWidth="16"
              strokeDasharray="34 30"
              strokeLinecap="round"
              pathLength={1}
              strokeDashoffset={1 - arcT}
              opacity={arcT > 0 ? 1 : 0}
            />
            {arrowPop > 0 && (
              <g transform={`translate(780 780) scale(${arrowPop})`}>
                <path d="M 40 50 L -20 -30 L 86 -38 Z" fill={C.white} />
              </g>
            )}
          </svg>
        )}
        {(p === 3 || p === 4) && f > 36 && <Ticks x={905} y={1650} scale={0.8} />}
      </div>
    </Stage>
  );
};
