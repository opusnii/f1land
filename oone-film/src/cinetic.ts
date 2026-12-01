/**
 * Bridge to the Cinetic motion core (oone-film/.agents/skills/cinetic, MIT).
 * The kit's demo films / presets / sample identities are NOT used anywhere —
 * only the easing and motion primitives below drive the film's animation.
 */
export { ease, expo, settle, approach, logScale, logMix } from '../.agents/skills/cinetic/kit/src/kit/motion';
export {
  chain,
  follow,
  stagger,
  springs,
  springAt,
  at,
  mix,
  clamp,
  rand,
  speedOf,
  accel,
  carry,
  creep,
  envelope,
  keys,
  type Ease,
} from '../.agents/skills/cinetic/kit/src/kit/motion';
