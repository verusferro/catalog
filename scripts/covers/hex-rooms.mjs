// Hex Rooms parent cover: a hexagon that is also the inside corner of a room. Each surface wears one of the five room
// colours and they trade places in hard steps. Plaque, lettering and sprite pointer are the family's.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const CAT = process.env.CAT ?? new URL('../..', import.meta.url).pathname.replace(/\/$/, '');
const OUT = process.argv[2] ?? `${CAT}/styles/hex-rooms/cover.svg`;
const F = `${CAT}/styles/hex-rooms/assets/fonts/archivo-latin-var.woff2`;
const tp = (t, x, y) => execFileSync(`${CAT}/scripts/text-path.py`, [F, t, '--size', '24', '--x', String(x), '--y', String(y), '--var', 'wdth=125', '--var', 'wght=300', '--tracking', '0.07']).toString().match(/d="([^"]+)"/)[1];

const CURSOR = ['O', 'OO', 'OYO', 'OYYO', 'OYYYO', 'OYYYYO', 'OYYYYYO', 'OYYYYYYO', 'OYYYOOOO', 'OYOOYO', 'OO OYO', 'O   OYO', '    OO'];
const px = (chars) => CURSOR.map((row, j) => [...row].map((c, i) => (chars.includes(c) ? `M${i} ${j}h1v1h-1z` : '')).join('')).join('');

const X = 142, Y = 118, R = 102, C = R * Math.cos(Math.PI / 6);
const n = (v) => +v.toFixed(3);
// 100 x 100 wall coordinates mapped onto each rhombus, origin at the room's far corner
const face = {
  left: `matrix(${n(-C / 100)} ${n(R / 200)} 0 ${n(-R / 100)} ${X} ${Y})`,
  right: `matrix(${n(C / 100)} ${n(R / 200)} 0 ${n(-R / 100)} ${X} ${Y})`,
  floor: `matrix(${n(-C / 100)} ${n(R / 200)} ${n(C / 100)} ${n(R / 200)} ${X} ${Y})`,
};
let lines = '';
for (let i = 20; i < 100; i += 20) lines += `M${i} 0V100M0 ${i}H100`;
const hex = (cx, cy, r) => Array.from({ length: 6 }, (_, k) => { const a = (k * 60 - 90) * Math.PI / 180; return `${n(cx + r * Math.cos(a))},${n(cy + r * Math.sin(a))}`; }).join(' ');
const outer = hex(X, Y, R);
const portal = (rim, deep, light) => `<polygon points="${hex(50, 53, 30)}" fill="${rim}"/><polygon points="${hex(50, 53, 24)}" fill="${deep}"/><path d="M50 53L${n(50 + 24 * Math.cos(Math.PI / 6))} 41V65L50 77Z" fill="${light}"/>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <path id="grid" d="${lines}" fill="none" stroke="#fff" stroke-width="1.1" stroke-opacity=".55"/>
  <linearGradient id="fall" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".55" stop-color="#000" stop-opacity="0"/></linearGradient>
  <radialGradient id="corner" cx="0" cy="0" r="1"><stop offset="0" stop-color="#000" stop-opacity=".42"/><stop offset=".6" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs>
<style>
  @media (prefers-reduced-motion: no-preference) {
    .f { animation: kfRoom 12s step-end infinite }
    .w2 { animation-delay: -4.8s } .w3 { animation-delay: -7.2s }
    .sprite { animation: kfBob 1.5s steps(2) infinite }
  }
  @keyframes kfRoom { 0% { fill: #402484 } 20% { fill: #bdc3c9 } 40% { fill: #ff8000 } 60% { fill: #a1c8bc } 80% { fill: #16181d } 100% { fill: #402484 } }
  @keyframes kfBob { 50% { transform: translate(0, -5px) } }
</style>
<rect width="256" height="256" fill="#060708"/>
<path d="${Array.from({ length: 8 }, (_, i) => `M${8 + i * 32} 0V256M0 ${8 + i * 32}H256`).join('')}" stroke="#a1c8bc" stroke-opacity=".2"/>
<polygon points="${outer}" fill="#fff" transform="translate(7 7)"/>
<g transform="${face.left}"><rect class="f" width="100.500" height="100.500" fill="#402484"/><use href="#grid"/><rect width="100" height="100" fill="url(#fall)"/>${portal('#fff', '#060708', '#a1c8bc')}</g>
<g transform="${face.right}"><rect class="f w2" width="100.500" height="100.500" fill="#ff8000"/><use href="#grid"/><rect width="100" height="100" fill="url(#fall)" opacity=".7"/><path d="M30 0V72H68V0Z" fill="#000"/><path d="M35 0V67H63V0Z" fill="#ffd93b"/><path d="M35 0V67L43 60V0Z" fill="#fff"/></g>
<g transform="${face.floor}"><rect class="f w3" width="100.500" height="100.500" fill="#a1c8bc"/><use href="#grid" stroke-opacity="1"/><rect width="100" height="100" fill="url(#corner)"/><path d="M0 35L100 20V84L0 63Z" fill="#ffd93b"/></g>
<path d="M${X} ${Y}V${Y - R}M${X} ${Y}L${n(X - C)} ${Y + R / 2}M${X} ${Y}L${n(X + C)} ${Y + R / 2}" stroke="#fff" stroke-width="2.500"/>
<polygon points="${outer}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
<path d="M20 162h166v58l-12 12H20z" fill="#fff" transform="translate(4 4)"/>
<path d="M16 158h166v58l-12 12H16z" fill="#a1c8bc" stroke="#000" stroke-width="2"/>
<rect x="16" y="158" width="7" height="70"/>
<path d="${tp('HEX', 30, 189)} ${tp('ROOMS', 30, 218)}"/>
<g transform="translate(186 172)" shape-rendering="crispEdges"><g class="sprite"><g transform="scale(4)"><path d="${px('O')}"/><path d="${px('Y')}" fill="#ffd93b"/></g></g></g>
</svg>
`;
writeFileSync(OUT, svg);
console.log(`wrote ${OUT} (${(svg.length / 1024).toFixed(1)} KB)`);
