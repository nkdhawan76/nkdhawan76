import fs from 'node:fs';
import path from 'node:path';

const files = [
  'dist/github-contribution-grid-snake.svg',
  'dist/github-contribution-grid-snake-dark.svg',
];

const EXTRA_CSS = `
.c{transform-box:fill-box;transform-origin:center}
.u{rx:4px;ry:4px;fill:#14532d !important;filter:drop-shadow(0 0 3px rgba(20,83,45,0.45))}
.u0{fill:#14532d !important}
.u1,.u2{fill:#166534 !important}
.u3,.u4,.u5,.u6,.u7{fill:#15803d !important}
.s{filter:drop-shadow(0 0 4px rgba(139,92,246,0.7))}
.s0{transform-box:fill-box;transform-origin:center}
`;

for (const filePath of files) {
  const fullPath = path.resolve(filePath);
  if (!fs.existsSync(fullPath)) continue;

  let svg = fs.readFileSync(fullPath, 'utf8');

  // Enhance each cell keyframe with a crisp hitting pop + impact flash right when eaten
  // Original pattern: @keyframes c0{56.51%{fill:var(--c1)}56.53%,100%{fill:var(--ce)}}
  svg = svg.replace(
    /@keyframes (c[a-z0-9]+)\{(\d+(?:\.\d+)?)%\{fill:(var\(--c[1-4]\))\}(\d+(?:\.\d+)?)%,100%\{fill:var\(--ce\)\}\}/g,
    (_, name, p1, fillVar, p2) => {
      const hitStart = Math.max(0, Number(p1) - 0.15).toFixed(2);
      const hitPeak = Number(p1).toFixed(2);
      const hitEnd = Math.min(99.9, Number(p2) + 0.45).toFixed(2);
      return `@keyframes ${name}{0%,${hitStart}%{fill:${fillVar};transform:scale(1)}${hitPeak}%{fill:#22c55e;transform:scale(1.45);stroke:#15803d;stroke-width:1.5px}${hitEnd}%,100%{fill:var(--ce);transform:scale(1)}}`;
    }
  );

  // Inject enhanced CSS rules right before </style>
  svg = svg.replace('</style>', `${EXTRA_CSS}</style>`);

  // Round corners on bottom progress bar rects
  svg = svg.replace(/<rect class="u /g, '<rect rx="4" ry="4" class="u ');

  fs.writeFileSync(fullPath, svg, 'utf8');
  console.log(`Enhanced ${filePath}`);
}
