import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const CAT = '/workspace/catalog';
const F = `${CAT}/styles/hex-rooms/assets/fonts/archivo-latin-var.woff2`;
const tpRaw = (t, size, x, y) => execFileSync(`${CAT}/scripts/text-path.py`, [F, t, '--size', size, '--x', x, '--y', y, '--anchor', 'middle', '--var', 'wdth=125', '--var', 'wght=300', '--tracking', '0.06']).toString().match(/d="([^"]+)"/)[1];
const width = (d) => { const xs = [...d.matchAll(/([-\d.]+) ([-\d.]+)/g)].map((m) => +m[1]); return Math.max(...xs) - Math.min(...xs); };
// name in the plate: wide thin caps, shrunk to fit
const nameIn = (t, maxW) => { let s = 19; let d = tpRaw(t, s, 0, 0); const w = width(d); if (w > maxW) s = (s * maxW) / w; return tpRaw(t, s.toFixed(2), 132, 223); };

const HX = 128, HY = 104, HR = 74;
// classic arrow cursor, 2 px pixels: O outline, Y fill
const CURSOR = ['O', 'OO', 'OYO', 'OYYO', 'OYYYO', 'OYYYYO', 'OYYYYYO', 'OYYYYYYO', 'OYYYOOOO', 'OYOOYO', 'OO OYO', 'O   OYO', '    OO'];
const SPRITE = { o: '', y: '' };
CURSOR.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === 'O') SPRITE.o += `M${206 + i * 2} ${24 + j * 2}h2v2h-2z`; if (ch === 'Y') SPRITE.y += `M${206 + i * 2} ${24 + j * 2}h2v2h-2z`; }));
const hexPts = (cx, cy, r, rot = 0) => Array.from({ length: 6 }, (_, k) => { const a = ((k * 60 - 90 + rot) * Math.PI) / 180; return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`; }).join(' ');
let seed = 3; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const grid = (step, off = 0) => { let d = ''; for (let v = off; v <= 256 + step; v += step) d += `M${v} -${step}V${256 + step}M-${step} ${v}H${256 + step}`; return d; };

// shared frame: vignette, hex frame, sprite pointer, name plate
function frame({ name, line, plate, plateInk, bar, shadow = '#000', vignette = '#000', inner = '', bg, css = '' }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="${vignette}" stop-opacity="0"/><stop offset="1" stop-color="${vignette}" stop-opacity=".55"/></radialGradient>
  <clipPath id="hexclip"><polygon points="${hexPts(HX, HY, HR - 2)}"/></clipPath>
</defs>
<style>
  @media (prefers-reduced-motion: no-preference) {
    .sprite { animation: bob 1.6s steps(2) infinite; }${css}
  }
  @keyframes bob { 50% { transform: translate(0, -2px); } }
</style>
${bg}
<rect width="256" height="256" fill="url(#vig)"/>
<g clip-path="url(#hexclip)">${inner}</g>
<polygon points="${hexPts(HX, HY, HR)}" fill="none" stroke="${line}" stroke-width="2.5" stroke-linejoin="round"/>
<!-- yellow sprite pointer, the family mark -->
<g class="sprite" shape-rendering="crispEdges"><path d="${SPRITE.o}" fill="#000"/><path d="${SPRITE.y}" fill="#ffd93b"/></g>
<!-- name plate: left bar, cut bottom-right corner, hard offset shadow -->
<path d="M28 202h208v26l-8 8H28z" fill="${shadow}"/>
<path d="M24 198h208v26l-8 8H24z" fill="${plate}"/>
<rect x="24" y="198" width="5" height="34" fill="${bar}"/>
<path d="${nameIn(name, 180)}" fill="${plateInk}"/>
</svg>
`;
}

const rooms = {};

// ---- parent: black room, mint grid, nested hexes in the five room colours ----
{
  const cols = ['#a1c8bc', '#bdc3c9', '#f3b4ff', '#ff7912', '#ff732d'];
  let nest = '';
  cols.forEach((c, i) => { nest += `<polygon class="n" style="--i:${i}" points="${hexPts(HX, HY, 60 - i * 11)}" fill="none" stroke="${c}" stroke-width="${i === 0 ? 3 : 2.5}" stroke-linejoin="round"/>`; });
  rooms.parent = frame({
    name: 'HEX ROOMS', line: '#ffffff', plate: '#a1c8bc', plateInk: '#000', bar: '#fff',
    bg: `<rect width="256" height="256" fill="#000"/><path d="${grid(32, 8)}" stroke="#a1c8bc" stroke-opacity=".22"/>`,
    inner: `${nest}<circle cx="${HX}" cy="${HY}" r="4" fill="#ffd93b"/>`,
    css: `
    .n { animation: turn 9s cubic-bezier(.6,0,.4,1) infinite; transform-box: view-box; transform-origin: ${HX}px ${HY}px; animation-delay: calc(var(--i) * 120ms); }
    .n:nth-child(even) { animation-name: turnback; }`.replace('}', '}') + `
  }
  @keyframes turn { 0%, 20% { transform: rotate(0); } 50%, 70% { transform: rotate(60deg); } 100% { transform: rotate(120deg); }
  @keyframes turnback { 0%, 20% { transform: rotate(0); } 50%, 70% { transform: rotate(-60deg); } 100% { transform: rotate(-120deg); }`,
  });
}

// ---- home / Mint Grid: a twisting grey beam on a black stage, white grid drifting ----
{
  let beam = '';
  const N = 7;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1), x = HX - 54 + t * 108, y = HY + 42 - t * 84, shade = ['#e6e6e6', '#b9b9b9', '#8d8d8d'][i % 3];
    beam += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(-38)"><rect class="seg" style="--i:${i}" x="-13" y="-17" width="26" height="34" fill="${shade}" stroke="#fff" stroke-width="1"/></g>`;
  }
  rooms.home = frame({
    name: 'MINT GRID', line: '#ffffff', plate: '#000', plateInk: '#fff', bar: '#a1c8bc', shadow: '#ffffff', vignette: '#3d5e55',
    bg: `<rect width="256" height="256" fill="#a1c8bc"/><path class="grid" d="${grid(40)}" stroke="#fff" stroke-width="1.5" stroke-opacity=".7"/>`,
    inner: `<rect width="256" height="256" fill="#000"/><path d="${grid(16, 4)}" stroke="#a1c8bc" stroke-opacity=".18"/>${beam}`,
    css: `
    .grid { animation: drift 8s linear infinite; }
    .seg { animation: twist 2.8s ease-in-out infinite; animation-delay: calc(var(--i) * -0.18s); transform-box: fill-box; transform-origin: center; }
  }
  @keyframes drift { to { transform: translate(40px, 40px); } }
  @keyframes twist { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(.15); }`,
  });
}

// ---- blog / Grey Zine: ash room, slate stage, a ring of blocks turning, an orange tile that flips ----
{
  let ring = '';
  for (let k = 0; k < 12; k++) { const a = (k / 12) * 360; ring += `<rect x="${HX - 5}" y="${HY - 50}" width="10" height="16" fill="${k % 4 === 0 ? '#ffffff' : '#9ba0ab'}" transform="rotate(${a} ${HX} ${HY})"/>`; }
  rooms.blog = frame({
    name: 'GREY ZINE', line: '#ffeeff', plate: '#6e7281', plateInk: '#fff', bar: '#ff8000', vignette: '#2a2c33',
    bg: `<rect width="256" height="256" fill="#bdc3c9"/>`,
    inner: `<rect width="256" height="256" fill="#6e7281"/><g class="ring">${ring}</g><rect class="tile" x="${HX - 20}" y="${HY - 20}" width="40" height="40" fill="#ff8000"/><path d="M${HX - 12} ${HY - 6}h24M${HX - 12} ${HY + 2}h24M${HX - 12} ${HY + 10}h14" stroke="#1e1f24" stroke-width="3"/>`,
    css: `
    .ring { animation: spin 14s linear infinite; transform-box: view-box; transform-origin: ${HX}px ${HY}px; }
    .tile { animation: flip 3s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes flip { 0%, 40% { transform: scaleX(1); fill: #ff8000; } 50% { transform: scaleX(0); fill: #ff8000; } 51% { fill: #ffffff; } 60%, 90% { transform: scaleX(1); fill: #ffffff; } 95% { transform: scaleX(0); fill: #ffffff; } 96%, 100% { fill: #ff8000; }`,
  });
}

// ---- shop / Violet Hologram: violet grid room, a gem turning above a glowing ring ----
{
  rooms.shop = frame({
    name: 'VIOLET HOLOGRAM', line: '#f3b4ff', plate: '#ffafdf', plateInk: '#1e113e', bar: '#c3ddff', vignette: '#1e113e',
    bg: `<rect width="256" height="256" fill="#402484"/><path d="${grid(32, 0)}" stroke="#f3b4ff" stroke-opacity=".25"/>`,
    inner: `<path d="M${HX - 22} ${HY + 44}L${HX - 34} ${HY - 10}H${HX + 34}L${HX + 22} ${HY + 44}z" fill="#f3b4ff" opacity=".16"/>
<ellipse cx="${HX}" cy="${HY + 46}" rx="38" ry="9" fill="none" stroke="#f3b4ff" stroke-width="2.5"/>
<ellipse class="glow" cx="${HX}" cy="${HY + 46}" rx="30" ry="6" fill="#ffafdf" opacity=".35"/>
<g class="gem"><path d="M${HX} ${HY - 44}L${HX + 26} ${HY - 14}L${HX} ${HY + 24}L${HX - 26} ${HY - 14}z" fill="#c3ddff" fill-opacity=".25" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M${HX - 26} ${HY - 14}H${HX + 26}M${HX} ${HY - 44}V${HY + 24}" stroke="#fff" stroke-width="1.5" opacity=".7"/></g>`,
    css: `
    .gem { animation: turn 3.2s ease-in-out infinite, float 3.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    .glow { animation: pulse 3.2s ease-in-out infinite; }
  }
  @keyframes turn { 0%, 100% { scale: 1 1; } 50% { scale: -1 1; } }
  @keyframes float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -5px; } }
  @keyframes pulse { 50% { opacity: .7; }`,
  });
}

// ---- files / Ember Hex: char room glowing orange at one side, a lattice of hex cells, a travelling glow ----
{
  let cells = '', i = 0;
  const r = 13, dx = r * Math.sqrt(3);
  for (let row = -3; row <= 3; row++) for (let col = -3; col <= 3; col++) {
    const x = HX + col * dx + (row % 2 ? dx / 2 : 0), y = HY + row * r * 1.5;
    cells += `<polygon class="c" style="--i:${(col + 3) + (row + 3)}" points="${hexPts(x, y, r - 2)}" fill="#000" stroke="#ff7912" stroke-width="1.5"/>`;
    i++;
  }
  rooms.files = frame({
    name: 'EMBER HEX', line: '#ff7912', plate: '#ff7912', plateInk: '#000', bar: '#ffc27a', vignette: '#000',
    bg: `<radialGradient id="ember" cx="0" cy=".6" r="1"><stop offset="0" stop-color="#ff7912" stop-opacity=".55"/><stop offset=".6" stop-color="#24140c" stop-opacity="0"/></radialGradient><rect width="256" height="256" fill="#24140c"/><rect width="256" height="256" fill="url(#ember)"/>`,
    inner: `<rect width="256" height="256" fill="#24140c"/>${cells}`,
    css: `
    .c { animation: lit 3.6s ease-in-out infinite; animation-delay: calc(var(--i) * 0.15s - 3.6s); }
  }
  @keyframes lit { 0%, 30%, 100% { fill: #000; } 12% { fill: #ff7912; } 20% { fill: #5a2a08; }`,
  });
}

// ---- network / Orange Halftone: fog graph paper, a stippled point-cloud book tumbling ----
{
  // an open book as a halftone: dots on a fixed screen, sized by how lit each page is
  let dots = '';
  const inQuad = (px, py, q) => { let sgn = 0; for (let k = 0; k < 4; k++) { const [ax, ay] = q[k], [bx, by] = q[(k + 1) % 4]; const c = (bx - ax) * (py - ay) - (by - ay) * (px - ax); if (c !== 0) { if (sgn && Math.sign(c) !== sgn) return false; sgn = Math.sign(c); } } return true; };
  const left = [[HX, HY - 26], [HX - 46, HY - 38], [HX - 46, HY + 22], [HX, HY + 34]];
  const right = [[HX, HY - 26], [HX + 46, HY - 38], [HX + 46, HY + 22], [HX, HY + 34]];
  for (let y = HY - 44; y <= HY + 40; y += 5) for (let x = HX - 50; x <= HX + 50; x += 5) {
    const L = inQuad(x, y, left), R = inQuad(x, y, right);
    if (!L && !R) continue;
    const u = Math.abs(x - HX) / 46; // 0 at the spine
    const shade = L ? 0.35 + 0.6 * (1 - u) : 0.15 + 0.35 * u; // left page in shadow toward the spine, right page lit
    dots += `<circle cx="${x}" cy="${y}" r="${(0.5 + shade * 2).toFixed(2)}"/>`;
  }
  dots = `<g fill="#ff732d">${dots}</g><path d="M${HX} ${HY - 26}V${HY + 34}" stroke="#ff732d" stroke-width="2"/>`;
  rooms.network = frame({
    name: 'ORANGE HALFTONE', line: '#ff732d', plate: '#1a1a1a', plateInk: '#ff732d', bar: '#ff732d', vignette: '#8a8a8a',
    bg: `<rect width="256" height="256" fill="#ebebeb"/><path d="${grid(16, 0)}" stroke="#cfcfcf" stroke-width=".8"/><path d="${grid(64, 0)}" stroke="#bdbdbd" stroke-width="1.2"/>`,
    inner: `<g class="book">${dots}</g>`,
    css: `
    .book { animation: tumble 6s ease-in-out infinite; transform-box: view-box; transform-origin: ${HX}px ${HY}px; }
  }
  @keyframes tumble { 0%, 100% { transform: rotate(-8deg) scale(1, 1); } 30% { transform: rotate(4deg) scale(-.6, 1); } 55% { transform: rotate(10deg) scale(-1, .95); } 80% { transform: rotate(0deg) scale(.6, 1); }`,
  });
}

const out = { parent: 'styles/hex-rooms/cover.svg', home: 'styles/hex-rooms/variants/home/cover.svg', blog: 'styles/hex-rooms/variants/blog/cover.svg', shop: 'styles/hex-rooms/variants/shop/cover.svg', files: 'styles/hex-rooms/variants/files/cover.svg', network: 'styles/hex-rooms/variants/network/cover.svg' };
for (const [k, f] of Object.entries(out)) writeFileSync(`${CAT}/${f}`, rooms[k]);
console.log(Object.entries(rooms).map(([k, v]) => `${k} ${v.length}`).join(', '));
