/**
 * Vector primitives shared by the shots — every element is independently
 * animatable code-drawn SVG/TSX, reconstructed from the storyboard panels.
 * Nothing here is a flattened panel image. All coords are 1080×1920 film space.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C, FONT_DISPLAY, FONT_UI } from '../tokens';

export const INK_STROKE = 10;

/** Full-bleed stage. */
export const Stage: React.FC<{ bg?: string; children: React.ReactNode }> = ({ bg = C.ink, children }) => (
  <div style={{ background: bg, width: 1080, height: 1920, position: 'absolute', overflow: 'hidden' }}>
    {children}
  </div>
);

/** Blinking text cursor. */
export const Caret: React.FC<{ x: number; y: number; h: number; w?: number; color?: string }> = ({
  x,
  y,
  h,
  w = 10,
  color = C.yellow,
}) => {
  const f = useCurrentFrame();
  const on = f % 50 < 28;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        background: color,
        opacity: on ? 1 : 0.25,
        borderRadius: 4,
      }}
    />
  );
};

/** Ultra-bold condensed-feel display type. LOCKED voice: uppercase, tight period. */
export const Headline: React.FC<{
  text: string;
  size?: number;
  fill?: string;
  x?: number;
  y?: number;
  align?: 'left' | 'center';
  lineHeight?: number;
  rotate?: number;
}> = ({ text, size = 200, fill = C.black, x = 0, y = 0, align = 'left', lineHeight = 1.02, rotate = 0 }) => (
  <div
    style={{
      position: 'absolute',
      left: align === 'center' ? x : x,
      top: y,
      width: align === 'center' ? 1080 : 'auto',
      textAlign: align,
      fontFamily: FONT_DISPLAY,
      fontWeight: 900,
      fontSize: size,
      lineHeight,
      letterSpacing: '-0.015em',
      color: fill,
      textTransform: 'uppercase',
      whiteSpace: 'pre',
      transform: rotate ? `rotate(${rotate}deg)` : undefined,
    }}
  >
    {text}
  </div>
);

/** OONE mark: black donut "O" with the swoosh tail flowing off the top-left. */
export const OoneMark: React.FC<{ size: number; color?: string; holeColor?: string; tail?: boolean; style?: React.CSSProperties }> = ({
  size,
  color = C.black,
  holeColor = C.yellow,
  tail = true,
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
    {tail && (
      <path
        d="M 30 30 Q 8 22 14 4 Q 30 12 40 18 Z"
        fill={color}
        stroke="none"
      />
    )}
    <circle cx="54" cy="54" r="36" fill={color} />
    <circle cx="54" cy="54" r="15" fill={holeColor} />
  </svg>
);

/** Paper-plane send glyph inside a circle button. */
export const SendButton: React.FC<{
  size: number;
  active: boolean;
  ripple?: number; // 0..1 progress of press ripple, undefined = none
  x?: number;
  y?: number;
}> = ({ size, active, ripple, x = 0, y = 0 }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: size, height: size }}>
    {ripple !== undefined && ripple > 0 && ripple < 1 && (
      <>
        <div
          style={{
            position: 'absolute',
            left: -size * 0.5 * ripple,
            top: -size * 0.5 * ripple,
            width: size * (1 + ripple),
            height: size * (1 + ripple),
            borderRadius: '50%',
            border: `${Math.max(2, 14 * (1 - ripple))}px solid ${C.yellow}`,
            opacity: 1 - ripple,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: -size * 0.85 * ripple,
            top: -size * 0.85 * ripple,
            width: size * (1 + 1.7 * ripple),
            height: size * (1 + 1.7 * ripple),
            borderRadius: '50%',
            border: `${Math.max(1, 8 * (1 - ripple))}px solid ${C.yellow}`,
            opacity: 0.7 * (1 - ripple),
          }}
        />
      </>
    )}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: '50%',
        background: active ? C.yellow : '#3E3E3E',
        border: `${INK_STROKE / 2}px solid ${C.black}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24">
        <path d="M2 21 L23 12 L2 3 L2 10 L17 12 L2 14 Z" fill={active ? C.black : '#C9C9C9'} />
      </svg>
    </div>
  </div>
);

/** The dark rounded input bar pinned at the bottom of many panels. */
export const InputBar: React.FC<{
  y: number;
  text?: string;
  caret?: boolean;
  send?: 'gray' | 'yellow';
  pressed?: number;
  x?: number;
  width?: number;
  textSize?: number;
}> = ({ y, text = '', caret = true, send = 'gray', pressed, x = 60, width = 960, textSize = 64 }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width,
      height: 150,
      background: C.ink,
      border: '6px solid #4A4A4A',
      borderRadius: 75,
      display: 'flex',
      alignItems: 'center',
      paddingLeft: 48,
      boxSizing: 'border-box',
    }}
  >
    <span
      style={{
        fontFamily: FONT_UI,
        fontWeight: 600,
        fontSize: textSize,
        color: C.white,
        letterSpacing: '0.01em',
      }}
    >
      {text}
    </span>
    {caret && (
      <div
        style={{
          width: 10,
          height: 72,
          marginLeft: 10,
          background: C.yellow,
          borderRadius: 4,
          opacity: useCaretOn() ? 1 : 0.25,
        }}
      />
    )}
    <div style={{ position: 'absolute', right: 18, top: 15 }}>
      <SendButton size={106} active={send === 'yellow'} ripple={pressed} />
    </div>
  </div>
);

const useCaretOn = () => (useCurrentFrame() % 50) < 28;

/** Top-down car, nose pointing up at rotation 0. */
export const CarTop: React.FC<{
  x: number;
  y: number;
  angle?: number;
  scale?: number;
  color?: 'white' | 'dark';
}> = ({ x, y, angle = 0, scale = 1, color = 'white' }) => {
  const body = color === 'white' ? C.white : '#2E2E2E';
  const glass = color === 'white' ? '#B9B9B9' : '#1A1A1A';
  return (
    <svg
      width={220 * scale}
      height={400 * scale}
      viewBox="0 0 110 200"
      style={{ position: 'absolute', left: x, top: y, transform: `rotate(${angle}deg)`, transformOrigin: 'center' }}
    >
      <rect x="10" y="6" width="90" height="188" rx="42" fill={body} stroke={C.black} strokeWidth="6" />
      {/* windshield + rear window */}
      <path d="M22 62 Q55 44 88 62 L84 96 Q55 82 26 96 Z" fill={glass} stroke={C.black} strokeWidth="5" />
      <path d="M26 158 Q55 172 84 158 L86 140 Q55 152 24 140 Z" fill={glass} stroke={C.black} strokeWidth="5" />
      {/* side mirrors */}
      <rect x="2" y="66" width="10" height="18" rx="4" fill={body} stroke={C.black} strokeWidth="4" />
      <rect x="98" y="66" width="10" height="18" rx="4" fill={body} stroke={C.black} strokeWidth="4" />
    </svg>
  );
};

/** Yellow U-shaped parking bracket. */
export const ParkingBracket: React.FC<{ x: number; y: number; w: number; h: number; rot?: number }> = ({
  x,
  y,
  w,
  h,
  rot = 0,
}) => (
  <svg
    width={w + 60}
    height={h + 60}
    viewBox={`0 0 ${w + 60} ${h + 60}`}
    style={{
      position: 'absolute',
      left: x - 30,
      top: y - 30,
      transform: `rotate(${rot}deg)`,
      transformOrigin: 'center',
    }}
  >
    <path
      d={`M 30 10 L 30 ${h + 20} L ${w + 30} ${h + 20} L ${w + 30} 10`}
      fill="none"
      stroke={C.yellow}
      strokeWidth="26"
      strokeLinecap="square"
    />
  </svg>
);

/** White paper sheet with "Hi!" header and text lines. */
export const PaperSheet: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  hi?: boolean;
  lines?: number;
}> = ({ x, y, w, h, rot = 0, hi = false, lines = 0 }) => (
  <svg
    width={w}
    height={h}
    viewBox={`0 0 ${w} ${h}`}
    style={{ position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)` }}
  >
    <rect x="4" y="4" width={w - 8} height={h - 8} rx="8" fill={C.white} stroke={C.black} strokeWidth="7" />
    {hi && (
      <text x={w / 2} y={h * 0.34} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={900} fontSize={Math.min(w, h) * 0.34} fill={C.black}>
        Hi!
      </text>
    )}
    {Array.from({ length: lines }).map((_, i) => (
      <line
        key={i}
        x1={w * 0.16}
        x2={w * 0.84}
        y1={h * (0.52 + (0.42 * i) / Math.max(1, lines)) }
        y2={h * (0.52 + (0.42 * i) / Math.max(1, lines))}
        stroke={C.black}
        strokeWidth={Math.max(4, h * 0.016)}
        strokeLinecap="round"
      />
    ))}
  </svg>
);

/** Long paper ribbon along a path (the flood monofilament of S06–S08). */
export const Ribbon: React.FC<{
  d: string;
  width?: number;
  height?: number;
  lines?: number;
  strokeW?: number;
}> = ({ d, width = 1080, height = 1920, lines = 14, strokeW = 60 }) => (
  <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
    <path d={d} fill="none" stroke={C.white} strokeWidth={strokeW} strokeLinecap="round" />
    {Array.from({ length: lines }).map((_, i) => {
      const p = (i + 0.5) / lines;
      const pt = pointAlong(d, p);
      return pt ? (
        <line
          key={i}
          x1={pt.x - 18}
          x2={pt.x + 18}
          y1={pt.y}
          y2={pt.y}
          stroke={C.gray}
          strokeWidth={6}
          strokeLinecap="round"
          transform={pt.a ? `rotate(${pt.a} ${pt.x} ${pt.y})` : undefined}
        />
      ) : null;
    })}
  </svg>
);

/** Sample a point (and tangent angle) along an SVG path via a hidden measurement path. */
function pointAlong(d: string, t: number): { x: number; y: number; a: number } | null {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  try {
    const L = path.getTotalLength();
    const p = path.getPointAtLength(L * t);
    const p2 = path.getPointAtLength(Math.min(L, L * t + 2));
    return { x: p.x, y: p.y, a: (Math.atan2(p2.y - p.y, p2.x - p.x) * 180) / Math.PI };
  } catch {
    return null;
  }
}

/** Black rubber stamp pressing down. */
export const Stamp: React.FC<{ x: number; y: number; scale?: number; press?: number }> = ({
  x,
  y,
  scale = 1,
  press = 0,
}) => (
  <svg
    width={420 * scale}
    height={420 * scale}
    viewBox="0 0 420 420"
    style={{
      position: 'absolute',
      left: x,
      top: y + 60 * press,
      transform: `scale(${scale})`,
      transformOrigin: 'top left',
    }}
  >
    {/* handle */}
    <rect x="180" y="10" width="60" height="90" rx="18" fill={C.black} />
    <rect x="150" y="90" width="120" height="60" rx="16" fill={C.ink} stroke={C.black} strokeWidth="8" />
    {/* body */}
    <path d="M90 150 L330 150 L350 300 L70 300 Z" fill={C.ink} stroke={C.black} strokeWidth="10" />
    {/* face */}
    <rect x="70" y="300" width="280" height="60" rx="12" fill={C.black} />
  </svg>
);

/** Dark keyboard cluster with optional X (clear) key. */
export const Keyboard: React.FC<{ x: number; y: number; keyW?: number; showX?: boolean }> = ({
  x,
  y,
  keyW = 190,
  showX = false,
}) => {
  const rows = [
    ['Q', 'W', 'E', 'R', 'T'],
    ['A', 'S', 'D', 'F', 'G'],
  ];
  return (
    <div style={{ position: 'absolute', left: x, top: y }}>
      {rows.map((row, ri) => (
        <div key={ri} style={{ display: 'flex', gap: 18, marginBottom: 18, justifyContent: 'center' }}>
          {row.map((k, ki) => (
            <div
              key={k}
              style={{
                width: keyW,
                height: keyW,
                borderRadius: 28,
                background: C.keyboardKey,
                border: '5px solid #2A2A2A',
                color: '#D0D0D0',
                fontFamily: FONT_UI,
                fontWeight: 600,
                fontSize: keyW * 0.4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: showX && ri === 0 && ki === 0 ? 1 : 1,
              }}
            >
              {k}
            </div>
          ))}
        </div>
      ))}
      {showX && (
        <div
          style={{
            position: 'absolute',
            right: -30,
            top: -170,
            width: 150,
            height: 150,
            borderRadius: 34,
            background: C.white,
            border: `8px solid ${C.black}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONT_UI,
            fontWeight: 600,
            fontSize: 84,
            color: C.black,
          }}
        >
          ⌫
        </div>
      )}
    </div>
  );
};

/** Small exclamation ticks used by the panels around emphasis objects. */
export const Ticks: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <svg width={120 * scale} height={120 * scale} viewBox="0 0 120 120" style={{ position: 'absolute', left: x, top: y }}>
    <line x1="20" y1="90" x2="50" y2="60" stroke={C.black} strokeWidth="12" strokeLinecap="round" />
    <line x1="60" y1="100" x2="66" y2="58" stroke={C.black} strokeWidth="12" strokeLinecap="round" />
  </svg>
);
