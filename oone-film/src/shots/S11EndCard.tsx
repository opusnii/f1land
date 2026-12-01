/**
 * S11 — End card (frames 600–720, panels P33–P36).
 * Yellow world: logo + "ЕСТЬ С КЕМ." → + "ЕСТЬ О ЧЁМ." → DOWNLOAD OONE pill
 * lands as the final beat, then holds. Subtle idle breathing keeps it alive.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C } from '../tokens';
import { ease } from '../cinetic';
import { Headline, OoneMark, Stage } from '../components/primitives';

export const S11: React.FC = () => {
  const f = useCurrentFrame(); // 0..119
  const inT = ease.out(Math.min(1, f / 10));
  const line2 = ease.out(Math.min(1, Math.max(0, (f - 21) / 10)));
  const pill = f >= 42 ? ease.back(Math.min(1, (f - 42) / 12)) : 0;
  const breathe = 1 + 0.006 * Math.sin(f / 9);

  return (
    <Stage bg={C.yellow}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${breathe})`,
          transformOrigin: '50% 46%',
        }}
      >
        {/* logo mark */}
        <div style={{ position: 'absolute', left: 375, top: 330, transform: `scale(${inT}) rotate(${(1 - inT) * -12}deg)` }}>
          <OoneMark size={330} color={C.black} holeColor={C.yellow} />
        </div>
        {/* tagline line 1 */}
        <div style={{ position: 'absolute', left: 0, top: 790, transform: `translateY(${(1 - inT) * 60}px)`, opacity: inT }}>
          <Headline text="ЕСТЬ С КЕМ." size={128} fill={C.black} x={0} y={0} align="center" />
        </div>
        {/* tagline line 2 */}
        <div style={{ position: 'absolute', left: 0, top: 960, transform: `translateY(${(1 - line2) * 60}px)`, opacity: line2 }}>
          <Headline text="ЕСТЬ О ЧЁМ." size={128} fill={C.black} x={0} y={0} align="center" />
        </div>
        {/* CTA pill */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 1240,
            padding: '34px 90px',
            borderRadius: 80,
            background: C.black,
            transform: `scale(${pill}) translateY(${(1 - pill) * 40}px)`,
          }}
        >
          <span
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700,
              fontSize: 76,
              letterSpacing: 4,
              color: C.yellow,
              whiteSpace: 'nowrap',
            }}
          >
            DOWNLOAD OONE
          </span>
        </div>
      </div>
    </Stage>
  );
};
