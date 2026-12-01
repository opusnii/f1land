/**
 * Audiovisual sync map — the film's beat hits, in GLOBAL timeline frames
 * (0..720). Every cue names the visual frame its sound lands on; the
 * soundtrack (scripts/generate-audio.mjs → public/audio/oone-film.wav) is
 * generated from the same JSON, so audio and picture can never drift apart:
 * if a cue frame moves, the track moves with it.
 *
 * Cues move only together with the shot code that owns the motion, never on
 * their own. The S06 block's cues are copied verbatim from s06-cues.json
 * (the motion study's table) — that file stays the study's source of truth.
 */
import cues from './sync/s06-cues.json';
import filmCues from './sync/film-cues.json';

export interface SyncCue {
  readonly id: string;
  /** Global timeline frame (30 fps) the hit lands on. */
  readonly frame: number;
  readonly label: string;
  readonly sound: string;
}

export interface FilmCue extends SyncCue {
  /** Stereo placement -1..1 (default 0). */
  readonly pan?: number;
}

export const S06_CUES: readonly SyncCue[] = cues;
export const FILM_CUES: readonly FilmCue[] = filmCues;

/** Global frame → seconds (for audio generation and inspection notes). */
export const cueSeconds = (frame: number): number => frame / 30;
