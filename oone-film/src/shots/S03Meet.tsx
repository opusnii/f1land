/**
 * S03 — Meet the man (frames 90–126 global; local P07 0–18, P08 18–36).
 *
 * Production pass. Motion design:
 *  - P07: the input bar — the film's persistent asset — slides up into place
 *    (it stays at this y through S04), the yellow halo pops on a spring, the
 *    man rises on a settle with the phone tilting up to camera, then idles.
 *  - T-P07→P08: the camera pushes INTO the phone (last 4 frames, ease.in);
 *    the map world opens as if emerging from the phone screen (P08 starts
 *    slightly small and grows on ease.expoOut).
 *  - P08: the avatar's yellow ring draws itself, the chat badge pops, the
 *    notification dot pulses, the finger rises and TAPS the badge — contact
 *    wiggle + an expanding yellow tap-ring (designed exit into S04).
 * All easing is Cinetic mechanics via src/cinetic.ts.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C } from '../tokens';
import { at, clamp, ease, mix, settle, springAt, springs } from '../cinetic';
import { InputBar, Stage } from '../components/primitives';
import { Finger, Man, WomanAvatar } from '../components/characters';

export const S03: React.FC = () => {
  const f = useCurrentFrame();
  return f < 18 ? <P07 f={f} /> : <P08 f={f - 18} />;
};

const P07: React.FC<{ f: number }> = ({ f }) => {
  const rise = settle(f, 0, 7); // the man rises into place
  const halo = springAt(f, 30, 2, springs.pop); // the halo pops
  const barIn = at(f, 0, 8, ease.out); // persistent bar slides up
  const breathe = Math.sin(f / 7) * 4; // idle life
  // Exit: push INTO the phone across the last 4 frames (accelerating).
  const zoom = 1 + ease.in(clamp((f - 14) / 4, 0, 1)) * 0.55;

  return (
    <Stage bg={C.ink}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '620px 700px' }}>
        {/* yellow halo behind the head */}
        <div
          style={{
            position: 'absolute',
            left: 240,
            top: 260,
            width: 620,
            height: 700,
            borderRadius: 320,
            background: C.yellow,
            transform: `scale(${halo})`,
            transformOrigin: '50% 40%',
          }}
        />
        <div style={{ position: 'absolute', left: 140, top: 300 + (1 - rise) * 120 + breathe }}>
          <Man x={0} y={0} scale={1.15} phone="logo" mood="content" />
        </div>
        <div style={{ position: 'absolute', left: 60, top: 1640 + (1 - barIn) * 400, opacity: barIn }}>
          <InputBar y={0} text="" caret send="gray" />
        </div>
      </div>
    </Stage>
  );
};

const P08: React.FC<{ f: number }> = ({ f }) => {
  const bloom = at(f, 0, 10, ease.expoOut); // map emerges from the phone
  const ringDraw = at(f, 1, 9, ease.inOut); // the yellow ring draws itself
  const badgePop = springAt(f, 30, 6, springs.pop);
  const dotPulse = 0.8 + 0.2 * Math.sin(Math.max(0, f - 6) / 3);
  const reach = at(f, 4, 10, ease.inOut); // the finger rises to the badge
  const tap = f >= 14; // contact
  const wiggle = tap ? Math.sin((f - 14) * 2.4) * (1 - settle(f, 14, 4)) * 5 : 0;
  const ripple = tap ? at(f, 14, 6, ease.out) : 0;
  const zoom = 0.92 + 0.08 * bloom;

  return (
    <Stage bg={C.ink}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 45%' }}>
        {/* map street network */}
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
          <g stroke="#3D3D3D" strokeWidth="26" fill="none">
            <path d="M-40 400 Q300 340 560 520 T1120 640" />
            <path d="M-40 900 Q360 830 640 1000 T1120 1120" />
            <path d="M-40 1420 Q420 1330 700 1520 T1120 1600" />
            <path d="M240 -40 Q300 500 180 1000 T320 1960" />
            <path d="M760 -40 Q700 560 860 1060 T780 1960" />
          </g>
          <g stroke="#2E2E2E" strokeWidth="12" fill="none">
            <path d="M-40 200 L1120 260" />
            <path d="M-40 660 L1120 760" />
            <path d="M-40 1180 L1120 1260" />
            <path d="M520 -40 L480 1960" />
          </g>
        </svg>
        {/* avatar in yellow ring — the ring draws on */}
        <div style={{ position: 'absolute', left: 150, top: 330, transform: `scale(${0.7 + 0.3 * bloom})` }}>
          <div style={{ position: 'relative' }}>
            <svg width={460} height={460} viewBox="0 0 460 460" style={{ position: 'absolute', left: 0, top: 0 }}>
              <circle
                cx="230"
                cy="230"
                r="212"
                fill="none"
                stroke={C.yellow}
                strokeWidth="32"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={1 - ringDraw}
                transform="rotate(-90 230 230)"
              />
            </svg>
            <WomanAvatar x={0} y={0} size={460} />
          </div>
        </div>
        {/* chat badge */}
        <div
          style={{
            position: 'absolute',
            left: 430,
            top: 700 + wiggle,
            width: 260,
            height: 220,
            borderRadius: 60,
            background: C.black,
            border: `8px solid ${C.white}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${0.6 + 0.4 * badgePop}) rotate(${wiggle / 3}deg)`,
          }}
        >
          <svg width={120} height={120} viewBox="0 0 24 24">
            <path
              d="M4 5 Q12 2 20 5 Q22 11 20 15 Q12 19 8 17 L4 20 Z"
              fill="none"
              stroke={C.white}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="8.5" cy="10" r="1.2" fill={C.white} />
            <circle cx="12" cy="10" r="1.2" fill={C.white} />
            <circle cx="15.5" cy="10" r="1.2" fill={C.white} />
          </svg>
          {/* notification dot */}
          <div
            style={{
              position: 'absolute',
              right: 22,
              top: 22,
              width: 52,
              height: 52,
              borderRadius: 26,
              background: C.yellow,
              border: `5px solid ${C.black}`,
              transform: `scale(${dotPulse})`,
            }}
          />
        </div>
        {/* tap ripple — the designed exit into S04 */}
        {tap && ripple < 1 && (
          <div
            style={{
              position: 'absolute',
              left: 560 - 340 * ripple,
              top: 810 - 340 * ripple,
              width: 680 * ripple,
              height: 680 * ripple,
              borderRadius: '50%',
              border: `${Math.max(2, 18 * (1 - ripple))}px solid ${C.yellow}`,
              opacity: 1 - ripple,
            }}
          />
        )}
        {/* pointing finger from bottom-right */}
        <div style={{ position: 'absolute', left: 430, top: mix(reach, 1150, 1010) }}>
          <Finger x={0} y={0} scale={1.7} rot={-38} from="bottom" />
        </div>
      </div>
    </Stage>
  );
};
