import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const CAT = new URL('../..', import.meta.url).pathname.replace(/\/$/, ''); // repo root

const F = 'https://github.com/google/fonts/raw/main/ofl/mplus1p/MPLUS1p-ExtraBold.ttf';
const letters = (t, size, x, y, i0, anchor = 'start') =>
  execFileSync(`${CAT}/scripts/text-path.py`, [
    F, t, '--size', String(size), '--x', String(x), '--y', String(y),
    '--anchor', anchor, '--letters', '--tracking', '0.02',
  ])
    .toString()
    .replace(/--i:(\d+)/g, (_, i) => `--i:${+i + i0}`);

const INK = '#333333';
const MARI = '#fdb94d';
const PINK = '#fe587a';
const CREAM = '#fff7ef';
const TILE = '#f4f4f4';
const GLYPH = '#c2c2c2';
const SAND = '#e8d8c8';

const w1 = letters('DOODLE', 43, 22, 62, 0, 'start');
const w2 = letters('BOUNCE', 43, 22, 108, 6, 'start');

// Original iconic ink-doodle cat with marigold wagging tail (origin 0,0 = feet centre)
const cat = `
  <path class="tail" d="M40 -10c24 2 36-16 27-34c-4-7-12-7-14 0" stroke="${MARI}"/>
  <path d="M-44 -6c-10-15-10-38 0-52c-4-15-4-30 0-44l22 13c12-4 22-4 34 0l22-13c4 14 4 29 0 44c10 14 10 37 0 52c-12 5-66 5-78 0z" fill="#ffffff"/>
  <circle cx="-17" cy="-59" r="4.5" fill="${INK}" stroke="none"/>
  <circle cx="17" cy="-59" r="4.5" fill="${INK}" stroke="none"/>
  <ellipse cx="-27" cy="-50" rx="5.5" ry="3" fill="${PINK}" opacity="0.45" stroke="none"/>
  <ellipse cx="27" cy="-50" rx="5.5" ry="3" fill="${PINK}" opacity="0.45" stroke="none"/>
  <path d="M-7 -47q3.5 5 7 0q3.5 5 7 0" stroke-width="4.5"/>
  <path d="M-41 -53l-13-3M-41 -44l-12 4M41 -53l13-3M41 -44l12 4" stroke-width="3.5"/>`;

// Choreographed landing burst particles (6 crisp dots/sparks radiating out at landing)
const burstAngles = [-155, -125, -90, -55, -25, -170];
const burstDots = burstAngles
  .map((deg, idx) => {
    const rad = (deg * Math.PI) / 180;
    const dx = Math.round(Math.cos(rad) * 34);
    const dy = Math.round(Math.sin(rad) * 26);
    const col = idx % 2 === 0 ? PINK : MARI;
    return `<circle class="spark" style="--dx:${dx}px;--dy:${dy}px" cx="158" cy="216" r="${idx % 2 === 0 ? 3.5 : 3}" fill="${col}"/>`;
  })
  .join('\n  ');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<style>
  @media (prefers-reduced-motion: no-preference) {
    .l { animation: wave 2.2s cubic-bezier(.3,.6,.4,1) infinite; animation-delay: calc(var(--i) * 65ms); transform-box: fill-box; transform-origin: 50% 100%; }
    .hop { animation: hop 2.2s infinite; transform-box: view-box; transform-origin: 158px 226px; }
    .shadow { animation: shadow 2.2s infinite; transform-box: fill-box; transform-origin: center; }
    .tail { animation: wag 1.1s ease-in-out infinite; transform-box: fill-box; transform-origin: 0% 100%; }
    .dot { animation: dot 1.2s ease-in-out infinite; animation-delay: calc(var(--d) * 150ms); }
    .ring { animation: spin 3.2s linear infinite; transform-box: fill-box; transform-origin: center; }
    .pill { animation: pillPop 2.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    .spark { animation: burst 2.2s ease-out infinite; }
    .arc { animation: arcPop 2.2s ease-out infinite; }
  }
  @media (prefers-reduced-motion: reduce) {
    .spark { opacity: 0; }
  }
  @keyframes wave {
    0%, 42%, 100% { transform: translateY(0) scale(1, 1); }
    12% { transform: translateY(-8px) scale(.93, 1.09); }
    24% { transform: translateY(1px) scale(1.09, .91); }
    33% { transform: scale(.98, 1.02); }
  }
  @keyframes hop {
    0%, 50%, 100% { transform: translateY(0) scale(1, 1); }
    56% { transform: translateY(0) scale(1.14, .86); animation-timing-function: cubic-bezier(.2,.7,.3,1); }
    72% { transform: translateY(-22px) scale(.92, 1.1); animation-timing-function: cubic-bezier(.7,0,.8,.3); }
    85% { transform: translateY(0) scale(1.14, .86); }
    92% { transform: scale(.97, 1.03); }
  }
  @keyframes shadow {
    0%, 56%, 85%, 100% { transform: scale(1); }
    72% { transform: scale(.6); }
  }
  @keyframes wag { 0%, 100% { transform: rotate(0); } 50% { transform: rotate(-16deg); } }
  @keyframes dot { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-5px); } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes pillPop {
    0%, 70%, 100% { transform: scale(1) rotate(-4deg); }
    82% { transform: scale(1.12) rotate(-2deg); }
    90% { transform: scale(.96) rotate(-5deg); }
  }
  @keyframes burst {
    0%, 82% { opacity: 0; transform: translate(0, 0) scale(0.3); }
    86% { opacity: 1; transform: translate(calc(var(--dx) * 0.5), calc(var(--dy) * 0.5)) scale(1.15); }
    100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(0.2); }
  }
  @keyframes arcPop {
    0%, 64%, 82%, 100% { opacity: 0; }
    72% { opacity: 1; }
  }
</style>

<!-- Crisp white page with warm cream diagonal toybox band -->
<rect width="256" height="256" fill="#ffffff"/>
<path d="M0 132 L256 96 L256 256 L0 256 Z" fill="${CREAM}"/>
<path d="M0 132 L256 96" stroke="${SAND}" stroke-width="2" stroke-dasharray="5 5"/>

<!-- Clean white upper canvas (no colliding corner tile) -->

<!-- Quiet 3-dot loader tile (bottom-left) -->
<rect x="18" y="196" width="60" height="40" rx="12" fill="#ffffff" stroke="${SAND}" stroke-width="1.5"/>
<g fill="${GLYPH}">
  <circle class="dot" style="--d:0" cx="36" cy="216" r="3.5"/>
  <circle class="dot" style="--d:1" cx="48" cy="216" r="3.5"/>
  <circle class="dot" style="--d:2" cx="60" cy="216" r="3.5"/>
</g>

<!-- Signature Doodle Bounce black pill badge with like-pink heart -->
<g class="pill">
  <rect x="18" y="146" width="68" height="32" rx="16" fill="${INK}"/>
  <path d="M39 159 c-2.5-4.5-9-3-9 2 c0 5 9 9.5 9 9.5 s9-4.5 9-9.5 c0-5-6.5-6.5-9-2z" fill="${PINK}"/>
  <rect x="55" y="158" width="18" height="3.5" rx="1.75" fill="#ffffff"/>
  <rect x="55" y="164" width="12" height="3.5" rx="1.75" fill="${MARI}"/>
</g>

<!-- Playful staggered DOODLE / BOUNCE with marigold hard drop -->
<g stroke-linejoin="round" transform="rotate(-2.5 110 84)">
  <g fill="${MARI}" stroke="${MARI}" stroke-width="3" transform="translate(3 4)">${w1}${w2}</g>
  <g fill="${INK}" stroke="${INK}" stroke-width="3">${w1}${w2}</g>
</g>

<!-- Soft ground shadow synced to the cat's leap -->
<ellipse class="shadow" cx="158" cy="226" rx="38" ry="5" fill="${SAND}"/>

<!-- Landing spark burst (fires right on landing squash!) -->
${burstDots}

<!-- Motion doodle arcs at peak of jump -->
<g class="arc" stroke="${MARI}" stroke-width="3" stroke-linecap="round" fill="none">
  <path d="M112 134 q-6 -10 2 -18"/>
  <path d="M204 134 q6 -10 -2 -18"/>
</g>

<!-- The iconic ink-doodle cat hopping up beside the typography -->
<g class="hop">
  <g transform="translate(158 226) scale(.86)" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${cat}</g>
</g>
</svg>
`;

writeFileSync(`${CAT}/styles/doodle-bounce/cover.svg`, svg);
console.log(`wrote styles/doodle-bounce/cover.svg (${(svg.length / 1024).toFixed(1)} KB)`);
