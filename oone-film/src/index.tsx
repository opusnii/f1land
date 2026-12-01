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
    </>
  );
};

registerRoot(RemotionRoot);
