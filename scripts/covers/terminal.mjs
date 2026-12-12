import { execFileSync } from 'node:child_process';
import { existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const CAT = resolve(import.meta.dirname, '../..');
const F = `${CAT}/styles/pixel-terminal/assets/fonts/DepartureMono-Regular.woff2`;
const TP_PY = `${CAT}/scripts/text-path.py`;

// Cached Departure Mono paths (exact integer pixel grids) so the generator runs locally without sora's fonttools venv.
const GLYPH_CACHE = {
  '>_|11|69|28|start': 'M72 22V21H71V22ZM72 22V23H73V22ZM73 23V24H74V23ZM72 26V27H73V26ZM73 25V26H74V25ZM74 24V25H75V24ZM71 27V28H72V27ZM77 27V28H82V27Z',
  'PIXEL|44|128|214|middle': 'M62 182V214H66V202H78V198H66V186H78V182ZM78 186V198H82V186ZM98 210H90V214H110V210H102V186H110V182H90V186H98ZM134 202V214H138V202ZM118 202V214H122V202ZM126 194V190H122V194ZM126 194V198H130V194ZM130 190V194H134V190ZM122 190V182H118V190ZM122 198V202H126V198ZM134 182V190H138V182ZM130 198V202H134V198ZM146 182V214H166V210H150V198H162V194H150V186H166V182ZM174 182V214H194V210H178V182Z',
  'TERMINAL|22|128|240|middle': 'M74 224V226H78V240H80V226H84V224ZM88 224V240H98V238H90V232H96V230H90V226H98V224ZM102 224V240H104V234H108V236H110V232H104V226H110V224ZM110 226V232H112V226ZM110 236V240H112V236ZM116 224V240H118V230H120V228H118V224ZM124 230V240H126V224H124V228H122V230ZM120 230V234H122V230ZM134 238H130V240H140V238H136V226H140V224H130V226H134ZM144 224V240H146V230H148V228H146V224ZM152 234V240H154V224H152V232H150V234ZM150 232V230H148V232ZM158 228V240H160V234H166V240H168V228H166V232H160V228ZM162 224V226H164V224ZM160 226V228H162V226ZM164 226V228H166V226ZM172 224V240H182V238H174V224Z',
  'PANE|44|128|214|middle': 'M76 182V214H80V202H92V198H80V186H92V182ZM92 186V198H96V186ZM104 190V214H108V202H120V214H124V190H120V198H108V190ZM112 182V186H116V182ZM108 186V190H112V186ZM116 186V190H120V186ZM132 182V214H136V194H140V190H136V182ZM148 202V214H152V182H148V198H144V202ZM144 198V194H140V198ZM160 182V214H180V210H164V198H176V194H164V186H180V182Z',
  'PIXEL TERMINAL|22|128|240|middle': 'M32 224V240H34V234H40V232H34V226H40V224ZM40 226V232H42V226ZM50 238H46V240H56V238H52V226H56V224H46V226H50ZM68 234V240H70V234ZM60 234V240H62V234ZM64 230V228H62V230ZM64 230V232H66V230ZM66 228V230H68V228ZM62 228V224H60V228ZM62 232V234H64V232ZM68 224V228H70V224ZM66 232V234H68V232ZM74 224V240H84V238H76V232H82V230H76V226H84V224ZM88 224V240H98V238H90V224ZM116 224V226H120V240H122V226H126V224ZM130 224V240H140V238H132V232H138V230H132V226H140V224ZM144 224V240H146V234H150V236H152V232H146V226H152V224ZM152 226V232H154V226ZM152 236V240H154V236ZM158 224V240H160V230H162V228H160V224ZM166 230V240H168V224H166V228H164V230ZM162 230V234H164V230ZM176 238H172V240H182V238H178V226H182V224H172V226H176ZM186 224V240H188V230H190V228H188V224ZM194 234V240H196V224H194V232H192V234ZM192 232V230H190V232ZM200 228V240H202V234H208V240H210V228H208V232H202V228ZM204 224V226H206V224ZM202 226V228H204V226ZM206 226V228H208V226ZM214 224V240H224V238H216V224Z',
};

// Transform an orthogonal SVG path (M/H/V/Z with integer coords) cleanly onto a new origin and integer scale.
function remapOrthoPath(d, ox, oy, sx, sy, tx, ty) {
  return d.replace(/([MHV])(-?\d+(?:\.\d+)?)(?:\s+(-?\d+(?:\.\d+)?))?/g, (_, cmd, a, b) => {
    const n1 = Number(a);
    if (cmd === 'M') {
      const n2 = Number(b);
      return `M${Math.round((n1 - ox) * sx + tx)} ${Math.round((n2 - oy) * sy + ty)}`;
    }
    if (cmd === 'H') return `H${Math.round((n1 - ox) * sx + tx)}`;
    if (cmd === 'V') return `V${Math.round((n1 - oy) * sy + ty)}`;
    return _;
  });
}

// Departure Mono is drawn on an 11-unit grid: sizes 44 / 33 / 22 / 11 put its pixels on 4 / 3 / 2 / 1 px
const tp = (t, size, x, y, anchor = 'middle') => {
  const key = `${t}|${size}|${x}|${y}|${anchor}`;
  if (GLYPH_CACHE[key]) return GLYPH_CACHE[key];
  if (existsSync(TP_PY)) {
    try {
      return execFileSync(TP_PY, [F, t, '--size', String(size), '--x', String(x), '--y', String(y), '--anchor', anchor]).toString().match(/d="([^"]+)"/)[1];
    } catch { /* fall through */ }
  }
  throw new Error(`Missing cached glyph path for ${key}`);
};

// screen grid: 4 px cells inside the window (used by pane)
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

// ---------- Pixel Terminal: full-bleed macOS window chrome + two-tone pixel HUD + stepped block-cell telemetry ----------
function terminal() {
  // Exact Departure Mono paths positioned on clean integer pixel grids
  const promptGlyph = remapOrthoPath(GLYPH_CACHE['>_|11|69|28|start'], 71, 21, 1, 1, 66, 10);
  // PIXEL at 44px (4px grid): 132x32 at x=20..152, y=46..78
  const pixelWord = remapOrthoPath(GLYPH_CACHE['PIXEL|44|128|214|middle'], 62, 182, 1, 1, 20, 46);
  // TERMINAL at 33px (3px grid, scaled 1.5x from exact 2px grid): 162x24 at x=20..182, y=88..112
  const termWord = remapOrthoPath(GLYPH_CACHE['TERMINAL|22|128|240|middle'], 74, 224, 1.5, 1.5, 20, 88);

  // Subtle background dot matrix (16px pitch) in the terminal screen area
  let bgDots = '';
  for (let y = 40; y < 252; y += 16) {
    for (let x = 12; x < 252; x += 16) {
      bgDots += `M${x} ${y}h2v2h-2z`;
    }
  }

  // Telemetry HUD panel: x=20..236 (w=216), y=130..236 (h=106)
  // 9 columns x 8 rows of block cells (16x8 fill + 2px vertical gap = 10px pitch, 4px col gap)
  // Total width: 9*16 + 8*4 = 176 -> centered inside x=20..236 at x=40..216
  // Baseline at y=224 -> row r (0=bottom..7=top) sits at y = 216 - r * 10
  // Sculpted max-height crest [4, 6, 5, 8, 7, 5, 6, 7, 4] so static & animated frames both read dynamically.
  const cols = [
    { base: 2, peaks: [3, 4], color: '#62cdf5', cap: '#b5ebff', delay: 0.0 },
    { base: 4, peaks: [5, 6], color: '#62cdf5', cap: '#b5ebff', delay: -0.6 },
    { base: 3, peaks: [4, 5], color: '#62cdf5', cap: '#b5ebff', delay: -1.2 },
    { base: 6, peaks: [7, 8], color: '#3ee08f', cap: '#a6ffcf', delay: -1.8 },
    { base: 5, peaks: [6, 7], color: '#3ee08f', cap: '#a6ffcf', delay: -2.4 },
    { base: 3, peaks: [4, 5], color: '#3ee08f', cap: '#a6ffcf', delay: -3.0 },
    { base: 4, peaks: [5, 6], color: '#f6b24c', cap: '#ffe0a3', delay: -3.6 },
    { base: 5, peaks: [6, 7], color: '#f6b24c', cap: '#ffe0a3', delay: -4.2 },
    { base: 2, peaks: [3, 4], color: '#f2604f', cap: '#ffb3a8', delay: -0.9 },
  ];

  let tracks = '';
  let staticCells = '';
  let animCells = '';
  const MAX_ROWS = 8;

  cols.forEach((col, ci) => {
    const x = 40 + ci * 20;
    for (let r = 0; r < MAX_ROWS; r++) {
      const y = 216 - r * 10;
      tracks += `M${x} ${y}h16v8h-16z`;
    }
    // Always-lit base cells (0 .. base-1)
    let basePath = '';
    for (let r = 0; r < col.base; r++) {
      const y = 216 - r * 10;
      basePath += `M${x} ${y}h16v8h-16z`;
    }
    staticCells += `<path d="${basePath}" fill="${col.color}"/>`;

    // Animated peak cells (1-indexed height -> row index = h - 1)
    // p2's ON window is strictly nested inside p1's ON window so columns step cleanly with zero floating gaps.
    col.peaks.forEach((h, pi) => {
      const y = 216 - (h - 1) * 10;
      const cls = pi === 0 ? 'p1' : 'p2';
      const fill = pi === col.peaks.length - 1 ? col.cap : col.color;
      animCells += `<rect class="cell ${cls}" style="--d:${col.delay}s" x="${x}" y="${y}" width="16" height="8" fill="${fill}"/>`;
    });
  });

  // Corner brackets (12x3 ticks inset 5px inside the panel x=20..236, y=130..236) — stays crisp even at 44px/112px
  const brackets = [
    'M25 135h12v3h-9v9h-3z',
    'M231 135h-12v3h9v9h3z',
    'M25 231h12v-3h-9v-9h-3z',
    'M231 231h-12v-3h9v-9h3z',
  ].join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<style>
  @media (prefers-reduced-motion: no-preference) {
    .cursor { animation: blink 1.06s steps(1) infinite; }
    .p1 { animation: step1 4.8s steps(1) infinite; animation-delay: var(--d); }
    .p2 { animation: step2 4.8s steps(1) infinite; animation-delay: var(--d); }
  }
  @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
  @keyframes step1 { 0%, 66% { opacity: 1; } 67%, 99% { opacity: 0; } 100% { opacity: 1; } }
  @keyframes step2 { 0%, 16% { opacity: 0; } 17%, 50% { opacity: 1; } 51%, 100% { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .p1 { opacity: 1; } .p2 { opacity: 1; } }
</style>
<rect width="256" height="256" fill="#05080f"/>
<path d="${bgDots}" fill="#0f182b" shape-rendering="crispEdges"/>
<g shape-rendering="crispEdges">
  <rect width="256" height="28" fill="#f4f5f7"/>
  <rect y="28" width="256" height="2" fill="#243049"/>
</g>
<circle cx="16" cy="14" r="4" fill="#ff5f57"/>
<circle cx="29" cy="14" r="4" fill="#febc2e"/>
<circle cx="42" cy="14" r="4" fill="#28c840"/>
<rect x="56" y="6" width="66" height="16" rx="8" fill="#ffffff" stroke="#cfd5e2" stroke-width="1"/>
<path d="${promptGlyph}" fill="#1f2229" shape-rendering="crispEdges"/>
<rect class="cursor" x="80" y="9" width="6" height="10" fill="#3ee08f" shape-rendering="crispEdges"/>
<g shape-rendering="crispEdges">
  <path d="${pixelWord}" fill="#e9edf5"/>
  <path d="${termWord}" fill="#3ee08f"/>
  <rect class="cursor" x="190" y="88" width="12" height="24" fill="#3ee08f"/>
  <rect x="24" y="134" width="216" height="106" fill="#184735"/>
  <rect x="20" y="130" width="216" height="106" fill="#0a111d" stroke="#2f4366" stroke-width="2"/>
  <line x1="28" y1="158" x2="228" y2="158" stroke="#162238" stroke-width="1" stroke-dasharray="4 4"/>
  <line x1="28" y1="182" x2="228" y2="182" stroke="#162238" stroke-width="1" stroke-dasharray="4 4"/>
  <line x1="28" y1="206" x2="228" y2="206" stroke="#162238" stroke-width="1" stroke-dasharray="4 4"/>
  <path d="${tracks}" fill="#111c30"/>
  ${staticCells}
  ${animCells}
  <path d="${brackets}" fill="#3ee08f"/>
</g>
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
