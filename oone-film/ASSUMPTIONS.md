# ASSUMPTIONS.md — disclosed assumptions and deviations

Every inference this build made beyond the LOCKED storyboard content, and every
deliberate deviation from a literal reading of the panels. Locked decisions
(palette, copy, scene order, composition, per-pair transitions) are not
re-listed here — those were never changed.

## Timeline format — INFERRED

**1080×1920 (9:16) at 30 fps, 720 frames (24.000 s).** The storyboard gives
timestamps but no platform spec, no fps, and no resolution. Standard 9:16
social-ad defaults were chosen. Reversal is cheap before a render, expensive
after: it is a constant in `src/OoneFilm.tsx` plus a re-render.

## Panel timing convention — INFERRED

LOCKED panel timestamps (`00.00`–`24.00`) are multiplied by 30 fps and rounded
to the nearest frame, with `x.5` rounding **down**; each panel runs until the
next panel's start frame, and frame 720 is the end of the final hold. The
result is the contiguous 0–720 mapping in `SOURCE_SPEC.md`, enforced by
`scripts/validate-mapping.mjs`.

## Typeface — INFERRED

No font is specified by the storyboard. **Montserrat** (open license, SIL OFL,
bundled via `@fontsource/montserrat`) was chosen for its ultra-bold condensed
presence matching the headline lettering ("EASY.", "TOO LONG.") and its full
Cyrillic coverage — required for the end-card tagline "ЕСТЬ С КЕМ. ЕСТЬ О ЧЁМ."
including proper "Ё". If OONE supplies a brand font, swapping it is a one-file
change in `src/tokens.ts`.

## Accent color value — INFERRED

The neon yellow's **hue relationship is LOCKED** (functional brand accent: the
parking slot, the send button, headline slams, the end card); its exact hex is
not. Sampled as ~`#D7F71A` and pinned in `src/tokens.ts`.

## P11 — page-curl doubt (resolved)

The panel shows a corner curl of unclear geometry in the doubting close-up.
Resolved as a **corner peel of the dark scene revealing the yellow world
beneath**, easing into the match-cut push toward "TOO DRY."
Storyboard-plausible because the following panel is yellow-dominant.

## P23–P25 — the sliver (resolved)

The panels compress the paper world into an ambiguous closing form before the
blackout and retype. Resolved as the **paper world compressing horizontally
into a closing white sliver whose bottom edge carries the brand yellow**
(continuity with the caret/send yellow), snapping shut, with one white shard
plus impact ticks fading on black before S09's retype.

## End-card behavior P33–P36 — INFERRED

The four end panels resolve into one continuous end sequence: yellow flip into
the logo card, tagline lines landing sequentially, the DOWNLOAD OONE pill
stamped as the final beat, then a ~1 s hold to frame 720. Reversing to a
different hold behavior is a one-parameter edit in `src/shots/S11EndCard.tsx`.

## Character art — deliberate stylization

Characters are rendered as clean stylized linework in the storyboard's exact
style (bold black outlines, flat white fill, neon accents), split into
independently animatable layers. The linework is deliberately **stylized, not
sketchy** — a fidelity-gate-approved consistency choice; faces read at
1080×1920 at all tested frames.

## Paper physics — deliberate abstraction

Flying sheets are **flat rectangles with tumbling rotation**; paper physics
intentionally exceed real physics (arcs, hangs, and accumulations chosen for
choreography, not simulation) under the build spec's explicit abstraction
allowance. Papers land once, persist, and accumulate — they never vanish.

## Audio — verification method and headroom

- **Sync is verified by construction and frame math, not by ear.** One cue
  table (`src/sync/film-cues.json`) positions both the picture's motion and
  every SFX hit, and cue frames are pure integers on the same 30-frame-per-
  second grid as the animation. No person has auditioned the final mix.
- **Peak level:** the master bus normalizes to a linear peak of **0.9
  (−0.92 dBFS measured on the written WAV)** with a soft-clip safety and an
  8-frame fade-out — close to, but deliberately not at, full-scale 0.0 dBFS,
  leaving inter-sample headroom. (The generator's console line reports the
  *pre-normalization* peak, e.g. 0.781 — the written file peaks at 0.9.)
- The generated WAV (`public/audio/oone-film.wav`) is **not committed**; it is
  regenerating deterministically (`npm run audio:generate`, byte-identical
  across runs). A fresh clone must run it once before any render — see
  README → "Regenerate the audio".
