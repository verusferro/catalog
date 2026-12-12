import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const CAT = '/workspace/catalog';
const F = `${CAT}/styles/phosphor-sun/assets/fonts/TerminusTTF-Bold.woff2`;
const tp = (t, size, x, y, anchor = 'middle') =>
  execFileSync(`${CAT}/scripts/text-path.py`, [F, t, '--size', String(size), '--x', String(x), '--y', String(y), '--anchor', anchor])
    .toString()
    .match(/d="([^"]+)"/)[1];

// 2px crisp pixel helper for fine pixel-art details
const px = (x, y, w = 2, h = 2) => `M${x} ${y}h${w}v${h}h${-w}z`;

// Stepped pixel circle path on a `s`-px grid
function pixelCircle(cx, cy, r, s = 4) {
  let d = '';
  for (let gy = -r; gy <= r; gy++) {
    let runStart = null;
    for (let gx = -r; gx <= r + 1; gx++) {
      const inside = gx <= r && Math.hypot(gx, gy) <= r + 0.15;
      if (inside && runStart === null) runStart = gx;
      else if (!inside && runStart !== null) {
        d += `M${cx + runStart * s} ${cy + gy * s}h${(gx - runStart) * s}v${s}h${-(gx - runStart) * s}z`;
        runStart = null;
      }
    }
  }
  return d;
}

// Crisp 4-point pixel star
function star(cx, cy, arm = 6, t = 2) {
  return `M${cx - t / 2} ${cy - arm}h${t}v${arm * 2}h${-t}zM${cx - arm} ${cy - t / 2}h${arm * 2}v${t}h${-arm * 2}z`;
}

function buildCover() {
  // Subtle CRT scanlines full-bleed across the sky
  let scans = '';
  for (let y = 2; y < 192; y += 6) {
    scans += `M0 ${y}h256v1H0z`;
  }

  // Pixel-crisp bulb geometry centered at (128, 108)
  const cx = 128;
  const cy = 108;
  const bulbRim = pixelCircle(cx, cy, 12, 4);      // radius 48px
  const bulbOuter = pixelCircle(cx, cy, 11, 4);    // radius 44px
  const bulbInner = pixelCircle(cx, cy, 9, 4);     // radius 36px
  const bulbCore = pixelCircle(cx, cy, 6, 4);      // radius 24px

  // Floating firefly / phosphor motes (seamless 5s loop)
  const motes = [
    [34, 72, 4, '#ffde29', 0.0],
    [54, 134, 4, '#9664ff', 1.4],
    [206, 64, 4, '#ffde29', 0.8],
    [222, 122, 4, '#ff921e', 2.3],
    [72, 46, 2, '#ffffce', 3.1],
    [186, 146, 4, '#9664ff', 3.9],
    [42, 162, 2, '#ff921e', 2.0],
    [214, 162, 2, '#ffffce', 0.4],
  ];
  const moteSvg = motes
    .map(
      ([x, y, sz, col, d], i) =>
        `<rect class="mote m${i}" style="--d:${d}s" x="${x}" y="${y}" width="${sz}" height="${sz}" fill="${col}"/>`
    )
    .join('\n  ');

  // Crisp pixel sparkles around the bulb
  const sparkA = star(58, 92, 7, 2) + star(200, 96, 5, 2);
  const sparkB = star(196, 48, 6, 2) + star(64, 152, 5, 2);

  // Dark foreground silhouettes of distant World Machine CRT towers on left & right edges
  // (framed low and to the sides so the bulb has full breathing room)
  const skyline = [
    // Left tower + CRT box
    'M0 156h28v36H0z',
    'M28 168h18v24H28z',
    // Right tower + CRT box
    'M224 148h32v44h-32z',
    'M204 166h20v26h-20z',
  ].join('');

  // Lettering in Terminus Pixel (paths)
  const pPhosphor = tp('PHOSPHOR', 34, 128, 218);
  const pSun = tp('SUN', 28, 128, 244);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <radialGradient id="skyGlow" cx="50%" cy="42%" r="68%">
    <stop offset="0%" stop-color="#5a193f"/>
    <stop offset="38%" stop-color="#2c0d29"/>
    <stop offset="76%" stop-color="#15081b"/>
    <stop offset="100%" stop-color="#0b0510"/>
  </radialGradient>
  <radialGradient id="bulbAura" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#ffde29" stop-opacity="0.72"/>
    <stop offset="38%" stop-color="#ff921e" stop-opacity="0.38"/>
    <stop offset="70%" stop-color="#b34f1a" stop-opacity="0.16"/>
    <stop offset="100%" stop-color="#b34f1a" stop-opacity="0"/>
  </radialGradient>
</defs>
<style>
  @media (prefers-reduced-motion: no-preference) {
    .aura { animation: breathe 4.8s ease-in-out infinite; transform-box: fill-box; transform-origin: 50% 50%; }
    .sparkA { animation: twinkle 3.2s steps(2, end) infinite; }
    .sparkB { animation: twinkle 3.2s steps(2, end) infinite; animation-delay: -1.6s; }
    .mote { animation: floatUp 4.8s steps(10, end) infinite; animation-delay: calc(var(--d) - 4.8s); }
    .bulb-bob { animation: bob 4.8s ease-in-out infinite; }
  }
  @keyframes breathe {
    0%, 100% { opacity: 0.86; transform: scale(0.96); }
    50% { opacity: 1; transform: scale(1.06); }
  }
  @keyframes twinkle {
    0%, 100% { opacity: 0.95; }
    50% { opacity: 0.3; }
  }
  @keyframes floatUp {
    0% { transform: translateY(8px); opacity: 0.2; }
    30% { opacity: 1; }
    80% { opacity: 0.85; }
    100% { transform: translateY(-14px); opacity: 0.2; }
  }
  @keyframes bob {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-3px); }
  }
</style>

<!-- Full-bleed nocturnal plum sky -->
<rect width="256" height="256" fill="url(#skyGlow)"/>

<!-- Warm incandescent aura behind the bulb -->
<circle class="aura" cx="${cx}" cy="${cy}" r="110" fill="url(#bulbAura)"/>

<!-- Subtle CRT scanlines -->
<path d="${scans}" fill="#9664ff" opacity="0.08" shape-rendering="crispEdges"/>

<!-- Side CRT skyline silhouettes with violet rim lights -->
<g shape-rendering="crispEdges">
  <path d="${skyline}" fill="#0d0614"/>
  <rect x="0" y="156" width="28" height="2" fill="#6442a5"/>
  <rect x="26" y="156" width="2" height="36" fill="#6442a5"/>
  <rect x="6" y="164" width="14" height="10" fill="#241136"/>
  <rect x="8" y="166" width="10" height="2" fill="#9664ff" opacity="0.7"/>
  <rect x="8" y="170" width="10" height="2" fill="#9664ff" opacity="0.45"/>

  <rect x="224" y="148" width="32" height="2" fill="#6442a5"/>
  <rect x="224" y="148" width="2" height="44" fill="#6442a5"/>
  <rect x="232" y="156" width="18" height="12" fill="#241136"/>
  <rect x="234" y="158" width="14" height="2" fill="#9664ff" opacity="0.75"/>
  <rect x="234" y="162" width="14" height="2" fill="#9664ff" opacity="0.45"/>
  <rect x="246" y="172" width="4" height="2" fill="#ffde29"/>
</g>

<!-- Pixel sparkles & rising phosphor motes -->
<g shape-rendering="crispEdges">
  <path class="sparkA" d="${sparkA}" fill="#ffffce"/>
  <path class="sparkB" d="${sparkB}" fill="#ffde29"/>
  ${moteSvg}
</g>

<!-- Suspended incandescent Sun Bulb (focal motif) -->
<g class="bulb-bob" shape-rendering="crispEdges">
  <!-- Cord from top edge -->
  <rect x="${cx - 2}" y="-6" width="4" height="48" fill="#6442a5"/>
  <rect x="${cx - 2}" y="-6" width="2" height="48" fill="#9664ff" opacity="0.6"/>
  <!-- Brass screw socket -->
  <rect x="${cx - 12}" y="40" width="24" height="18" fill="#6e2c11"/>
  <rect x="${cx - 10}" y="42" width="20" height="3" fill="#b34f1a"/>
  <rect x="${cx - 10}" y="47" width="20" height="3" fill="#ff921e"/>
  <rect x="${cx - 10}" y="52" width="20" height="3" fill="#b34f1a"/>
  <rect x="${cx - 14}" y="56" width="28" height="5" fill="#b34f1a"/>
  <rect x="${cx - 12}" y="57" width="24" height="3" fill="#ff921e"/>
  <!-- Glass bulb body (stepped pixel concentric luminance) -->
  <path d="${bulbRim}" fill="#b34f1a"/>
  <path d="${bulbOuter}" fill="#ff921e"/>
  <path d="${bulbInner}" fill="#ffde29"/>
  <path d="${bulbCore}" fill="#ffffce"/>
  <!-- Specular glass glint (top-left) -->
  <rect x="${cx - 24}" y="${cy - 24}" width="8" height="4" fill="#ffffff"/>
  <rect x="${cx - 28}" y="${cy - 20}" width="4" height="8" fill="#ffffff"/>
  <!-- Glowing tungsten filament coil inside -->
  <rect x="${cx - 10}" y="${cy - 44}" width="2" height="34" fill="#ff921e" opacity="0.8"/>
  <rect x="${cx + 8}" y="${cy - 44}" width="2" height="34" fill="#ff921e" opacity="0.8"/>
  <path d="M${cx - 10} ${cy - 10}h4v-6h4v6h4v-6h4v6h4v3h-20z" fill="#ff921e"/>
  <path d="M${cx - 8} ${cy - 12}h4v-4h8v4h4v3h-16z" fill="#ffffff"/>
</g>

<!-- Clean dark name band at bottom with 3-ring OneShot horizon rule -->
<g shape-rendering="crispEdges">
  <rect x="0" y="182" width="256" height="74" fill="#0d0712"/>
  <rect x="0" y="182" width="256" height="2" fill="#b34f1a"/>
  <rect x="0" y="184" width="256" height="2" fill="#ff921e"/>
  <rect x="0" y="186" width="256" height="2" fill="#ffde29"/>
</g>

<!-- Lettering -->
<path d="${pPhosphor}" transform="translate(2 2)" fill="#040106"/>
<path d="${pPhosphor}" fill="#ffde29"/>
<path d="${pSun}" transform="translate(2 2)" fill="#040106"/>
<path d="${pSun}" fill="#f6f0ff"/>
</svg>
`;
}

writeFileSync(`${CAT}/styles/phosphor-sun/cover.svg`, buildCover());
console.log('wrote styles/phosphor-sun/cover.svg');
