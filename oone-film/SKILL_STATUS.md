# Cinetic skill installation status

Last verified: 2026-12-01, on the `feat/oone-harder-than-parking` branch of `opusnii/f1land`.

## What was installed

- **Skill:** `cinetic` by Leon Lin (`Leonxlnx/cinetic`) — a Remotion-based motion-film
  direction skill with a motion library and a Remotion starter kit.
- **Method:** `npx -y skills add Leonxlnx/cinetic --all` (the `skills` CLI,
  vercel-labs "skills" runner). The first attempt without flags hung on an
  interactive agent-selection prompt; `--all` made it non-interactive.
- **Installed to:** `oone-film/.agents/skills/cinetic` (project-local to the film
  directory). The CLI also created `oone-film/.claude/skills/cinetic` (symlink to the
  canonical copy) and `oone-film/agent/skills/cinetic` (a full physical duplicate for
  "universal" agent dirs). To keep the committed tree self-contained and deduplicated,
  only the canonical `.agents/skills/cinetic` copy is committed; `.gitignore` excludes
  `.claude/` and `agent/`.
- **Recorded in:** `oone-film/skills-lock.json` (source `Leonxlnx/cinetic`, skillPath
  `skills/cinetic/SKILL.md`).

## What is on disk (verified by inspection, not assumed)

- `SKILL.md` (24.7 KB) — the director's method: story structure, pacing, joins,
  type rules, UI rules, sound rules, and the default film pipeline.
- `references/` (21 files, ~848 KB) — including `INDEX.md`, `film-grammar.md`,
  `worlds.md`, `taste.md`, `type.md`, `formats.md`, `assets.md`, `rendering.md`,
  `sound-design.md`, `library.md` + per-job library indexes
  (`library-type.md`, `library-ui.md`, `library-camera.md`, `library-objects.md`,
  `library-turns.md`, `library-fx.md`, `library-grounds.md`, `library-hosts.md`,
  `library-designs.md`), and `motion/` mechanics (entrances, exits, turns, text,
  camera, cards-ui, effects, imagery).
- `kit/` (~3.8 MB) — Remotion 4 starter kit: `scripts/` (film scaffolding, frame
  inspection, render/measurement tools, logo/music catalogs), `src/kit/library/`
  (the motion library code: type, ui, camera, objects, turns, fx, grounds, hosts,
  designs), demo films under `src/films/` (brief, fieldnote, forge, inkwell, lumen),
  and `public/logos/` (~500 KB of third-party brand SVGs).
- Total size: ~4.7 MB, 372 files.

## Security assessment observed at install time

The skills CLI printed third-party assessments for the skill: Gen = Safe,
Socket = 1 alert, Snyk = Medium risk
(details: https://skills.sh/Leonxlnx/cinetic). Per the production manifesto, the
skill is treated as technical capability only; no scripts from `kit/` will be
executed without inspection first. Nothing in this task executed skill scripts —
only file reads.

## What was NOT done

- No Remotion project has been scaffolded yet (`new-film.mjs` not run) — that is a
  later task. The kit's demo films and brand logos are committed as-is (source
  self-containment) but must not leak into the film's visual identity; the
  SOURCE_SPEC.md visual system overrides all kit defaults.
- Remotion-dev skills and other optional resources from the manifesto were not part
  of this task and are not installed.
