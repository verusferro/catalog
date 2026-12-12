import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const CAT = '/workspace/catalog';
const F = `${CAT}/styles/phosphor-sun/assets/fonts/TerminusTTF-Bold.woff2`;
const tp = (t, size, x, y, anchor = 'start') =>
  execFileSync(`${CAT}/scripts/text-path.py`, [F, t, '--size', String(size), '--x', String(x), '--y', String(y), '--anchor', anchor])
    .toString()
    .match(/d="([^"]+)"/)[1];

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

function star(cx, cy, arm = 6, t = 2) {
  return `M${cx - t / 2} ${cy - arm}h${t}v${arm * 2}h${-t}zM${cx - arm} ${cy - t / 2}h${arm * 2}v${t}h${-arm * 2}z`;
}

function buildCover() {
  // Subtle full-bleed CRT scanlines
  let scans = '';
  for (let y = 2; y < 256; y += 6) {
    scans += `M0 ${y}h256v1H0z`;
  }

  // Asymmetric composition:
  // Top-left: bold Terminus Pixel title ("PHOSPHOR" / "SUN")
  // Lower-right: large suspended incandescent Sun Bulb (cx=170, cy=164)
  // Bottom-left: subtle World Machine CRT monitor silhouette catching the glow
  const cx = 170;
  const cy = 166;
  const bulbRim = pixelCircle(cx, cy, 13, 4);    // r = 52px
  const bulbOuter = pixelCircle(cx, cy, 12, 4);  // r = 48px
  const bulbInner = pixelCircle(cx, cy, 10, 4);  // r = 40px
  const bulbCore = pixelCircle(cx, cy, 7, 4);    // r = 28px

  // Floating firefly motes
  const motes = [
    [118, 126, 4, '#ffde29', 0.0],
    [94, 170, 4, '#9664ff', 1.4],
    [226, 98, 4, '#ffde29', 0.8],
    [234, 152, 4, '#ff921e', 2.2],
    [136, 96, 2, '#ffffce', 3.0],
    [112, 224, 4, '#ff921e', 3.8],
    [214, 228, 2, '#ffffce', 1.9],
  ];
  const moteSvg = motes
    .map(
      ([x, y, sz, col, d], i) =>
        `<rect class="mote m${i}" style="--d:${d}s" x="${x}" y="${y}" width="${sz}" height="${sz}" fill="${col}"/>`
    )
    .join('\n  ');

  const sparkA = star(108, 148, 7, 2) + star(224, 118, 5, 2);
  const sparkB = star(210, 62, 6, 2) + star(124, 212, 5, 2);

  // Top-left lettering (clear of 16px safe margin)
  const pPhosphor = tp('PHOSPHOR', 30, 20, 48, 'start');
  const pSun = tp('SUN', 42, 20, 90, 'start');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <radialGradient id="skyGlow" cx="66%" cy="65%" r="78%">
    <stop offset="0%" stop-color="#611b3b"/>
    <stop offset="34%" stop-color="#2c0d29"/>
    <stop offset="70%" stop-color="#14071a"/>
    <stop offset="100%" stop-color="#09040e"/>
  </radialGradient>
  <radialGradient id="bulbAura" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#ffde29" stop-opacity="0.78"/>
    <stop offset="36%" stop-color="#ff921e" stop-opacity="0.4"/>
    <stop offset="68%" stop-color="#b34f1a" stop-opacity="0.16"/>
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
    .scanbar { animation: scan 3.6s steps(8, end) infinite; }
  }
  @keyframes breathe {
    0%, 100% { opacity: 0.86; transform: scale(0.95); }
    50% { opacity: 1; transform: scale(1.06); }
  }
  @keyframes twinkle {
    0%, 100% { opacity: 0.95; }
    50% { opacity: 0.25; }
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
  @keyframes scan {
    0% { transform: translateY(0px); }
    100% { transform: translateY(24px); }
  }
</style>

<!-- Full-bleed nocturnal plum-violet sky -->
<rect width="256" height="256" fill="url(#skyGlow)"/>

<!-- Warm diagonal phosphor aura centered on the lower-right bulb -->
<circle class="aura" cx="${cx}" cy="${cy}" r="132" fill="url(#bulbAura)"/>

<!-- Subtle full-bleed CRT scanlines -->
<path d="${scans}" fill="#9664ff" opacity="0.075" shape-rendering="crispEdges"/>

<!-- Bottom-left stacked CRT monitor silhouette catching rim light -->
<g shape-rendering="crispEdges">
  <!-- Back monitor -->
  <rect x="-4" y="156" width="56" height="44" fill="#100718"/>
  <rect x="-4" y="156" width="56" height="2" fill="#6442a5"/>
  <rect x="50" y="156" width="2" height="44" fill="#6442a5"/>
  <!-- Front CRT monitor -->
  <rect x="14" y="184" width="76" height="62" fill="#14091e"/>
  <rect x="14" y="184" width="76" height="2" fill="#9664ff"/>
  <rect x="88" y="184" width="2" height="62" fill="#ff921e" opacity="0.8"/>
  <rect x="14" y="184" width="2" height="62" fill="#6442a5"/>
  <rect x="14" y="244" width="76" height="2" fill="#6442a5"/>
  <!-- CRT recessed screen -->
  <rect x="22" y="192" width="58" height="36" fill="#200e30"/>
  <rect x="24" y="196" width="54" height="2" fill="#9664ff" opacity="0.55"/>
  <rect x="24" y="202" width="54" height="2" fill="#9664ff" opacity="0.35"/>
  <rect x="24" y="208" width="54" height="2" fill="#9664ff" opacity="0.55"/>
  <rect x="24" y="214" width="54" height="2" fill="#9664ff" opacity="0.35"/>
  <rect x="24" y="220" width="54" height="2" fill="#9664ff" opacity="0.45"/>
  <rect class="scanbar" x="22" y="194" width="58" height="3" fill="#ffde29" opacity="0.28"/>
  <!-- Power LED + cable -->
  <rect x="74" y="234" width="6" height="4" fill="#ffde29"/>
  <rect x="46" y="246" width="4" height="14" fill="#6442a5"/>
</g>

<!-- Pixel sparkles & rising phosphor motes -->
<g shape-rendering="crispEdges">
  <path class="sparkA" d="${sparkA}" fill="#ffffce"/>
  <path class="sparkB" d="${sparkB}" fill="#ffde29"/>
  ${moteSvg}
</g>

<!-- Suspended incandescent Sun Bulb on the lower-right -->
<g class="bulb-bob" shape-rendering="crispEdges">
  <!-- Long cord dropping from top edge -->
  <rect x="${cx - 2}" y="-8" width="4" height="104" fill="#6442a5"/>
  <rect x="${cx - 2}" y="-8" width="2" height="104" fill="#9664ff" opacity="0.65"/>
  <!-- Brass screw socket -->
  <rect x="${cx - 12}" y="94" width="24" height="18" fill="#6e2c11"/>
  <rect x="${cx - 10}" y="96" width="20" height="3" fill="#b34f1a"/>
  <rect x="${cx - 10}" y="101" width="20" height="3" fill="#ff921e"/>
  <rect x="${cx - 10}" y="106" width="20" height="3" fill="#b34f1a"/>
  <rect x="${cx - 14}" y="110" width="28" height="5" fill="#b34f1a"/>
  <rect x="${cx - 12}" y="111" width="24" height="3" fill="#ff921e"/>
  <!-- Stepped pixel glass bulb -->
  <path d="${bulbRim}" fill="#b34f1a"/>
  <path d="${bulbOuter}" fill="#ff921e"/>
  <path d="${bulbInner}" fill="#ffde29"/>
  <path d="${bulbCore}" fill="#ffffce"/>
  <!-- Specular glass glint -->
  <rect x="${cx - 28}" y="${cy - 24}" width="8" height="4" fill="#ffffff"/>
  <rect x="${cx - 32}" y="${cy - 20}" width="4" height="8" fill="#ffffff"/>
  <!-- Coiled filament -->
  <rect x="${cx - 10}" y="${cy - 46}" width="2" height="36" fill="#ff921e" opacity="0.8"/>
  <rect x="${cx + 8}" y="${cy - 46}" width="2" height="36" fill="#ff921e" opacity="0.8"/>
  <path d="M${cx - 10} ${cy - 10}h4v-6h4v6h4v-6h4v6h4v3h-20z" fill="#ff921e"/>
  <path d="M${cx - 8} ${cy - 12}h4v-4h8v4h4v3h-16z" fill="#ffffff"/>
</g>

<!-- Top-left title with crisp 3-ring accent bar underneath -->
<path d="${pPhosphor}" transform="translate(2 2)" fill="#050208"/>
<path d="${pPhosphor}" fill="#ffde29"/>
<path d="${pSun}" transform="translate(2 2)" fill="#050208"/>
<path d="${pSun}" fill="#f6f0ff"/>
<g shape-rendering="crispEdges">
  <rect x="20" y="100" width="76" height="2" fill="#ffde29"/>
  <rect x="20" y="102" width="56" height="2" fill="#ff921e"/>
  <rect x="20" y="104" width="36" height="2" fill="#b34f1a"/>
</g>
</svg>
`;
}

writeFileSync(`${CAT}/styles/phosphor-sun/cover.svg`, buildCover());
console.log('wrote styles/phosphor-sun/cover.svg');
