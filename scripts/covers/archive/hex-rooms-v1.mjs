import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const CAT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, ''); // repo root
const OUT = '/tmp/covers-v2';
mkdirSync(OUT, { recursive: true });

const F = `${CAT}/styles/hex-rooms/assets/fonts/archivo-latin-var.woff2`;
const tpRaw = (t, size, x, y, anchor = 'start') =>
  execFileSync(`${CAT}/scripts/text-path.py`, [
    F, t, '--size', String(size), '--x', String(x), '--y', String(y),
    '--anchor', anchor, '--var', 'wdth=125', '--var', 'wght=300', '--tracking', '0.07',
  ])
    .toString()
    .match(/d="([^"]+)"/)[1];

// Classic arrow cursor (exact family mark from hex.mjs, 2px pixels)
const CURSOR = ['O', 'OO', 'OYO', 'OYYO', 'OYYYO', 'OYYYYO', 'OYYYYYO', 'OYYYYYYO', 'OYYYOOOO', 'OYOOYO', 'OO OYO', 'O   OYO', '    OO'];
const SPRITE = { o: '', y: '' };
CURSOR.forEach((row, j) =>
  [...row].forEach((ch, i) => {
    if (ch === 'O') SPRITE.o += `M${i * 2} ${j * 2}h2v2h-2z`;
    if (ch === 'Y') SPRITE.y += `M${i * 2} ${j * 2}h2v2h-2z`;
  })
);

const HX = 128, HY = 124, HR = 96;
const hexPts = (cx, cy, r, rot = 0) =>
  Array.from({ length: 6 }, (_, k) => {
    const a = ((k * 60 - 90 + rot) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(' ');

const grid = (step, off = 0) => {
  let d = '';
  for (let v = off; v <= 256 + step; v += step) {
    d += `M${v} -${step}V${256 + step}M-${step} ${v}H${256 + step}`;
  }
  return d;
};

// Five room colours rotating inside the expanded hex portal
const cols = ['#a1c8bc', '#bdc3c9', '#f3b4ff', '#ff7912', '#ff732d'];
let nest = '';
cols.forEach((c, i) => {
  nest += `<polygon class="n" style="--i:${i}" points="${hexPts(HX, HY, 75 - i * 13)}" fill="none" stroke="${c}" stroke-width="${i === 0 ? 3.5 : 2.5}" stroke-linejoin="round"/>`;
});

const pHex = tpRaw('HEX', 26, 30, 188, 'start');
const pRooms = tpRaw('ROOMS', 26, 30, 218, 'start');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <radialGradient id="vig" cx=".5" cy=".45" r=".78">
    <stop offset=".52" stop-color="#000000" stop-opacity="0"/>
    <stop offset="1" stop-color="#000000" stop-opacity=".62"/>
  </radialGradient>
  <clipPath id="hexclip">
    <polygon points="${hexPts(HX, HY, HR - 2)}"/>
  </clipPath>
</defs>
<style>
  @media (prefers-reduced-motion: no-preference) {
    .sprite { animation: bob 1.6s steps(2) infinite; }
    .n { animation: turn 9s cubic-bezier(.6,0,.4,1) infinite; transform-box: view-box; transform-origin: ${HX}px ${HY}px; animation-delay: calc(var(--i) * 120ms); }
    .n:nth-child(even) { animation-name: turnback; }
    .core { animation: corePulse 3s steps(3) infinite; }
  }
  @keyframes bob { 50% { transform: translate(0, -3px); } }
  @keyframes turn { 0%, 20% { transform: rotate(0); } 50%, 70% { transform: rotate(60deg); } 100% { transform: rotate(120deg); } }
  @keyframes turnback { 0%, 20% { transform: rotate(0); } 50%, 70% { transform: rotate(-60deg); } 100% { transform: rotate(-120deg); } }
  @keyframes corePulse { 50% { opacity: 0.45; } }
</style>

<!-- Dark console room with mint technical grid -->
<rect width="256" height="256" fill="#050607"/>
<path d="${grid(32, 8)}" stroke="#a1c8bc" stroke-opacity=".22"/>
<rect width="256" height="256" fill="url(#vig)"/>

<!-- Expanded hex portal with rotating 5-room rings -->
<g clip-path="url(#hexclip)">
  ${nest}
  <circle class="core" cx="${HX}" cy="${HY}" r="5" fill="#ffd93b"/>
</g>
<polygon points="${hexPts(HX, HY, HR)}" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linejoin="round"/>

<!-- Integrated cut-corner console plaque overlapping the lower-left flank of the hex -->
<path d="M20 162h166v58l-12 12H20z" fill="#ffffff" transform="translate(4 4)"/>
<path d="M16 158h166v58l-12 12H16z" fill="#a1c8bc" stroke="#000000" stroke-width="2"/>
<rect x="16" y="158" width="7" height="70" fill="#000000"/>
<path d="${pHex}" fill="#000000"/>
<path d="${pRooms}" fill="#000000"/>

<!-- Yellow sprite pointer hovering right on the plaque's cut corner -->
<g transform="translate(174 206)" shape-rendering="crispEdges">
  <g class="sprite">
    <path d="${SPRITE.o}" fill="#000000"/>
    <path d="${SPRITE.y}" fill="#ffd93b"/>
  </g>
</g>
</svg>
`;

writeFileSync(`${OUT}/hex-rooms.svg`, svg);
console.log(`wrote ${OUT}/hex-rooms.svg (${(svg.length / 1024).toFixed(1)} KB)`);
