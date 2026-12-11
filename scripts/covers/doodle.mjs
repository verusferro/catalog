import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const CAT = '/workspace/catalog';
const F = 'https://github.com/google/fonts/raw/main/ofl/mplus1p/MPLUS1p-ExtraBold.ttf';
const letters = (t, size, y, i0) => execFileSync(`${CAT}/scripts/text-path.py`, [F, t, '--size', size, '--x', 128, '--y', y, '--anchor', 'middle', '--letters', '--tracking', '0.02']).toString()
  .replace(/--i:(\d+)/g, (_, i) => `--i:${+i + i0}`);

const INK = '#333', MARI = '#fdb94d', TILE = '#f8f8f8', GLYPH = '#c2c2c2';
const name = letters('DOODLE', 47, 62, 0) + letters('BOUNCE', 47, 110, 6);

// the cat: one ink line, a marigold tail (drawn around a 0,0 = feet-centre origin)
const cat = `
  <path class="tail" d="M40 -10c24 2 36-16 27-34c-4-7-12-7-14 0" stroke="${MARI}"/>
  <path d="M-44 -6c-10-15-10-38 0-52c-4-15-4-30 0-44l22 13c12-4 22-4 34 0l22-13c4 14 4 29 0 44c10 14 10 37 0 52c-12 5-66 5-78 0z" fill="#fff"/>
  <circle cx="-17" cy="-59" r="4.5" fill="${INK}" stroke="none"/>
  <circle cx="17" cy="-59" r="4.5" fill="${INK}" stroke="none"/>
  <path d="M-7 -47q3.5 5 7 0q3.5 5 7 0" stroke-width="4.5"/>
  <path d="M-41 -53l-13-3M-41 -44l-12 4M41 -53l13-3M41 -44l12 4" stroke-width="3.5"/>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<style>
  @media (prefers-reduced-motion: no-preference) {
    .l { animation: wave 2s cubic-bezier(.3,.6,.4,1) infinite; animation-delay: calc(var(--i) * 70ms); transform-box: fill-box; transform-origin: 50% 100%; }
    .hop { animation: hop 2s infinite; transform-box: view-box; transform-origin: 128px 228px; }
    .shadow { animation: shadow 2s infinite; transform-box: fill-box; transform-origin: center; }
    .tail { animation: wag 1s ease-in-out infinite; transform-box: fill-box; transform-origin: 0% 100%; }
    .dot { animation: dot 1.2s ease-in-out infinite; animation-delay: calc(var(--d) * 150ms); }
  }
  @keyframes wave { 0%, 40%, 100% { transform: translateY(0) scale(1, 1); } 10% { transform: translateY(-7px) scale(.94, 1.08); } 22% { transform: translateY(0) scale(1.08, .92); } 30% { transform: scale(.98, 1.02); } }
  @keyframes hop {
    0%, 55%, 100% { transform: translateY(0) scale(1, 1); }
    60% { transform: translateY(0) scale(1.12, .88); animation-timing-function: cubic-bezier(.2,.7,.3,1); }
    75% { transform: translateY(-16px) scale(.94, 1.08); animation-timing-function: cubic-bezier(.7,0,.8,.3); }
    88% { transform: translateY(0) scale(1.12, .88); }
    94% { transform: scale(.97, 1.03); }
  }
  @keyframes shadow { 0%, 60%, 88%, 100% { transform: scale(1); } 75% { transform: scale(.65); } }
  @keyframes wag { 0%, 100% { transform: rotate(0); } 50% { transform: rotate(-14deg); } }
  @keyframes dot { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-5px); } }
</style>
<rect width="256" height="256" fill="#fff"/>
<!-- name: marigold drop, then ink; a same-colour round stroke softens the corners -->
<g stroke-linejoin="round">
  <g fill="${MARI}" stroke="${MARI}" stroke-width="3" transform="translate(3 4)">${name}</g>
  <g fill="${INK}" stroke="${INK}" stroke-width="3">${name}</g>
</g>
<!-- the soft grey tile the cat lives on, with a quiet loader -->
<rect x="20" y="132" width="216" height="108" rx="20" fill="${TILE}"/>
<g fill="${GLYPH}"><circle class="dot" style="--d:0" cx="38" cy="222" r="3"/><circle class="dot" style="--d:1" cx="48" cy="222" r="3"/><circle class="dot" style="--d:2" cx="58" cy="222" r="3"/></g>
<ellipse class="shadow" cx="128" cy="228" rx="36" ry="4.5" fill="#ebebeb"/>
<g class="hop"><g transform="translate(128 228) scale(.8)" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${cat}</g></g>
</svg>
`;
writeFileSync(`${CAT}/styles/doodle-bounce/cover.svg`, svg);
console.log(svg.length);
