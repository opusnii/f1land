#!/usr/bin/env node
/**
 * comparison-boards.mjs — builds side-by-side SOURCE PANEL → PRODUCTION RENDER
 * boards for every shot S01–S11: one row per panel (storyboard crop left,
 * render frame at the panel midpoint right), rendered from the draft MP4.
 * Output: out/boards/S01.png … S11.png (gitignored).
 */
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const film = join(here, '..');
const video = join(film, 'out', 'oone-film-draft.mp4');
const outDir = join(film, 'out', 'boards');
mkdirSync(outDir, { recursive: true });

// panel timings from src/timing.ts (same parse as validate-mapping)
const timingSrc = readFileSync(join(film, 'src', 'timing.ts'), 'utf8');
const panels = [];
for (const line of timingSrc.split('\n')) {
  const m = line.match(/panel:\s*'(P\d{2})',\s*shot:\s*'(S\d{2})',\s*from:\s*(\d+),\s*to:\s*(\d+)/);
  if (m) panels.push({ panel: m[1], shot: m[2], from: +m[3], to: +m[4] });
}
if (panels.length !== 36) throw new Error(`expected 36 panels, got ${panels.length}`);

// shots → panels, in order
const shots = new Map();
for (const p of panels) {
  if (!shots.has(p.shot)) shots.set(p.shot, []);
  shots.get(p.shot).push(p);
}

// storyboard sheets: sheet N covers panels P((N-1)*12+1)..P(N*12+... ) in a 4×3 grid
const sheets = [1, 2, 3].map((n) => join(film, 'assets-src', `sheet${n}-p${String((n - 1) * 12 + 1).padStart(2, '0')}-${String(n * 12).padStart(2, '0')}.png`));

// The Python helper does the image math (crop + compose) — PIL is available.
const py = `
import json, sys
from PIL import Image, ImageDraw, ImageFont

payload = json.load(sys.stdin)
panels = payload['panels']
sheets = [Image.open(p) for p in payload['sheets']]
video = payload['video']
outDir = payload['outDir']

CELL_W = sheets[0].width / 4.0
CELL_H = sheets[0].height / 3.0
ROW_H, COL_W = 640, 360   # board cell sizes (board width 762 ≥ 720 QA minimum)
PAD = 14

def sheet_cell(panel_id):
    n = int(panel_id[1:]) - 1
    sheet = sheets[n // 12]
    col, row = n % 4, (n % 12) // 4
    x0, y0 = col * CELL_W, row * CELL_H
    crop = sheet.crop((int(x0) + 8, int(y0) + 8, int(x0 + CELL_W) - 8, int(y0 + CELL_H) - 8))
    crop.thumbnail((COL_W - PAD, ROW_H - PAD))
    return crop

def render_frame(t, w, h):
    import subprocess, tempfile, os
    with tempfile.NamedTemporaryFile(suffix='.png', delete=False) as tf:
        path = tf.name
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{t:.3f}', '-i', video, '-frames:v', '1', path], check=True)
    img = Image.open(path).resize((w, h))
    os.unlink(path)
    return img

shots = {}
for p in panels:
    shots.setdefault(p['shot'], []).append(p)

for shot, ps in sorted(shots.items()):
    board = Image.new('RGB', (COL_W * 2 + PAD * 3, (ROW_H + PAD) * len(ps) + PAD + 60), '#181818')
    d = ImageDraw.Draw(board)
    d.text((PAD, 12), f'{shot}  SOURCE PANEL (left)  vs  PRODUCTION RENDER (right)', fill='#FFFFFF')
    y = 60
    for p in ps:
        mid = (p['from'] + p['to']) / 2.0 / 30.0
        left = sheet_cell(p['panel'])
        right = render_frame(mid, COL_W - PAD, round((COL_W - PAD) * 16 / 9))
        board.paste(left, (PAD, y))
        board.paste(right, (COL_W + PAD * 2, y))
        d.text((COL_W + PAD * 2, y + ROW_H - 26), f"{p['panel']}  frame {p['from']}–{p['to']}  (mid {mid:.2f}s)", fill='#AAAAAA')
        y += ROW_H + PAD
    board.save(f'{outDir}/{shot}.png')
    print(f'{shot}.png: {len(ps)} panel(s)')
`;

execFileSync('python3', ['-c', py], {
  input: JSON.stringify({
    panels,
    sheets,
    video,
    outDir,
  }),
  stdio: ['pipe', 'inherit', 'inherit'],
});
