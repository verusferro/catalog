import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const CAT = new URL('../..', import.meta.url).pathname.replace(/\/$/, ''); // repo root

const F = 'https://github.com/google/fonts/raw/main/ofl/syne/Syne%5Bwght%5D.ttf';
const tp = (t, size, x, y, anchor = 'middle') =>
  execFileSync(`${CAT}/scripts/text-path.py`, [
    F, t, '--size', String(size), '--x', String(x), '--y', String(y),
    '--anchor', anchor, '--var', 'wght=800', '--tracking', '-0.02',
  ])
    .toString()
    .match(/d="([^"]+)"/)[1];

const pFerro = tp('FERRO', 36, 128, 66, 'middle');
const pOpal = tp('OPAL', 44, 128, 112, 'middle');

const cells = [
  { cls: 'f1', pts: '46,154 88,124 118,144 96,178 54,180', fill: 'url(#emerald)', op: 0.92 },
  { cls: 'f2', pts: '94,116 146,108 164,136 126,152 92,136', fill: 'url(#sapphire)', op: 0.9 },
  { cls: 'f3', pts: '154,118 206,134 218,164 176,174 148,146', fill: 'url(#violet)', op: 0.88 },
  { cls: 'f4', pts: '118,150 166,144 184,180 146,204 110,184', fill: 'url(#amber)', op: 0.92 },
  { cls: 'f2', pts: '58,184 104,174 122,208 82,224 46,204', fill: 'url(#sapphire)', op: 0.82 },
  { cls: 'f1', pts: '152,192 204,172 216,204 178,224 146,216', fill: 'url(#emerald)', op: 0.88 },
  { cls: 'f3', pts: '98,202 142,196 154,228 112,232 88,218', fill: 'url(#violet)', op: 0.78 },
  { cls: 'f4', pts: '172,140 214,148 224,182 190,186', fill: 'url(#emerald)', op: 0.72 },
];
const cellPaths = cells
  .map((c) => `  <polygon class="${c.cls}" points="${c.pts}" fill="${c.fill}" opacity="${c.op}"/>`)
  .join('\n');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <radialGradient id="obsBg" cx="50%" cy="62%" r="76%">
    <stop offset="0%" stop-color="#192534"/>
    <stop offset="52%" stop-color="#0d1219"/>
    <stop offset="100%" stop-color="#06080b"/>
  </radialGradient>
  <linearGradient id="irid" x1="0%" y1="0%" x2="100%" y2="80%">
    <stop offset="0%" stop-color="#45e3c2"/>
    <stop offset="38%" stop-color="#6ea8ff"/>
    <stop offset="72%" stop-color="#c084fc"/>
    <stop offset="100%" stop-color="#e68a5c"/>
  </linearGradient>
  <linearGradient id="emerald" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#7efce0"/>
    <stop offset="100%" stop-color="#0f8f7c"/>
  </linearGradient>
  <linearGradient id="sapphire" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#8ed0ff"/>
    <stop offset="100%" stop-color="#3554e6"/>
  </linearGradient>
  <linearGradient id="violet" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#e1a8ff"/>
    <stop offset="100%" stop-color="#7b2cbf"/>
  </linearGradient>
  <linearGradient id="amber" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#ffe066"/>
    <stop offset="100%" stop-color="#e68a5c"/>
  </linearGradient>
  <radialGradient id="domeShade" cx="42%" cy="34%" r="68%">
    <stop offset="0%" stop-color="#ffffff" stop-opacity="0.16"/>
    <stop offset="55%" stop-color="#0b0e12" stop-opacity="0.15"/>
    <stop offset="100%" stop-color="#05070a" stop-opacity="0.82"/>
  </radialGradient>
  <radialGradient id="underGlow" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#45e3c2" stop-opacity="0.35"/>
    <stop offset="55%" stop-color="#6ea8ff" stop-opacity="0.14"/>
    <stop offset="100%" stop-color="#06080b" stop-opacity="0"/>
  </radialGradient>
  <clipPath id="cabochon">
    <ellipse cx="128" cy="170" rx="96" ry="60"/>
  </clipPath>
</defs>
<style>
  @media (prefers-reduced-motion: no-preference) {
    .f1 { animation: flash 4.8s ease-in-out infinite; }
    .f2 { animation: flash 4.8s ease-in-out -1.2s infinite; }
    .f3 { animation: flash 4.8s ease-in-out -2.4s infinite; }
    .f4 { animation: flash 4.8s ease-in-out -3.6s infinite; }
    .ring { animation: ringPulse 4.8s ease-in-out infinite; }
  }
  @keyframes flash { 0%, 100% { opacity: 0.36; } 50% { opacity: 1; } }
  @keyframes ringPulse { 0%, 100% { opacity: 0.22; } 50% { opacity: 0.5; } }
</style>
<rect width="256" height="256" fill="url(#obsBg)"/>
<ellipse cx="128" cy="170" rx="124" ry="82" fill="url(#underGlow)"/>
<ellipse class="ring" cx="128" cy="170" rx="112" ry="74" fill="none" stroke="url(#irid)" stroke-width="1"/>
<ellipse class="ring" cx="128" cy="170" rx="132" ry="90" fill="none" stroke="url(#irid)" stroke-width="0.75" opacity="0.2"/>
<ellipse cx="128" cy="174" rx="94" ry="58" fill="#030406" opacity="0.8"/>
<ellipse cx="128" cy="170" rx="96" ry="60" fill="#0b1017"/>
<g clip-path="url(#cabochon)">
${cellPaths}
  <ellipse cx="128" cy="170" rx="96" ry="60" fill="url(#domeShade)"/>
  <path d="M56 154 C72 126 116 118 150 124 C122 128 84 138 66 160 Z" fill="#ffffff" opacity="0.34"/>
  <ellipse cx="88" cy="140" rx="14" ry="5" fill="#ffffff" opacity="0.45" transform="rotate(-18 88 140)"/>
</g>
<ellipse cx="128" cy="170" rx="96" ry="60" fill="none" stroke="url(#irid)" stroke-width="2" stroke-opacity="0.88"/>
<g>
  <path d="${pFerro}" transform="translate(0 3)" fill="#05070a" opacity="0.85"/>
  <path d="${pFerro}" fill="#eef2f6"/>
  <path d="${pOpal}" fill="#080b10" stroke="#080b10" stroke-width="7" stroke-linejoin="round"/>
  <path d="${pOpal}" fill="url(#irid)"/>
</g>
</svg>
`;
writeFileSync(`${CAT}/styles/ferro-opal/cover.svg`, svg);
console.log(`wrote styles/ferro-opal/cover.svg (${(svg.length / 1024).toFixed(1)} KB)`);
