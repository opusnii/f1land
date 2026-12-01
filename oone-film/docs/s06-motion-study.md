# S06 motion study — paper flood (P13–P19, global frames 240–360)

Deliverable 2 of the approved build spec. This document records the
choreography contract, the audiovisual sync map, and what remains simplified
in the study render.

Render: `npm run audio:scratch:s06 && npm run render:study` → `out/s06-motion-study.mp4`
(1080×1920, 30 fps, 120 frames, H.264 + AAC from the scratch WAV).

## Choreography

One continuous 4-second escalation, local frames 0–120 (= global 240–360).
Panel boundaries follow `src/timing.ts` 1:1 (P13 0–15, P14 15–30, P15 30–45,
P16 45–60, P17 60–78, P18 78–99, P19 99–120, all local).

- **Camera** (`cameraScale`): wide for the presentation (P13), push-in to
  1.16× during P14 via `logMix` (multiplicative zoom — equal visual speed at
  every scale), held through the stamp (P15), settled back out for the
  accordion (P16).
- **Paper flow** (`src/shots/s06/flow.ts`): 14 loose sheets on seeded arcs.
  Two shed from the document itself during the close-ups; the stream ramps
  from the accordion beat onward. Every sheet flies one quadratic-bezier
  arc with an `ease.out` tail (zero-velocity landing), lands exactly once,
  and persists in the table/floor pile for the rest of the block — paper
  accumulates, never vanishes. Each sheet carries a depth plane
  (`behind`/`front`) and every panel orders: background → behind-plane flow
  → characters → hero paper → front-plane flow.
- **Accordion** (`foldChain`): nested forward-kinematics transforms — each
  segment rotates about the moving edge it shares with its parent, so the
  stack is a straight document at fold 0 (exact continuity from P15) and
  zigzags into the accordion as the folds snap in a settle cascade.
- **Stamp**: `accel` slam ending at full speed on contact (global 278), a
  14 px rebound, paper squash of −4.5 % recovering on a `settle`, and the
  "TOO LONG." verdict popping on `ease.back` exactly on contact.
- **Clamp (P18)**: giant folded sheets slide in on `ease.expoOut` and the
  final squeeze snaps 10→14, landing the impact on global 332 with a
  deterministic decaying camera shake.
- **Monolith (P19)**: fixed-size pages revealed bottom-up as the tower rises
  on `ease.soft` (heavy mass) from global 341; the tiny men ease in and the
  phone pops on `ease.back` at global 353.

All motion reads Cinetic mechanics (`ease.*`, `settle`, `accel`, `logMix`,
`mix`, `clamp`) through `src/cinetic.ts` — no ad-hoc curves, no kit demo
visuals, identity from the project's own primitives only.

## Audiovisual sync map

Single source of truth: `src/sync/s06-cues.json` (typed by `src/sync.ts`,
consumed by both the shot code's beat frames and the scratch-audio
generator `scripts/scratch-s06-audio.mjs`). Times are global frames at
30 fps; the scratch track places each sound at `(frame − 240) / 30` seconds.

| Cue | Frame | t (s) | Visual event | Scratch sound |
|---|---|---|---|---|
| S06-01-PRESENT-LIFT | 242 | 0.07 | P13 sheet rises into his hand | tick |
| S06-02-PUSH-IN | 256 | 0.53 | P14 camera push-in begins | whoosh-soft |
| S06-03-UNFURL-END | 268 | 0.93 | P14 document reaches full length | slide |
| S06-04-STAMP-SLAM | 278 | 1.27 | P15 stamp contacts the paper | thud |
| S06-05-VERDICT-POP | 278 | 1.27 | P15 "TOO LONG." pops | stamp-ink |
| S06-06…11-FOLD-1…6 | 287–297 | 1.57–1.90 | P16 fold snaps ×6 (every 2 f) | click |
| S06-12-LIFTOFF | 302 | 2.07 | P17 ribbons lift off | whoosh |
| S06-13-GUST | 312 | 2.40 | P17 peak flow density | whoosh-soft |
| S06-14-SHEETS-IN | 320 | 2.67 | P18 giant sheets slide in | paper-drag |
| S06-15-CLAMP | 332 | 3.07 | P18 sheets clamp on his face | thud-heavy |
| S06-16-MONOLITH-RISE | 341 | 3.37 | P19 monolith starts rising | rumble |
| S06-17-PHONE-POP | 353 | 3.77 | P19 phone pops in the crowd | pop |

The final score/SFX pass re-uses these frames; cues move only together with
the shot code that owns the motion, never on their own.

## Disclosed simplifications

- Character art is still the sketch-fidelity linework approved at the
  fidelity gate; this study upgrades motion and choreography, not
  illustration detail.
- The hand reaching across the document (P14) reuses the pointing-finger
  primitive rather than a new spread-hand illustration.
- Paper sheets are flat rectangles with text lines; there is no bend or
  curl in flight — the tumbling rotation carries the paper feel.
- The scratch track is sync markers, not the score: thuds/clicks/whooshes
  for inspection only, generated deterministically, replaced by the real
  soundtrack deliverable.
