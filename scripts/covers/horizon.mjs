import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const sharp = createRequire('/workspace/catalog/')('sharp');
const CAT = '/workspace/catalog';
const F = 'https://github.com/google/fonts/raw/main/ofl/geist/Geist%5Bwght%5D.ttf';
const tp = (t, size, x, y, w = 600) => execFileSync(`${CAT}/scripts/text-path.py`, [F, t, '--size', size, '--x', x, '--y', y, '--var', `wght=${w}`, '--tracking', '-0.04']).toString().match(/d="([^"]+)"/)[1];

// the style's palette, hue-rotated 329deg as on Tern (style.js palette())
const rotm = (deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [
  [0.213 + c * 0.787 - s * 0.213, 0.715 - c * 0.715 - s * 0.715, 0.072 - c * 0.072 + s * 0.928],
  [0.213 - c * 0.213 + s * 0.143, 0.715 + c * 0.285 + s * 0.14, 0.072 - c * 0.072 - s * 0.283],
  [0.213 - c * 0.213 - s * 0.787, 0.715 - c * 0.715 + s * 0.715, 0.072 + c * 0.928 + s * 0.072]]; };
const M = rotm(329), rot = (v) => M.map((r) => Math.round(Math.min(255, Math.max(0, r[0] * v[0] + r[1] * v[1] + r[2] * v[2]))));
const SKY = rot([56, 189, 248]), VIOLET = rot([192, 132, 252]), PLUM = rot([70, 15, 85]), BLACK = [5, 5, 7];
const hex = (c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');

let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
// limb: the planet is the inside of a big circle rising from the bottom-left
const CX = -60, CY = 560, R = 436;
// visible span of the limb: from the left edge to the bottom edge
const A0 = Math.atan2(128 - CY, 0 - CX) - 0.02, A1 = Math.atan2(256 - CY, Math.sqrt(R * R - (256 - CY) ** 2)) + 0.02;
const W = 256, px = Buffer.alloc(W * W * 4);
const L = 4, Y = 34, Z = 160, D = 3, V = 9;
for (let j = 0; j < W; j += 2) for (let i = 0; i < W; i += 2) {
  const q = R - Math.hypot(i + 1 - CX, j + 1 - CY);
  let c = BLACK;
  if (q >= 0) {
    if (q < 2.2) c = SKY;
    else {
      const A = Math.exp(-q / L), H = Math.exp(-q / Y) * Math.min(1, q / D) * 0.85, Wd = Math.exp(-q / Z) * Math.min(1, q / V) * 0.7, o = rnd();
      c = o < A ? SKY : o < A + H ? VIOLET : o < Math.min(1, A + H + Wd) ? PLUM : BLACK;
    }
  } else if (rnd() < 0.012) c = [200, 200, 210]; // a few faint stars
  for (const [di, dj] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const o = ((j + dj) * W + i + di) * 4; px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = 255; }
}
const png = await sharp(px, { raw: { width: W, height: W, channels: 4 } }).png({ palette: true, colours: 16, compressionLevel: 9 }).toBuffer();

// dust: grains just outside the limb that swing along it (rotation about the circle centre), as on the live planet
let dust = '';
for (let n = 0; n < 110; n++) {
  const th = A0 + rnd() * (A1 - A0), out = Math.pow(rnd(), 2.2) * 26 + 2;
  const x = CX + (R + out) * Math.cos(th), y = CY + (R + out) * Math.sin(th);
  if (x < 0 || x > W || y < 0 || y > W) continue;
  const s = rnd() < 0.25 ? 2 : 1.4, sw = (1 + rnd() * 2.5).toFixed(2), dur = (4 + rnd() * 5).toFixed(1), del = (-rnd() * 9).toFixed(1);
  dust += `<rect class="g" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${s}" height="${s}" style="--s:${sw}deg;animation-duration:${dur}s;animation-delay:${del}s"/>`;
}
const arc = (r) => { const a0 = A0, a1 = A1; return `M${(CX + r * Math.cos(a0)).toFixed(1)} ${(CY + r * Math.sin(a0)).toFixed(1)}A${r} ${r} 0 0 1 ${(CX + r * Math.cos(a1)).toFixed(1)} ${(CY + r * Math.sin(a1)).toFixed(1)}`; };

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
  <linearGradient id="tt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#34e4c9"/><stop offset="1" stop-color="#8f9bff"/></linearGradient>
  <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>
</defs>
<style>
  @media (prefers-reduced-motion: no-preference) {
    .g { animation: swing ease-in-out infinite alternate; transform-box: view-box; transform-origin: ${CX}px ${CY}px; }
    .wave { animation: wave 7s linear infinite; }
  }
  @keyframes swing { from { transform: rotate(calc(var(--s) * -1)); } to { transform: rotate(var(--s)); } }
  @keyframes wave { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -320; } }
</style>
<image href="data:image/png;base64,${png.toString('base64')}" width="256" height="256" style="image-rendering:pixelated"/>
<path class="wave" d="${arc(R)}" fill="none" stroke="${hex(SKY)}" stroke-width="6" stroke-dasharray="90 230" opacity=".9" filter="url(#soft)"/>
<g fill="#f4f4f6">${dust}</g>
<path d="${tp('Pixel', 48, 18, 60)}" fill="url(#tt)"/>
<path d="${tp('Horizon', 48, 18, 108)}" fill="#ededed"/>
</svg>
`;
writeFileSync(`${CAT}/styles/pixel-horizon/cover.svg`, svg);
console.log(svg.length, png.length, hex(SKY), hex(VIOLET), hex(PLUM));
