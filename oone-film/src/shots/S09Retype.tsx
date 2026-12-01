/**
 * S09 — Retype & send (frames 492–582 global; local P26 0–18, P27 18–28,
 * P28 28–42, P29 42–57, P30 57–72, P31 72–90).
 *
 * Production pass. Motion design:
 *  - P26: the input bar is ALREADY in place at frame 0 — the one asset that
 *    survived the blackout of S08 (continuity anchor); the calm world blooms
 *    in around it (halo settles, man rises, breathes).
 *  - P27: he types for real — "H" pops at local 20 (global 512) with the
 *    finger rising under the field.
 *  - P28: "i" (global 522) and "!" (525) complete the word; the send button
 *    flips gray→yellow with a pop (527) — activation is instant on completion.
 *  - P29: the finger reaches; P30: contact at global 552 — key squash, ripple
 *    rings.
 *  - P31: the yellow "Hi!" bubble launches up-right (global 566) with a short
 *    ghost trail (the storyboard's OPEN trail question, answered with a
 *    restrained two-echo streak), the empty bar holds below.
 * All easing is Cinetic mechanics via src/cinetic.ts.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C, FONT_UI } from '../tokens';
import { at, ease, settle, springAt, springs } from '../cinetic';
import { InputBar, Keyboard, OoneMark, Stage } from '../components/primitives';
import { Finger, Man } from '../components/characters';

export const S09: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 18) return <P26 f={f} />;
  if (f < 28) return <P27 f={f - 18} />;
  if (f < 42) return <P28 f={f - 28} />;
  if (f < 57) return <P29 f={f - 42} />;
  if (f < 72) return <P30 f={f - 57} />;
  return <P31 f={f - 72} />;
};

const P26: React.FC<{ f: number }> = ({ f }) => {
  const bloom = settle(f, 1, 8); // the calm world blooms in around the bar
  const breathe = Math.sin(f / 7) * 4;
  return (
    <Stage bg={C.ink}>
      {/* the bar survived the blackout — present from frame 0, no entrance */}
      <InputBar y={1640} text="" caret send="gray" />
      <div
        style={{
          position: 'absolute',
          left: 240,
          top: 260,
          width: 620,
          height: 700,
          borderRadius: 320,
          background: C.yellow,
          transform: `scale(${0.85 + 0.15 * bloom})`,
          opacity: bloom,
        }}
      />
      <div style={{ position: 'absolute', left: 140, top: 300 + (1 - bloom) * 120 + breathe, opacity: 0.3 + 0.7 * bloom }}>
        <Man x={0} y={0} scale={1.15} phone="logo" mood="content" />
      </div>
    </Stage>
  );
};

/** Shared macro-UI scene for P27–P30. */
const MacroUI: React.FC<{
  text: string;
  send: 'gray' | 'yellow';
  fingerY: number;
  pressed?: number;
  sendScale?: number;
}> = ({ text, send, fingerY, pressed, sendScale = 1 }) => (
  <Stage bg={C.ink}>
    {/* yellow rounded shape at top */}
    <div style={{ position: 'absolute', left: -180, top: -320, width: 1440, height: 640, borderRadius: 320, background: C.yellow }} />
    {/* the large input field */}
    <div
      style={{
        position: 'absolute',
        left: 90,
        top: 560,
        width: 900,
        height: 210,
        borderRadius: 105,
        background: C.ink,
        border: `8px solid #4A4A4A`,
        display: 'flex',
        alignItems: 'center',
        paddingLeft: 56,
        boxSizing: 'border-box',
      }}
    >
      <span style={{ fontFamily: FONT_UI, fontWeight: 600, fontSize: 110, color: C.white }}>{text}</span>
      <div style={{ width: 12, height: 100, marginLeft: 12, background: C.yellow, borderRadius: 6 }} />
      <div style={{ position: 'absolute', right: 26, top: 27 }}>
        <div
          style={{
            width: 150,
            height: 150,
            borderRadius: 75,
            background: send === 'yellow' ? C.yellow : '#3E3E3E',
            border: `7px solid ${C.black}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${sendScale})`,
          }}
        >
          <svg width={80} height={80} viewBox="0 0 24 24">
            <path d="M2 21 L23 12 L2 3 L2 10 L17 12 L2 14 Z" fill={send === 'yellow' ? C.black : '#C9C9C9'} />
          </svg>
        </div>
        {pressed !== undefined && pressed > 0 && pressed < 1 && (
          <>
            <div
              style={{
                position: 'absolute',
                left: 75 * (1 - pressed),
                top: 75 * (1 - pressed),
                width: 150 + 300 * pressed,
                height: 150 + 300 * pressed,
                borderRadius: '50%',
                border: `${Math.max(2, 16 * (1 - pressed))}px solid ${C.yellow}`,
                opacity: 1 - pressed,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 120 * (1 - pressed),
                top: 120 * (1 - pressed),
                width: 150 + 480 * pressed,
                height: 150 + 480 * pressed,
                borderRadius: '50%',
                border: `${Math.max(1, 9 * (1 - pressed))}px solid ${C.yellow}`,
                opacity: 0.7 * (1 - pressed),
              }}
            />
          </>
        )}
      </div>
    </div>
    {/* keyboard */}
    <div style={{ position: 'absolute', left: 0, top: 980 }}>
      <Keyboard x={90} y={0} keyW={175} />
    </div>
    <Finger x={430} y={fingerY} scale={1.5} rot={6} />
  </Stage>
);

const P27: React.FC<{ f: number }> = ({ f }) => {
  const rise = at(f, 0, 8, ease.out);
  return (
    <MacroUI text={f >= 2 ? 'H' : ''} send="gray" fingerY={1920 - 560 + 60 * rise} />
  );
};

const P28: React.FC<{ f: number }> = ({ f }) => {
  // "i" completes at global 522, "!" at 525; the send pops yellow at 527
  // (the pop scales the button, never the whole scene).
  const text = f >= 5 ? 'Hi!' : f >= 2 ? 'Hi' : 'H';
  const sendActive = f >= 7;
  const sendPop = sendActive ? springAt(f, 30, 7, springs.pop) : 1;
  return <MacroUI text={text} send={sendActive ? 'yellow' : 'gray'} fingerY={1920 - 480} sendScale={sendPop} />;
};

const P29: React.FC<{ f: number }> = ({ f }) => {
  const reach = ease.inOut(at(f, 2, 12)); // the anticipation reach
  return <MacroUI text="Hi!" send="yellow" fingerY={1920 - 480 - 420 * reach} />;
};

const P30: React.FC<{ f: number }> = ({ f }) => {
  // Contact at local 3 = global 552.
  const press = Math.min(1, Math.max(0, (f - 0) / 9));
  const contact = at(f, 3, 9, ease.out);
  return <MacroUI text="Hi!" send="yellow" fingerY={1920 - 900 + 60 * Math.min(1, contact)} pressed={press} />;
};

const P31: React.FC<{ f: number }> = ({ f }) => {
  const t = at(f, 2, 12, ease.out); // launch at global 566
  const bx = 140 + 640 * t;
  const by = 1350 - 1050 * t;
  const trail = [0.45, 0.22]; // two ghost echoes behind the bubble
  return (
    <Stage bg={C.black}>
      {/* small gray O mark top */}
      <div style={{ position: 'absolute', left: 60, top: 90, opacity: 0.75 }}>
        <OoneMark size={120} color={C.gray} holeColor={C.black} />
      </div>
      {/* ghost trail */}
      {trail.map((k, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: 140 + 640 * Math.max(0, t - k),
            top: 1350 - 1050 * Math.max(0, t - k),
            transform: `rotate(${8 * t}deg) scale(${(0.6 + 0.55 * t) * 0.85})`,
            opacity: t > k ? 0.25 - i * 0.08 : 0,
          }}
        >
          <div
            style={{
              padding: '26px 54px',
              borderRadius: 70,
              background: C.yellow,
              border: `9px solid ${C.black}`,
              fontFamily: FONT_UI,
              fontWeight: 600,
              fontSize: 84,
              color: C.black,
            }}
          >
            Hi!
          </div>
        </div>
      ))}
      {/* the flying bubble */}
      <div
        style={{
          position: 'absolute',
          left: bx,
          top: by,
          transform: `rotate(${8 * t}deg) scale(${0.6 + 0.55 * t})`,
        }}
      >
        <div
          style={{
            padding: '26px 54px',
            borderRadius: 70,
            background: C.yellow,
            border: `9px solid ${C.black}`,
            fontFamily: FONT_UI,
            fontWeight: 600,
            fontSize: 84,
            color: C.black,
          }}
        >
          Hi!
        </div>
      </div>
      <InputBar y={1640} text="" caret send="gray" />
    </Stage>
  );
};
