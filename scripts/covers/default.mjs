import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const CAT = new URL('../..', import.meta.url).pathname.replace(/\/$/, ''); // repo root
const OUT = `${CAT}/template`;


const SANS_B = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf';
const MONO_B = '/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf';

const tp = (font, text, size, x, y, anchor = 'start', tracking = '0') =>
  execFileSync(`${CAT}/scripts/text-path.py`, [
    font, text, '--size', String(size), '--x', String(x), '--y', String(y),
    '--anchor', anchor, '--tracking', String(tracking),
  ])
    .toString()
    .match(/d="([^"]+)"/)[1];

// 16px drafting grid (subtle) + 64px major construction lines
let minorGrid = '';
let majorGrid = '';
for (let i = 16; i < 256; i += 16) {
  const line = `<line x1="${i}" y1="0" x2="${i}" y2="256"/><line x1="0" y1="${i}" x2="256" y2="${i}"/>`;
  if (i % 64 === 0) majorGrid += line;
  else minorGrid += line;
}

// Radial degree ticks around outer blueprint compass (cx=128, cy=156, r=70..75)
let compassTicks = '';
for (let deg = 0; deg < 360; deg += 15) {
  const rad = (deg * Math.PI) / 180;
  const r1 = deg % 45 === 0 ? 67 : 70;
  const r2 = 75;
  const x1 = (128 + r1 * Math.cos(rad)).toFixed(1);
  const y1 = (156 + r1 * Math.sin(rad)).toFixed(1);
  const x2 = (128 + r2 * Math.cos(rad)).toFixed(1);
  const y2 = (156 + r2 * Math.sin(rad)).toFixed(1);
  compassTicks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="${deg % 45 === 0 ? 1.1 : 0.7}"/>`;
}

// Typography paths (Swiss editorial layout)
const pEyebrow = tp(MONO_B, '00 / BASE TEMPLATE', 8.2, 18, 24, 'start', '0.09');
const pDefault = tp(SANS_B, 'Default', 44, 16, 66, 'start', '-0.03');
const pAngle = tp(MONO_B, '-18 DEG', 7.2, 238, 121, 'end', '0.06');
const pRad = tp(MONO_B, 'R46', 7.2, 52, 198, 'start', '0.06');
const pSpec = tp(MONO_B, 'BASE.CSS', 7.2, 18, 242, 'start', '0.06');
const pCoord = tp(MONO_B, 'HALCYON', 7.2, 238, 242, 'end', '0.08');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <!-- Clean studio drafting paper (template/base.css c-bg) -->
  <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f7f8fa"/>
    <stop offset="1" stop-color="#eceff4"/>
  </linearGradient>

  <!-- 45-degree blueprint architectural hatch pattern (echoing base.css pat-hatch) -->
  <pattern id="hatch" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <line x1="0" y1="0" x2="0" y2="4.5" stroke="#2b5ca8" stroke-width="1.2" opacity=".42"/>
  </pattern>

  <!-- Sphere interior subtle paper depth -->
  <radialGradient id="sphereFill" cx=".36" cy=".34" r=".72">
    <stop offset="0" stop-color="#ffffff"/>
    <stop offset=".7" stop-color="#f2f5fa"/>
    <stop offset="1" stop-color="#dfe6f2"/>
  </radialGradient>

  <!-- Clip to sphere interior -->
  <clipPath id="clipSphere"><circle cx="128" cy="156" r="45"/></clipPath>

  <!-- Animated caliper scan beam inside sphere -->
  <linearGradient id="scanLine" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#2b5ca8" stop-opacity="0"/>
    <stop offset=".5" stop-color="#2b5ca8" stop-opacity=".18"/>
    <stop offset="1" stop-color="#2b5ca8" stop-opacity="0"/>
  </linearGradient>
</defs>

<style>
  .compass { transform-origin: 128px 156px; }

  @media (prefers-reduced-motion: no-preference) {
    .compass { animation: spinSlow 24s linear infinite; }
    .scan { animation: scanY 4.8s ease-in-out infinite; }
    .pulse { animation: dotPulse 2.8s ease-in-out infinite; }
  }

  @keyframes spinSlow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes scanY {
    0%, 100% { transform: translateY(-42px); }
    50% { transform: translateY(42px); }
  }
  @keyframes dotPulse {
    0%, 100% { opacity: 1; }
    50% { opacity: .35; }
  }
</style>

<!-- 1. Studio Drafting Paper -->
<rect width="256" height="256" fill="url(#paper)"/>

<!-- 2. Precision Architectural Drafting Grid -->
<g stroke="#e0e4ec" stroke-width=".65">${minorGrid}</g>
<g stroke="#cfd6e3" stroke-width=".9">${majorGrid}</g>

<!-- Outer print-proof corner crop marks -->
<g stroke="#9ca6b8" stroke-width="1" fill="none">
  <polyline points="8,16 8,8 16,8"/>
  <polyline points="240,8 248,8 248,16"/>
  <polyline points="8,240 8,248 16,248"/>
  <polyline points="240,248 248,248 248,240"/>
</g>

<!-- 3. Swiss Editorial Header (integrated directly on the blueprint grid) -->
<path d="${pEyebrow}" fill="#59626e"/>
<path d="${pDefault}" fill="#1a1e24"/>

<!-- Structural horizontal rule + 4-token base.css palette strip on the right -->
<line x1="16" y1="77" x2="240" y2="77" stroke="#1a1e24" stroke-width="1.6"/>
<g>
  <rect x="184" y="61" width="12" height="10" rx="2" fill="#1a1e24"/>
  <rect x="199" y="61" width="12" height="10" rx="2" fill="#2b5ca8"/>
  <rect x="214" y="61" width="12" height="10" rx="2" fill="#3d7c86"/>
  <rect x="229" y="61" width="11" height="10" rx="2" fill="#ffffff" stroke="#aeb7c7" stroke-width=".9"/>
</g>

<!-- 4. Geometric Construction Lines & Rotating Blueprint Compass -->
<g stroke="#2b5ca8" opacity=".24" fill="none">
  <!-- Bounding construction square & cross-axes -->
  <rect x="82" y="110" width="92" height="92" stroke-width=".75" stroke-dasharray="3 3"/>
  <line x1="36" y1="156" x2="220" y2="156" stroke-width=".75"/>
  <line x1="128" y1="86" x2="128" y2="232" stroke-width=".75"/>
</g>

<!-- Slowly rotating precision degree compass -->
<g class="compass" stroke="#8aa3c2" fill="none">
  <circle cx="128" cy="156" r="71" stroke-width=".7" stroke-dasharray="2 4" opacity=".7"/>
  <g opacity=".65">${compassTicks}</g>
</g>

<!-- 5. Wireframe Template Brand Mark (Halcyon Drift ringed sphere, -18deg) -->
<!-- Back half of orbital ring (behind sphere) -->
<g class="ring-sys" transform="rotate(-18 128 156)" fill="none">
  <!-- Outer guide ring -->
  <path d="M 38,156 A 90,26 0 0 1 218,156" stroke="#2b5ca8" stroke-width="1.1" stroke-dasharray="3 2.5" opacity=".55"/>
  <!-- Main structural ring back arc -->
  <path d="M 46,156 A 82,22 0 0 1 210,156" stroke="#1a1e24" stroke-width="2"/>
</g>

<!-- Wireframe Sphere Body (r=46) -->
<g>
  <circle cx="128" cy="156" r="46" fill="url(#sphereFill)" stroke="#1a1e24" stroke-width="2"/>
  <g clip-path="url(#clipSphere)">
    <!-- Architectural hatched crescent shadow (base.css pat-hatch) -->
    <path d="M 134,110 A 46,46 0 0 1 174,156 A 46,46 0 0 1 116,202 C 147,188 158,144 134,110 Z" fill="url(#hatch)"/>
    <!-- Wireframe meridians and parallels -->
    <g fill="none" stroke="#2b5ca8" stroke-width=".85" opacity=".36">
      <ellipse cx="128" cy="156" rx="22" ry="46"/>
      <ellipse cx="128" cy="156" rx="46" ry="16"/>
      <line x1="82" y1="156" x2="174" y2="156"/>
      <line x1="128" y1="110" x2="128" y2="202"/>
    </g>
    <!-- Animated blueprint caliper scan band -->
    <g class="scan">
      <rect x="82" y="148" width="92" height="16" fill="url(#scanLine)"/>
      <line x1="82" y1="156" x2="174" y2="156" stroke="#2b5ca8" stroke-width=".9" opacity=".55"/>
    </g>
  </g>
  <!-- Crisp center reticle dot -->
  <circle cx="128" cy="156" r="2.2" fill="#2b5ca8"/>
</g>

<!-- Front half of orbital ring (overlapping sphere with clean paper knock-out halo) -->
<g class="ring-sys" transform="rotate(-18 128 156)" fill="none">
  <!-- White knockout halo so front ring separates sharply from wireframe -->
  <path d="M 46,156 A 82,22 0 0 0 210,156" stroke="#f5f6f8" stroke-width="6.2"/>
  <!-- Main front ring -->
  <path d="M 46,156 A 82,22 0 0 0 210,156" stroke="#1a1e24" stroke-width="2.4" stroke-linecap="round"/>
  <!-- Cobalt accent inner highlight rail -->
  <path d="M 52,158 A 76,19.5 0 0 0 204,158" stroke="#2b5ca8" stroke-width="1.2" opacity=".85"/>
  <!-- Orbiting blueprint diamond node on the front ring -->
  <g transform="translate(174, 173)">
    <polygon points="0,-4.5 4.5,0 0,4.5 -4.5,0" fill="#ffffff" stroke="#2b5ca8" stroke-width="1.5"/>
    <circle class="pulse" cx="0" cy="0" r="1.4" fill="#2b5ca8"/>
  </g>
</g>

<!-- 6. Blueprint Dimension Callouts & Micro-Specs -->
<g stroke="#2b5ca8" stroke-width=".85" fill="none" opacity=".7">
  <!-- Angle callout leader upper-right -->
  <polyline points="196,133 206,125 238,125"/>
  <circle cx="196" cy="133" r="1.8" fill="#2b5ca8"/>
  <!-- Radius callout lower-left -->
  <polyline points="92,188 78,202 52,202"/>
  <circle cx="92" cy="188" r="1.8" fill="#2b5ca8"/>
</g>

<path d="${pAngle}" fill="#2b5ca8"/>
<path d="${pRad}" fill="#2b5ca8"/>
<path d="${pSpec}" fill="#59626e"/>
<path d="${pCoord}" fill="#59626e"/>
</svg>`;

writeFileSync(`${OUT}/cover.svg`, svg);
console.log(`wrote cover.svg (${svg.length} bytes)`);
