/**
 * OoneFilm — the single deterministic timeline: 1080×1920, 30 fps, 720 frames.
 * One <Sequence> per shot from src/timing.ts (validated against SOURCE_SPEC.md).
 */
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { C, H, W } from './tokens';
import { SHOTS, TOTAL_FRAMES } from './timing';
import { S01 } from './shots/S01Parking';
import { S02 } from './shots/S02Easy';
import { S03 } from './shots/S03Meet';
import { S04 } from './shots/S04Thread';
import { S05 } from './shots/S05TooDry';
import { S06 } from './shots/S06Flood';
import { S07 } from './shots/S07Frustration';
import { S08 } from './shots/S08Storm';
import { S09 } from './shots/S09Retype';
import { S10 } from './shots/S10Delivered';
import { S11 } from './shots/S11EndCard';

const SHOT_COMPONENTS = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11];

export const OoneFilm: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.ink, width: W, height: H, overflow: 'hidden' }}>
      {/* the deterministic soundtrack, generated from src/sync/film-cues.json */}
      <Audio src={staticFile('audio/oone-film.wav')} />
      {SHOTS.map((shot, i) => {
        const Comp = SHOT_COMPONENTS[i];
        return (
          <Sequence
            key={shot.shot}
            from={shot.from}
            durationInFrames={shot.to - shot.from}
            name={shot.shot}
          >
            <Comp />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

export const filmMetadata = {
  id: 'OoneFilm',
  fps: 30,
  width: W,
  height: H,
  frames: TOTAL_FRAMES,
} as const;
