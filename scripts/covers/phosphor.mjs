import { writeFileSync } from 'node:fs';
const CAT = new URL('../..', import.meta.url).pathname.replace(/\/$/, ''); // repo root

// Crisp 5x7 pixel-art uppercase font (pure square rects, OneShot title-screen spirit)
const GLYPHS = {
  P: [
    '11110',
    '10001',
    '10001',
    '11110',
    '10000',
    '10000',
    '10000',
  ],
  H: [
    '10001',
    '10001',
    '10001',
    '11111',
    '10001',
    '10001',
    '10001',
  ],
  O: [
    '01110',
    '10001',
    '10001',
    '10001',
    '10001',
    '10001',
    '01110',
  ],
  S: [
    '01111',
    '10000',
    '10000',
    '01110',
    '00001',
    '00001',
    '11110',
  ],
  R: [
    '11110',
    '10001',
    '10001',
    '11110',
    '10100',
    '10010',
    '10001',
  ],
  U: [
    '10001',
    '10001',
    '10001',
    '10001',
    '10001',
    '10001',
    '01110',
  ],
  N: [
    '10001',
    '11001',
    '10101',
    '10011',
    '10001',
    '10001',
    '10001',
  ],
};

function pixelText(text, x0, y0, cell = 3, gap = 1) {
  let d = '';
  let cx = x0;
  for (const ch of text) {
    const g = GLYPHS[ch];
    if (!g) { cx += cell * 3; continue; }
    for (let r = 0; r < g.length; r++) {
      let run = null;
      const row = g[r];
      for (let c = 0; c <= row.length; c++) {
        const on = c < row.length && row[c] === '1';
        if (on && run === null) run = c;
        else if (!on && run !== null) {
          d += `M${cx + run * cell} ${y0 + r * cell}h${(c - run) * cell}v${cell}h${-(c - run) * cell}z`;
          run = null;
        }
      }
    }
    cx += (5 + gap) * cell;
  }
  return d;
}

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
  let scans = '';
  for (let y = 2; y < 256; y += 6) {
    scans += `M0 ${y}h256v1H0z`;
  }

  // Glowing Sun Bulb anchored center-left (cx=66, cy=124), illuminating the pixel title beside it
  const cx = 66;
  const cy = 124;
  const bulbRim = pixelCircle(cx, cy, 12, 4);    // r = 48
  const bulbOuter = pixelCircle(cx, cy, 11, 4);  // r = 44
  const bulbInner = pixelCircle(cx, cy, 9, 4);   // r = 36
  const bulbCore = pixelCircle(cx, cy, 6, 4);    // r = 24

  // Crisp pixel-rect lettering nestled directly beside the bulb's warm glow
  // "PHOSPHOR" = 8 chars * (5+1)*3 - 3 = 141px wide -> x0=102..243 (clear of right edge by 13px)
  const pPhosphor = pixelText('PHOSPHOR', 100, 108, 3, 1);
  // "SUN" = 3 chars * (5+1)*5 - 5 = 85px wide -> x0=118..203
  const pSun = pixelText('SUN', 120, 140, 5, 1);

  const motes = [
    [28, 66, 4, '#ffde29', 0.2],
    [136, 54, 4, '#9664ff', 1.4],
    [210, 68, 4, '#ffde29', 2.6],
    [226, 152, 4, '#ff921e', 0.9],
    [42, 186, 4, '#ffffce', 1.8],
    [104, 82, 2, '#ffffce', 3.4],
    [220, 186, 4, '#9664ff', 2.1],
    [152, 198, 2, '#ffde29', 0.5],
  ];
  const moteSvg = motes
    .map(
      ([x, y, sz, col, d]) =>
        `<rect class="mote" style="--d:${d}s" x="${x}" y="${y}" width="${sz}" height="${sz}" fill="${col}"/>`
    )
    .join('\n  ');

  const sparkA = star(148, 72, 6, 2) + star(26, 162, 5, 2);
  const sparkB = star(222, 86, 5, 2) + star(116, 196, 5, 2);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <radialGradient id="skyGlow" cx="28%" cy="48%" r="82%">
    <stop offset="0%" stop-color="#6e1e40"/>
    <stop offset="36%" stop-color="#2e0d2a"/>
    <stop offset="72%" stop-color="#14071a"/>
    <stop offset="100%" stop-color="#09040e"/>
  </radialGradient>
  <radialGradient id="bulbAura" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#ffde29" stop-opacity="0.82"/>
    <stop offset="36%" stop-color="#ff921e" stop-opacity="0.42"/>
    <stop offset="68%" stop-color="#b34f1a" stop-opacity="0.16"/>
    <stop offset="100%" stop-color="#b34f1a" stop-opacity="0"/>
  </radialGradient>
  <filter id="textGlow" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="0" dy="0" stdDeviation="3.5" flood-color="#ff921e" flood-opacity="0.65"/>
  </filter>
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
    0%, 100% { opacity: 0.85; transform: scale(0.95); }
    50% { opacity: 1; transform: scale(1.07); }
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
    100% { transform: translateY(18px); }
  }
</style>

<!-- Full-bleed nocturnal plum twilight sky -->
<rect width="256" height="256" fill="url(#skyGlow)"/>

<!-- Warm radial aura cast from the left bulb across the lettering -->
<circle class="aura" cx="${cx}" cy="${cy}" r="144" fill="url(#bulbAura)"/>

<!-- Subtle full-bleed CRT scanlines -->
<path d="${scans}" fill="#9664ff" opacity="0.08" shape-rendering="crispEdges"/>

<!-- Low World Machine CRT silhouettes along the bottom edge -->
<g shape-rendering="crispEdges">
  <rect x="8" y="212" width="60" height="48" fill="#12081b"/>
  <rect x="8" y="212" width="60" height="2" fill="#ff921e" opacity="0.85"/>
  <rect x="66" y="212" width="2" height="48" fill="#6442a5"/>
  <rect x="16" y="220" width="42" height="24" fill="#200e30"/>
  <rect x="18" y="224" width="38" height="2" fill="#9664ff" opacity="0.5"/>
  <rect x="18" y="230" width="38" height="2" fill="#9664ff" opacity="0.35"/>
  <rect x="18" y="236" width="38" height="2" fill="#9664ff" opacity="0.5"/>
  <rect class="scanbar" x="16" y="222" width="42" height="3" fill="#ffde29" opacity="0.28"/>

  <rect x="196" y="206" width="64" height="54" fill="#12081b"/>
  <rect x="196" y="206" width="64" height="2" fill="#9664ff"/>
  <rect x="196" y="206" width="2" height="54" fill="#ff921e" opacity="0.7"/>
  <rect x="204" y="214" width="44" height="26" fill="#200e30"/>
  <rect x="206" y="218" width="40" height="2" fill="#9664ff" opacity="0.5"/>
  <rect x="206" y="224" width="40" height="2" fill="#9664ff" opacity="0.35"/>
  <rect x="206" y="230" width="40" height="2" fill="#9664ff" opacity="0.5"/>
  <rect x="240" y="244" width="6" height="4" fill="#ffde29"/>

  <rect x="68" y="238" width="128" height="2" fill="#6442a5" opacity="0.55"/>
  <rect x="86" y="244" width="110" height="2" fill="#b34f1a" opacity="0.4"/>
</g>

<!-- Sparkles & rising phosphor motes -->
<g shape-rendering="crispEdges">
  <path class="sparkA" d="${sparkA}" fill="#ffffce"/>
  <path class="sparkB" d="${sparkB}" fill="#ffde29"/>
  ${moteSvg}
</g>

<!-- Suspended incandescent Sun Bulb on the left -->
<g class="bulb-bob" shape-rendering="crispEdges">
  <rect x="${cx - 2}" y="-8" width="4" height="68" fill="#6442a5"/>
  <rect x="${cx - 2}" y="-8" width="2" height="68" fill="#9664ff" opacity="0.65"/>
  <!-- Brass socket -->
  <rect x="${cx - 12}" y="58" width="24" height="16" fill="#6e2c11"/>
  <rect x="${cx - 10}" y="60" width="20" height="3" fill="#b34f1a"/>
  <rect x="${cx - 10}" y="65" width="20" height="3" fill="#ff921e"/>
  <rect x="${cx - 10}" y="70" width="20" height="3" fill="#b34f1a"/>
  <rect x="${cx - 14}" y="73" width="28" height="4" fill="#b34f1a"/>
  <rect x="${cx - 12}" y="74" width="24" height="2" fill="#ff921e"/>
  <!-- Glass bulb -->
  <path d="${bulbRim}" fill="#b34f1a"/>
  <path d="${bulbOuter}" fill="#ff921e"/>
  <path d="${bulbInner}" fill="#ffde29"/>
  <path d="${bulbCore}" fill="#ffffce"/>
  <!-- Specular glint -->
  <rect x="${cx - 24}" y="${cy - 22}" width="8" height="4" fill="#ffffff"/>
  <rect x="${cx - 28}" y="${cy - 18}" width="4" height="8" fill="#ffffff"/>
  <!-- Coiled filament -->
  <rect x="${cx - 8}" y="${cy - 42}" width="2" height="32" fill="#ff921e" opacity="0.8"/>
  <rect x="${cx + 6}" y="${cy - 42}" width="2" height="32" fill="#ff921e" opacity="0.8"/>
  <path d="M${cx - 8} ${cy - 10}h4v-5h4v5h4v-5h4v5h2v3h-18z" fill="#ff921e"/>
  <path d="M${cx - 6} ${cy - 12}h4v-3h4v3h4v3h-12z" fill="#ffffff"/>
</g>

<!-- Luminous pure-pixel lettering nestled beside the bulb (OneShot title-screen aesthetic) -->
<g shape-rendering="crispEdges" filter="url(#textGlow)">
  <path d="${pPhosphor}" transform="translate(2 2)" fill="#23081e"/>
  <path d="${pPhosphor}" fill="#ffffce"/>
  <path d="${pSun}" transform="translate(3 3)" fill="#23081e"/>
  <path d="${pSun}" fill="#ffde29"/>
</g>
</svg>
`;
}

writeFileSync(`${CAT}/styles/phosphor-sun/cover.svg`, buildCover());
console.log('wrote styles/phosphor-sun/cover.svg');
