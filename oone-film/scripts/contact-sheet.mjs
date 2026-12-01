#!/usr/bin/env node
// Tile the spot-check stills into labeled 3x2 contact sheets (for inspection only).
import { execSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2] || 'out/stills';
const perSheet = 6;
const frames = readdirSync(dir)
  .filter((f) => f.endsWith('.png'))
  .sort()
  .map((f) => join(dir, f));

let sheet = 0;
for (let i = 0; i < frames.length; i += perSheet) {
  const group = frames.slice(i, i + perSheet);
  const inputs = group.map((g) => `-i ${g}`).join(' ');
  const chains = group.map((_, j) => `[${j}:v]scale=270:480,drawbox=c=black@1:t=2[v${j}]`).join(';');
  const layout = [0, 1, 2, 3, 4, 5]
    .map((j) => {
      const col = j % 3;
      const row = Math.floor(j / 3);
      return `${col * 270}_${row * 480}`;
    })
    .join('|');
  const out = `out/sheet-${sheet}.png`;
  execSync(`ffmpeg -loglevel error ${inputs} -filter_complex "${chains};${group.map((_, j) => `[v${j}]`).join('')}xstack=inputs=${group.length}:layout=${layout}" -y ${out}`, { stdio: 'inherit' });
  console.log(`sheet-${sheet}: ${group.map((g) => g.split('/').pop()).join(' ')}`);
  sheet++;
}
