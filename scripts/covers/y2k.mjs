import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const CAT = '/workspace/catalog';
const F = `${CAT}/styles/y2k-snow/assets/fonts/adventor-bolditalic.woff2`;
const tp = (t, size, x, y) => execFileSync(`${CAT}/scripts/text-path.py`, [F, t, '--size', size, '--x', x, '--y', y, '--anchor', 'middle', '--tracking', '0.01']).toString().match(/d="([^"]+)"/)[1];

const MID = '#1c2a63', PERI = '#7d9de7', SKY = '#a0bcea', COB = '#3f66d6', YEL = '#ffc63d';
// snow: fixed flakes that fall on a seamless loop (negative delays spread them over the frame)
const rnd = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
let snow = '';
for (let i = 0; i < 26; i++) {
  const x = Math.round(rnd() * 256), r = (1.2 + rnd() * 2).toFixed(1), d = (6 + rnd() * 5).toFixed(1), del = (-rnd() * 11).toFixed(1);
  snow += `<circle class="f" cx="${x}" cy="0" r="${r}" style="animation-duration:${d}s;animation-delay:${del}s;--y:${Math.round(rnd() * 256)}px"/>`;
}
let grid = '';
for (let v = 16; v < 256; v += 32) grid += `M${v} 0V256M0 ${v}H256`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f9ff"/><stop offset="1" stop-color="#e4e8f4"/></linearGradient>
  <linearGradient id="case" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6fb"/><stop offset=".55" stop-color="#dfe3ec"/><stop offset="1" stop-color="#c7ccd8"/></linearGradient>
  <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3e8ff"/><stop offset=".6" stop-color="#b9c6f4"/><stop offset="1" stop-color="#9aaee9"/></linearGradient>
  <pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1.4" fill="#fff" opacity=".35"/></pattern>
  <linearGradient id="pill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb8f5"/><stop offset=".5" stop-color="#6f8fe6"/><stop offset=".5" stop-color="#3f66d6"/><stop offset="1" stop-color="#5a80ea"/></linearGradient>
  <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <clipPath id="pc"><rect x="34" y="186" width="188" height="44" rx="22"/></clipPath>
  <path id="name" d="${tp('SNOW Y2K', 29, 128, 219)}"/>
</defs>
<style>
  .moon { offset-path: path('M162 90a34 11 0 1 1 -68 0a34 11 0 1 1 68 0'); offset-rotate: 0deg; offset-distance: 12%; }
  .f { fill: #fff; stroke: ${SKY}; stroke-width: .6; transform: translateY(var(--y)); }
  @media (prefers-reduced-motion: no-preference) {
    .f { animation: fall linear infinite; }
    .sheen { animation: sheen 3.6s ease-in-out infinite; }
    .cable { animation: sway 5s ease-in-out infinite; transform-box: view-box; transform-origin: 128px 0; }
    .cable.b { animation-duration: 6.2s; animation-delay: -2s; }
    .moon { animation: orbit 5s linear infinite; }
    .spark { animation: twinkle 2.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    .spark.b { animation-delay: -1.2s; }
  }
  @keyframes fall { from { transform: translate(0, -8px); } 50% { transform: translate(6px, 128px); } to { transform: translate(0, 264px); } }
  @keyframes sheen { 0%, 30% { transform: translateX(-210px); } 70%, 100% { transform: translateX(210px); } }
  @keyframes sway { 0%, 100% { transform: rotate(-1.6deg); } 50% { transform: rotate(1.6deg); } }
  @keyframes orbit { from { offset-distance: 12%; } to { offset-distance: 112%; } }
  @keyframes twinkle { 0%, 100% { transform: scale(.55) rotate(0); opacity: .6; } 50% { transform: scale(1) rotate(30deg); opacity: 1; } }
</style>
<rect width="256" height="256" fill="url(#fog)"/>
<path d="${grid}" stroke="${PERI}" stroke-width="1" opacity=".16"/>
<!-- cables hang from the ceiling into the back of the CRT -->
<path class="cable" d="M96 -4C92 22 104 30 108 46" fill="none" stroke="${COB}" stroke-width="3" stroke-linecap="round"/>
<path class="cable b" d="M170 -4C178 18 160 30 152 46" fill="none" stroke="#2d3341" stroke-width="2.5" stroke-linecap="round"/>
<!-- CRT -->
<ellipse cx="128" cy="170" rx="62" ry="6" fill="${PERI}" opacity=".22"/>
<path d="M104 150h48l8 18h-64z" fill="url(#case)" stroke="${SKY}" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="60" y="40" width="136" height="114" rx="16" fill="url(#case)" stroke="${SKY}" stroke-width="2"/>
<rect x="73" y="51" width="110" height="78" rx="10" fill="#2d3341"/>
<rect x="76" y="54" width="104" height="72" rx="8" fill="url(#glass)"/>
<rect x="76" y="54" width="104" height="72" rx="8" fill="url(#scan)"/>
<g transform="rotate(-14 128 90)"><ellipse cx="128" cy="90" rx="34" ry="11" fill="none" stroke="${COB}" stroke-width="2.2"/>
<circle cx="128" cy="90" r="9" fill="${COB}" stroke="#fff" stroke-width="2"/>
<circle class="moon" r="3.6" fill="#fff" stroke="${COB}" stroke-width="1.6"/></g>
<path d="M80 60c20-5 44-4 62 0l-10 10c-16-3-34-3-48 2z" fill="#fff" opacity=".55"/>
<g stroke="#b8bfcd" stroke-width="2" stroke-linecap="round"><path d="M76 140h22M76 145h22"/></g>
<g fill="#eef1f7" stroke="#aab2c3" stroke-width="1.5"><circle cx="152" cy="142" r="4"/><circle cx="164" cy="142" r="4"/><circle cx="178" cy="142" r="5.5"/></g>
<path class="spark" d="M206 52l3.5 9 9 3.5-9 3.5-3.5 9-3.5-9-9-3.5 9-3.5z" fill="${YEL}" stroke="${MID}" stroke-width="1.2" stroke-linejoin="round"/>
<path class="spark b" d="M42 112l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z" fill="#fff" stroke="${PERI}" stroke-width="1.2" stroke-linejoin="round"/>
<g>${snow}</g>
<!-- name pill: skewed, wet-look gloss, white rim + periwinkle rim -->
<g transform="skewX(-10) translate(36 0)">
  <rect x="31" y="183" width="194" height="50" rx="25" fill="${PERI}"/>
  <rect x="34" y="186" width="188" height="44" rx="22" fill="url(#pill)" stroke="#fff" stroke-width="2.5"/>
  <rect x="48" y="190" width="160" height="12" rx="6" fill="#fff" opacity=".5"/>
  <g clip-path="url(#pc)"><rect class="sheen" x="70" y="186" width="60" height="44" fill="url(#sheen)" transform="translate(-210 0)"/></g>
</g>
<g stroke-linejoin="round"><use href="#name" fill="${MID}" stroke="${MID}" stroke-width="5"/><use href="#name" fill="#fff"/></g>
</svg>
`;
writeFileSync(`${CAT}/styles/y2k-snow/cover.svg`, svg);
console.log(svg.length);
