import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const CAT = new URL('../..', import.meta.url).pathname.replace(/\/$/, ''); // repo root
const OUT = `${CAT}/styles/raspberry-candy`;


const F = 'https://github.com/google/fonts/raw/main/ofl/bagelfatone/BagelFatOne-Regular.ttf';
const tp = (t, size, x, y, anchor = 'start') =>
  execFileSync(`${CAT}/scripts/text-path.py`, [
    F, t, '--size', String(size), '--x', String(x), '--y', String(y), '--anchor', anchor,
  ])
    .toString()
    .match(/d="([^"]+)"/)[1];

// Overlapping staggered scalloped raspberry scales (bottom-right wave)
let scales = '';
for (let r = 10; r >= 0; r--) {
  for (let c = -1; c <= 10; c++) {
    const cx = c * 28 + (r % 2 ? 14 : 0);
    const cy = 66 + r * 20;
    if (cy < 212 - cx * 0.68) continue;
    scales += `<circle cx="${cx}" cy="${cy + 2.5}" r="16.5" fill="#7a002d" opacity=".24"/>`;
    scales += `<circle cx="${cx}" cy="${cy}" r="16.5" fill="url(#scaleGrad)"/>`;
  }
}

// Sculpted ruffled candy wrapper tails (local coords around bonbon center 0,0, candy rx=41, ry=30)
// Left tail: tight crimp at (-39, 0) fanning out to pinked zigzag edge at x=-78
const leftTail = `M -37,-7 C -50,-14 -64,-24 -75,-27 L -72,-18 L -79,-12 L -73,-4 L -80,4 L -73,12 L -78,20 L -70,26 C -60,22 -48,14 -37,7 Z`;
// Right tail: tight crimp at (+39, 0) fanning out to pinked zigzag edge at x=+78
const rightTail = `M 37,-7 C 50,-14 64,-24 75,-27 L 72,-18 L 79,-12 L 73,-4 L 80,4 L 73,12 L 78,20 L 70,26 C 60,22 48,14 37,7 Z`;

// Typography paths (Bagel Fat One)
const pRasp = tp('Raspberry', 36, 13, 52, 'start');
const pCandy = tp('Candy', 42, 14, 94, 'start');
const pPop = tp('SWEET', 12.5, 53, 132, 'middle');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <!-- Warm cream background -->
  <linearGradient id="creamBg" x1="0" y1="0" x2=".8" y2="1">
    <stop offset="0" stop-color="#fff8f3"/>
    <stop offset=".65" stop-color="#fff0e5"/>
    <stop offset="1" stop-color="#ffe2d1"/>
  </linearGradient>

  <!-- Soft pale-leaf organic curve top-right -->
  <radialGradient id="leafArc" cx=".85" cy=".05" r=".75">
    <stop offset="0" stop-color="#dce7a3"/>
    <stop offset="1" stop-color="#ebf0c7"/>
  </radialGradient>

  <!-- Overlapping scalloped scale gradient -->
  <radialGradient id="scaleGrad" cx=".48" cy=".25" r=".78">
    <stop offset="0" stop-color="#ff6ca0"/>
    <stop offset=".48" stop-color="#e80057"/>
    <stop offset="1" stop-color="#a8003f"/>
  </radialGradient>

  <!-- Translucent ruby-raspberry hard candy dome -->
  <radialGradient id="bonbonBody" cx=".36" cy=".26" r=".76">
    <stop offset="0" stop-color="#ff8a6b"/>
    <stop offset=".28" stop-color="#ff1a68"/>
    <stop offset=".68" stop-color="#d6004e"/>
    <stop offset="1" stop-color="#870031"/>
  </radialGradient>

  <!-- Sculpted pleated highlighter-yellow wrapper tail gradient -->
  <linearGradient id="wrapYel" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f7ff85"/>
    <stop offset=".42" stop-color="#e8ef00"/>
    <stop offset=".8" stop-color="#cbd400"/>
    <stop offset="1" stop-color="#a8b500"/>
  </linearGradient>

  <!-- Pinched twist-collar shading -->
  <linearGradient id="crimpShade" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffffff" stop-opacity=".6"/>
    <stop offset=".5" stop-color="#c4cc00" stop-opacity=".35"/>
    <stop offset="1" stop-color="#6e7500" stop-opacity=".4"/>
  </linearGradient>

  <!-- Creamy translucent candy swirl stripe -->
  <linearGradient id="swirlRibbon" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff4ec" stop-opacity=".9"/>
    <stop offset=".55" stop-color="#ffc2d6" stop-opacity=".75"/>
    <stop offset="1" stop-color="#ff5c93" stop-opacity=".35"/>
  </linearGradient>

  <!-- Ember-to-Raspberry headline gradients -->
  <linearGradient id="raspGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ff7438"/>
    <stop offset=".55" stop-color="#ff2263"/>
    <stop offset="1" stop-color="#d6004e"/>
  </linearGradient>
  <linearGradient id="candyGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ff1a66"/>
    <stop offset=".62" stop-color="#c90049"/>
    <stop offset="1" stop-color="#8f0034"/>
  </linearGradient>

  <!-- Soft warm drop shadows -->
  <filter id="stickerSh" x="-16%" y="-16%" width="136%" height="136%">
    <feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#6b0029" flood-opacity=".28"/>
  </filter>
  <filter id="typeSh" x="-10%" y="-10%" width="125%" height="135%">
    <feDropShadow dx="0" dy="3" stdDeviation="1.8" flood-color="#7a002d" flood-opacity=".22"/>
  </filter>

  <!-- Clips -->
  <clipPath id="waveClip">
    <path d="M -8,238 C 84,216 168,160 264,72 L 264,264 L -8,264 Z"/>
  </clipPath>
  <clipPath id="candyClip">
    <ellipse cx="0" cy="0" rx="41" ry="30"/>
  </clipPath>

  <!-- Text paths -->
  <path id="tRasp" d="${pRasp}"/>
  <path id="tCandy" d="${pCandy}"/>
  <path id="tPop" d="${pPop}"/>
</defs>

<style>
  .bonbon { transform-origin: 0px 0px; transform: rotate(-22deg); }
  .pop-pill { transform-origin: 53px 128px; }
  .pearl1, .pearl2, .sp1, .sp2 { transform-box: fill-box; transform-origin: center; }

  @media (prefers-reduced-motion: no-preference) {
    .bonbon { animation: candyRock 4.2s ease-in-out infinite; }
    .pop-pill { animation: pillPop 4.2s cubic-bezier(.34, 1.56, .64, 1) infinite; }
    .pearl1 { animation: hop 3.2s ease-in-out infinite; }
    .pearl2 { animation: hop 3.7s ease-in-out -1.4s infinite; }
    .sp1 { animation: twk 2.8s ease-in-out infinite; }
    .sp2 { animation: twk 3.4s ease-in-out -1.3s infinite; }
  }

  @keyframes candyRock {
    0%, 100% { transform: rotate(-22deg) translateY(0px); }
    50% { transform: rotate(-17deg) translateY(-6px); }
  }
  @keyframes pillPop {
    0%, 58%, 100% { transform: rotate(-6deg) translateY(0px); }
    70% { transform: rotate(-6deg) translateY(3.5px); }
    82% { transform: rotate(-6deg) translateY(-1px); }
  }
  @keyframes hop {
    0%, 100% { transform: translateY(0px) scale(1); }
    50% { transform: translateY(-4px) scale(1.1); }
  }
  @keyframes twk {
    0%, 100% { transform: scale(.82) rotate(0deg); }
    50% { transform: scale(1.22) rotate(20deg); }
  }
</style>

<!-- 1. Warm Cream Background -->
<rect width="256" height="256" fill="url(#creamBg)"/>

<!-- 2. Soft Pale-Leaf Organic Curve (top-right) -->
<path d="M 134,-8 C 154,36 200,66 264,74 L 264,-8 Z" fill="url(#leafArc)" opacity=".78"/>

<!-- 3. Sweeping Diagonal Overlapping Raspberry Scale Wave -->
<g clip-path="url(#waveClip)">
  <rect x="0" y="64" width="256" height="192" fill="#c40047"/>
  <g>${scales}</g>
</g>
<!-- Luminous peach-cream diagonal wave rim -->
<path d="M -8,238 C 84,216 168,160 264,72" fill="none" stroke="#ffd8c7" stroke-width="6" stroke-linecap="round"/>
<path d="M -8,235.5 C 84,213.5 168,157.5 264,69.5" fill="none" stroke="#ffffff" stroke-width="2" opacity=".85" stroke-linecap="round"/>

<!-- 4. Hero Sculpted Glossy Twisted-Wrapper Raspberry Bonbon Sticker (zero thick dark outlines!) -->
<g transform="translate(160, 172)">
<g class="bonbon">
  <!-- Pure-white die-cut sticker backing silhouette + soft berry drop shadow -->
  <g fill="#ffffff" stroke="#ffffff" stroke-width="11" stroke-linejoin="round" stroke-linecap="round" filter="url(#stickerSh)">
    <path d="${leftTail}"/>
    <path d="${rightTail}"/>
    <ellipse cx="0" cy="0" rx="41" ry="30"/>
  </g>

  <!-- Left pleated highlighter-yellow wrapper tail -->
  <g>
    <path d="${leftTail}" fill="url(#wrapYel)"/>
    <!-- Sculpted fan-fold crease shadows & specular ridges -->
    <path d="M -39,-4 L -74,-16" stroke="#9ea800" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>
    <path d="M -39,0 L -76,0" stroke="#9ea800" stroke-width="1.8" stroke-linecap="round" opacity=".6"/>
    <path d="M -39,4 L -74,15" stroke="#9ea800" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>
    <path d="M -42,-7 L -70,-21" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".65"/>
    <path d="M -42,-2 L -71,-7" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>
    <path d="M -42,3 L -70,8" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" opacity=".45"/>
    <!-- Pinched twist collar highlight -->
    <ellipse cx="-41" cy="0" rx="5.5" ry="11" fill="url(#crimpShade)"/>
  </g>

  <!-- Right pleated highlighter-yellow wrapper tail -->
  <g>
    <path d="${rightTail}" fill="url(#wrapYel)"/>
    <!-- Sculpted fan-fold crease shadows & specular ridges -->
    <path d="M 39,-4 L 74,-16" stroke="#9ea800" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>
    <path d="M 39,0 L 76,0" stroke="#9ea800" stroke-width="1.8" stroke-linecap="round" opacity=".6"/>
    <path d="M 39,4 L 74,15" stroke="#9ea800" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>
    <path d="M 42,-7 L 70,-21" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".65"/>
    <path d="M 42,-2 L 71,-7" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>
    <path d="M 42,3 L 70,8" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" opacity=".45"/>
    <!-- Pinched twist collar highlight -->
    <ellipse cx="41" cy="0" rx="5.5" ry="11" fill="url(#crimpShade)"/>
  </g>

  <!-- Translucent glossy ruby-raspberry hard candy pillow center -->
  <ellipse cx="0" cy="0" rx="41" ry="30" fill="url(#bonbonBody)"/>

  <!-- Clipped 3D glossy swirl ribbons & wet-glass reflections inside the bonbon -->
  <g clip-path="url(#candyClip)">
    <!-- Sweeping creamy blush candy swirl bands -->
    <path d="M -26,-34 C -10,-14 -8,14 -24,34 L -10,34 C 6,14 4,-14 -12,-34 Z" fill="url(#swirlRibbon)"/>
    <path d="M 4,-34 C 20,-14 22,14 6,34 L 20,34 C 36,14 34,-14 18,-34 Z" fill="url(#swirlRibbon)"/>
    <!-- Warm bottom-right bounce rim -->
    <ellipse cx="0" cy="0" rx="38.5" ry="27.5" fill="none" stroke="#ff94b8" stroke-width="2" opacity=".45"/>
    <!-- Juicy wet-glass specular crescent + round drop -->
    <path d="M -22,-16 C -11,-23 8,-24 20,-18" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" opacity=".88"/>
    <circle cx="-28" cy="-8" r="3.4" fill="#ffffff" opacity=".88"/>
  </g>
</g>
</g>

<!-- 5. Tilted Highlighter-Yellow Tactile Sticker Pill ("SWEET" on hard #43001d wine press-shadow) -->
<g>
  <g transform="rotate(-6 53 128) translate(0, 4.5)">
    <rect x="17" y="114" width="72" height="27" rx="13.5" fill="#43001d"/>
  </g>
  <g class="pop-pill" transform="rotate(-6 53 128)">
    <rect x="17" y="114" width="72" height="27" rx="13.5" fill="#e8ef00" stroke="#ffffff" stroke-width="2.4"/>
    <rect x="25" y="117.5" width="56" height="5.5" rx="2.75" fill="#ffffff" opacity=".5"/>
    <use href="#tPop" fill="#43001d"/>
  </g>
</g>

<!-- 6. Puffy Bagel Fat One Sticker Typography -->
<g stroke-linejoin="round" filter="url(#typeSh)">
  <use href="#tRasp" transform="translate(0, 2.5)" fill="none" stroke="#ffcdbc" stroke-width="8.5"/>
  <use href="#tCandy" transform="translate(0, 2.5)" fill="none" stroke="#ffcdbc" stroke-width="9"/>
  <use href="#tRasp" fill="none" stroke="#ffffff" stroke-width="7"/>
  <use href="#tCandy" fill="none" stroke="#ffffff" stroke-width="7.5"/>
  <use href="#tRasp" fill="url(#raspGrad)"/>
  <use href="#tCandy" fill="url(#candyGrad)"/>
</g>

<!-- 7. Floating Sugar Pearls & Highlighter Sparkles -->
<g>
  <circle class="pearl1" cx="62" cy="182" r="5" fill="#ff5a8f" stroke="#ffffff" stroke-width="2"/>
  <circle class="pearl2" cx="212" cy="100" r="4.5" fill="#ff6a34" stroke="#ffffff" stroke-width="1.8"/>
  <path class="sp1" d="M 116,118 L 118.5,124.5 L 125,127 L 118.5,129.5 L 116,136 L 113.5,129.5 L 107,127 L 113.5,124.5 Z" fill="#e8ef00" stroke="#ffffff" stroke-width="1.3" stroke-linejoin="round"/>
  <path class="sp2" d="M 232,54 L 234,59 L 239,61 L 234,63 L 232,68 L 230,63 L 225,61 L 230,59 Z" fill="#e8ef00" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
</g>
</svg>`;

writeFileSync(`${OUT}/cover.svg`, svg);
console.log(`wrote cover.svg (${svg.length} bytes)`);
