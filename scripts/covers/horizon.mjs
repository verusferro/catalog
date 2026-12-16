import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const CAT = new URL('../..', import.meta.url).pathname.replace(/\/$/, ''); // repo root
const OUT = join(CAT, 'styles/pixel-horizon/cover.svg');

const sharp = createRequire(join(CAT, 'package.json'))('sharp');
const F = 'https://github.com/google/fonts/raw/main/ofl/geist/Geist%5Bwght%5D.ttf';
const tp = (t, size, x, y, w = 600, tr = -0.04) =>
  execFileSync(join(CAT, 'scripts/text-path.py'), [
    F, t, '--size', String(size), '--x', String(x), '--y', String(y),
    '--var', `wght=${w}`, '--tracking', String(tr),
  ]).toString().match(/d="([^"]+)"/)[1];

// Exact poster_bg.wasm WGSL hue-rotated palette (Tern orientation = 329 deg)
const rotm = (deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return [
    [0.213 + c * 0.787 - s * 0.213, 0.715 - c * 0.715 - s * 0.715, 0.072 - c * 0.072 + s * 0.928],
    [0.213 - c * 0.213 + s * 0.143, 0.715 + c * 0.285 + s * 0.14, 0.072 - c * 0.072 - s * 0.283],
    [0.213 - c * 0.213 - s * 0.787, 0.715 - c * 0.715 + s * 0.715, 0.072 + c * 0.928 + s * 0.072],
  ];
};
const M = rotm(329);
const clamp = (v) => Math.round(Math.min(255, Math.max(0, v)));
const rot = (v) => M.map((r) => clamp(r[0] * v[0] + r[1] * v[1] + r[2] * v[2]));
const SKY = rot([56, 189, 248]);
const VIOLET = rot([192, 132, 252]);
const PLUM = rot([70, 15, 85]);
const BLACK = [5, 5, 7];
const TAU = Math.PI * 2;

function hashU32(value) {
  let mixed = value >>> 0;
  mixed = Math.imul((mixed ^ (mixed >>> 16)) >>> 0, 0x7feb352d) >>> 0;
  mixed = Math.imul((mixed ^ (mixed >>> 15)) >>> 0, 0x846ca68b) >>> 0;
  return (mixed ^ (mixed >>> 16)) >>> 0;
}
const random01 = (v) => (hashU32(v) >>> 8) / 16777216;

// Slightly bolder concave eclipse sweep so the dithered corona commands more presence at 44px
const W = 256;
const CX = 274, CY = -74, R = 326;
const SCALE = 0.44;
const A0 = Math.atan2(256 - CY, 224 - CX) - 0.04;
const A1 = Math.atan2(104 - CY, 0 - CX) + 0.04;

function vignette(x, y) {
  const dx = x - W * 0.5, dy = y - W * 0.5;
  const n = Math.hypot(dx, dy) / (1600 * SCALE);
  return Math.max(0.3, 1 - n * n * n);
}

const CELL = 4;
const FRAMES = 4;
const framePngs = [];
for (let f = 0; f < FRAMES; f++) {
  const px = Buffer.alloc(W * W * 4);
  const simFrame = f * 30;
  const glimmerPhase = (f / FRAMES) * TAU;
  const cols = Math.ceil(W / CELL);

  for (let y = 0; y < W; y += CELL) {
    for (let x = 0; x < W; x += CELL) {
      const dx = x + CELL * 0.5 - CX, dy = y + CELL * 0.5 - CY;
      const radial = Math.hypot(dx, dy);
      const rimDist = radial - R;
      const cellIndex = (y / CELL) * cols + (x / CELL);

      if (rimDist < 0) {
        if (f === 0) {
          const gv = random01((cellIndex ^ 0xc2b2ae35) >>> 0);
          let c = BLACK;
          if (gv < 0.05) c = gv < 0.025 ? [2, 2, 3] : [14, 15, 20];
          for (let dj = 0; dj < CELL; dj++) {
            for (let di = 0; di < CELL; di++) {
              const o = ((y + dj) * W + (x + di)) * 4;
              px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = 255;
            }
          }
        }
        continue;
      }

      const shade = vignette(x + CELL * 0.5, y + CELL * 0.5);
      const theta = Math.atan2(dy, dx);
      const glim = 1 + 0.22 * Math.sin(theta * 14 - glimmerPhase);

      let ink = null;
      if (rimDist < 4.5) {
        ink = SKY.map((c) => clamp(c * shade * glim));
      } else {
        const skyP = Math.exp(-rimDist / (18.0 * SCALE));
        const violetP = Math.exp(-rimDist / (132.0 * SCALE)) * Math.min(1, rimDist / (10.0 * SCALE)) * 0.9;
        const plumP = Math.exp(-rimDist / (600.0 * SCALE)) * Math.min(1, rimDist / (30.0 * SCALE)) * 0.74;
        const total = Math.min(1, skyP + violetP + plumP);

        if (total > 0.003) {
          const bucket = hashU32(cellIndex ^ 0x85ebca6b) % 90;
          const generation = Math.floor((simFrame + 89 - bucket) / 90);
          const roll = random01((cellIndex ^ Math.imul(generation, 0xc2b2ae35) ^ 0x20260712) >>> 0);
          if (roll < skyP) ink = SKY.map((c) => clamp(c * shade * glim));
          else if (roll < skyP + violetP) ink = VIOLET.map((c) => clamp(c * shade));
          else if (roll < total) ink = PLUM.map((c) => clamp(c * shade));
        }
      }

      const outC = ink ?? BLACK;
      for (let dj = 0; dj < CELL; dj++) {
        for (let di = 0; di < CELL; di++) {
          const o = ((y + dj) * W + (x + di)) * 4;
          px[o] = outC[0]; px[o + 1] = outC[1]; px[o + 2] = outC[2]; px[o + 3] = 255;
        }
      }
    }
  }

  const buf = await sharp(px, { raw: { width: W, height: W, channels: 4 } })
    .png({ palette: true, colours: 16, compressionLevel: 9 })
    .toBuffer();
  framePngs.push(buf);
}

// Migrating silver dust particles drifting radially into the dark eclipse interior
let dust = '';
for (let i = 0; i < 48; i++) {
  const seed = hashU32((i ^ 0xa511e9b3) >>> 0);
  const thetaBase = A0 + (A1 - A0) * random01(seed);
  const maxDepth = Math.max(18 * SCALE, 122 * (1 - Math.cbrt(random01(seed ^ 0x63d83595))));
  const staticFrac = 0.14 + random01(seed ^ 0xc2b2ae35) * 0.72;
  const wanderAmp = (random01(seed ^ 0x27d4eb2f) - 0.5) * 8.5;

  const ptAt = (frac) => {
    const depth = maxDepth * frac;
    const rad = R - depth;
    const th = thetaBase + (wanderAmp * Math.sin(frac * Math.PI)) / Math.max(rad, 1);
    return [CX + rad * Math.cos(th), CY + rad * Math.sin(th)];
  };

  const [x0, y0] = ptAt(staticFrac);
  const [xStart, yStart] = ptAt(0);
  const [xMid, yMid] = ptAt(0.5);
  const [xEnd, yEnd] = ptAt(1);
  if (x0 < 4 || x0 > W - 26 || y0 < 4 || y0 > W - 6) continue;
  if (yEnd < 120 && xEnd < 205) continue;

  const s = random01(seed ^ 0x165667b1) < 0.45 ? 4 : 3;
  const op = (0.7 + 0.3 * vignette(x0, y0)).toFixed(2);
  const staticOp = (Number(op) * Math.min(1, staticFrac / 0.16, (1 - staticFrac) / 0.25)).toFixed(2);
  const dur = (4.2 + random01(seed ^ 0x9e3779b9) * 3.4).toFixed(1);
  const del = (-staticFrac * Number(dur)).toFixed(2);

  dust += `<rect class="p" x="${Math.round(x0)}" y="${Math.round(y0)}" width="${s}" height="${s}" opacity="${staticOp}" style="--ax:${(xStart - x0).toFixed(1)}px;--ay:${(yStart - y0).toFixed(1)}px;--mx:${(xMid - x0).toFixed(1)}px;--my:${(yMid - y0).toFixed(1)}px;--bx:${(xEnd - x0).toFixed(1)}px;--by:${(yEnd - y0).toFixed(1)}px;--op:${op};animation-duration:${dur}s;animation-delay:${del}s"/>`;
}

// Right-edge signature tick-mark reading rail (8 ticks + animated active cyan bar)
let ticks = '';
for (let k = 0; k < 8; k++) {
  const y = 26 + k * 14;
  ticks += `<rect x="232" y="${y}" width="${k % 3 === 0 ? 10 : 6}" height="2" fill="#96969c" opacity="0.45"/>`;
}

const pKicker = tp('01', 12, 20, 32, 500, 0.08);
const pPixel = tp('Pixel', 48, 18, 76, 600, -0.045);
const pHorizon = tp('Horizon', 48, 18, 122, 600, -0.045);

const imgTag = (buf, cls = '') =>
  `<image${cls ? ` class="${cls}"` : ''} href="data:image/png;base64,${buf.toString('base64')}" width="256" height="256" style="image-rendering:pixelated"/>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <linearGradient id="tt" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#34e4c9"/>
    <stop offset="0.58" stop-color="#44cfff"/>
    <stop offset="1" stop-color="#8f9bff"/>
  </linearGradient>
  <linearGradient id="hz" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#ededed"/>
    <stop offset="0.72" stop-color="#ededed"/>
    <stop offset="1" stop-color="#f84fcc"/>
  </linearGradient>
</defs>
<style>
  .cf { opacity: 0; }
  @media (prefers-reduced-motion: no-preference) {
    .f1 { animation: f1 6.4s linear infinite; }
    .f2 { animation: f2 6.4s linear infinite; }
    .f3 { animation: f3 6.4s linear infinite; }
    .p { animation: drift linear infinite; }
    .rail { animation: railScan 6.4s steps(8, end) infinite; }
  }
  @keyframes f1 { 0% { opacity: 0; } 25%, 50% { opacity: 1; } 50.01%, 100% { opacity: 0; } }
  @keyframes f2 { 0%, 25% { opacity: 0; } 50%, 75% { opacity: 1; } 75.01%, 100% { opacity: 0; } }
  @keyframes f3 { 0%, 50% { opacity: 0; } 75%, 100% { opacity: 1; } }
  @keyframes drift {
    0% { transform: translate(var(--ax), var(--ay)); opacity: 0; }
    14% { opacity: var(--op); }
    50% { transform: translate(var(--mx), var(--my)); opacity: var(--op); }
    76% { opacity: var(--op); }
    100% { transform: translate(var(--bx), var(--by)); opacity: 0; }
  }
  @keyframes railScan {
    0% { transform: translateY(0px); }
    100% { transform: translateY(112px); }
  }
</style>
${imgTag(framePngs[0])}
${imgTag(framePngs[1], 'cf f1')}
${imgTag(framePngs[2], 'cf f2')}
${imgTag(framePngs[3], 'cf f3')}
<g fill="#f0f2f8" shape-rendering="crispEdges">${dust}</g>
<!-- Signature right-edge tick-mark reading rail -->
<g shape-rendering="crispEdges">
  ${ticks}
  <rect class="rail" x="222" y="26" width="20" height="2" fill="#44cfff"/>
</g>
<!-- Top ruler hairline + 01 kicker + three-tone Geist headline -->
<g shape-rendering="crispEdges">
  <rect x="42" y="27" width="154" height="1" fill="#96969c" opacity="0.28"/>
  <rect x="92" y="24" width="1" height="4" fill="#96969c" opacity="0.45"/>
  <rect x="142" y="24" width="1" height="4" fill="#96969c" opacity="0.45"/>
  <rect x="192" y="24" width="1" height="4" fill="#44cfff" opacity="0.7"/>
</g>
<path d="${pKicker}" fill="#44cfff"/>
<path d="${pPixel}" fill="url(#tt)"/>
<path d="${pHorizon}" fill="url(#hz)"/>
</svg>
`;

writeFileSync(OUT, svg);
console.log(`wrote styles/pixel-horizon/cover.svg (${(svg.length / 1024).toFixed(1)} KB)`);
