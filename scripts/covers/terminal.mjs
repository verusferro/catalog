import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const CAT = '/workspace/catalog';
const F = `${CAT}/styles/pixel-terminal/assets/fonts/DepartureMono-Regular.woff2`;
// Departure Mono is drawn on an 11-unit grid: sizes 44 / 22 / 11 put its pixels on 4 / 2 / 1 px
const tp = (t, size, x, y, anchor = 'middle') => execFileSync(`${CAT}/scripts/text-path.py`, [F, t, '--size', size, '--x', x, '--y', y, '--anchor', anchor]).toString().match(/d="([^"]+)"/)[1];

let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
// screen grid: 4 px cells inside the window
const SX = 18, SY = 34, C = 4, COLS = 55, ROWS = 32;
const cell = (c, r, w = 1, h = 1) => `M${SX + c * C} ${SY + r * C}h${w * C}v${h * C}h${-w * C}z`;

function chrome({ bar, frame, dots, tab, tabStroke, glyph, cursor, shadow }) {
  return `${shadow ? `<rect x="20" y="18" width="224" height="150" rx="6" fill="${shadow}"/>` : ''}
<rect x="16" y="14" width="224" height="150" rx="${shadow ? 6 : 8}" fill="${bar}" ${frame ? `stroke="${frame}" stroke-width="2"` : ''}/>
${dots.map((c, i) => `<circle cx="${28 + i * 10}" cy="24" r="3.2" fill="${c}"/>`).join('')}
<rect x="62" y="18.5" width="64" height="11" rx="5.5" fill="${tab}" stroke="${tabStroke}"/>
<path d="${tp('>_', 11, 69, 28, 'start')}" fill="${glyph}"/>
<rect class="cursor" x="84" y="20" width="5" height="8" fill="${cursor}"/>`;
}

// ---------- Pixel Terminal: fireworks over a bridge and a skyline ----------
function terminal() {
  const RED = '#e0533d', REDD = '#7a2a2a', SKY = '#0b1020', CITY = '#141d3a', WIN = '#f0b44a', WATER = '#08122b';
  let city = '', win = '', blink = '', bridge = '', bridgeDim = '', refl = '', stars = '';
  // skyline
  for (let c = 27; c < COLS;) {
    const w = 3 + Math.floor(rnd() * 4), top = 13 + Math.floor(rnd() * 11);
    city += cell(c, top, Math.min(w, COLS - c), 29 - top);
    for (let r = top + 1; r < 28; r += 2) for (let k = c + 1; k < Math.min(c + w, COLS) - 0; k += 2) {
      const o = rnd(); if (o < 0.38) win += cell(k, r); else if (o < 0.45) blink += cell(k, r);
    }
    c += w + (rnd() < 0.3 ? 1 : 0);
  }
  // bridge: two towers, a sagging main cable, suspenders, deck
  for (const tc of [5, 19]) bridge += cell(tc, 10, 2, 19);
  for (let c = 0; c <= 26; c++) {
    if ([5, 6, 19, 20].includes(c)) continue;
    const y = c < 5 ? 11 + Math.round(((5 - c) * 13) / 5)
      : c > 20 ? 11 + Math.round(((c - 20) * 13) / 6)
      : 11 + Math.round(9 * (1 - ((c - 12.5) / 6.5) ** 2));
    bridge += cell(c, y);
    if (c >= 8 && c <= 17 && c % 2 === 0 && y < 23) bridgeDim += cell(c, y + 1, 1, 23 - y);
  }
  bridge += cell(0, 24, 27, 1);
  // water and reflections
  for (let r = 29; r < ROWS; r++) for (let c = 0; c < COLS; c += 1) if (rnd() < 0.12) refl += cell(c, r);
  for (let n = 0; n < 26; n++) { const c = Math.floor(rnd() * COLS), r = Math.floor(rnd() * 10); stars += cell(c, r); }

  // fireworks: rings of pixels that appear one after another, then fade; three bursts in sequence
  const bursts = [[33, 8, '#ffd36b', '#ff8a3d'], [47, 7, '#9ff3ff', '#3fb9ff'], [13, 7, '#b6ff9a', '#3ee08f']];
  let fw = '', css = '';
  const T = 4.8;
  bursts.forEach(([bc, br, hot, cool], b) => {
    const rays = 12;
    let trail = '';
    for (let k = 1; k <= 4; k++) trail += `<path class="tr k${k}" style="--b:${b};--k:${k}" d="${cell(bc, br + 4 + (4 - k) * 1)}" fill="${hot}"/>`;
    let rings = '';
    for (let k = 2; k <= 6; k++) {
      let d = '';
      const seen = new Set();
      for (let a = 0; a < rays; a++) {
        const th = (a / rays) * Math.PI * 2 + (b * 0.3);
        const c = Math.round(bc + Math.cos(th) * k * 1.1), r = Math.round(br + Math.sin(th) * k * 1.1);
        const key = c + ',' + r; if (seen.has(key) || c < 0 || c >= COLS || r < 0) continue; seen.add(key);
        d += cell(c, r);
      }
      rings += `<path class="ring" style="--b:${b};--k:${k}" d="${d}" fill="${k < 4 ? hot : cool}"/>`;
    }
    fw += `<g>${trail}<path class="core" style="--b:${b}" d="${cell(bc, br)}" fill="#fff"/>${rings}</g>`;
  });
  css = `
    .ring, .core, .tr { opacity: 0; animation: ${T}s linear infinite; animation-delay: calc(var(--b) * ${T / 3}s - ${T}s); }
    .tr { animation-name: trail; } .core { animation-name: core; } .ring { animation-name: ring; }
    .tr { animation-delay: calc(var(--b) * ${T / 3}s - ${T}s + var(--k) * 60ms); }
    .ring { animation-delay: calc(var(--b) * ${T / 3}s - ${T}s + 0.3s + var(--k) * 110ms); }
    .blink { animation: blink 3.1s steps(1) infinite; }
    .cursor { animation: blink 1.06s steps(1) infinite; }`;
  const keys = `
  @keyframes trail { 0% { opacity: 0; } 1% { opacity: 1; } 9% { opacity: 0; } 100% { opacity: 0; } }
  @keyframes core { 0%, 8% { opacity: 0; } 9% { opacity: 1; } 14%, 100% { opacity: 0; } }
  @keyframes ring { 0% { opacity: 1; } 10% { opacity: 1; } 24% { opacity: .45; } 34%, 100% { opacity: 0; } }
  @keyframes blink { 50% { opacity: 0; } }`;
  // still frame: the big burst fully open
  const still = `<g opacity="1">${bursts.slice(0, 1).map(() => '').join('')}</g>`;
  void still;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<style>
  @media (prefers-reduced-motion: no-preference) {${css}
  }${keys}
  @media (prefers-reduced-motion: reduce) { .ring, .core { opacity: 1; } .tr { opacity: 0; } }
</style>
<rect width="256" height="256" fill="#05080f"/>
${chrome({ bar: '#e9edf5', dots: ['#ff5f57', '#febc2e', '#28c840'], tab: '#fff', tabStroke: '#c9cfdb', glyph: '#1c2433', cursor: '#3ee08f' })}
<g shape-rendering="crispEdges">
<rect x="${SX}" y="${SY}" width="${COLS * C}" height="${ROWS * C}" fill="${SKY}"/>
<path d="${stars}" fill="#56607a"/>
${fw}
<path d="${city}" fill="${CITY}"/>
<path d="${win}" fill="${WIN}"/>
<path class="blink" d="${blink}" fill="${WIN}"/>
<path d="${bridgeDim}" fill="${REDD}"/>
<path d="${bridge}" fill="${RED}"/>
<rect x="${SX}" y="${SY + 29 * C}" width="${COLS * C}" height="${(ROWS - 29) * C}" fill="${WATER}"/>
<path d="${refl}" fill="#1d2c5a"/>
</g>
<path d="${tp('PIXEL', 44, 128, 214)}" fill="#3ee08f"/>
<path d="${tp('TERMINAL', 22, 128, 240)}" fill="#e9edf5"/>
</svg>
`;
}
// ---------- Pane: the beige retro desktop, same grammar ----------
function pane() {
  const INK = '#1c1b22', BLUE = '#1f4fd0', YEL = '#f2b705', RED = '#cc3a28', SURF = '#f7f3e9', DESK = '#cdc6b4';
  const win = (c, r, w, h, body) => `<path d="${cell(c + 1, r + 1, w, h)}" fill="${INK}"/><path d="${cell(c, r, w, h)}" fill="${SURF}" stroke="${INK}" stroke-width="2"/><path d="${cell(c, r, w, 2)}" fill="${BLUE}" stroke="${INK}" stroke-width="2"/><path d="${cell(c + 1, r, 1, 1)}" fill="${YEL}" transform="translate(0 2)"/>${body}`;
  let dots = '';
  for (let r = 1; r < ROWS; r += 2) for (let c = 1; c < COLS; c += 2) dots += `M${SX + c * C + 1.5} ${SY + r * C + 1.5}h1v1h-1z`;
  // chart window: bars that grow in steps
  const bars = [6, 10, 7, 12, 9, 13, 11];
  let barsSvg = '';
  bars.forEach((h, i) => { barsSvg += `<path class="bar" style="--i:${i}" d="${cell(4 + i * 3, 19 - h, 2, h)}" fill="${i % 3 === 2 ? YEL : BLUE}"/>`; });
  // clock window: face, ticks, a ticking hand
  const cx = SX + 42 * C, cy = SY + 19 * C;
  let ticks = '';
  for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; ticks += `M${(cx + Math.cos(a) * 21).toFixed(1)} ${(cy + Math.sin(a) * 21).toFixed(1)}L${(cx + Math.cos(a) * (k % 3 ? 23 : 25)).toFixed(1)} ${(cy + Math.sin(a) * (k % 3 ? 23 : 25)).toFixed(1)}`; }
  const clock = `<circle cx="${cx}" cy="${cy}" r="27" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="${ticks}" stroke="${INK}" stroke-width="2" shape-rendering="crispEdges"/>
<path d="M${cx} ${cy}V${cy - 14}" stroke="${INK}" stroke-width="3" stroke-linecap="square" transform="rotate(-60 ${cx} ${cy})"/>
<path class="hand" d="M${cx} ${cy}V${cy - 21}" stroke="${RED}" stroke-width="2" stroke-linecap="square"/>
<circle cx="${cx}" cy="${cy}" r="2.5" fill="${INK}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<style>
  @media (prefers-reduced-motion: no-preference) {
    .hand { animation: tick 12s steps(12) infinite; transform-box: view-box; transform-origin: ${cx}px ${cy}px; }
    .bar { animation: grow 3.6s steps(4) infinite; animation-delay: calc(var(--i) * 120ms); transform-box: fill-box; transform-origin: 50% 100%; }
    .cursor { animation: blink 1.06s steps(1) infinite; }
  }
  @keyframes tick { to { transform: rotate(360deg); } }
  @keyframes grow { 0% { transform: scaleY(.25); } 40%, 100% { transform: scaleY(1); } }
  @keyframes blink { 50% { opacity: 0; } }
</style>
<rect width="256" height="256" fill="#ddd7c8"/>
${chrome({ bar: SURF, frame: INK, shadow: INK, dots: [RED, YEL, '#17803f'], tab: '#fff', tabStroke: INK, glyph: INK, cursor: BLUE })}
<g shape-rendering="crispEdges">
<rect x="${SX}" y="${SY}" width="${COLS * C}" height="${ROWS * C}" fill="${DESK}"/>
<path d="${dots}" fill="#b3ab97"/>
${win(2, 2, 24, 19, barsSvg)}
${win(31, 7, 22, 23, '')}
</g>
${clock}
<path d="${tp('PANE', 44, 128, 214)}" fill="${BLUE}"/>
<path d="${tp('PIXEL TERMINAL', 22, 128, 240)}" fill="${INK}"/>
</svg>
`;
}
writeFileSync(`${CAT}/styles/pixel-terminal/cover.svg`, terminal());
writeFileSync(`${CAT}/styles/pixel-terminal/variants/pane/cover.svg`, pane());
console.log('ok');
