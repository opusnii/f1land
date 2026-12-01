/**
 * Panel → shot timing table. Transcribed 1:1 from SOURCE_SPEC.md's
 * "Panel → shot mapping" table (the single source of truth).
 * Frames are 30 fps global timeline frames, 0..720.
 * `scripts/validate-mapping.mjs` re-parses SOURCE_SPEC.md and fails this file
 * out of the build if the two ever disagree (gap, overlap, reorder, missing panel).
 */

export type PanelId = 'P01' | 'P02' | 'P03' | 'P04' | 'P05' | 'P06' | 'P07' | 'P08' | 'P09' | 'P10' | 'P11' | 'P12' | 'P13' | 'P14' | 'P15' | 'P16' | 'P17' | 'P18' | 'P19' | 'P20' | 'P21' | 'P22' | 'P23' | 'P24' | 'P25' | 'P26' | 'P27' | 'P28' | 'P29' | 'P30' | 'P31' | 'P32' | 'P33' | 'P34' | 'P35' | 'P36';

export type ShotId =
  | 'S01' | 'S02' | 'S03' | 'S04' | 'S05' | 'S06' | 'S07' | 'S08' | 'S09' | 'S10' | 'S11';

export interface PanelTiming {
  panel: PanelId;
  shot: ShotId;
  from: number; // inclusive, global frames
  to: number; // exclusive, global frames
}

export const PANELS: readonly PanelTiming[] = [
  { panel: 'P01', shot: 'S01', from: 0, to: 10 },
  { panel: 'P02', shot: 'S01', from: 10, to: 21 },
  { panel: 'P03', shot: 'S01', from: 21, to: 33 },
  { panel: 'P04', shot: 'S01', from: 33, to: 46 },
  { panel: 'P05', shot: 'S01', from: 46, to: 66 },
  { panel: 'P06', shot: 'S02', from: 66, to: 90 },
  { panel: 'P07', shot: 'S03', from: 90, to: 108 },
  { panel: 'P08', shot: 'S03', from: 108, to: 126 },
  { panel: 'P09', shot: 'S04', from: 126, to: 144 },
  { panel: 'P10', shot: 'S04', from: 144, to: 171 },
  { panel: 'P11', shot: 'S04', from: 171, to: 222 },
  { panel: 'P12', shot: 'S05', from: 222, to: 240 },
  { panel: 'P13', shot: 'S06', from: 240, to: 255 },
  { panel: 'P14', shot: 'S06', from: 255, to: 270 },
  { panel: 'P15', shot: 'S06', from: 270, to: 285 },
  { panel: 'P16', shot: 'S06', from: 285, to: 300 },
  { panel: 'P17', shot: 'S06', from: 300, to: 318 },
  { panel: 'P18', shot: 'S06', from: 318, to: 339 },
  { panel: 'P19', shot: 'S06', from: 339, to: 360 },
  { panel: 'P20', shot: 'S07', from: 360, to: 381 },
  { panel: 'P21', shot: 'S07', from: 381, to: 405 },
  { panel: 'P22', shot: 'S08', from: 405, to: 435 },
  { panel: 'P23', shot: 'S08', from: 435, to: 468 },
  { panel: 'P24', shot: 'S08', from: 468, to: 480 },
  { panel: 'P25', shot: 'S08', from: 480, to: 492 },
  { panel: 'P26', shot: 'S09', from: 492, to: 510 },
  { panel: 'P27', shot: 'S09', from: 510, to: 520 },
  { panel: 'P28', shot: 'S09', from: 520, to: 534 },
  { panel: 'P29', shot: 'S09', from: 534, to: 549 },
  { panel: 'P30', shot: 'S09', from: 549, to: 564 },
  { panel: 'P31', shot: 'S09', from: 564, to: 582 },
  { panel: 'P32', shot: 'S10', from: 582, to: 600 },
  { panel: 'P33', shot: 'S11', from: 600, to: 621 },
  { panel: 'P34', shot: 'S11', from: 621, to: 642 },
  { panel: 'P35', shot: 'S11', from: 642, to: 690 },
  { panel: 'P36', shot: 'S11', from: 690, to: 720 },
];

export interface ShotTiming {
  shot: ShotId;
  from: number; // inclusive, global frames
  to: number; // exclusive, global frames
  panels: PanelId[];
}

export const SHOTS: readonly ShotTiming[] = (() => {
  const ids: ShotId[] = ['S01', 'S02', 'S03', 'S04', 'S05', 'S06', 'S07', 'S08', 'S09', 'S10', 'S11'];
  return ids.map((shot) => {
    const ps = PANELS.filter((p) => p.shot === shot);
    return { shot, from: ps[0].from, to: ps[ps.length - 1].to, panels: ps.map((p) => p.panel) };
  });
})();

export const TOTAL_FRAMES = 720;

/** Local (shot-relative) progress of a global frame inside its panel: 0..1. */
export const panelProgress = (timing: PanelTiming, globalFrame: number): number =>
  Math.min(1, Math.max(0, (globalFrame - timing.from) / (timing.to - timing.from)));
