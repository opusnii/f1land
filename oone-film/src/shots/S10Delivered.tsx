/**
 * S10 — Delivered (frames 582–600, panel P32).
 * The man content, phone showing the sent bubble; a reply chip in the bar.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C, FONT_UI } from '../tokens';
import { ease } from '../cinetic';
import { OoneMark, Stage } from '../components/primitives';
import { Man } from '../components/characters';

export const S10: React.FC = () => {
  const f = useCurrentFrame();
  const t = ease.out(Math.min(1, f / 8));
  return (
    <Stage bg={C.ink}>
      <div style={{ position: 'absolute', left: 220, top: 300, transform: `scale(${0.9 + 0.1 * t})` }}>
        <Man mood="content" phone={false} scale={1.1} />
      </div>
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
          transform: `rotate(6deg)`,
          overflow: 'hidden',
        }}
      >
        {/* chat content */}
        <div style={{ position: 'absolute', left: 40, top: 70, width: 190, height: 62, borderRadius: 31, border: `5px solid ${C.white}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ color: C.white, fontFamily: FONT_UI, fontWeight: 600, fontSize: 40 }}>Hi!</span>
        </div>
        <div style={{ position: 'absolute', right: 24, top: 150, opacity: 0.85 }}>
          <OoneMark size={70} color={C.white} holeColor={C.ink} />
        </div>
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
            transform: `scale(${t})`,
          }}
        >
          Hi!
        </div>
      </div>
      {/* bottom bar: O mark + yellow Hi! chip */}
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
        <div style={{ transform: `scale(${t}) rotate(${-180 + 180 * t}deg)` }}>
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
            transform: `scale(${t})`,
          }}
        >
          Hi!
        </div>
      </div>
    </Stage>
  );
};
