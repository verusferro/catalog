// Pixel Terminal / radar: a storm drawn in rain-colour cells, a beam sweeping round its eye and wind arrows turning with it.
import { runScene, mulberry } from '../../style.js';

const TAU = Math.PI * 2;
const RAMP = [[28, 58, 140], [47, 111, 216], [95, 182, 255], [240, 224, 64], [242, 160, 46], [234, 67, 56], [255, 240, 208]];

export default function mount({ doc, reducedMotion, isStatic }) {
  const canvas = doc.querySelector('canvas.scene');
  if (!canvas) return;
  let cx, cy, R, ang, rad, ln, noise, blk, img, data, coast = [], arrows = [], ringMask;

  function setup(W, H, ctx) {
    const rand = mulberry(9);
    const narrow = W < H * 1.25;
    cx = W * (narrow ? 0.5 : 0.66); cy = H * 0.5; R = Math.min(W * (narrow ? 0.6 : 0.42), H * 0.58);
    const n = W * H, blocks = {};
    blk = new Float32Array(n);
    ang = new Float32Array(n); rad = new Float32Array(n); ln = new Float32Array(n); noise = new Float32Array(n); ringMask = new Uint8Array(n);
    for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) {
      const dx = x - cx, dy = y - cy, r = Math.hypot(dx, dy);
      ang[i] = Math.atan2(dy, dx) + Math.PI; rad[i] = r / R; ln[i] = Math.log(r / R + 0.05); noise[i] = rand();
      blk[i] = blocks[((y / 3) | 0) * 1000 + ((x / 3) | 0)] ??= rand();
      for (const k of [0.34, 0.68, 1.02]) if (Math.abs(r - R * k) < 0.55) ringMask[i] = 1;
    }
    img = ctx.createImageData(W, H); data = img.data;
    coast = []; for (let y = 0; y < H; y += 1) coast.push([Math.round(W * (0.46 + 0.07 * Math.sin(y * 0.045) + 0.03 * Math.sin(y * 0.13)) + (y - H / 2) * 0.12), y]);
    arrows = []; const g = Math.max(10, Math.round(Math.min(W, H) / 9));
    for (let y = g / 2; y < H; y += g) for (let x = g / 2; x < W; x += g) arrows.push([Math.round(x), Math.round(y)]);
  }

  function frame(time, dt, ctx, W, H) {
    const t = isStatic || reducedMotion ? 2600 : time;
    const sweep = (t * 0.0011) % TAU, drift = t * 0.00035;
    const sx = W * 0.9 + Math.sin(t * 0.0002) * 3, sy = H * 0.2;
    for (let i = 0, o = 0, n = W * H; i < n; i++, o += 4) {
      const rr = rad[i];
      const phase = ang[i] * 2 + 4.2 * ln[i] - drift;
      const arm = Math.pow(0.5 + 0.5 * Math.cos(phase), 1.4);
      let v = (arm * 0.85 + 0.2 * blk[i]) * Math.exp(-(((rr - 0.5) / 0.4) ** 2)) * 0.8 + Math.exp(-(((rr - 0.13) / 0.06) ** 2)) * 0.8 - (rr < 0.05 ? 1 : 0);
      v += (blk[i] - 0.5) * 0.14 + (noise[i] - 0.5) * 0.03;
      const px = i % W, py = (i / W) | 0, d2 = ((px - sx) ** 2 + (py - sy) ** 2) / (R * 0.04) ** 2 * 0.0025 * R;
      v += Math.exp(-d2 * 0.18) * (0.55 + noise[i] * 0.4);
      let r = 28, g = 37, b = 49; // slate
      if (ringMask[i]) { r = 46; g = 58; b = 74; }
      const behind = (sweep - ang[i] + TAU * 2) % TAU; // radians since the beam passed this cell
      if (v > 0.14) {
        const c = RAMP[Math.min(6, Math.floor((v - 0.14) * 6.2))], k = behind < 2.4 ? 1 - behind * 0.1 : 0.76;
        r = c[0] * k; g = c[1] * k; b = c[2] * k;
      }
      if (behind < 0.55 && rr < 1.15) { const w = 0.16 * (1 - behind / 0.55); r += (255 - r) * w; g += (255 - g) * w; b += (255 - b) * w; }
      if (behind < 0.03 && rr < 1.15) { r = 235; g = 242; b = 250; }
      data[o] = r; data[o + 1] = g; data[o + 2] = b; data[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    ctx.fillStyle = 'rgba(205,215,230,0.55)'; for (const [x, y] of coast) ctx.fillRect(x, y, 1, 1);
    // wind arrows turn around the eye
    ctx.fillStyle = 'rgba(225,233,245,0.42)';
    for (const [x, y] of arrows) {
      const a = Math.atan2(y - cy, x - cx) + Math.PI / 2 + 0.5 + Math.sin(t * 0.0007 + x * 0.05) * 0.25, ca = Math.cos(a), sa = Math.sin(a);
      for (let k = -2; k <= 2; k++) ctx.fillRect(Math.round(x + ca * k), Math.round(y + sa * k), 1, 1);
      for (const s of [-1, 1]) { const ha = a + Math.PI + s * 0.6; ctx.fillRect(Math.round(x + ca * 2 + Math.cos(ha)), Math.round(y + sa * 2 + Math.sin(ha)), 1, 1); }
    }
    ctx.fillStyle = '#fff'; ctx.fillRect(Math.round(cx + R * 0.33), Math.round(cy - R * 0.2), 2, 2);
  }

  return runScene(canvas, { px: 6, isStatic, reducedMotion, setup, frame });
}
