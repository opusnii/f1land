/**
 * S02 — "EASY." stinger (frames 66–90, panel P06).
 * Dark slab with yellow "EASY." slams down over the parked scene; the car
 * keeps settling below. Yellow continuity carries out of S01's bracket.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C } from '../tokens';
import { ease } from '../cinetic';
import { CarTop, Headline, ParkingBracket, Stage } from '../components/primitives';

export const S02: React.FC = () => {
  const f = useCurrentFrame();
  // slam with a small overshoot, then settle
  const slam = ease.back(Math.min(1, f / 8));
  const offset = (1 - slam) * -900;

  return (
    <Stage bg={C.road}>
      {/* sidewalk strip on the right, per source P06 */}
      <div style={{ position: 'absolute', left: 700, top: 880, width: 380, height: 1040, background: C.sidewalk }} />
      {/* the parked scene continues below */}
      <ParkingBracket x={711} y={905} w={210} h={430} rot={-6} />
      <CarTop x={47} y={1275} angle={-16} color="dark" />
      <CarTop x={711} y={1330} angle={4} color="dark" />
      <CarTop x={704} y={930} angle={-2} color="white" />
      {/* dark slab + yellow headline (source P06: yellow type on dark) */}
      <div style={{ position: 'absolute', left: 0, top: offset, width: 1080, height: 880, background: C.ink }}>
        <Headline text="EASY." size={320} fill={C.yellow} x={0} y={270} align="center" />
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: 1080, height: 16, background: C.black }} />
      </div>
    </Stage>
  );
};
