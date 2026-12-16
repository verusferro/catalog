import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const CAT = new URL('../..', import.meta.url).pathname.replace(/\/$/, ''); // repo root

const F = 'https://github.com/google/fonts/raw/main/ofl/intertight/InterTight%5Bwght%5D.ttf';
const tp = (t, size, x, y, anchor = 'start') =>
  execFileSync(`${CAT}/scripts/text-path.py`, [
    F, t, '--size', String(size), '--x', String(x), '--y', String(y),
    '--anchor', anchor, '--var', 'wght=800', '--tracking', '-0.04',
  ])
    .toString()
    .match(/d="([^"]+)"/)[1];

const PAPER = '#f8f8f5';
const INK = '#1939ce';
const SIGNAL = '#0000f2';
const C = 4;
const N = 256 / C;
const B4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];
const thr = (i, j) => (B4[j % 4][i % 4] + 0.5) / 16;

// Breathing dithered sun in top-right (true disc + clean paper ring + 10-bin Bayer bloom)
const SUN = [196, 62];
const R = 19;

// Sweeping twin mountain ridges rising toward the right so DITHER sits cleanly in solid Signal Blue
const ridgeBack = (x) => 148 - 18 * Math.sin(x / 36 + 0.5) - 9 * Math.sin(x / 14 + 1.8) - (x / 256) * 20;
const ridgeFront = (x) => 192 - 15 * Math.sin(x / 28 + 2.2) - 6 * Math.sin(x / 11) - (x / 256) * 24;

function sample(x, y) {
  const rf = ridgeFront(x);
  if (y > rf) {
    // Solid signal blue floor below y = rf + 24 so knocked-out DITHER has razor-sharp contrast
    const depth = (y - rf) / 24;
    if (depth >= 1) return { kind: 'solid' };
    return { kind: 'ridge', v: 0.62 + 0.38 * depth };
  }
  const rb = ridgeBack(x);
  if (y > rb) {
    const depth = Math.min(1, (y - rb) / 38);
    return { kind: 'back', v: 0.14 + 0.34 * depth };
  }
  const d = Math.hypot(x - SUN[0], y - SUN[1]);
  if (d < R + 5) return { kind: 'clear' };
  return { kind: 'halo', d };
}

// 10-bin Bayer-threshold breathing sun halo (pixels genuinely grow outward and recede)
const G = 16, S0 = 0.48, S1 = 1.32, BINS = 10, T = 5.0;
const solidCells = [];
const frontCells = [];
const backCells = [];
const sunStatic = [];
const sunBins = Array.from({ length: BINS }, () => []);

for (let j = 0; j < N; j++) {
  for (let i = 0; i < N; i++) {
    const x = i * C + C / 2;
    const y = j * C + C / 2;
    const t = thr(i, j);
    const s = sample(x, y);
    if (s.kind === 'solid') {
      solidCells.push([i, j]);
    } else if (s.kind === 'ridge') {
      if (s.v > t) frontCells.push([i, j]);
    } else if (s.kind === 'back') {
      if (s.v > t) backCells.push([i, j]);
    } else if (s.kind === 'halo') {
      if (t >= 0.72) continue;
      const S = (s.d - R - 5) / (G * Math.log(0.72 / t));
      if (S < S0) sunStatic.push([i, j]);
      else if (S < S1) {
        const bin = Math.min(BINS - 1, Math.floor(((S - S0) / (S1 - S0)) * BINS));
        sunBins[bin].push([i, j]);
      }
    }
  }
}

// Merge contiguous horizontal runs per row into compact subpaths
function mergeRuns(cells) {
  const rows = new Map();
  for (const [i, j] of cells) {
    let arr = rows.get(j);
    if (!arr) { arr = []; rows.set(j, arr); }
    arr.push(i);
  }
  let d = '';
  for (const [j, is] of rows) {
    is.sort((a, b) => a - b);
    for (let k = 0; k < is.length;) {
      let e = k;
      while (e + 1 < is.length && is[e + 1] === is[e] + 1) e++;
      d += `M${is[k] * C} ${j * C}h${(e - k + 1) * C}v${C}h${-(e - k + 1) * C}z`;
      k = e + 1;
    }
  }
  return d;
}

let css = '';
let binPaths = '';
sunBins.forEach((cells, b) => {
  const f = (b + 0.5) / BINS;
  const t1 = f * 50;
  const t2 = 100 - t1;
  css += `@keyframes b${b} { 0%, ${t1.toFixed(1)}% { opacity: 0; } ${(t1 + 0.1).toFixed(1)}%, ${t2.toFixed(1)}% { opacity: 1; } ${(t2 + 0.1).toFixed(1)}%, 100% { opacity: 0; } }\n    .b${b} { animation: b${b} ${T}s linear infinite; }\n    `;
  binPaths += `<path class="b${b}"${f < 0.42 ? '' : ' opacity="0"'} d="${mergeRuns(cells)}"/>`;
});

// Swiss dotted datum rule + subtle calibration ticks
let dots = '';
for (let x = 18; x <= 142; x += 6) dots += `M${x} 90h2v2h-2z`;
let ticks = '';
for (let k = 0; k < 6; k++) ticks += `M${18 + k * 8} 102h2v${k % 2 === 0 ? 8 : 4}h-2z`;

const pBlue = tp('BLUE', 54, 16, 74, 'start');
const pDither = tp('DITHER', 50, 240, 236, 'end');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256" shape-rendering="crispEdges">
<style>
  @media (prefers-reduced-motion: no-preference) {
    ${css.trim()}
  }
</style>
<rect width="256" height="256" fill="${PAPER}"/>
<!-- Breathing Bayer-dithered sun halo & crisp sun disc -->
<g fill="${SIGNAL}">
  <path d="${mergeRuns(sunStatic)}"/>
  ${binPaths}
  <circle cx="${SUN[0]}" cy="${SUN[1]}" r="${R + 1}" shape-rendering="geometricPrecision"/>
</g>
<!-- Swiss dotted datum rule & ticks -->
<path d="${dots}" fill="${INK}"/>
<path d="${ticks}" fill="${INK}" opacity="0.65"/>
<!-- Back dithered mountain ridge in Ink Blue -->
<path d="${mergeRuns(backCells)}" fill="${INK}"/>
<!-- Front dithered mountain ridge & solid Signal Blue basin -->
<path d="${mergeRuns(frontCells)}" fill="${SIGNAL}"/>
<path d="${mergeRuns(solidCells)}" fill="${SIGNAL}"/>
<!-- Split Swiss poster typography: BLUE on paper, DITHER knocked out of Signal Blue -->
<g shape-rendering="geometricPrecision" stroke-linejoin="round">
  <path d="${pBlue}" fill="${INK}" stroke="${PAPER}" stroke-width="6" paint-order="stroke"/>
  <path d="${pDither}" fill="${PAPER}"/>
</g>
</svg>
`;

writeFileSync(`${CAT}/styles/blue-dither/cover.svg`, svg);
console.log(`wrote styles/blue-dither/cover.svg (${(svg.length / 1024).toFixed(1)} KB)`);
