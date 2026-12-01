/**
 * S06Study — the motion-study composition: the paper-flood block alone
 * (120 frames = 4 s) with its scratch sync track, rendered for the
 * choreography / occlusion / audiovisual-sync inspection.
 * The main OoneFilm timeline stays silent until the score deliverable.
 */
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { C, H, W } from './tokens';
import { S06 } from './shots/S06Flood';

export const STUDY_METADATA = {
  id: 'S06Study',
  fps: 30,
  width: W,
  height: H,
  frames: 120,
} as const;

export const S06Study: React.FC = () => (
  <Sequence from={0} durationInFrames={STUDY_METADATA.frames}>
    <Audio src={staticFile('audio/s06-scratch.wav')} />
    <AbsoluteFill style={{ background: C.yellow }}>
      <S06 />
    </AbsoluteFill>
  </Sequence>
);
