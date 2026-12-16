import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const CAT = new URL('../..', import.meta.url).pathname.replace(/\/$/, ''); // repo root
const OUT = `${CAT}/styles/y2k-snow`;


const F = `${CAT}/styles/y2k-snow/assets/fonts/adventor-bolditalic.woff2`;
const tp = (t, size, x, y, anchor = 'start') =>
  execFileSync(`${CAT}/scripts/text-path.py`, [
    F, t, '--size', String(size), '--x', String(x), '--y', String(y), '--anchor', anchor, '--tracking', '0.015',
  ])
    .toString()
    .match(/d="([^"]+)"/)[1];

// Deterministic PRNG for snow & details
const rnd = (() => { let s = 73; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();

// Subtle tilted blueprint grid in background
let bgGrid = '';
for (let x = -24; x <= 280; x += 26) {
  bgGrid += `<line x1="${x}" y1="-20" x2="${x}" y2="276"/>`;
}
for (let y = -20; y <= 276; y += 26) {
  bgGrid += `<line x1="-24" y1="${y}" x2="280" y2="${y}"/>`;
}

// Server rack bays (7 bays on the right-hand rack face: x=204..258, top y=46..226, slope dy=+5 over dx=54)
let rackBays = '';
const ledColors = ['#66a0ff', '#a8ccff', '#66a0ff', '#66a0ff', '#a8ccff', '#66a0ff', '#a8ccff'];
for (let i = 0; i < 7; i++) {
  const yL = 50 + i * 25;
  const yR = yL + 5;
  const h = 19;
  const delay = (-i * 0.65).toFixed(2);
  const dur = (2.2 + (i % 3) * 0.8).toFixed(1);
  // Bay face
  rackBays += `<polygon points="205,${yL} 258,${yR} 258,${yR + h} 205,${yL + h}" fill="#1a1f2d" stroke="#3c4660" stroke-width=".7"/>`;
  // Metallic horizontal faceplate strip
  rackBays += `<polygon points="208,${yL + 3} 255,${yR + 3} 255,${yR + 8} 208,${yL + 8}" fill="#2a3246"/>`;
  // Drive bay slot
  rackBays += `<polygon points="210,${yL + 11} 236,${yR + 10} 236,${yR + 14} 210,${yL + 15}" fill="#111520"/>`;
  // Blinking LEDs
  rackBays += `<circle class="led" cx="243" cy="${yL + 14}" r="1.4" fill="${ledColors[i]}" style="animation-duration:${dur}s;animation-delay:${delay}s"/>`;
  rackBays += `<circle cx="249" cy="${yL + 14.5}" r="1.1" fill="#4c6496" opacity=".8"/>`;
}

// Exact rotated geometry for Hero PVM front face + 3D chassis (100% aligned)
const pvmCx = 149, pvmCy = 179.5, pvmDeg = 1.6;
const pvmRad = (pvmDeg * Math.PI) / 180;
const rotPvm = (x, y) => {
  const dx = x - pvmCx, dy = y - pvmCy;
  return [
    +(pvmCx + dx * Math.cos(pvmRad) - dy * Math.sin(pvmRad)).toFixed(2),
    +(pvmCy + dx * Math.sin(pvmRad) + dy * Math.cos(pvmRad)).toFixed(2),
  ];
};
const TL = rotPvm(94, 126);
const TR = rotPvm(204, 126);
const BR = rotPvm(204, 233);
const depthX = 16, depthY = -11;
const BTL = [+(TL[0] + depthX).toFixed(2), +(TL[1] + depthY).toFixed(2)];
const BTR = [+(TR[0] + depthX).toFixed(2), +(TR[1] + depthY).toFixed(2)];
const BBR = [+(BR[0] + depthX).toFixed(2), +(BR[1] + depthY).toFixed(2)];
const pts = (...ps) => ps.map(p => `${p[0]},${p[1]}`).join(' ');

// Cooling louver slits on hero PVM right side face (interpolated along exact 3D edges)
let louvers = '';
for (let i = 0; i < 6; i++) {
  const t = 0.22 + i * 0.1;
  const x1 = +(TR[0] + (BR[0] - TR[0]) * t + 3).toFixed(1);
  const y1 = +(TR[1] + (BR[1] - TR[1]) * t - 2).toFixed(1);
  const x2 = +(x1 + depthX - 5).toFixed(1);
  const y2 = +(y1 + depthY + 3.5).toFixed(1);
  louvers += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#121621" stroke-width="1.6" stroke-linecap="round"/>`;
}

// Speaker grille dots/slits on hero PVM bottom bezel
let grille = '';
for (let i = 0; i < 5; i++) {
  const x = 104 + i * 4.5;
  grille += `<line x1="${x}" y1="212" x2="${x}" y2="219" stroke="#6f80a3" stroke-width="1.3" stroke-linecap="round"/>`;
}

// Falling snow flakes (24 crisp white dots across foreground + background)
let snowBack = '';
let snowFront = '';
for (let i = 0; i < 26; i++) {
  const x = Math.round(rnd() * 256);
  const r = (1.1 + rnd() * 1.7).toFixed(1);
  const d = (5.0 + rnd() * 4.5).toFixed(1);
  const del = (-rnd() * 9.5).toFixed(1);
  const y0 = Math.round(rnd() * 256);
  const el = `<circle class="f" cx="${x}" cy="0" r="${r}" style="animation-duration:${d}s;animation-delay:${del}s;--y:${y0}px"/>`;
  if (i < 10) snowBack += el;
  else snowFront += el;
}

// Display typography paths
const pSnow = tp('SNOW', 43, 18, 56, 'start');
const pY2k = tp('Y2K', 26, 54, 95, 'middle');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <!-- Bright fog-lit snow room -->
  <linearGradient id="room" x1="0" y1="0" x2=".3" y2="1">
    <stop offset="0" stop-color="#e3ecfc"/>
    <stop offset=".52" stop-color="#f2f6ff"/>
    <stop offset=".8" stop-color="#ffffff"/>
    <stop offset="1" stop-color="#eef3fc"/>
  </linearGradient>

  <!-- Grid fade mask (stronger top-left, fogged out at bottom) -->
  <linearGradient id="gridFade" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffffff" stop-opacity=".85"/>
    <stop offset=".58" stop-color="#ffffff" stop-opacity=".45"/>
    <stop offset=".85" stop-color="#ffffff" stop-opacity="0"/>
  </linearGradient>
  <mask id="gMask"><rect width="256" height="256" fill="url(#gridFade)"/></mask>

  <!-- Server rack gradients -->
  <linearGradient id="rackSide" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#2c3345"/>
    <stop offset="1" stop-color="#171b26"/>
  </linearGradient>
  <linearGradient id="rackFront" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#282f40"/>
    <stop offset="1" stop-color="#161a24"/>
  </linearGradient>

  <!-- Hero PVM bezel (cool metallic silver-white, crisp broadcast hardware) -->
  <linearGradient id="pvmBezel" x1="0" y1="0" x2=".15" y2="1">
    <stop offset="0" stop-color="#f1f5fc"/>
    <stop offset=".45" stop-color="#d8e1f2"/>
    <stop offset="1" stop-color="#b4c3de"/>
  </linearGradient>
  <linearGradient id="pvmTop" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#48526b"/>
    <stop offset="1" stop-color="#293042"/>
  </linearGradient>
  <linearGradient id="pvmSide" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#282f40"/>
    <stop offset="1" stop-color="#191e2b"/>
  </linearGradient>

  <!-- Glowing ice-lavender CRT screens -->
  <linearGradient id="crtGlass" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f4f8ff"/>
    <stop offset=".55" stop-color="#dce7fc"/>
    <stop offset="1" stop-color="#bfd2f8"/>
  </linearGradient>
  <linearGradient id="crtGlassDim" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#eef3ff"/>
    <stop offset="1" stop-color="#c6d6f5"/>
  </linearGradient>

  <!-- CRT scanline pattern -->
  <pattern id="scan" width="4" height="3" patternUnits="userSpaceOnUse">
    <rect width="4" height="1.2" fill="#4a6ec8" opacity=".16"/>
  </pattern>

  <!-- Traveling scan beam -->
  <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
    <stop offset=".5" stop-color="#ffffff" stop-opacity=".72"/>
    <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
  </linearGradient>

  <!-- Y2K sticker wordmark fill (high-contrast glossy split so SNOW pops at 44px) -->
  <linearGradient id="snowFill" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#dbe8ff"/>
    <stop offset=".38" stop-color="#6b93eb"/>
    <stop offset=".48" stop-color="#2c52c4"/>
    <stop offset=".8" stop-color="#1c2a63"/>
    <stop offset="1" stop-color="#4e77df"/>
  </linearGradient>

  <!-- Skewed Shop Yellow gloss pill (the single yellow accent) -->
  <linearGradient id="yelPill" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffe57a"/>
    <stop offset=".47" stop-color="#ffc63d"/>
    <stop offset=".53" stop-color="#f5a718"/>
    <stop offset="1" stop-color="#ffd559"/>
  </linearGradient>
  <linearGradient id="pillShine" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffffff" stop-opacity=".82"/>
    <stop offset="1" stop-color="#ffffff" stop-opacity=".08"/>
  </linearGradient>

  <!-- Y2K swoosh emblem gradient -->
  <linearGradient id="hexGrad" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#9cbaf5"/>
    <stop offset="1" stop-color="#5a82e0"/>
  </linearGradient>

  <!-- Clips for CRT glass scan beams -->
  <clipPath id="clipHero"><rect x="106" y="137" width="86" height="64" rx="3"/></clipPath>
  <clipPath id="clipTop"><polygon points="122,74 166,77 165,113 121,110"/></clipPath>
  <clipPath id="clipLeft"><polygon points="18,171 84,162 90,213 24,222"/></clipPath>

  <!-- Text path defs for crisp double-outline sticker lettering -->
  <path id="tSnow" d="${pSnow}"/>
  <path id="tY2k" d="${pY2k}"/>
</defs>

<style>
  .f { fill: #ffffff; stroke: #8fb0f0; stroke-width: .6; opacity: .92; transform: translateY(var(--y, 0px)); }
  @media (prefers-reduced-motion: no-preference) {
    .f { animation: snow linear infinite; }
    .cables { transform-origin: 205px 0px; animation: sway 5.2s ease-in-out infinite; }
    .beam1 { animation: sweep1 3.6s linear infinite; }
    .beam2 { animation: sweep2 4.8s linear infinite; }
    .led { animation: blink step-end infinite; }
    .sp1 { transform-box: fill-box; transform-origin: center; animation: twk 2.8s ease-in-out infinite; }
    .sp2 { transform-box: fill-box; transform-origin: center; animation: twk 3.4s ease-in-out -1.2s infinite; }
  }
  @keyframes snow {
    from { transform: translate(0px, -10px); opacity: .95; }
    to { transform: translate(-14px, 268px); opacity: .75; }
  }
  @keyframes sway {
    0%, 100% { transform: rotate(-.8deg); }
    50% { transform: rotate(.9deg); }
  }
  @keyframes sweep1 {
    0% { transform: translateY(-22px); }
    100% { transform: translateY(84px); }
  }
  @keyframes sweep2 {
    0% { transform: translateY(-16px); }
    100% { transform: translateY(58px); }
  }
  @keyframes blink {
    0%, 62% { opacity: 1; }
    63%, 100% { opacity: .2; }
  }
  @keyframes twk {
    0%, 100% { transform: scale(.86) rotate(0deg); }
    50% { transform: scale(1.18) rotate(14deg); }
  }
</style>

<!-- 1. Bright Fog-Lit Snow Room -->
<rect width="256" height="256" fill="url(#room)"/>

<!-- Tilted Y2K Blueprint Grid (fading into snow floor) -->
<g mask="url(#gMask)">
  <g transform="rotate(-4 128 128)" stroke="#9cb8f0" stroke-width=".9" opacity=".5">
    ${bgGrid}
  </g>
</g>

<!-- 2. Sweeping Ceiling Cable Bundle (cobalt, sky, and graphite) -->
<g class="cables" fill="none" stroke-linecap="round">
  <path d="M 164,-8 C 148,40 132,76 122,126" stroke="#3f66d6" stroke-width="3.2"/>
  <path d="M 164,-8 C 148,40 132,76 122,126" stroke="#8eb2ff" stroke-width=".9"/>
  <path d="M 178,-8 C 160,36 146,82 138,130" stroke="#2d3341" stroke-width="2.4"/>
  <path d="M 192,-8 C 176,42 164,86 158,132" stroke="#5b84e6" stroke-width="3.8"/>
  <path d="M 192,-8 C 176,42 164,86 158,132" stroke="#b3cdff" stroke-width="1"/>
  <path d="M 208,-8 C 198,38 190,80 186,122" stroke="#3f66d6" stroke-width="2.8"/>
  <path d="M 224,-8 C 222,28 218,52 214,70" stroke="#232938" stroke-width="3.4"/>
  <path d="M 238,-8 C 242,24 238,48 234,68" stroke="#5b84e6" stroke-width="3.2"/>
  <!-- Mid-air horizontal cable loops dipping into rack -->
  <path d="M 148,108 C 168,118 186,112 204,104" stroke="#5b84e6" stroke-width="2.4"/>
  <path d="M 152,115 C 172,124 188,120 204,114" stroke="#3f66d6" stroke-width="1.8"/>
</g>

<!-- Background snowflakes -->
<g>${snowBack}</g>

<!-- Soft snow-blue ground shadow under hardware pile -->
<polygon points="10,232 94,218 256,232 256,256 26,252" fill="#cad8f6" opacity=".55"/>

<!-- 3. Tall Dark Graphite Server Rack (far right, crisp 3D perspective) -->
<g>
  <!-- Left depth face -->
  <polygon points="186,44 202,36 202,238 186,232" fill="url(#rackSide)"/>
  <!-- Front face -->
  <polygon points="202,36 260,42 260,244 202,238" fill="url(#rackFront)"/>
  <!-- Top metallic edge highlight -->
  <polyline points="186,44 202,36 260,42" fill="none" stroke="#6f7e9e" stroke-width="1.2"/>
  <line x1="202" y1="36" x2="202" y2="238" stroke="#475370" stroke-width="1"/>
  <!-- Rack bays & blinking LEDs -->
  ${rackBays}
</g>

<!-- 4. Upper Stacked Broadcast CRT (tilted perched behind hero PVM) -->
<g>
  <!-- 3D dark graphite rear chassis -->
  <polygon points="116,66 130,59 183,63 172,70" fill="#3b4459"/>
  <polygon points="172,70 183,63 182,116 171,122" fill="#1c212e"/>
  <!-- Front metallic bezel -->
  <polygon points="116,66 172,70 171,122 115,118" fill="url(#pvmBezel)" stroke="#627399" stroke-width="1"/>
  <!-- Recessed inner well -->
  <polygon points="120,72 168,75 167,115 119,112" fill="#242b3a"/>
  <!-- Glowing glass screen -->
  <polygon points="122,74 166,77 165,113 121,110" fill="url(#crtGlassDim)"/>
  <g clip-path="url(#clipTop)">
    <!-- Blueprint crosshair on screen -->
    <line x1="143" y1="74" x2="143" y2="113" stroke="#7d9de7" stroke-width=".8" opacity=".6"/>
    <line x1="121" y1="93" x2="166" y2="95" stroke="#7d9de7" stroke-width=".8" opacity=".6"/>
    <circle cx="143.5" cy="94" r="9" fill="none" stroke="#7d9de7" stroke-width=".9" opacity=".55"/>
    <rect x="120" y="72" width="48" height="44" fill="url(#scan)"/>
    <rect class="beam2" x="120" y="74" width="48" height="12" fill="url(#beam)"/>
  </g>
</g>

<!-- 5. Left Angled Widescreen Monitor resting in the snow (like ref-lula-desktop.png) -->
<g>
  <!-- Dark graphite angled frame -->
  <polygon points="12,166 88,156 96,218 20,228" fill="#282f3f" stroke="#181c26" stroke-width="1"/>
  <!-- Crisp top/left bevel highlight -->
  <polyline points="20,228 12,166 88,156" fill="none" stroke="#535f7a" stroke-width="1"/>
  <!-- Glowing white-ice screen -->
  <polygon points="18,171 84,162 90,213 24,222" fill="url(#crtGlass)"/>
  <g clip-path="url(#clipLeft)">
    <!-- Fine blueprint grid inside tilted monitor -->
    <g stroke="#7d9de7" stroke-width=".75" opacity=".5">
      <line x1="36" y1="165" x2="42" y2="220"/>
      <line x1="54" y1="163" x2="60" y2="218"/>
      <line x1="71" y1="160" x2="77" y2="216"/>
      <line x1="18" y1="186" x2="88" y2="177"/>
      <line x1="20" y1="204" x2="90" y2="195"/>
    </g>
    <!-- Small Y2K diamond reticle in center -->
    <polygon points="54,185 59,191 54,197 49,191" fill="none" stroke="#3f66d6" stroke-width="1.1" opacity=".75"/>
    <rect x="16" y="160" width="78" height="66" fill="url(#scan)"/>
  </g>
</g>

<!-- 6. Hero Broadcast Box CRT (Sony PVM / Trinitron style, razor-sharp 3D perspective) -->
<g>
  <!-- 3D Top chassis face (attached to exact rotated front corners) -->
  <polygon points="${pts(TL, BTL, BTR, TR)}" fill="url(#pvmTop)"/>
  <!-- 3D Right side chassis face -->
  <polygon points="${pts(TR, BTR, BBR, BR)}" fill="url(#pvmSide)"/>
  <!-- Crisp top chamfer highlight -->
  <polyline points="${pts(TL, BTL, BTR)}" fill="none" stroke="#6f7ea0" stroke-width="1"/>
  <!-- Right side cooling louvers -->
  ${louvers}

  <!-- Entire Front Face rotated uniformly with the 3D chassis -->
  <g transform="rotate(${pvmDeg} ${pvmCx} ${pvmCy})">
    <!-- Front metallic silver-white PVM bezel -->
    <rect x="94" y="126" width="110" height="107" rx="1.5" fill="url(#pvmBezel)" stroke="#63749a" stroke-width="1.1"/>
    <!-- Inner white top/left specular rim on bezel -->
    <polyline points="95.2,231.5 95.2,127.2 202.5,127.2" fill="none" stroke="#ffffff" stroke-width="1.2" opacity=".85"/>

    <!-- Recessed dark CRT screen frame -->
    <rect x="102" y="133" width="94" height="72" rx="4" fill="#232938" stroke="#536182" stroke-width=".9"/>
    <!-- Glowing ice-lavender CRT glass -->
    <rect x="106" y="137" width="86" height="64" rx="3" fill="url(#crtGlass)"/>

    <!-- Screen contents (clipped cleanly inside CRT glass) -->
    <g clip-path="url(#clipHero)">
      <!-- Technical Y2K blueprint grid -->
      <g stroke="#7d9de7" stroke-width=".75" opacity=".48">
        <line x1="127.5" y1="137" x2="127.5" y2="201"/>
        <line x1="149" y1="137" x2="149" y2="201"/>
        <line x1="170.5" y1="137" x2="170.5" y2="201"/>
        <line x1="106" y1="153" x2="192" y2="153"/>
        <line x1="106" y1="169" x2="192" y2="169"/>
        <line x1="106" y1="185" x2="192" y2="185"/>
      </g>
      <!-- Crisp center reticle & corner brackets -->
      <g stroke="#3f66d6" stroke-width="1.1" fill="none" opacity=".7">
        <circle cx="149" cy="169" r="14"/>
        <line x1="149" y1="150" x2="149" y2="158"/>
        <line x1="149" y1="180" x2="149" y2="188"/>
        <line x1="130" y1="169" x2="138" y2="169"/>
        <line x1="160" y1="169" x2="168" y2="169"/>
        <!-- Corner registration ticks -->
        <polyline points="112,147 112,142 117,142"/>
        <polyline points="181,142 186,142 186,147"/>
        <polyline points="112,191 112,196 117,196"/>
        <polyline points="181,196 186,196 186,191"/>
      </g>
      <!-- Center pulse dot -->
      <circle cx="149" cy="169" r="2.5" fill="#3f66d6"/>
      <!-- Fine CRT scanlines -->
      <rect x="106" y="137" width="86" height="64" fill="url(#scan)"/>
      <!-- Animated bright scanline beam -->
      <rect class="beam1" x="106" y="137" width="86" height="16" fill="url(#beam)"/>
      <!-- Diagonal glass reflection -->
      <polygon points="106,137 154,137 132,162 106,162" fill="#ffffff" opacity=".32"/>
    </g>

    <!-- Lower Broadcast Control Strip -->
    <g>
      ${grille}
      <!-- Recessed micro control panel -->
      <rect x="134" y="211" width="44" height="10" rx="1.5" fill="#2a3142"/>
      <rect x="138" y="214" width="7" height="4" rx=".8" fill="#cbd7ef"/>
      <rect x="148" y="214" width="7" height="4" rx=".8" fill="#cbd7ef"/>
      <rect x="158" y="214" width="7" height="4" rx=".8" fill="#cbd7ef"/>
      <circle class="led" cx="172" cy="216" r="1.8" fill="#5e96ff" style="animation-duration:3.2s"/>
      <!-- Power switch square -->
      <rect x="184" y="211" width="10" height="10" rx="1.5" fill="#9fb0d1" stroke="#536182" stroke-width=".8"/>
      <rect x="186.5" y="213.5" width="5" height="5" rx=".6" fill="#edf2fc"/>
    </g>
  </g>
</g>

<!-- Crisp low-poly angular snow chunks at the base (echoing ref-lula-desktop.png) -->
<g stroke="#b6cbf2" stroke-width=".7" stroke-linejoin="round">
  <polygon points="12,232 23,221 35,227 30,237" fill="#ffffff"/>
  <polygon points="23,221 35,227 30,237 25,230" fill="#d7e4fc"/>
  <polygon points="33,235 46,220 60,226 55,238" fill="#ffffff"/>
  <polygon points="46,220 60,226 55,238 48,230" fill="#cdddfb"/>
  <polygon points="54,237 66,226 78,231 73,241" fill="#ffffff"/>
  <polygon points="66,226 78,231 73,241 67,234" fill="#d7e4fc"/>
  <polygon points="73,239 84,230 95,236 89,243" fill="#ffffff"/>
  <polygon points="84,230 95,236 89,243 84,237" fill="#cdddfb"/>
</g>

<!-- 7. Y2K Swoosh + Faceted Hexagon Emblem (behind SNOW wordmark, inspired by ref-lula-desktop.png) -->
<g>
  <!-- Faceted tilted hexagon -->
  <polygon points="104,16 144,12 162,40 140,68 100,72 82,44" fill="url(#hexGrad)" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="104,16 144,12 162,40 140,68 100,72 82,44" fill="none" stroke="#5a82e0" stroke-width="1.2" stroke-linejoin="round"/>
  <!-- Dynamic Y2K crescent swoosh sweeping around hexagon -->
  <path d="M 122,12 C 166,14 188,36 174,58 C 162,76 130,82 104,76 C 132,76 154,68 162,53 C 170,38 152,22 122,12 Z" fill="#ffffff" stroke="#5a82e0" stroke-width="1.5" stroke-linejoin="round"/>
  <!-- Sharp 4-point Y2K sparkle perched cleanly on upper-right swoosh curve -->
  <path class="sp1" d="M 155,7 L 158.2,14.8 L 166,18 L 158.2,21.2 L 155,29 L 151.8,21.2 L 144,18 L 151.8,14.8 Z" fill="#ffffff" stroke="#3f66d6" stroke-width="1.4" stroke-linejoin="round"/>
  <!-- Secondary tiny sparkle upper-left -->
  <path class="sp2" d="M 16,12 L 18.2,17.8 L 24,20 L 18.2,22.2 L 16,28 L 13.8,22.2 L 8,20 L 13.8,17.8 Z" fill="#ffffff" stroke="#7d9de7" stroke-width="1.2" stroke-linejoin="round"/>
</g>

<!-- 8. SNOW Wordmark (high-contrast double-outlined Y2K sticker lettering: midnight outer -> white rim -> rich cobalt gloss fill) -->
<g stroke-linejoin="round">
  <use href="#tSnow" transform="translate(1.5, 2.5)" fill="none" stroke="#3f66d6" stroke-width="9" opacity=".35"/>
  <use href="#tSnow" fill="none" stroke="#1c2a63" stroke-width="9"/>
  <use href="#tSnow" fill="none" stroke="#ffffff" stroke-width="4.2"/>
  <use href="#tSnow" fill="url(#snowFill)"/>
</g>

<!-- 9. Skewed Glossy Shop Yellow Pill ("Y2K" - the single yellow accent per DESIGN.md) -->
<g>
  <!-- Subtle periwinkle drop shadow -->
  <g transform="translate(2, 4) skewX(-10) translate(15, 0)">
    <rect x="16" y="70" width="84" height="33" rx="16.5" fill="#7d9de7" opacity=".45"/>
  </g>
  <g transform="skewX(-10) translate(15, 0)">
    <!-- Outer periwinkle ring -->
    <rect x="16" y="70" width="84" height="33" rx="16.5" fill="url(#yelPill)" stroke="#7d9de7" stroke-width="4.2"/>
    <!-- Inner white gloss rim -->
    <rect x="16" y="70" width="84" height="33" rx="16.5" fill="url(#yelPill)" stroke="#ffffff" stroke-width="2.2"/>
    <!-- Wet-look Y2K top specular highlight bar -->
    <rect x="23" y="73.5" width="70" height="11" rx="5.5" fill="url(#pillShine)"/>
  </g>
  <!-- Y2K bold italic white label with crisp midnight outline -->
  <use href="#tY2k" fill="#ffffff" stroke="#1c2a63" stroke-width="3.2" stroke-linejoin="round" paint-order="stroke"/>
</g>

<!-- 10. Foreground Drifting Snow (high contrast over dark server rack & CRTs) -->
<g>${snowFront}</g>
</svg>`;

writeFileSync(`${OUT}/cover.svg`, svg);
console.log(`wrote cover.svg (${svg.length} bytes)`);
