/**
 * S11 — End cards (frames 600–720 global; local P33 0–21, P34 21–42,
 * P35 42–90, P36 90–120).
 *
 * Production pass. Motion design:
 *  - P33: the payoff card — full yellow after the blackout world; the logo
 *    springs in with a settle and "ЕСТЬ С КЕМ." rises under it.
 *  - P34: "ЕСТЬ О ЧЁМ." slides in from the left (a paper-slide, 5 frames) —
 *    the second line lands as its own beat, not a fade.
 *  - P35: the black DOWNLOAD OONE pill STAMPS in with weight (ease.in drop,
 *    squash, tick burst at contact) — the film's final impact.
 *  - P36: hold; a subtle breathing scale keeps the card alive to the last
 *    frame. All copy LOCKED (diacritics included).
 * All easing is Cinetic mechanics via src/cinetic.ts.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C } from '../tokens';
import { at, ease, settle, springAt, springs } from '../cinetic';
import { Headline, OoneMark, Stage, Ticks } from '../components/primitives';

export const S11: React.FC = () => {
  const f = useCurrentFrame(); // 0..119

  // P33: logo spring + line 1 rise.
  const logo = springAt(f, 30, 0, springs.card);
  const line1 = settle(f, 2, 8);
  // P34: line 2 paper-slides in from the left.
  const line2 = at(f, 21, 5, ease.out);
  // P35: the pill stamps in (contact local 46).
  const drop = ease.in(at(f, 42, 4));
  const stampSquash = 1 - 0.06 * (1 - settle(f, 46, 4));
  const tickBurst = f >= 46 && f < 54;
  // P36: hold with a gentle breathe.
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
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 260,
            width: 1080,
            textAlign: 'center',
            transform: `scale(${logo}) rotate(${(1 - logo) * -12}deg)`,
          }}
        >
          <div style={{ display: 'inline-block' }}>
            <OoneMark size={340} color={C.black} holeColor={C.yellow} />
            <div style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800, fontSize: 120, letterSpacing: 6, color: C.black, marginTop: 10 }}>OONE</div>
          </div>
        </div>
        {/* tagline line 1 — left-aligned per source */}
        <div style={{ position: 'absolute', left: 0, top: 900, transform: `translateY(${(1 - line1) * 60}px)`, opacity: line1 }}>
          <Headline text="ЕСТЬ С КЕМ." size={120} fill={C.black} x={70} y={0} align="left" />
        </div>
        {/* tagline line 2 — left-aligned per source, slides in at P34 */}
        <div style={{ position: 'absolute', left: 0, top: 1050, transform: `translateX(${(1 - line2) * -900}px)`, opacity: Math.min(1, line2 * 1.6) }}>
          <Headline text="ЕСТЬ О ЧЁМ." size={120} fill={C.black} x={70} y={0} align="left" />
        </div>
        {/* CTA pill — stamps in at P35 */}
        <div
          style={{
            position: 'absolute',
            left: 70,
            top: 1290,
            padding: '34px 80px',
            borderRadius: 80,
            background: C.black,
            transform: `scale(${Math.max(0.001, drop * stampSquash)}) translateY(${(1 - drop) * -500}px)`,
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
        {tickBurst && (
          <>
            <Ticks x={780} y={1240} scale={0.8} />
            <Ticks x={880} y={1400} scale={0.6} />
          </>
        )}
      </div>
    </Stage>
  );
};
