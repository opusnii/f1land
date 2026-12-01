/**
 * S10 — Delivered (frames 582–600 global, panel P32, local 0–18).
 *
 * Production pass. Motion design:
 *  - the sent bubble RETURNS along a mirrored arc (globals 583–594) — the
 *    same prop the film launched in S09, now the other side's "Hi!" — and
 *    lands on his phone screen as the delivered chip (contact local 12).
 *  - on contact: the chip pops, the man nods once, the O mark spins into the
 *    persistent bar (delivery confirmation).
 *  - the bar holds static through the cut — S11's yellow end card takes over.
 * All easing is Cinetic mechanics via src/cinetic.ts.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C, FONT_UI } from '../tokens';
import { at, ease, settle, springAt, springs } from '../cinetic';
import { OoneMark, Stage } from '../components/primitives';
import { Man } from '../components/characters';

export const S10: React.FC = () => {
  const f = useCurrentFrame(); // 0..17

  // The returning bubble: mirrored arc from top-right onto the phone screen.
  const fly = ease.out(at(f, 1, 11));
  const x = 640 + (1 - fly) * 420; // 640 → 1060
  const y = 1310 - fly * 1500; // phone chip position → off top
  const scale = 0.75 + 0.25 * fly;
  const chipPop = springAt(f, 30, 12, springs.pop);
  const nod = f >= 12 ? (1 - settle(f, 12, 5)) * 10 : 0; // one nod
  const markSpin = springAt(f, 30, 13, springs.pop);

  return (
    <Stage bg={C.ink}>
      {/* his phone, with the delivered chat */}
      <div
        style={{
          position: 'absolute',
          left: 640,
          top: 1180,
          width: 340,
          height: 560,
          borderRadius: 56,
          background: C.ink,
          border: `10px solid ${C.black}`,
          transform: 'rotate(6deg)',
          overflow: 'hidden',
        }}
      >
        {/* the other side's earlier Hi! (gray outline chip) */}
        <div
          style={{
            position: 'absolute',
            left: 40,
            top: 70,
            width: 190,
            height: 62,
            borderRadius: 31,
            border: `5px solid ${C.white}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ color: C.white, fontFamily: FONT_UI, fontWeight: 600, fontSize: 40 }}>Hi!</span>
        </div>
        <div style={{ position: 'absolute', right: 24, top: 150, opacity: 0.85 }}>
          <OoneMark size={70} color={C.white} holeColor={C.ink} />
        </div>
        {/* delivered chip — the returning bubble lands here */}
        <div
          style={{
            position: 'absolute',
            right: 30,
            bottom: 40,
            padding: '12px 30px',
            borderRadius: 44,
            background: C.yellow,
            fontFamily: FONT_UI,
            fontWeight: 600,
            fontSize: 44,
            color: C.black,
            transform: `scale(${chipPop})`,
          }}
        >
          Hi!
        </div>
      </div>
      {/* the flying bubble, shrinking onto the chip as it lands */}
      {fly < 1 && (
        <div
          style={{
            position: 'absolute',
            left: x,
            top: y,
            transform: `scale(${scale})`,
          }}
        >
          <div
            style={{
              padding: '20px 44px',
              borderRadius: 60,
              background: C.yellow,
              border: `8px solid ${C.black}`,
              fontFamily: FONT_UI,
              fontWeight: 600,
              fontSize: 72,
              color: C.black,
              whiteSpace: 'nowrap',
            }}
          >
            Hi!
          </div>
        </div>
      )}
      {/* the man, content, one nod on delivery */}
      <div style={{ position: 'absolute', left: 220, top: 300 + nod, transform: `rotate(${nod * 0.4}deg)`, transformOrigin: '50% 90%' }}>
        <Man mood="content" phone={false} scale={1.1} />
      </div>
      {/* bottom bar: O mark + yellow Hi! chip (delivery confirmation) */}
      <div
        style={{
          position: 'absolute',
          left: 70,
          top: 1690,
          width: 940,
          height: 150,
          borderRadius: 75,
          background: '#2A2A2A',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 30,
        }}
      >
        <div style={{ transform: `rotate(${-180 + 180 * markSpin}) scale(${markSpin})` }}>
          <OoneMark size={100} color={C.white} holeColor="#2A2A2A" />
        </div>
        <div
          style={{
            marginLeft: 'auto',
            marginRight: 26,
            padding: '14px 40px',
            borderRadius: 50,
            background: C.yellow,
            fontFamily: FONT_UI,
            fontWeight: 600,
            fontSize: 58,
            color: C.black,
            transform: `scale(${chipPop})`,
          }}
        >
          Hi!
        </div>
      </div>
    </Stage>
  );
};
