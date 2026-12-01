/**
 * S02 — "EASY." stinger (frames 66–90 global, panel P06, local 0–24).
 *
 * Production pass. Motion design:
 *  - the dark slab DROPS with weight (ease.in acceleration) and lands at
 *    local 4 with a squash + settle — the storyboard's slam;
 *  - the parked car below bounces on the shared impact (one event, two
 *    reactions — the slam is the beat);
 *  - the headline sits with a micro-squash of its own on landing;
 *  - exit (last 5 frames): the slab lifts UP and out (ease.in) — the yellow
 *    word leaves the way S03's yellow halo will enter. Designed transition
 *    T-P06→P07: shared-color exit, cut on the leaving motion.
 * All easing is Cinetic mechanics via src/cinetic.ts.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C } from '../tokens';
import { at, clamp, ease, settle } from '../cinetic';
import { CarTop, Headline, ParkingBracket, Stage } from '../components/primitives';

export const S02: React.FC = () => {
  const f = useCurrentFrame(); // 0..23

  // Slam: accelerating drop, contact at local 4, squash recovering on a settle.
  const drop = ease.in(at(f, 0, 4)); // 0→1, ends at full speed (contact)
  const rebound = 1 - settle(f, 4, 4);
  const slabY = (1 - drop) * -1100 + 10 * rebound * (1 - drop);
  const slabSquash = 1 - 0.035 * rebound;

  // The parked car reacts to the same impact.
  const carBounce = f >= 4 ? rebound : 0;

  // Exit: the slab lifts up and out across the last 5 frames.
  const exit = ease.in(clamp((f - 19) / 5, 0, 1));

  return (
    <Stage bg={C.road}>
      {/* sidewalk strip on the right, per source P06 */}
      <div style={{ position: 'absolute', left: 700, top: 880, width: 380, height: 1040, background: C.sidewalk }} />
      {/* the parked scene continues below */}
      <ParkingBracket x={711} y={905} w={210} h={430} rot={-6} />
      <CarTop x={47} y={1275 + 18 * carBounce} angle={-16} color="dark" />
      <CarTop x={711} y={1330 + 18 * carBounce} angle={4} color="dark" />
      <CarTop x={704} y={930 + 18 * carBounce} angle={-2} color="white" />
      {/* dark slab + yellow headline (source P06: yellow type on dark) */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: slabY - exit * 1150,
          width: 1080,
          height: 880,
          background: C.ink,
          transform: `scaleY(${slabSquash})`,
          transformOrigin: '50% 100%',
        }}
      >
        <Headline text="EASY." size={320} fill={C.yellow} x={0} y={270} align="center" />
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: 1080, height: 16, background: C.black }} />
      </div>
    </Stage>
  );
};
