/**
 * S02 — "EASY." stinger (frames 66–90, panel P06).
 * Yellow headline slab slams down over the parked scene; the car keeps
 * settling below. Yellow continuity carries out of S01's bracket.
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
      {/* the parked scene continues below */}
      <ParkingBracket x={711} y={627} w={210} h={430} rot={-6} />
      <CarTop x={47} y={1275} angle={-16} color="dark" />
      <CarTop x={711} y={1122} angle={4} color="dark" />
      <CarTop x={704} y={647} angle={-2} color="white" />
      {/* yellow slab + headline */}
      <div style={{ position: 'absolute', left: 0, top: offset, width: 1080, height: 880, background: C.yellow }}>
        <Headline text="EASY." size={320} fill={C.black} x={0} y={270} align="center" />
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: 1080, height: 16, background: C.black }} />
      </div>
    </Stage>
  );
};
