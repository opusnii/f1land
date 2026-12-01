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
        {/* logo mark + wordmark, centered (source P33–P36) */}
        <div style={{ position: 'absolute', left: 0, top: 260, width: 1080, textAlign: 'center', transform: `scale(${inT}) rotate(${(1 - inT) * -12}deg)` }}>
          <div style={{ display: 'inline-block' }}>
            <OoneMark size={340} color={C.black} holeColor={C.yellow} />
            <div style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800, fontSize: 120, letterSpacing: 6, color: C.black, marginTop: 10 }}>OONE</div>
          </div>
        </div>
        {/* tagline line 1 — left-aligned per source */}
        <div style={{ position: 'absolute', left: 0, top: 900, transform: `translateY(${(1 - inT) * 60}px)`, opacity: inT }}>
          <Headline text="ЕСТЬ С КЕМ." size={120} fill={C.black} x={70} y={0} align="left" />
        </div>
        {/* tagline line 2 — left-aligned per source */}
        <div style={{ position: 'absolute', left: 0, top: 1050, transform: `translateY(${(1 - line2) * 60}px)`, opacity: line2 }}>
          <Headline text="ЕСТЬ О ЧЁМ." size={120} fill={C.black} x={70} y={0} align="left" />
        </div>
        {/* CTA pill */}
        <div
          style={{
            position: 'absolute',
            left: 70,
            top: 1290,
            padding: '34px 80px',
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
            ↓ DOWNLOAD OONE
          </span>
        </div>
      </div>
    </Stage>
  );
};
