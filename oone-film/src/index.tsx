/**
 * Remotion entry point. Fonts are loaded statically so the bundler inlines
 * them into the render (Montserrat, SIL OFL 1.1 — see tokens.ts).
 */
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import '@fontsource/montserrat/900.css';
import React from 'react';
import { Composition } from 'remotion';
import { registerRoot } from 'remotion';
import { OoneFilm, filmMetadata } from './OoneFilm';
import { S06Study, STUDY_METADATA } from './S06Study';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={filmMetadata.id}
        component={OoneFilm}
        durationInFrames={filmMetadata.frames}
        fps={filmMetadata.fps}
        width={filmMetadata.width}
        height={filmMetadata.height}
      />
      <Composition
        id={STUDY_METADATA.id}
        component={S06Study}
        durationInFrames={STUDY_METADATA.frames}
        fps={STUDY_METADATA.fps}
        width={STUDY_METADATA.width}
        height={STUDY_METADATA.height}
      />
    </>
  );
};

registerRoot(RemotionRoot);
