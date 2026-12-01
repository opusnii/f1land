/**
 * S01 — Parking (frames 0–66, panels P01–P05).
 * Top-down street world: dark road, dashed lanes, gray sidewalk band,
 * yellow parking bracket, white car maneuvers into the slot.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C } from '../tokens';
import { ease } from '../cinetic';
import { CarTop, ParkingBracket, Stage, Ticks } from '../components/primitives';

// Dashed lane lines of the top-down road.
const Lane: React.FC<{ x: number }> = ({ x }) => (
  <svg width={40} height={1920} viewBox="0 0 40 1920" style={{ position: 'absolute', left: x, top: 0 }}>
    {Array.from({ length: 6 }).map((_, i) => (
      <rect key={i} x={12} y={i * 340 + 40} width={16} height={190} rx={8} fill={C.roadLine} opacity={0.8} />
    ))}
  </svg>
);

export const S01: React.FC = () => {
  const f = useCurrentFrame();

  // Panels (shot-relative): P01 0-10, P02 10-21, P03 21-33, P04 33-46, P05 46-66.
  const p = f < 10 ? 0 : f < 21 ? 1 : f < 33 ? 2 : f < 46 ? 3 : 4;

  // Scene framing: P05 pushes in closer on the parked fit.
  const zoom = p === 4 ? ease.out(Math.min(1, (f - 46) / 16)) * 0.22 + 1 : 1;
  const zoomShift = p === 4 ? ease.out(Math.min(1, (f - 46) / 16)) : 0;

  // Car path: lower-left street position → into the yellow slot (P03→P05).
  const driveT = f < 21 ? 0 : ease.inOut(Math.min(1, (f - 21) / 30));
  const carX = 190 + (640 - 190) * driveT;
  const carY = 1350 + (430 - 1350) * driveT;
  const angle = f < 21 ? -18 : -18 + 58 * ease.out(Math.min(1, Math.max(0, (f - 21) / 22)));

  if (p === 1) {
    // P02 — wheel close-up insert.
    return (
      <Stage bg={C.ink}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
          {/* tire */}
          <circle cx="420" cy="820" r="560" fill={C.black} />
          <circle cx="420" cy="820" r="380" fill="#232323" />
          {/* rim */}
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
          {/* white body edge top-left */}
          <path d="M-40 120 Q240 190 520 60 L520 -60 L-60 -60 Z" fill={C.white} stroke={C.black} strokeWidth="14" />
          {/* yellow wedge lower-right */}
          <path d="M700 1920 L1080 1150 L1080 1920 Z" fill={C.yellow} />
        </svg>
      </Stage>
    );
  }

  return (
    <Stage bg={C.road}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom}) translate(${zoomShift * -40}px, ${zoomShift * -80}px)`,
          transformOrigin: '55% 40%',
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
        {/* the yellow slot on the curb line */}
        <ParkingBracket x={812} y={300} w={210} h={430} rot={-6} />
        {/* the white car */}
        <div style={{ position: 'absolute', left: carX - 110, top: carY - 200 }}>
          <CarTop x={0} y={0} angle={angle} color="white" />
        </div>
        {/* dashed maneuver arc (P03 only) */}
        {p === 2 && (
          <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }} viewBox="0 0 1080 1920">
            <path
              d="M 250 1450 Q 380 1000 780 780"
              fill="none"
              stroke={C.white}
              strokeWidth="16"
              strokeDasharray="34 30"
              strokeLinecap="round"
            />
            <path d="M 820 830 L 760 750 L 866 742 Z" fill={C.white} />
          </svg>
        )}
        {p === 3 && f > 36 && <Ticks x={905} y={1650} scale={0.8} />}
      </div>
    </Stage>
  );
};
