import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const CAT = '/workspace/catalog';
const F = 'https://github.com/google/fonts/raw/main/ofl/bagelfatone/BagelFatOne-Regular.ttf';
const tp = (t, size, y) => execFileSync(`${CAT}/scripts/text-path.py`, [F, t, '--size', size, '--x', 128, '--y', y, '--anchor', 'middle']).toString().match(/d="([^"]+)"/)[1];

const W = '#43001d', CREAM = '#fff4ec', HI = '#e8ef00';
// glossy disc field for the band: offset rows of discs, each with its own little shine
let discs = '';
for (let r = 0; r < 6; r++) for (let c = -1; c < 10; c++) {
  const x = c * 30 + (r % 2 ? 15 : 0), y = r * 24 + 4;
  discs += `<circle cx="${x}" cy="${y}" r="11"/>`;
}
const scallop = Array.from({ length: 9 }, (_, i) => `<circle cx="${i * 32}" cy="122" r="18"/>`).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <linearGradient id="title" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="#ff6a34"/><stop offset=".55" stop-color="#ff0a5e"/><stop offset="1" stop-color="#d6004e"/></linearGradient>
  <radialGradient id="ball" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#ff8fb2"/><stop offset=".55" stop-color="#ff0a5e"/><stop offset="1" stop-color="#c00046"/></radialGradient>
  <radialGradient id="disc" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ff5a8c"/><stop offset="1" stop-color="#e3004f"/></radialGradient>
  <path id="t1" d="${tp('Raspberry', 42, 176)}"/>
  <path id="t2" d="${tp('Candy', 46, 226)}"/>
</defs>
<style>
  @media (prefers-reduced-motion: no-preference) {
    .bob { animation: bob 2.4s cubic-bezier(.45,0,.55,1) infinite; transform-box: view-box; transform-origin: 128px 118px; }
    .shadow { animation: shadow 2.4s cubic-bezier(.45,0,.55,1) infinite; transform-box: fill-box; transform-origin: center; }
    .glint { animation: glint 2.4s ease-in-out infinite; }
    .spark { animation: spark 2.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    .spark.b { animation-delay: -1.2s; }
  }
  @keyframes bob {
    0%, 100% { transform: translateY(0) scale(1, 1); }
    5% { transform: translateY(0) scale(1.07, .93); }
    14% { transform: translateY(-4px) scale(.96, 1.05); }
    50% { transform: translateY(-14px) scale(1, 1); }
    90% { transform: translateY(-1px) scale(.99, 1.02); }
  }
  @keyframes shadow { 0%, 100% { transform: scale(1.04, 1); opacity: 1; } 50% { transform: scale(.8, 1); opacity: .45; } }
  @keyframes glint { 0%, 40% { opacity: 0; transform: translate(-6px, 4px); } 55% { opacity: 1; } 75%, 100% { opacity: 0; transform: translate(6px, -4px); } }
  @keyframes spark { 0%, 100% { transform: scale(.4) rotate(0deg); opacity: .3; } 50% { transform: scale(1) rotate(45deg); opacity: 1; } }
</style>
<rect width="256" height="256" fill="${CREAM}"/>
<rect width="256" height="124" fill="#ff0a5e"/>
<g fill="url(#disc)" stroke="#d6004e" stroke-width="1.5">${discs}</g>
<g fill="${CREAM}">${scallop}<rect y="122" width="256" height="134"/></g>
<!-- hard resting shadow on the cream, like the style's 0 6px 0 shadows -->
<ellipse class="shadow" cx="128" cy="126" rx="36" ry="5" fill="${W}" opacity=".9"/>
<g class="bob">
  <g transform="rotate(-10 128 76)">
    <path d="M94 72 L54 50 L58 104 L94 84 Z M162 72 L202 50 L198 104 L162 84 Z" fill="${HI}" stroke="${W}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="128" cy="82" r="40" fill="${W}"/>
    <circle cx="128" cy="76" r="40" fill="url(#ball)" stroke="${W}" stroke-width="5"/>
    <path d="M104 60 Q114 46 133 44" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".9"/>
    <circle cx="146" cy="50" r="3.5" fill="#fff" opacity=".85"/>
    <path class="glint" d="M108 96 Q124 106 146 99" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0"/>
  </g>
</g>
<path class="spark" d="M34 14 l3.5 9 9 3.5 -9 3.5 -3.5 9 -3.5 -9 -9 -3.5 9 -3.5z" fill="#fff"/>
<path class="spark b" d="M222 14 l2.5 6.5 6.5 2.5 -6.5 2.5 -2.5 6.5 -2.5 -6.5 -6.5 -2.5 6.5 -2.5z" fill="#fff"/>
<!-- sticker lettering: wine drop, white outline, fill -->
<g stroke-linejoin="round">
  <use href="#t1" fill="${W}" stroke="${W}" stroke-width="11" transform="translate(0 5)"/>
  <use href="#t1" fill="#fff" stroke="#fff" stroke-width="11"/>
  <use href="#t1" fill="url(#title)"/>
  <use href="#t2" fill="${W}" stroke="${W}" stroke-width="11" transform="translate(0 5)"/>
  <use href="#t2" fill="#fff" stroke="#fff" stroke-width="11"/>
  <use href="#t2" fill="${W}"/>
</g>
</svg>
`;
writeFileSync(`${CAT}/styles/raspberry-candy/cover.svg`, svg);
console.log(svg.length);
