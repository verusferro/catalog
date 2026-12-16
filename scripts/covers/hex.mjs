import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const CAT = new URL('../..', import.meta.url).pathname.replace(/\/$/, ''); // repo root
const F = `${CAT}/styles/hex-rooms/assets/fonts/archivo-latin-var.woff2`;
const tpRaw = (t, size, x, y, anchor = 'start') =>
  execFileSync(`${CAT}/scripts/text-path.py`, [
    F, t, '--size', String(size), '--x', String(x), '--y', String(y),
    '--anchor', anchor, '--var', 'wdth=125', '--var', 'wght=300', '--tracking', '0.07',
  ])
    .toString()
    .match(/d="([^"]+)"/)[1];

const pathWidth = (d) => {
  const xs = [...d.matchAll(/([-\d.]+) ([-\d.]+)/g)].map((m) => +m[1]);
  return Math.max(...xs) - Math.min(...xs);
};

// Two-line wide thin caps inside the lower-left cut-corner console plaque
function plaqueText(line1, line2, maxW = 136) {
  let s1 = 24;
  let d1 = tpRaw(line1, s1, 0, 0, 'start');
  if (pathWidth(d1) > maxW) s1 = (s1 * maxW) / pathWidth(d1);

  let s2 = 24;
  let d2 = tpRaw(line2, s2, 0, 0, 'start');
  if (pathWidth(d2) > maxW) s2 = (s2 * maxW) / pathWidth(d2);

  const s = Math.min(s1, s2).toFixed(2);
  return tpRaw(line1, s, 30, 189, 'start') + ' ' + tpRaw(line2, s, 30, 218, 'start');
}

const HX = 128, HY = 114, HR = 88;
// Classic arrow cursor, 2px pixels: O outline, Y fill
const CURSOR = ['O', 'OO', 'OYO', 'OYYO', 'OYYYO', 'OYYYYO', 'OYYYYYO', 'OYYYYYYO', 'OYYYOOOO', 'OYOOYO', 'OO OYO', 'O   OYO', '    OO'];
const SPRITE = { o: '', y: '' };
CURSOR.forEach((row, j) =>
  [...row].forEach((ch, i) => {
    if (ch === 'O') SPRITE.o += `M${i * 2} ${j * 2}h2v2h-2z`;
    if (ch === 'Y') SPRITE.y += `M${i * 2} ${j * 2}h2v2h-2z`;
  })
);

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

// Shared upgraded family frame: expanded hex portal + bold 2-line cut-corner console plaque + hovering sprite pointer
function frame({ lines, line, plate, plateInk, bar, shadow = '#000', vignette = '#000', inner = '', bg, css = '' }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <radialGradient id="vig" cx=".5" cy=".45" r=".78">
    <stop offset=".52" stop-color="${vignette}" stop-opacity="0"/>
    <stop offset="1" stop-color="${vignette}" stop-opacity=".6"/>
  </radialGradient>
  <clipPath id="hexclip"><polygon points="${hexPts(HX, HY, HR - 2)}"/></clipPath>
</defs>
<style>
  @media (prefers-reduced-motion: no-preference) {${css}
  }
</style>
${bg}
<rect width="256" height="256" fill="url(#vig)"/>
<g clip-path="url(#hexclip)">${inner}</g>
<polygon points="${hexPts(HX, HY, HR)}" fill="none" stroke="${line}" stroke-width="2.5" stroke-linejoin="round"/>
<!-- Bold 2-line cut-corner console plaque overlapping lower-left flank -->
<path d="M20 162h166v58l-12 12H20z" fill="${shadow}" transform="translate(4 4)"/>
<path d="M16 158h166v58l-12 12H16z" fill="${plate}" stroke="#000000" stroke-width="2"/>
<rect x="16" y="158" width="7" height="70" fill="${bar}"/>
<path d="${plaqueText(lines[0], lines[1])}" fill="${plateInk}"/>
</svg>
`;
}

const rooms = {};

// ---- parent / Hex Rooms: connected 5-room honeycomb cluster + system hub ----
{
  const R = 36, DX = 68, DY = 59, cx0 = 148, cy0 = 104;
  const cells = [
    {
      id: 'r0', x: cx0 - DX / 2, y: cy0 - DY, fill: '#10211d', stroke: '#a1c8bc', glow: '#a1c8bc',
      inner: (x, y) => `<line x1="${x - 16}" y1="${y + 12}" x2="${x + 16}" y2="${y - 12}" stroke="#a1c8bc" stroke-width="5" stroke-linecap="square"/><line x1="${x - 16}" y1="${y + 12}" x2="${x + 16}" y2="${y - 12}" stroke="#ffffff" stroke-width="1.5"/>`,
    },
    {
      id: 'r1', x: cx0 + DX / 2, y: cy0 - DY, fill: '#351d70', stroke: '#f3b4ff', glow: '#f3b4ff',
      inner: (x, y) => `<polygon points="${x},${y - 16} ${x + 11},${y} ${x},${y + 16} ${x - 11},${y}" fill="#f3b4ff" fill-opacity="0.3" stroke="#ffffff" stroke-width="1.8"/><line x1="${x - 11}" y1="${y}" x2="${x + 11}" y2="${y}" stroke="#ffffff" stroke-width="1"/>`,
    },
    {
      id: 'r2', x: cx0 - DX, y: cy0, fill: '#2a2d33', stroke: '#bdc3c9', glow: '#ffffff',
      inner: (x, y) => `<rect x="${x - 14}" y="${y - 11}" width="28" height="6" fill="#bdc3c9"/><rect x="${x - 14}" y="${y - 1}" width="20" height="4" fill="#ff8000"/><rect x="${x - 14}" y="${y + 7}" width="24" height="4" fill="#bdc3c9" opacity="0.65"/>`,
    },
    {
      id: 'r3', x: cx0, y: cy0, fill: '#08090c', stroke: '#ffffff', glow: '#ffd93b',
      inner: (x, y) => `<polygon points="${hexPts(x, y, 18)}" fill="none" stroke="#a1c8bc" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="5.5" fill="#ffd93b"/>`,
    },
    {
      id: 'r4', x: cx0 + DX, y: cy0, fill: '#261309', stroke: '#ff7912', glow: '#ff7912',
      inner: (x, y) => `<polygon points="${hexPts(x - 7, y - 4, 8)}" fill="#ff7912"/><polygon points="${hexPts(x + 8, y + 4, 8)}" fill="#ff7912" opacity="0.55"/><polygon points="${hexPts(x + 7, y - 9, 6)}" fill="#ffc27a"/>`,
    },
    {
      id: 'r5', x: cx0 + DX / 2, y: cy0 + DY, fill: '#e6e6e6', stroke: '#ff732d', glow: '#ff732d',
      inner: (x, y) => {
        let dots = '';
        for (let dy = -12; dy <= 12; dy += 8) {
          for (let dx = -12; dx <= 12; dx += 8) {
            const r = 2.6 - (Math.abs(dx) + Math.abs(dy)) * 0.05;
            dots += `<circle cx="${x + dx}" cy="${y + dy}" r="${r.toFixed(1)}" fill="#ff732d"/>`;
          }
        }
        return dots;
      },
    },
  ];
  const links = cells
    .filter((rm) => rm.id !== 'r3')
    .map((rm) => `<line x1="${cx0}" y1="${cy0}" x2="${rm.x.toFixed(1)}" y2="${rm.y.toFixed(1)}" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3 4" opacity="0.45"/>`)
    .join('\n  ');
  const roomSvg = cells
    .map((rm, idx) => `
  <g class="rm" style="--i:${idx}">
    <polygon points="${hexPts(rm.x + 3, rm.y + 3, R)}" fill="#000000" opacity="0.7"/>
    <polygon class="rm-bg" points="${hexPts(rm.x, rm.y, R)}" fill="${rm.fill}" stroke="${rm.stroke}" stroke-width="2.5" stroke-linejoin="round"/>
    ${rm.inner(rm.x, rm.y)}
    <polygon class="rm-hi" points="${hexPts(rm.x, rm.y, R - 3)}" fill="none" stroke="${rm.glow}" stroke-width="2.5" opacity="0"/>
  </g>`)
    .join('');

  rooms.parent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <radialGradient id="vig" cx=".55" cy=".42" r=".78">
    <stop offset=".5" stop-color="#000000" stop-opacity="0"/>
    <stop offset="1" stop-color="#000000" stop-opacity=".65"/>
  </radialGradient>
</defs>
<style>
  @media (prefers-reduced-motion: no-preference) {
    .sprite { animation: bob 1.6s steps(2) infinite; }
    .rm-hi { animation: scan 4.8s steps(3, end) infinite; animation-delay: calc(var(--i) * 0.8s - 4.8s); }
    .rm { animation: lift 4.8s steps(3, end) infinite; animation-delay: calc(var(--i) * 0.8s - 4.8s); }
  }
  @keyframes bob { 50% { transform: translate(0, -3px); } }
  @keyframes scan { 0%, 24%, 100% { opacity: 0; } 8%, 16% { opacity: 0.95; } }
  @keyframes lift { 0%, 24%, 100% { transform: translateY(0); } 10% { transform: translateY(-3px); } }
</style>
<rect width="256" height="256" fill="#060708"/>
<path d="${grid(32, 8)}" stroke="#a1c8bc" stroke-opacity=".2"/>
<rect width="256" height="256" fill="url(#vig)"/>
<g>${links}</g>
<g>${roomSvg}</g>
<path d="M20 162h166v58l-12 12H20z" fill="#ffffff" transform="translate(4 4)"/>
<path d="M16 158h166v58l-12 12H16z" fill="#a1c8bc" stroke="#000000" stroke-width="2"/>
<rect x="16" y="158" width="7" height="70" fill="#000000"/>
<path d="${plaqueText('HEX', 'ROOMS')}" fill="#000000"/>
<g transform="translate(174 206)" shape-rendering="crispEdges">
  <g class="sprite">
    <path d="${SPRITE.o}" fill="#000000"/>
    <path d="${SPRITE.y}" fill="#ffd93b"/>
  </g>
</g>
</svg>
`;
}

// ---- home / Mint Grid ----
{
  let beam = '';
  const N = 7;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1), x = HX - 60 + t * 120, y = HY + 46 - t * 92, shade = ['#e6e6e6', '#b9b9b9', '#8d8d8d'][i % 3];
    beam += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(-38)"><rect class="seg" style="--i:${i}" x="-14" y="-19" width="28" height="38" fill="${shade}" stroke="#fff" stroke-width="1"/></g>`;
  }
  rooms.home = frame({
    lines: ['MINT', 'GRID'], line: '#ffffff', plate: '#000', plateInk: '#fff', bar: '#a1c8bc', shadow: '#ffffff', vignette: '#3d5e55',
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

// ---- blog / Grey Zine ----
{
  let ring = '';
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * 360;
    ring += `<rect x="${HX - 5}" y="${HY - 56}" width="10" height="18" fill="${k % 4 === 0 ? '#ffffff' : '#9ba0ab'}" transform="rotate(${a} ${HX} ${HY})"/>`;
  }
  rooms.blog = frame({
    lines: ['GREY', 'ZINE'], line: '#ffeeff', plate: '#6e7281', plateInk: '#fff', bar: '#ff8000', vignette: '#2a2c33',
    bg: `<rect width="256" height="256" fill="#bdc3c9"/>`,
    inner: `<rect width="256" height="256" fill="#6e7281"/><g class="ring">${ring}</g><rect class="tile" x="${HX - 22}" y="${HY - 22}" width="44" height="44" fill="#ff8000"/><path d="M${HX - 13} ${HY - 6}h26M${HX - 13} ${HY + 2}h26M${HX - 13} ${HY + 10}h16" stroke="#1e1f24" stroke-width="3"/>`,
    css: `
    .ring { animation: spin 14s linear infinite; transform-box: view-box; transform-origin: ${HX}px ${HY}px; }
    .tile { animation: flip 3s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes flip { 0%, 40% { transform: scaleX(1); fill: #ff8000; } 50% { transform: scaleX(0); fill: #ff8000; } 51% { fill: #ffffff; } 60%, 90% { transform: scaleX(1); fill: #ffffff; } 95% { transform: scaleX(0); fill: #ffffff; } 96%, 100% { fill: #ff8000; }`,
  });
}

// ---- shop / Violet Hologram ----
{
  rooms.shop = frame({
    lines: ['VIOLET', 'HOLOGRAM'], line: '#f3b4ff', plate: '#ffafdf', plateInk: '#1e113e', bar: '#c3ddff', vignette: '#1e113e',
    bg: `<rect width="256" height="256" fill="#402484"/><path d="${grid(32, 0)}" stroke="#f3b4ff" stroke-opacity=".25"/>`,
    inner: `<path d="M${HX - 24} ${HY + 48}L${HX - 38} ${HY - 12}H${HX + 38}L${HX + 24} ${HY + 48}z" fill="#f3b4ff" opacity=".16"/>
<ellipse cx="${HX}" cy="${HY + 50}" rx="42" ry="10" fill="none" stroke="#f3b4ff" stroke-width="2.5"/>
<ellipse class="glow" cx="${HX}" cy="${HY + 50}" rx="34" ry="7" fill="#ffafdf" opacity=".35"/>
<g class="gem"><path d="M${HX} ${HY - 48}L${HX + 28} ${HY - 14}L${HX} ${HY + 28}L${HX - 28} ${HY - 14}z" fill="#c3ddff" fill-opacity=".25" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M${HX - 28} ${HY - 14}H${HX + 28}M${HX} ${HY - 48}V${HY + 28}" stroke="#fff" stroke-width="1.5" opacity=".7"/></g>`,
    css: `
    .gem { animation: turn 3.2s ease-in-out infinite, float 3.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    .glow { animation: pulse 3.2s ease-in-out infinite; }
  }
  @keyframes turn { 0%, 100% { scale: 1 1; } 50% { scale: -1 1; } }
  @keyframes float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -5px; } }
  @keyframes pulse { 50% { opacity: .7; }`,
  });
}

// ---- files / Ember Hex ----
{
  let cells = '';
  const r = 14, dx = r * Math.sqrt(3);
  for (let row = -3; row <= 3; row++) {
    for (let col = -3; col <= 3; col++) {
      const x = HX + col * dx + (row % 2 ? dx / 2 : 0), y = HY + row * r * 1.5;
      cells += `<polygon class="c" style="--i:${(col + 3) + (row + 3)}" points="${hexPts(x, y, r - 2)}" fill="#000" stroke="#ff7912" stroke-width="1.5"/>`;
    }
  }
  rooms.files = frame({
    lines: ['EMBER', 'HEX'], line: '#ff7912', plate: '#ff7912', plateInk: '#000', bar: '#ffc27a', vignette: '#000',
    bg: `<radialGradient id="ember" cx="0" cy=".6" r="1"><stop offset="0" stop-color="#ff7912" stop-opacity=".55"/><stop offset=".6" stop-color="#24140c" stop-opacity="0"/></radialGradient><rect width="256" height="256" fill="#24140c"/><rect width="256" height="256" fill="url(#ember)"/>`,
    inner: `<rect width="256" height="256" fill="#24140c"/>${cells}`,
    css: `
    .c { animation: lit 3.6s ease-in-out infinite; animation-delay: calc(var(--i) * 0.15s - 3.6s); }
  }
  @keyframes lit { 0%, 30%, 100% { fill: #000; } 12% { fill: #ff7912; } 20% { fill: #5a2a08; }`,
  });
}

// ---- network / Orange Halftone ----
{
  let dots = '';
  const inQuad = (px, py, q) => {
    let sgn = 0;
    for (let k = 0; k < 4; k++) {
      const [ax, ay] = q[k], [bx, by] = q[(k + 1) % 4];
      const c = (bx - ax) * (py - ay) - (by - ay) * (px - ax);
      if (c !== 0) { if (sgn && Math.sign(c) !== sgn) return false; sgn = Math.sign(c); }
    }
    return true;
  };
  const left = [[HX, HY - 28], [HX - 50, HY - 40], [HX - 50, HY + 24], [HX, HY + 36]];
  const right = [[HX, HY - 28], [HX + 50, HY - 40], [HX + 50, HY + 24], [HX, HY + 36]];
  for (let y = HY - 46; y <= HY + 42; y += 5) {
    for (let x = HX - 54; x <= HX + 54; x += 5) {
      const L = inQuad(x, y, left), R = inQuad(x, y, right);
      if (!L && !R) continue;
      const u = Math.abs(x - HX) / 50;
      const shade = L ? 0.35 + 0.6 * (1 - u) : 0.15 + 0.35 * u;
      dots += `<circle cx="${x}" cy="${y}" r="${(0.5 + shade * 2).toFixed(2)}"/>`;
    }
  }
  dots = `<g fill="#ff732d">${dots}</g><path d="M${HX} ${HY - 28}V${HY + 36}" stroke="#ff732d" stroke-width="2"/>`;
  rooms.network = frame({
    lines: ['ORANGE', 'HALFTONE'], line: '#ff732d', plate: '#1a1a1a', plateInk: '#ff732d', bar: '#ff732d', vignette: '#8a8a8a',
    bg: `<rect width="256" height="256" fill="#ebebeb"/><path d="${grid(16, 0)}" stroke="#cfcfcf" stroke-width=".8"/><path d="${grid(64, 0)}" stroke="#bdbdbd" stroke-width="1.2"/>`,
    inner: `<g class="book">${dots}</g>`,
    css: `
    .book { animation: tumble 6s ease-in-out infinite; transform-box: view-box; transform-origin: ${HX}px ${HY}px; }
  }
  @keyframes tumble { 0%, 100% { transform: rotate(-8deg) scale(1, 1); } 30% { transform: rotate(4deg) scale(-.6, 1); } 55% { transform: rotate(10deg) scale(-1, .95); } 80% { transform: rotate(0deg) scale(.6, 1); }`,
  });
}

const out = {
  parent: 'styles/hex-rooms/cover.svg',
  home: 'styles/hex-rooms/variants/home/cover.svg',
  blog: 'styles/hex-rooms/variants/blog/cover.svg',
  shop: 'styles/hex-rooms/variants/shop/cover.svg',
  files: 'styles/hex-rooms/variants/files/cover.svg',
  network: 'styles/hex-rooms/variants/network/cover.svg',
};
for (const [k, f] of Object.entries(out)) writeFileSync(`${CAT}/${f}`, rooms[k]);
console.log(Object.entries(rooms).map(([k, v]) => `${k} ${(v.length / 1024).toFixed(1)}KB`).join(', '));
