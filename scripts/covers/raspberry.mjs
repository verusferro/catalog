// Raspberry Candy cover: a glossy raspberry lollipop as a die-cut sticker over the fruit-skin scales.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const CAT = process.env.CAT ?? new URL('../..', import.meta.url).pathname.replace(/\/$/, '');
const OUT = process.argv[2] ?? `${CAT}/styles/raspberry-candy/cover.svg`;
const F = 'https://github.com/google/fonts/raw/main/ofl/bagelfatone/BagelFatOne-Regular.ttf';
const tp = (t, size, x, y) => execFileSync(`${CAT}/scripts/text-path.py`, [F, t, '--size', String(size), '--x', String(x), '--y', String(y)]).toString().match(/d="([^"]+)"/)[1];
const f1 = (n) => Math.round(n);

// fruit-skin scales below the diagonal edge
let scales = '';
// lowest row first, so each scale hangs over the one below
for (let r = 0; r <= 11; r++) for (let c = 0; c <= 9; c++) {
  const x = c * 28 + (r % 2 ? 14 : 0), y = 266 - r * 19;
  if (y > 184 - x * 0.62) scales += `<use href="#sc" x="${x}" y="${y}"/>`;
}

// Raspberry: rows of drupelets around a tapering body, drawn from the silhouette toward the viewer.
const W = 57, TOP = -40, BOT = 66;
const prof = (t) => W * Math.sin(Math.PI * Math.min(1, 0.27 + t * 0.62)) ** 0.8 * (1 - 0.3 * t ** 3); // half width at height t (0 top .. 1 tip)
const beads = [];
const ROWS = 7;
for (let r = 0; r < ROWS; r++) {
  const t = (r + 0.35) / ROWS, y = TOP + t * (BOT - TOP), w = prof(t);
  const n = Math.max(3, Math.round((2 * Math.PI * w) / 25));
  for (let k = 0; k < n; k++) {
    const a = ((k + (r % 2) / 2) / n) * 2 * Math.PI;
    const z = Math.cos(a);
    if (z < -0.12) continue;
    beads.push({ x: w * 0.88 * Math.sin(a), y: y + 3 * z, z, s: (0.72 + 0.28 * z) * 14.4 });
  }
}
beads.push({ x: 0, y: BOT - 3, z: 0.6, s: 12.5 });
beads.sort((p, q) => p.z - q.z);
const tone = (b) => { const l = -b.x / 60 * 0.5 - b.y / 66 * 0.5 + b.z * 0.35; return l > 0.42 ? 'a' : l > 0.02 ? 'b' : 'c'; };
const fruit = beads.map((b) => `<use href="#d${tone(b)}" transform="translate(${f1(b.x)} ${f1(b.y)}) scale(${+(b.s / 10).toFixed(1)})"/>`).join('');
const backing = beads.filter((b) => b.z < 0.55 || b.y > 40 || b.y < -28).map((b) => `<circle cx="${f1(b.x)}" cy="${f1(b.y)}" r="${f1(b.s)}"/>`).join('');

const leaf = (a, l, w) => `<g transform="translate(0 -40) rotate(${a})"><path d="M0 4C${-w} ${-l * 0.25} ${-w * 0.9} ${-l * 0.72} 0 ${-l}C${w * 0.9} ${-l * 0.72} ${w} ${-l * 0.25} 0 4Z" fill="url(#leaf)"/><path d="M0 0Q${w * 0.18} ${-l * 0.5} 0 ${-l * 0.84}" fill="none" stroke="#e8ef00" stroke-width="2.4" stroke-linecap="round"/></g>`;
const leaves = [[-74, 40, 13], [70, 40, 13], [-34, 45, 14], [32, 45, 14]].map((v) => leaf(...v)).join('');
const leafShape = leaves.replace(/ fill="url\(#leaf\)"/g, '').replace(/<path d="M0 0Q[^>]*>/g, '');

const w1 = tp('Raspberry', 42, 14, 55), w2 = tp('Candy', 42, 14, 97);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#fffaf6"/><stop offset="1" stop-color="#ffe2d1"/></linearGradient>
  <radialGradient id="scg" cx=".5" cy=".3" r=".85"><stop offset="0" stop-color="#ff5f97"/><stop offset=".5" stop-color="#e80057"/><stop offset="1" stop-color="#a8003f"/></radialGradient>
  <path id="w1" d="${w1}"/><path id="w2" d="${w2}"/>
  <g id="sc"><circle cy="2.5" r="17" fill="#7a002d" opacity=".28"/><circle r="17" fill="url(#scg)"/></g>
  <radialGradient id="ga" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="#ff9ab0"/><stop offset=".45" stop-color="#ff2f72"/><stop offset="1" stop-color="#d6004e"/></radialGradient>
  <radialGradient id="gb" cx=".38" cy=".3" r=".78"><stop offset="0" stop-color="#ff5c8d"/><stop offset=".45" stop-color="#ee0a5a"/><stop offset="1" stop-color="#a8003f"/></radialGradient>
  <radialGradient id="gc" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#f22767"/><stop offset=".5" stop-color="#c00047"/><stop offset="1" stop-color="#6d0029"/></radialGradient>
  ${['a', 'b', 'c'].map((k) => `<g id="d${k}"><circle r="10" fill="url(#g${k})"/><ellipse cx="-3.4" cy="-4.4" rx="2.7" ry="1.7" transform="rotate(-35 -3.4 -4.4)" fill="#fff" opacity="${{ a: 0.95, b: 0.75, c: 0.4 }[k]}"/></g>`).join('\n  ')}
  <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a9cf1b"/><stop offset="1" stop-color="#2c7400"/></linearGradient>
  <linearGradient id="stick" x1="0" x2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff0e6"/><stop offset="1" stop-color="#ffbfa6"/></linearGradient>
  <linearGradient id="t1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7438"/><stop offset="1" stop-color="#ff0a5e"/></linearGradient>
  <linearGradient id="t2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff0a5e"/><stop offset="1" stop-color="#c00047"/></linearGradient>
  <filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#6b0029" flood-opacity=".38"/></filter>
  <clipPath id="edge"><path d="M-8 208C84 192 176 128 264 44V264H-8Z"/></clipPath>
</defs>
<style>
  .pop { transform: rotate(16deg) }
  @media (prefers-reduced-motion: no-preference) { .pop { animation: kfSway 4.4s ease-in-out infinite } }
  @keyframes kfSway { 0%, 100% { transform: rotate(16deg) } 50% { transform: rotate(9deg) } }
</style>
<rect width="256" height="256" fill="url(#bg)"/>
<path d="M150-8C166 26 206 50 264 54V-8Z" fill="#e6edbd"/>
<g clip-path="url(#edge)"><rect y="40" width="256" height="216" fill="#c40047"/>${scales}</g>
<path d="M-8 208C84 192 176 128 264 44" fill="none" stroke="#ffd8c7" stroke-width="7"/>
<path d="M-8 205.500C84 189.500 176 125.500 264 41.500" fill="none" stroke="#fff" stroke-width="2.5"/>
<g transform="translate(134 274)"><g class="pop"><g transform="translate(0 -127) scale(.87)">
  <g fill="#fff" stroke="#fff" stroke-width="12" stroke-linejoin="round" filter="url(#sh)"><rect x="-6" y="50" width="12" height="130" rx="6"/>${backing}<ellipse cx="0" cy="8" rx="50" ry="46"/>${leafShape}</g>
  <rect x="-6" y="50" width="12" height="130" rx="6" fill="url(#stick)"/>
  <ellipse cx="0" cy="8" rx="50" ry="48" fill="#8a0034"/>
  ${fruit}
  ${leaves}
</g></g></g>
<g stroke-linejoin="round">
  <g fill="none" stroke="#ffb9a3" stroke-width="10" transform="translate(0 3.500)"><use href="#w1"/><use href="#w2"/></g>
  <g fill="none" stroke="#fff" stroke-width="9"><use href="#w1"/><use href="#w2"/></g>
  <use href="#w1" fill="url(#t1)"/><use href="#w2" fill="url(#t2)"/>
</g>
</svg>
`;
writeFileSync(OUT, svg);
console.log(`wrote ${OUT} (${(svg.length / 1024).toFixed(1)} KB)`);
