/**
 * Audiovisual sync map — the beat hits of the paper-flood block, in GLOBAL
 * timeline frames (0..720). Every cue names the visual frame its sound lands
 * on; the scratch track (scripts/scratch-s06-audio.mjs → public/audio/) is
 * generated from the same JSON, so audio and picture can never drift apart.
 *
 * The final score/SFX pass (later deliverable) re-uses these frames: cues move
 * only together with the shot code that owns the motion, never on their own.
 */
import cues from './sync/s06-cues.json';

export interface SyncCue {
  readonly id: string;
  /** Global timeline frame (30 fps) the hit lands on. */
  readonly frame: number;
  readonly label: string;
  readonly sound: string;
}

export const S06_CUES: readonly SyncCue[] = cues;

/** Global frame → seconds (for audio generation and inspection notes). */
export const cueSeconds = (frame: number): number => frame / 30;
