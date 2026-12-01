# OONE "Harder Than Parking" — 24 s motion film (Remotion)

A 24-second vertical motion-design film produced from a 36-panel storyboard
(three sheets, panels `00.00`–`24.00`), built as a self-contained Remotion 4
project. The storyboard is the sole creative authority: every panel is decoded
in [`SOURCE_SPEC.md`](./SOURCE_SPEC.md) and reconstructed from independently
animatable vector elements — no flattened panel pans, no stock assets. Music
and SFX are procedurally synthesized (seeded, zero-licensing). Animation
mechanics come from the locally installed
[Cinetic](https://github.com/Leonxlnx/cinetic) motion skill (mechanisms only;
its demo visuals are not used — see [`SKILL_STATUS.md`](./SKILL_STATUS.md)).

**Output spec:** 1080×1920 (9:16) · 30 fps · 720 frames · 24.000 s ·
H.264 High + AAC · stereo 44.1 kHz audio.

**Structure at a glance** — 11 shots covering all 36 panels contiguously:

| Shot | Panels | Frames | Beat |
|---|---|---|---|
| S01 Parking | P01–P05 | 0–46 | Top-down street; white car parks into the yellow slot |
| S02 "EASY." | P06 | 46–90 | Headline slam |
| S03 Meet the man | P07–P08 | 90–126 | OONE phone; map-bubble contact |
| S04 "SAYING HI?" | P09–P11 | 126–222 | Types "Hi!", hesitates, page-peel doubt |
| S05 "TOO DRY." | P12 | 222–240 | Bored office trio |
| S06 Paper flood | P13–P19 | 240–360 | Escalating paper avalanche, stamp "TOO LONG." |
| S07 Frustration | P20–P21 | 360–405 | Deletes the draft |
| S08 Paper storm | P22–P25 | 405–480 | Scroll whip; paper-world compression; blackout |
| S09 Retype & send | P26–P31 | 480–582 | Calm retype; send press; bubble launch |
| S10 Delivered | P32 | 582–600 | Reply lands in the chat |
| S11 End card | P33–P36 | 600–720 | OONE logo, tagline, DOWNLOAD OONE, hold |

## Prerequisites

- **Node 20** (developed on v20.20.2).
- **npm** (a committed `package-lock.json` pins exact versions; bun also works).
- **Chromium / a headless browser** — Remotion downloads its own headless
  browser on first render. If that download is blocked in your environment,
  pre-install with `npx playwright install chromium`.
- **ffmpeg ≥ 7 with ffprobe** — used to *validate* renders. Remotion bundles
  its own ffmpeg for encoding, so ffmpeg is not needed to render, only to
  re-run the validation checks below.

## Install

```bash
cd oone-film
npm install
```

The film project owns its dependencies (`oone-film/package.json`); the parent
Pulse Arena app is not touched and no repo-level lockfile is involved.

## Regenerate the audio (required before first render)

The soundtrack and all SFX are synthesized offline in pure Node — no samples,
no stock, fully deterministic (seeded LCG; two runs produce byte-identical
output). The composition loads `public/audio/oone-film.wav` via
`staticFile(...)`, and that WAV is **not** committed, so a fresh clone must
generate it once before rendering:

```bash
npm run audio:generate   # → public/audio/oone-film.wav, 24.000 s, 44.1 kHz stereo
```

The cues come from [`src/sync/film-cues.json`](./src/sync/film-cues.json) —
the same table that positions the picture's motion, so picture and sound stay
in sync by construction.

## Run the quality gates

```bash
npm run test         # mapping validator + Cinetic import smoke test
npm run lint         # eslint (src)
npm run typecheck    # tsc --noEmit
```

`npm run test` re-parses the mapping table in `SOURCE_SPEC.md` and fails the
build on any gap, overlap, reorder, or missing panel across frames 0–720, and
smoke-tests that the Cinetic motion library imports and its curves behave.

## Render

```bash
npm run render        # full film   → out/oone-film.mp4        (720 frames)
npm run render:study  # S06 study   → out/s06-motion-study.mp4 (120 frames, paper flood)
```

Renders are deterministic per frame; output lands in `out/` (gitignored).
The S06 study also needs the audio regenerated first
(`npm run audio:scratch:s06` produces its scratch WAV — committed for
reference at `public/audio/s06-scratch.wav`).

Validate a render:

```bash
ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames -of default=nw=1 out/oone-film.mp4
ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,sample_rate,channels -of default=nw=1 out/oone-film.mp4
ffprobe -v error -show_entries format=duration -of default=nw=1 out/oone-film.mp4
```

Expected: `h264`, 1080×1920, `30/1`, 720 frames (video); `aac`, 44100 Hz,
2 channels (audio); duration `24.000000`.

## Preview in the studio

```bash
npm run studio        # Remotion Studio for frame-by-frame inspection
```

## Project structure

```
oone-film/
├── SOURCE_SPEC.md            # 36-panel decode; mapping table = single source of truth
├── SKILL_STATUS.md           # what was installed from the Cinetic skill, verified
├── ASSUMPTIONS.md            # every disclosed assumption and deviation
├── docs/
│   └── s06-motion-study.md   # motion-study gates for the paper flood (P13–P19)
├── scripts/
│   ├── generate-audio.mjs    # seeded procedural score + 49 SFX cues → WAV
│   ├── validate-mapping.mjs  # SOURCE_SPEC ↔ timing.ts coverage validator
│   ├── cinetic-smoke.ts      # Cinetic import/behavior smoke test
│   ├── comparison-boards.mjs # QA: SOURCE PANEL → PRODUCTION RENDER sheets
│   └── contact-sheet.mjs     # QA: frame extraction grids
├── src/
│   ├── index.tsx             # Remotion registration (OoneFilm, S06Study)
│   ├── OoneFilm.tsx          # root composition: 1080×1920, 30 fps, 720 frames
│   ├── S06Study.tsx          # the motion-study composition (P13–P19)
│   ├── timing.ts             # panel→frame table, transcribed 1:1 from SOURCE_SPEC
│   ├── tokens.ts             # palette + typography constants (3 colors, Montserrat)
│   ├── cinetic.ts            # re-export of the installed Cinetic mechanics
│   ├── sync.ts + sync/       # film-cues.json / s06-cues.json — the shared AV cue tables
│   ├── shots/                # S01–S11 shot compositions (one file per shot)
│   └── components/           # shared vector primitives + character layers
└── public/audio/             # generated WAVs (regenerate, not committed)
```

## Assumptions and deviations

See [`ASSUMPTIONS.md`](./ASSUMPTIONS.md) for the full disclosure: the inferred
timeline format, the rounding convention, typeface choice, the two storyboard
ambiguities and how they were resolved, and the deliberate stylizations.
