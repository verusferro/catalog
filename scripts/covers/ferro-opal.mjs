// Ferro Opal cover: a black opal cabochon in a hammered copper bezel on a hammered iron plate.
// Materials are rendered per pixel (Voronoi facets for metal, layered lattice cells for the stone) and embedded as WebP;
// the stone has three lamp positions that crossfade, so its fire moves from cell to cell.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const CAT = process.env.CAT ?? new URL('../..', import.meta.url).pathname.replace(/\/$/, '');
const OUT = process.argv[2] ?? `${CAT}/styles/ferro-opal/cover.svg`;
const sharp = createRequire(`${CAT}/`)('sharp');

const F = 'https://github.com/google/fonts/raw/main/ofl/syne/Syne%5Bwght%5D.ttf';
const tp = (t, size, x, y) => execFileSync(`${CAT}/scripts/text-path.py`, [F, t, '--size', String(size), '--x', String(x), '--y', String(y), '--var', 'wght=800', '--tracking', '-0.02'])
  .toString().match(/d="([^"]+)"/)[1];

// ---------- maths ----------
const fract = (x) => x - Math.floor(x);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const rnd = (x, y, k) => fract(Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453);
const norm = (v) => { const l = Math.hypot(...v); return v.map((c) => c / l); };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function voronoi(x, y, seed, jitter = 0.85) {
  const ix = Math.floor(x), iy = Math.floor(y);
  let d1 = 9, d2 = 9, id = [0, 0], r = [0, 0];
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const cx = ix + i, cy = iy + j;
    const px = cx + 0.5 + (rnd(cx, cy, seed) - 0.5) * jitter - x, py = cy + 0.5 + (rnd(cx, cy, seed + 1) - 0.5) * jitter - y;
    const d = Math.hypot(px, py);
    if (d < d1) { d2 = d1; d1 = d; id = [cx, cy]; r = [-px, -py]; } else if (d < d2) d2 = d;
  }
  return { edge: d2 - d1, id, r };
}
// spectral hue, 0 violet .. 1 red
const SPEC = [[0, [92, 40, 235]], [0.2, [28, 92, 255]], [0.38, [0, 200, 235]], [0.54, [20, 232, 140]], [0.7, [190, 240, 40]], [0.83, [255, 170, 20]], [1, [255, 50, 40]]];
function spectrum(t) {
  t = clamp(t);
  for (let i = 1; i < SPEC.length; i++) if (t <= SPEC[i][0]) {
    const [a, ca] = SPEC[i - 1], [b, cb] = SPEC[i];
    return ca.map((c, k) => mix(c, cb[k], (t - a) / (b - a)) / 255);
  }
  return SPEC.at(-1)[1].map((c) => c / 255);
}

// ---------- geometry (cover units) ----------
const C = { x: 154, y: 167, rx: 78, ry: 61, a: -24 * Math.PI / 180, bezel: 13.5 };
const local = (x, y) => { const dx = x - C.x, dy = y - C.y, c = Math.cos(C.a), s = Math.sin(C.a); return [dx * c + dy * s, -dx * s + dy * c]; };
const L = norm([-0.55, -0.62, 0.62]);
const H = norm([L[0], L[1], L[2] + 1]);

// hammered metal: every blow leaves a shallow dish, so each facet catches the lamp on its own
function metal(x, y, base, scale, seed, n0, tilt = 0.34, dish = 0.55, crack = 0.55) {
  const v = voronoi(x / scale, y / scale, seed);
  const n = norm([n0[0] + (rnd(...v.id, seed + 5) - 0.5) * tilt + v.r[0] * dish, n0[1] + (rnd(...v.id, seed + 6) - 0.5) * tilt + v.r[1] * dish, n0[2]]);
  const dif = Math.max(0, dot(n, L)), sp = Math.max(0, dot(n, H));
  const crease = smooth(0, 0.07, v.edge);
  return base.map((c, k) => (c * (0.1 + 0.95 * dif ** 1.4) + mix(c, 1, 0.35) * 0.75 * sp ** 26 + [1, 0.93, 0.85][k] * 0.5 * sp ** 120) * mix(crack, 1, crease));
}

function plate(x, y) {
  const [u, w] = local(x, y);
  const outer = Math.hypot(u / (C.rx + C.bezel), w / (C.ry + C.bezel));
  if (outer <= 1) {
    // half-round bezel: the normal rolls from the outside edge over to the stone
    const inner = Math.hypot(u / C.rx, w / C.ry);
    const k = clamp((1 - outer) / Math.max(1e-6, (1 - outer) + Math.max(0, inner - 1)));
    const dir = norm([x - C.x, y - C.y, 0]);
    const roll = mix(1.15, -0.8, k);
    const col = metal(x, y, [0.95, 0.47, 0.25], 12.5, 31, [dir[0] * roll, dir[1] * roll, 0.8], 0.3, 0.26, 0.74);
    const seat = smooth(0, 0.14, 1 - k); // dark line where the stone sits
    return col.map((c) => c * mix(0.25, 1, seat));
  }
  const lamp = Math.exp(-(((x - 40) / 170) ** 2 + ((y - 30) / 170) ** 2));
  const col = metal(x, y, [0.2, 0.26, 0.34], 44, 7, [0, 0, 1], 0.42, 0.16, 0.8);
  const [su, sw] = local(x - 7, y - 10); // the setting's shadow, away from the lamp
  const shade = mix(0.22, 1, smooth(0.98, 1.2, Math.hypot(su / (C.rx + C.bezel), sw / (C.ry + C.bezel))));
  return col.map((c) => c * mix(0.2, 0.7, lamp) * shade);
}

function stone(x, y, phase) {
  const [u, w] = local(x, y);
  const r = Math.hypot(u / C.rx, w / C.ry);
  const z = Math.sqrt(Math.max(0, 1 - Math.min(1, r) ** 2));
  let col = [0.006, 0.016, 0.07];
  // three depths of silica lattice; the dome bends the view, so deeper cells slide toward the rim
  for (const [depth, scale, seed, gain] of [[0.55, 30, 11, 0.4], [0.28, 24, 23, 0.7], [0, 27, 47, 1.15]]) {
    const lens = 1 - depth * 0.35 * z;
    const v = voronoi((u * lens + 200) / scale, (w * lens + 200) / (scale * 0.86), seed, 0.95);
    const own = rnd(...v.id, seed + 3);
    const lit = 0.5 + 0.5 * Math.cos(2 * Math.PI * (own + phase) + v.r[0] * 1.1 - v.r[1] * 0.8);
    const fire = smooth(0.42, 0.98, lit);
    // mostly green to blue, one cell in five burns orange
    const h = rnd(...v.id, seed + 4);
    const hue = (h > 0.84 ? 0.93 : 0.12 + h * 0.5) + v.r[0] * 0.16 + v.r[1] * 0.1 + 0.05 * Math.cos(2 * Math.PI * phase);
    const a = 2 * Math.PI * rnd(...v.id, seed + 8);
    const grain = 0.88 + 0.12 * Math.sin((u * Math.cos(a) + w * Math.sin(a)) * 2.4);
    const seam = smooth(-0.02, 0.2, v.edge);
    const k = gain * fire * grain * seam;
    const s = spectrum(hue);
    col = col.map((c, i) => c * (1 - clamp(k * 1.25)) + s[i] ** 1.5 * k);
  }
  const body = mix(0.2, 1, smooth(0, 0.62, z));
  const lamp = 0.72 + 0.45 * Math.exp(-(((u + 30) / 70) ** 2 + ((w + 24) / 52) ** 2));
  return col.map((c) => 1 - Math.exp(-c * body * lamp * 2.1));
}

// ---------- raster ----------
async function raster(box, px, quality, fn, alpha) {
  const w = Math.round(box.w * px), h = Math.round(box.h * px), ch = alpha ? 4 : 3, buf = Buffer.alloc(w * h * ch), S = 3;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const acc = [0, 0, 0];
    for (let q = 0; q < S * S; q++) {
      const c = fn(box.x + (i + ((q % S) + 0.5) / S) / px, box.y + (j + (Math.floor(q / S) + 0.5) / S) / px);
      for (let k = 0; k < 3; k++) acc[k] += clamp(c[k]) / (S * S);
    }
    const o = (j * w + i) * ch;
    for (let k = 0; k < 3; k++) buf[o + k] = Math.round(255 * acc[k] ** (1 / 1.25));
    if (alpha) buf[o + 3] = 255;
  }
  const webp = await sharp(buf, { raw: { width: w, height: h, channels: ch } }).webp({ quality, effort: 6, smartSubsample: true }).toBuffer();
  return { uri: `data:image/webp;base64,${webp.toString('base64')}`, kb: webp.length / 1024 };
}
const B = { x: 78, y: 98, w: 152, h: 138 };
const bg = await raster({ x: 0, y: 0, w: 256, h: 256 }, 1.6, 50, plate);
const fires = [];
for (const p of [0, 1 / 3, 2 / 3]) fires.push(await raster(B, 1.6, 52, (x, y) => stone(x, y, p)));
console.log('kb', bg.kb.toFixed(1), fires.map((f) => f.kb.toFixed(1)).join(' '));

const oval = (g, extra = '') => `<ellipse cx="${C.x}" cy="${C.y}" rx="${C.rx + g}" ry="${C.ry + g}" transform="rotate(${C.a * 180 / Math.PI} ${C.x} ${C.y})" ${extra}/>`;
const ferro = tp('FERRO', 36, 15, 47), opal = tp('OPAL', 36, 15, 80.5);
const img = (f, b, attrs = '') => `<image href="${f.uri}" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" preserveAspectRatio="none" ${attrs}/>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <clipPath id="stone">${oval(0.6)}</clipPath>
  <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#dfe7ef"/><stop offset="1" stop-color="#9fb0c2"/></linearGradient>
  <clipPath id="word"><path d="${opal}"/></clipPath>
  <filter id="lift" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="linear" slope=".85" intercept=".2"/><feFuncG type="linear" slope=".72" intercept=".42"/><feFuncB type="linear" slope=".6" intercept=".5"/></feComponentTransfer></filter>
  <radialGradient id="gloss" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".45" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf6ff" stop-opacity=".34"/><stop offset="1" stop-color="#eaf6ff" stop-opacity="0"/></linearGradient>
</defs>
<style>
  .b, .c { opacity: 0 }
  @media (prefers-reduced-motion: no-preference) {
    .b { animation: kfB 7.5s ease-in-out infinite }
    .c { animation: kfC 7.5s ease-in-out infinite }
    .g { animation: kfG 7.5s ease-in-out infinite }
  }
  @keyframes kfB { 0%, 100% { opacity: 0 } 33%, 66% { opacity: 1 } 67%, 99.9% { opacity: 0 } }
  @keyframes kfC { 0%, 33% { opacity: 0 } 66% { opacity: 1 } 100% { opacity: 0 } }
  @keyframes kfG { 0%, 100% { transform: translate(0, 0) } 50% { transform: translate(15px, -6px) } }
</style>
${img(bg, { x: 0, y: 0, w: 256, h: 256 })}
<g clip-path="url(#stone)">
  ${img(fires[0], B, 'id="f0"')}
  <g class="b">${img(fires[1], B, 'id="f1"')}</g>
  <g class="c">${img(fires[2], B, 'id="f2"')}</g>
  <g transform="rotate(${C.a * 180 / Math.PI} ${C.x} ${C.y})">
    <path d="M84 156C92 126 122 110 154 110C186 110 214 124 224 150C206 137 184 131 154 131C124 131 102 140 84 156Z" fill="url(#sky)"/>
    <ellipse class="g" cx="126" cy="137" rx="13" ry="7" fill="url(#gloss)"/>
  </g>
</g>
<g fill="#03060a" opacity=".7" transform="translate(1.2 2.6)"><path d="${ferro}"/><path d="${opal}"/></g>
<path d="${ferro}" fill="url(#steel)"/>
<g clip-path="url(#word)"><g transform="translate(-101 -65) scale(1.22 .86)" filter="url(#lift)"><use href="#f0"/><use href="#f1" class="b"/><use href="#f2" class="c"/></g></g>
</svg>
`;
writeFileSync(OUT, svg);
console.log(`wrote ${OUT} (${(svg.length / 1024).toFixed(1)} KB)`);
