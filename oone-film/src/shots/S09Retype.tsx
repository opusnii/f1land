/**
 * S09 — Retype & send (frames 492–582, panels P26–P31).
 * P26: calm bookend of P07. P27–P30: macro UI typing "H" → "Hi!", send press
 * with ripple. P31: the yellow "Hi!" bubble flies up-right into black.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C, FONT_UI } from '../tokens';
import { ease } from '../cinetic';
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

const P26: React.FC<{ f: number }> = ({ f }) => (
  <Stage bg={C.ink}>
    <div
      style={{
        position: 'absolute',
        left: 240,
        top: 260,
        width: 620,
        height: 700,
        borderRadius: 320,
        background: C.yellow,
        transform: `scale(${0.85 + 0.15 * ease.out(Math.min(1, f / 12))})`,
      }}
    />
    <Man x={140} y={300} scale={1.15} phone="logo" mood="content" />
    <InputBar y={1640} text="" caret send="gray" />
  </Stage>
);

/** Shared macro-UI scene for P27–P30. */
const MacroUI: React.FC<{ text: string; send: 'gray' | 'yellow'; fingerY: number; pressed?: number }> = ({
  text,
  send,
  fingerY,
  pressed,
}) => (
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

const P27: React.FC<{ f: number }> = ({ f }) => (
  <MacroUI text="H" send="gray" fingerY={1920 - 560 + 60 * ease.out(Math.min(1, f / 8))} />
);

const P28: React.FC<{ f: number }> = ({ f }) => (
  <MacroUI text="Hi!" send="yellow" fingerY={1920 - 480} />
);

const P29: React.FC<{ f: number }> = ({ f }) => {
  const reach = ease.inOut(Math.min(1, f / 12));
  return <MacroUI text="Hi!" send="yellow" fingerY={1920 - 480 - 420 * reach} />;
};

const P30: React.FC<{ f: number }> = ({ f }) => {
  const press = Math.min(1, f / 9);
  return <MacroUI text="Hi!" send="yellow" fingerY={1920 - 900 + 60 * Math.min(1, press)} pressed={press} />;
};

const P31: React.FC<{ f: number }> = ({ f }) => {
  const t = ease.out(Math.min(1, f / 12));
  return (
    <Stage bg={C.black}>
      {/* small gray O mark top */}
      <div style={{ position: 'absolute', left: 60, top: 90, opacity: 0.75 }}>
        <OoneMark size={120} color={C.gray} holeColor={C.black} />
      </div>
      {/* the flying bubble */}
      <div
        style={{
          position: 'absolute',
          left: 140 + 640 * t,
          top: 1350 - 1050 * t,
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
