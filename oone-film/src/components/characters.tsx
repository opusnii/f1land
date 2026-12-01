/**
 * Character art — layered vector illustration in the storyboard's linework
 * (bold black outline, flat white fill, black ink hair). Each part is a
 * separate element so shots can animate arms, heads and expressions.
 * Sketch-fidelity pass: simplified features, exact palette and composition.
 */
import React from 'react';
import { C, FONT_UI } from '../tokens';

const STROKE = 9;

export type Mood = 'content' | 'doubt' | 'annoyed' | 'calm';

/**
 * The curly-haired man. Head centered near the top of the group box.
 * Rendered in a 700×900 box; position/scale from props.
 */
export const Man: React.FC<{
  mood?: Mood;
  phone?: 'logo' | 'chat' | false;
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  armUp?: number; // 0..1 raised-arm amount (paper world)
}> = ({ mood = 'content', phone = false, x = 0, y = 0, scale = 1, flip = false, armUp = 0 }) => (
  <svg
    width={700 * scale}
    height={900 * scale}
    viewBox="0 0 700 900"
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: flip ? 'scaleX(-1)' : undefined,
    }}
  >
    {/* jacket / shoulders */}
    <path
      d="M110 900 L110 760 Q120 640 250 610 L450 610 Q580 640 590 760 L590 900 Z"
      fill={C.ink}
      stroke={C.black}
      strokeWidth={STROKE}
    />
    {/* white tee */}
    <path d="M290 615 L410 615 L390 760 L310 760 Z" fill={C.white} stroke={C.black} strokeWidth={STROKE} />
    {/* neck */}
    <rect x="310" y="540" width="80" height="90" fill={C.white} stroke={C.black} strokeWidth={STROKE} />
    {/* face */}
    <ellipse cx="350" cy="420" rx="150" ry="165" fill={C.white} stroke={C.black} strokeWidth={STROKE} />
    {/* ears */}
    <circle cx="205" cy="430" r="26" fill={C.white} stroke={C.black} strokeWidth={STROKE} />
    <circle cx="495" cy="430" r="26" fill={C.white} stroke={C.black} strokeWidth={STROKE} />
    {/* curls */}
    <g fill={C.black}>
      <circle cx="230" cy="290" r="62" />
      <circle cx="320" cy="250" r="70" />
      <circle cx="420" cy="260" r="64" />
      <circle cx="490" cy="310" r="52" />
      <circle cx="210" cy="370" r="40" />
      <circle cx="495" cy="375" r="38" />
      <circle cx="350" cy="235" r="55" />
      {/* fringe over the forehead */}
      <path d="M205 360 Q260 300 350 310 Q450 300 495 365 Q470 320 350 325 Q240 320 205 360 Z" />
    </g>
    {/* brows */}
    {mood === 'annoyed' ? (
      <>
        <line x1="255" y1="400" x2="320" y2="418" stroke={C.black} strokeWidth="16" strokeLinecap="round" />
        <line x1="445" y1="400" x2="380" y2="418" stroke={C.black} strokeWidth="16" strokeLinecap="round" />
      </>
    ) : mood === 'doubt' ? (
      <>
        <line x1="255" y1="405" x2="320" y2="398" stroke={C.black} strokeWidth="14" strokeLinecap="round" />
        <line x1="445" y1="405" x2="380" y2="398" stroke={C.black} strokeWidth="14" strokeLinecap="round" />
      </>
    ) : (
      <>
        <line x1="260" y1="405" x2="318" y2="402" stroke={C.black} strokeWidth="14" strokeLinecap="round" />
        <line x1="440" y1="405" x2="382" y2="402" stroke={C.black} strokeWidth="14" strokeLinecap="round" />
      </>
    )}
    {/* eyes */}
    {mood === 'doubt' ? (
      <>
        <circle cx="292" cy="445" r="17" fill={C.black} />
        <circle cx="408" cy="445" r="17" fill={C.black} />
        <path d="M270 428 Q292 415 314 428" fill="none" stroke={C.black} strokeWidth="8" />
        <path d="M386 428 Q408 415 430 428" fill="none" stroke={C.black} strokeWidth="8" />
      </>
    ) : (
      <>
        <path d="M270 448 Q292 462 314 448" fill="none" stroke={C.black} strokeWidth="11" strokeLinecap="round" />
        <path d="M386 448 Q408 462 430 448" fill="none" stroke={C.black} strokeWidth="11" strokeLinecap="round" />
      </>
    )}
    {/* nose */}
    <path d="M350 455 Q360 490 345 505" fill="none" stroke={C.black} strokeWidth="10" strokeLinecap="round" />
    {/* mouth */}
    {mood === 'annoyed' ? (
      <path d="M310 560 Q350 540 390 560" fill="none" stroke={C.black} strokeWidth="12" strokeLinecap="round" />
    ) : mood === 'doubt' ? (
      <line x1="315" y1="555" x2="385" y2="555" stroke={C.black} strokeWidth="12" strokeLinecap="round" />
    ) : (
      <path d="M305 548 Q350 585 395 548" fill="none" stroke={C.black} strokeWidth="12" strokeLinecap="round" />
    )}
    {/* stubble (faint) */}
    <g fill="#5A5A5A" opacity={0.5}>
      {Array.from({ length: 14 }).map((_, i) => (
        <circle key={i} cx={270 + (i % 7) * 27} cy={585 + Math.floor(i / 7) * 22} r="5" />
      ))}
    </g>
    {/* phone arm */}
    {phone && (
      <g transform="rotate(12 560 700)">
        <path d="M560 900 Q590 780 520 700" fill="none" stroke={C.ink} strokeWidth="70" strokeLinecap="round" />
        <circle cx="515" cy="690" r="46" fill={C.white} stroke={C.black} strokeWidth={STROKE} />
        <rect x="470" y="470" width="180" height="330" rx="30" fill={C.black} stroke={C.black} strokeWidth="6" />
        {phone === 'logo' ? (
          <g transform="translate(505 580)">
            <circle cx="55" cy="55" r="38" fill={C.yellow} />
            <circle cx="55" cy="55" r="15" fill={C.black} />
            <path d="M35 22 Q18 16 22 2 Q36 8 44 14 Z" fill={C.yellow} />
          </g>
        ) : (
          <g>
            {/* chat thread on the phone screen */}
            <rect x="490" y="500" width="140" height="70" rx="20" fill="#2A2A2A" />
            <rect x="490" y="590" width="110" height="60" rx="20" fill={C.yellow} />
            <text x="545" y="632" textAnchor="middle" fontFamily={FONT_UI} fontWeight={600} fontSize="38" fill={C.black}>
              Hi!
            </text>
          </g>
        )}
      </g>
    )}
    {/* raised arm (paper world) */}
    {armUp > 0 && (
      <g style={{ opacity: 1 }}>
        <path
          d={`M180 640 Q120 ${640 - 200 * armUp} ${60} ${640 - 320 * armUp}`}
          fill="none"
          stroke={C.ink}
          strokeWidth="62"
          strokeLinecap="round"
        />
        <circle cx="60" cy={640 - 320 * armUp} r="42" fill={C.white} stroke={C.black} strokeWidth={STROKE} />
      </g>
    )}
  </svg>
);

/** Generic office worker (flat hair). */
export const Worker: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  mood?: Mood;
  flip?: boolean;
  armUp?: number;
}> = ({ x = 0, y = 0, scale = 1, mood = 'content', flip = false, armUp = 0 }) => (
  <svg
    width={700 * scale}
    height={900 * scale}
    viewBox="0 0 700 900"
    style={{ position: 'absolute', left: x, top: y, transform: flip ? 'scaleX(-1)' : undefined }}
  >
    <path
      d="M110 900 L110 760 Q120 640 250 610 L450 610 Q580 640 590 760 L590 900 Z"
      fill={C.ink}
      stroke={C.black}
      strokeWidth={STROKE}
    />
    <rect x="310" y="540" width="80" height="90" fill={C.white} stroke={C.black} strokeWidth={STROKE} />
    <ellipse cx="350" cy="420" rx="150" ry="165" fill={C.white} stroke={C.black} strokeWidth={STROKE} />
    <g fill={C.black}>
      <path d="M200 380 Q200 240 350 240 Q500 240 500 380 Q470 300 350 300 Q230 300 200 380 Z" />
    </g>
    <line x1="262" y1="405" x2="318" y2="402" stroke={C.black} strokeWidth="14" strokeLinecap="round" />
    <line x1="438" y1="405" x2="382" y2="402" stroke={C.black} strokeWidth="14" strokeLinecap="round" />
    <path d="M270 448 Q292 462 314 448" fill="none" stroke={C.black} strokeWidth="11" strokeLinecap="round" />
    <path d="M386 448 Q408 462 430 448" fill="none" stroke={C.black} strokeWidth="11" strokeLinecap="round" />
    <path d="M350 455 Q360 490 345 505" fill="none" stroke={C.black} strokeWidth="10" strokeLinecap="round" />
    {mood === 'annoyed' ? (
      <path d="M310 560 Q350 540 390 560" fill="none" stroke={C.black} strokeWidth="12" strokeLinecap="round" />
    ) : (
      <path d="M305 548 Q350 585 395 548" fill="none" stroke={C.black} strokeWidth="12" strokeLinecap="round" />
    )}
    {armUp > 0 && (
      <g>
        <path
          d={`M180 640 Q120 ${640 - 200 * armUp} ${60} ${640 - 320 * armUp}`}
          fill="none"
          stroke={C.ink}
          strokeWidth="62"
          strokeLinecap="round"
        />
        <circle cx="60" cy={640 - 320 * armUp} r="42" fill={C.white} stroke={C.black} strokeWidth={STROKE} />
      </g>
    )}
  </svg>
);

/** The woman's circular avatar with yellow ring (P08). */
export const WomanAvatar: React.FC<{ x: number; y: number; size: number }> = ({ x, y, size }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: size, height: size }}>
    <svg width={size} height={size} viewBox="0 0 200 200">
      <circle cx="100" cy="100" r="96" fill="none" stroke={C.yellow} strokeWidth="14" />
      <circle cx="100" cy="100" r="80" fill={C.white} stroke={C.black} strokeWidth="6" />
      <clipPath id="av-clip">
        <circle cx="100" cy="100" r="78" />
      </clipPath>
      <g clipPath="url(#av-clip)">
        {/* long dark hair */}
        <path d="M40 110 Q35 30 100 28 Q165 30 160 110 L160 200 L40 200 Z" fill={C.black} />
        {/* face */}
        <ellipse cx="100" cy="105" rx="46" ry="52" fill={C.white} stroke={C.black} strokeWidth="5" />
        <path d="M62 92 Q80 82 96 90" fill="none" stroke={C.black} strokeWidth="6" strokeLinecap="round" />
        <path d="M104 90 Q120 82 138 92" fill="none" stroke={C.black} strokeWidth="6" strokeLinecap="round" />
        <path d="M80 112 Q84 116 88 112" fill="none" stroke={C.black} strokeWidth="5" strokeLinecap="round" />
        <path d="M112 112 Q116 116 120 112" fill="none" stroke={C.black} strokeWidth="5" strokeLinecap="round" />
        <path d="M88 138 Q100 146 112 138" fill="none" stroke={C.black} strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  </div>
);

/** Pointing hand with extended index finger, white with black outline. */
export const Finger: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  from?: 'bottom' | 'right';
}> = ({ x, y, scale = 1, rot = 0, from = 'bottom' }) => (
  <svg
    width={420 * scale}
    height={560 * scale}
    viewBox="0 0 420 560"
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `rotate(${rot}deg)`,
      transformOrigin: from === 'bottom' ? 'center bottom' : 'center right',
    }}
  >
    <path
      d="M180 560 L180 300 Q180 260 210 260 L225 260 L225 120 Q225 92 250 92 Q275 92 275 120 L275 260 L300 265 Q340 275 345 330 L350 480 L340 560 Z"
      fill={C.white}
      stroke={C.black}
      strokeWidth={STROKE}
      strokeLinejoin="round"
    />
    <path d="M225 160 L225 240" stroke={C.black} strokeWidth="6" strokeLinecap="round" />
  </svg>
);
