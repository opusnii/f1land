/**
 * S06 paper-flow engine — the continuous stream of loose sheets that runs
 * through the whole 4-second block (local frames 0..120 = global 240..360).
 *
 * Believability rules enforced here:
 *  - every sheet flies a deterministic seeded arc (entry → control → rest),
 *    lands ONCE, and stays in the pile for the rest of the block — paper only
 *    accumulates, never vanishes;
 *  - landings ease to zero velocity (ease.out tail), so sheets settle instead
 *    of snapping to rest;
 *  - each sheet belongs to a depth plane ('behind' | 'front') so the shot can
 *    order it against characters — no sheet may intersect the wrong plane;
 *  - two early sheets spawn FROM the unfurling document (spawn: 'doc'),
 *    tying the flow to the hero prop instead of dropping paper out of nowhere.
 *
 * All motion reads Cinetic mechanics (ease.out, mix, rand) — no ad-hoc curves.
 */
import { clamp, ease, mix, rand } from '../../cinetic';

export type Plane = 'behind' | 'front';

export interface FlowPaper {
  readonly seed: number;
  /** Local frame the sheet enters the frame. */
  readonly entry: number;
  /** Local frame it settles into the pile (stays from here on). */
  readonly land: number;
  readonly fromX: number;
  readonly fromY: number;
  readonly ctrlX: number;
  readonly ctrlY: number;
  /** Rest pose in the pile. */
  readonly toX: number;
  readonly toY: number;
  readonly restRot: number;
  readonly w: number;
  readonly h: number;
  /** Total degrees of tumbling across the flight (decays to 0 at landing). */
  readonly tumble: number;
  readonly plane: Plane;
  readonly spawn: 'edge' | 'doc';
}

/** Table surface and floor bands where sheets come to rest (film space). */
const TABLE_Y = 1240;
const FLOOR_Y = 1560;

/** Seeded per-index parameter draw — stable across renders and frames. */
const draw = (i: number, k: number) => rand(i * 7.31 + k * 13.7);

const FLY_MIN = 15;
const FLY_MAX = 25;

export const FLOW_PAPERS: readonly FlowPaper[] = Array.from({ length: 14 }, (_, i) => {
  // Density ramp: two shy slips during the close-up beats (P14–P15), then a
  // steady stream through the accordion, swirl and burial (P16–P19).
  const entry =
    i === 0 ? 20 : i === 1 ? 30 : 46 + Math.round((i - 2) * (42 / 12) + draw(i, 0) * 2);
  const fly = FLY_MIN + Math.round(draw(i, 1) * (FLY_MAX - FLY_MIN));
  const land = entry + fly;
  const edgeRight = draw(i, 2) > 0.35;
  const fromX = edgeRight ? 1090 + draw(i, 3) * 200 : -180 - draw(i, 3) * 200;
  const fromY = 120 + draw(i, 4) * 500;
  const ctrlX = 200 + draw(i, 5) * 680;
  const ctrlY = Math.min(fromY, 260) + draw(i, 6) * 300;
  const onTable = draw(i, 7) < 0.62;
  const toY = onTable ? TABLE_Y + draw(i, 8) * 250 : FLOOR_Y + draw(i, 9) * 210;
  // The two close-up-beat slips are shed BY the unfurling document — their
  // origin sits on the document's leading edge, not at the frame edge.
  const docSpawn = i < 2;
  return {
    seed: i,
    entry,
    land,
    fromX: docSpawn ? (i === 0 ? 730 : 860) : fromX,
    fromY: docSpawn ? (i === 0 ? 560 : 400) : fromY,
    ctrlX: docSpawn ? 560 : ctrlX,
    ctrlY: docSpawn ? 260 : ctrlY,
    toX: 50 + draw(i, 10) * 880,
    toY,
    restRot: -22 + draw(i, 11) * 44,
    w: 150 + draw(i, 12) * 130,
    h: 100 + draw(i, 13) * 90,
    tumble: (draw(i, 14) > 0.5 ? 1 : -1) * (90 + draw(i, 15) * 180),
    plane: draw(i, 16) < 0.36 ? 'front' : 'behind',
    spawn: i < 2 ? 'doc' : 'edge',
  };
});

export interface Pose {
  readonly x: number;
  readonly y: number;
  readonly rot: number;
  /** False before entry — the sheet does not exist yet. */
  readonly visible: boolean;
}

/**
 * Position of a flow sheet at shot-local frame `lf`. Before `entry` the sheet
 * is invisible; between entry and land it flies its bezier arc with ease.out
 * (fast shed, decelerating settle); after `land` it rests — forever.
 */
export const flowPose = (p: FlowPaper, lf: number): Pose => {
  if (lf < p.entry) return { x: p.fromX, y: p.fromY, rot: p.restRot, visible: false };
  if (lf >= p.land) return { x: p.toX, y: p.toY, rot: p.restRot, visible: true };
  const t = ease.out(clamp((lf - p.entry) / (p.land - p.entry), 0, 1));
  const u = 1 - t;
  // quadratic bezier from → ctrl → to
  const x = u * u * p.fromX + 2 * u * t * p.ctrlX + t * t * p.toX;
  const y = u * u * p.fromY + 2 * u * t * p.ctrlY + t * t * p.toY;
  // tumble winds down to exactly restRot as the sheet lands
  const rot = p.restRot + p.tumble * (1 - t);
  return { x, y, rot, visible: true };
};

/** How far the flow has progressed — 0 at the first slip, 1 at full flood. */
export const floodLevel = (lf: number): number =>
  mix(ease.out(clamp((lf - 20) / 78, 0, 1)), 0, 1);
