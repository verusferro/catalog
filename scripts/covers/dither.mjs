import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const CAT = '/workspace/catalog';
const F = 'https://github.com/google/fonts/raw/main/ofl/intertight/InterTight%5Bwght%5D.ttf';
const tp = (t, size, x, y) => execFileSync(`${CAT}/scripts/text-path.py`, [F, t, '--size', size, '--x', x, '--y', y, '--var', 'wght=800', '--tracking', '-0.03']).toString().match(/d="([^"]+)"/)[1];

const PAPER = '#f8f8f5', INK = '#1939ce', SIGNAL = '#0000f2';
const C = 4, N = 256 / C;
const B4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const thr = (i, j) => (B4[j % 4][i % 4] + 0.5) / 16;

// scene brightness (ink amount) per cell centre
const SUN = [196, 64], R = 18;
const ridge1 = (x) => 168 - 18 * Math.sin(x / 38 + 0.6) - 10 * Math.sin(x / 15 + 2); // back range
const ridge2 = (x) => 204 - 14 * Math.sin(x / 29 + 2.4) - 7 * Math.sin(x / 11);       // front range
function scene(x, y) {
  if (y > ridge2(x)) return { v: 0.7 + 0.3 * Math.min(1, (y - ridge2(x)) / 40), halo: false };
  if (y > ridge1(x)) return { v: 0.16 + 0.22 * Math.min(1, (y - ridge1(x)) / 36), halo: false };
  const d = Math.hypot(x - SUN[0], y - SUN[1]);
  if (d < R) return { v: 0, halo: false }; // drawn as a true circle below
  if (d < R + 5) return { v: 0, halo: false }; // a clean ring of paper around the disc
  return { v: 0, halo: true, d };
}
// the halo breathes: brightness 0.7 * exp(-(d - R) / (G * s)), s sweeping S0..S1..S0. A halo cell turns on once
// s exceeds its own on-scale, so the dithered glow grows outward and shrinks back instead of fading in place.
const G = 15, S0 = 0.5, S1 = 1.25, BINS = 10, T = 5;
const groups = { on: [], bins: Array.from({ length: BINS }, () => []) };
for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
  const c = scene(i * C + C / 2, j * C + C / 2), t = thr(i, j);
  if (!c.halo) { if (c.v > t) groups.on.push([i, j]); continue; }
  if (t >= 0.7) continue;
  const S = (c.d - R - 5) / (G * Math.log(0.7 / t));
  if (S < S0) groups.on.push([i, j]);
  else if (S < S1) groups.bins[Math.min(BINS - 1, Math.floor(((S - S0) / (S1 - S0)) * BINS))].push([i, j]);
}
// merge each row's runs into one subpath
const path = (cells) => {
  const rows = new Map();
  for (const [i, j] of cells) (rows.get(j) ?? rows.set(j, []).get(j)).push(i);
  let d = '';
  for (const [j, is] of rows) {
    is.sort((a, b) => a - b);
    for (let k = 0; k < is.length;) { let e = k; while (e + 1 < is.length && is[e + 1] === is[e] + 1) e++; d += `M${is[k] * C} ${j * C}h${(e - k + 1) * C}v${C}h${-(e - k + 1) * C}z`; k = e + 1; }
  }
  return d;
};
let css = '', bins = '';
groups.bins.forEach((cells, b) => {
  const f = (b + 0.5) / BINS, t1 = f * 50, t2 = 100 - t1;
  css += `@keyframes b${b} { 0%, ${t1.toFixed(1)}% { opacity: 0; } ${(t1 + 0.1).toFixed(1)}%, ${t2.toFixed(1)}% { opacity: 1; } ${(t2 + 0.1).toFixed(1)}%, 100% { opacity: 0; } }\n    .b${b} { animation: b${b} ${T}s linear infinite; }\n    `;
  // still frame: a middle-sized glow
  bins += `<path class="b${b}"${f < 0.4 ? '' : ' opacity="0"'} d="${path(cells)}"/>`;
});

// dotted rule: the style rules everything with dots
let dots = '';
for (let x = 22; x <= 234; x += 6) dots += `M${x} 116h2v2h-2z`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256" shape-rendering="crispEdges">
<style>
  @media (prefers-reduced-motion: no-preference) {
    ${css.trim()}
  }
</style>
<rect width="256" height="256" fill="${PAPER}"/>
<g fill="${SIGNAL}"><path d="${path(groups.on)}"/>${bins}<circle cx="${SUN[0]}" cy="${SUN[1]}" r="${R + 1}" shape-rendering="geometricPrecision"/></g>
<path d="${dots}" fill="${INK}"/>
<g shape-rendering="geometricPrecision" stroke-linejoin="round">
  <path d="${tp('Blue', 50, 18, 58)} ${tp('Dither', 50, 18, 104)}" fill="${INK}" stroke="${PAPER}" stroke-width="8" paint-order="stroke"/>
</g>
</svg>
`;
writeFileSync(`${CAT}/styles/blue-dither/cover.svg`, svg);
console.log(svg.length, groups.bins.map((b) => b.length).join(','));
