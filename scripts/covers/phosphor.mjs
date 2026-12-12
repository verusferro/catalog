import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const CAT = '/workspace/catalog';
const F = `${CAT}/styles/phosphor-sun/assets/fonts/TerminusTTF-Bold.woff2`;
const tp = (t, size, x, y, anchor = 'middle') =>
  execFileSync(`${CAT}/scripts/text-path.py`, [F, t, '--size', String(size), '--x', String(x), '--y', String(y), '--anchor', anchor])
    .toString()
    .match(/d="([^"]+)"/)[1];

// 4px pixel grid inside the 256x256 cover
const P = 4;
const px = (x, y, w = 1, h = 1) => `M${x * P} ${y * P}h${w * P}v${h * P}h${-w * P}z`;

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

function buildCover() {
  // Window box inside full-bleed dark plum field (16px safe margin)
  // Window spans x: 5..59 (20..236), y: 4..41 (16..164)
  // Titlebar is y = 22..38, so inner screen starts at gy = 10 (y = 40)
  const wx = 5, wy = 4, ww = 54, wh = 37;
  const ix = wx + 2, iy = wy + 6, iw = ww - 4, ih = wh - 8;

  // Bulb center in grid coordinates (strictly inside inner screen)
  const cx = 32, cy = 26, r = 7;

  // Dithered phosphor halo rings (strictly below titlebar, warmer incandescent falloff)
  let haloDeep = '', haloMid = '', haloBright = '';
  for (let gy = iy; gy < iy + ih; gy++) {
    for (let gx = ix; gx < ix + iw; gx++) {
      const d = Math.hypot(gx - cx, gy - cy);
      if (d <= r + 0.3 || d > 20) continue;
      const norm = 1 - (d - r) / (20 - r);
      const t = (BAYER[gy & 3][gx & 3] + 0.5) / 16;
      if (norm * 0.92 > t) {
        if (norm > 0.68) haloBright += px(gx, gy);
        else if (norm > 0.35) haloMid += px(gx, gy);
        else haloDeep += px(gx, gy);
      }
    }
  }

  // Pixel glass bulb circle
  let bulbOuter = '', bulbMid = '', bulbCore = '';
  for (let dy = -r; dy <= r; dy++) {
    for (let dx = -r; dx <= r; dx++) {
      const d = Math.hypot(dx, dy);
      if (d > r + 0.25) continue;
      if (d >= r - 0.9) bulbOuter += px(cx + dx, cy + dy);
      else if (d >= r - 2.3) bulbMid += px(cx + dx, cy + dy);
      else bulbCore += px(cx + dx, cy + dy);
    }
  }

  // Subtle CRT scanlines inside window
  let scans = '';
  for (let sy = iy * P + 2; sy < (iy + ih) * P; sy += 6) {
    scans += `M${ix * P} ${sy}h${iw * P}v1h${-iw * P}z`;
  }

  // Floating phosphor motes (each animated in a seamless 4s loop)
  const motes = [
    [12, 34, '#ffde29', 0],
    [17, 22, '#9664ff', 1.2],
    [47, 32, '#ffde29', 0.6],
    [52, 20, '#ff921e', 2.0],
    [22, 36, '#ffffce', 2.7],
    [43, 15, '#9664ff', 3.3],
  ];
  const moteSvg = motes
    .map(
      ([mx, my, col, delay], i) =>
        `<rect class="mote m${i}" style="--d:${delay}s" x="${mx * P}" y="${my * P}" width="${P}" height="${P}" fill="${col}"/>`
    )
    .join('\n  ');

  // Lettering in Terminus Pixel (paths, never <text>)
  const pTitle = tp('PHOSPHOR', 36, 128, 204);
  const pSub = tp('SUN', 34, 128, 238);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<style>
  @media (prefers-reduced-motion: no-preference) {
    .halo-pulse { animation: pulse 4s steps(6, end) infinite; }
    .filament { animation: glint 4s steps(4, end) infinite; }
    .mote { animation: drift 4s steps(8, end) infinite; animation-delay: calc(var(--d) - 4s); }
  }
  @keyframes pulse {
    0%, 100% { opacity: 0.78; }
    50% { opacity: 1; }
  }
  @keyframes glint {
    0%, 100% { opacity: 0.9; }
    50% { opacity: 1; }
  }
  @keyframes drift {
    0% { transform: translateY(6px); opacity: 0.25; }
    35% { opacity: 1; }
    80% { opacity: 0.85; }
    100% { transform: translateY(-10px); opacity: 0.25; }
  }
</style>
<rect width="256" height="256" fill="#0d0712"/>
<g shape-rendering="crispEdges">
  <!-- Background pixel grid -->
  <path d="M0 176h256v80H0z" fill="#120819"/>
  <!-- Hard pixel drop shadow behind window -->
  <rect x="${wx * P + 6}" y="${wy * P + 6}" width="${ww * P}" height="${wh * P}" fill="#040106"/>
  <!-- 3-ring OneShot RPG window frame -->
  <rect x="${wx * P}" y="${wy * P}" width="${ww * P}" height="${wh * P}" fill="#b34f1a"/>
  <rect x="${wx * P + 2}" y="${wy * P + 2}" width="${ww * P - 4}" height="${wh * P - 4}" fill="#ff921e"/>
  <rect x="${wx * P + 4}" y="${wy * P + 4}" width="${ww * P - 8}" height="${wh * P - 8}" fill="#ffde29"/>
  <rect x="${wx * P + 6}" y="${wy * P + 6}" width="${ww * P - 12}" height="${wh * P - 12}" fill="#180c1e"/>
  <!-- World Machine OS titlebar -->
  <rect x="${wx * P + 6}" y="${wy * P + 6}" width="${ww * P - 12}" height="14" fill="#261233"/>
  <rect x="${wx * P + 6}" y="${wy * P + 20}" width="${ww * P - 12}" height="2" fill="#6442a5"/>
  <!-- Titlebar pixel controls: _ □ × -->
  <rect x="200" y="30" width="6" height="2" fill="#9664ff"/>
  <path d="M210 25h6v6h-6zM212 27h2v2h-2z" fill="#9664ff" fill-rule="evenodd"/>
  <path d="M220 25h2v2h2v-2h2v2h-2v2h2v2h-2v-2h-2v2h-2v-2h2v-2h-2z" fill="#ffde29"/>
  <!-- Titlebar status pip -->
  <rect x="30" y="27" width="4" height="4" fill="#ffde29"/>
  <rect x="38" y="28" width="24" height="2" fill="#9664ff"/>
  <!-- Subtle CRT scanlines -->
  <path d="${scans}" fill="#9664ff" opacity="0.1"/>
  <!-- Dithered phosphor glow -->
  <g class="halo-pulse">
    <path d="${haloDeep}" fill="#b34f1a" opacity="0.65"/>
    <path d="${haloMid}" fill="#ff921e" opacity="0.82"/>
    <path d="${haloBright}" fill="#ffde29" opacity="0.92"/>
  </g>
  <!-- Hanging cord & brass socket (starts cleanly below titlebar at y=38) -->
  <rect x="${cx * P - 2}" y="38" width="4" height="${(cy - r - 2) * P - 38}" fill="#6442a5"/>
  <rect x="${(cx - 2) * P}" y="${(cy - r - 2) * P}" width="${4 * P}" height="${2 * P}" fill="#b34f1a"/>
  <rect x="${(cx - 2) * P + 2}" y="${(cy - r - 2) * P + 2}" width="${4 * P - 4}" height="2" fill="#ff921e"/>
  <!-- Glowing sun bulb -->
  <path d="${bulbOuter}" fill="#ff921e"/>
  <path d="${bulbMid}" fill="#ffde29"/>
  <path d="${bulbCore}" fill="#ffffce"/>
  <!-- Filament loop -->
  <g class="filament">
    <rect x="${(cx - 1) * P}" y="${(cy - 3) * P}" width="2" height="${3 * P}" fill="#ff921e"/>
    <rect x="${(cx + 1) * P - 2}" y="${(cy - 3) * P}" width="2" height="${3 * P}" fill="#ff921e"/>
    <rect x="${(cx - 2) * P + 2}" y="${(cy) * P}" width="${4 * P - 4}" height="${P}" fill="#ffffff"/>
  </g>
  <!-- Drifting phosphor motes -->
  ${moteSvg}
</g>
<!-- Name band -->
<path d="${pTitle}" transform="translate(2 2)" fill="#040106"/>
<path d="${pTitle}" fill="#ffde29"/>
<path d="${pSub}" transform="translate(2 2)" fill="#040106"/>
<path d="${pSub}" fill="#f6f0ff"/>
</svg>
`;
}

writeFileSync(`${CAT}/styles/phosphor-sun/cover.svg`, buildCover());
console.log('wrote styles/phosphor-sun/cover.svg');
