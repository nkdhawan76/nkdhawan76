import fs from 'node:fs';
import path from 'node:path';

const files = [
  'dist/github-contribution-grid-snake.svg',
  'dist/github-contribution-grid-snake-dark.svg',
];

const EXTRA_CSS = `
.c{transform-box:fill-box;transform-origin:center}
.u{rx:4px;ry:4px}
.s{filter:drop-shadow(0 0 4px rgba(16,185,129,0.75))}
.s0{transform-box:fill-box;transform-origin:center}
`;

// Extract and shift percentages of @keyframes s3 so extra tail segments follow exact grid path
function buildTailKeyframe(s3KeyframesBody, newName, shiftPct, revealPct) {
  // Match each keyframe stop like "12.52%{transform:translate(464px,64px)}" or "1.33%,98.48%{...}"
  const stops = [];
  const ruleRegex = /([0-9.,%]+)\{([^}]+)\}/g;
  let m;
  while ((m = ruleRegex.exec(s3KeyframesBody)) !== null) {
    const pctList = m[1]
      .split(',')
      .map((s) => parseFloat(s.replace('%', '')))
      .filter((n) => !Number.isNaN(n));
    const props = m[2];
    for (const p of pctList) {
      const shifted = (p + shiftPct) % 100;
      const vis = shifted >= revealPct && shifted < 98.5 ? 1 : 0;
      stops.push({ pct: Number(shifted.toFixed(2)), body: `${props};opacity:${vis}` });
    }
  }
  stops.sort((a, b) => a.pct - b.pct);
  const deduped = [];
  for (const st of stops) {
    if (deduped.length && deduped[deduped.length - 1].pct === st.pct) {
      deduped[deduped.length - 1] = st;
    } else {
      deduped.push(st);
    }
  }
  const inner = deduped.map((st) => `${st.pct}%{${st.body}}`).join('');
  return `@keyframes ${newName}{${inner}}`;
}

for (const filePath of files) {
  const fullPath = path.resolve(filePath);
  if (!fs.existsSync(fullPath)) continue;

  let svg = fs.readFileSync(fullPath, 'utf8');

  // 1. Enhance each cell keyframe with a crisp hitting pop + impact flash, then clean stroke reset
  svg = svg.replace(
    /@keyframes (c[a-z0-9]+)\{(\d+(?:\.\d+)?)%\{fill:(var\(--c[1-4]\))\}(\d+(?:\.\d+)?)%,100%\{fill:var\(--ce\)\}\}/g,
    (_, name, p1, fillVar, p2) => {
      const hitStart = Math.max(0, Number(p1) - 0.15).toFixed(2);
      const hitPeak = Number(p1).toFixed(2);
      const hitEnd = Math.min(99.9, Number(p2) + 0.45).toFixed(2);
      return `@keyframes ${name}{0%,${hitStart}%{fill:${fillVar};transform:scale(1);stroke:var(--cb);stroke-width:1px}${hitPeak}%{fill:#22c55e;transform:scale(1.45);stroke:#15803d;stroke-width:1.5px}${hitEnd}%,100%{fill:var(--ce);transform:scale(1);stroke:var(--cb);stroke-width:1px}}`;
    }
  );

  // 2. Grow snake dynamically from 4 segments up to 12 segments as it eats contributions
  const s3Match = svg.match(/@keyframes s3\{((?:[^{}]|\{[^}]*\})*)\}/);
  if (s3Match) {
    const s3Body = s3Match[1];
    const extraCount = 8; // s4..s11
    const revealMilestones = [8, 18, 28, 40, 52, 64, 76, 86];
    let extraKeyframes = '';
    let extraClasses = '';
    let extraRects = '';

    for (let i = 0; i < extraCount; i++) {
      const idx = 4 + i;
      const shiftPct = (i + 1) * 0.22;
      const revealPct = revealMilestones[i];
      const kfName = `s${idx}`;
      extraKeyframes += buildTailKeyframe(s3Body, kfName, shiftPct, revealPct);
      const size = Math.max(5.5, 9.5 - i * 0.45).toFixed(1);
      const offset = ((16 - Number(size)) / 2).toFixed(1);
      const radius = (Number(size) / 3).toFixed(1);
      extraClasses += `.s.${kfName}{animation-name:${kfName};opacity:0}`;
      extraRects += `<rect class="s ${kfName}" x="${offset}" y="${offset}" width="${size}" height="${size}" rx="${radius}" ry="${radius}"/>`;
    }

    svg = svg.replace('</style>', `${extraKeyframes}${extraClasses}${EXTRA_CSS}</style>`);
    svg = svg.replace('</svg>', `${extraRects}</svg>`);
  } else {
    svg = svg.replace('</style>', `${EXTRA_CSS}</style>`);
  }

  // Round corners on bottom progress bar rects while preserving progressive light-to-dark green
  svg = svg.replace(/<rect class="u /g, '<rect rx="4" ry="4" class="u ');

  fs.writeFileSync(fullPath, svg, 'utf8');
  console.log(`Enhanced ${filePath}`);
}
