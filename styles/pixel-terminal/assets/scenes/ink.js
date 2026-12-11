// Pixel Terminal / ink: navy and orange ink in a stable-fluid simulation on paper. Drag across the hero to stir.
import { runScene } from '../../style.js';

// soft but firm ink edges, like the source's anti-aliased filaments
const sm = (d) => { const x = d < 0.34 ? 0 : d > 0.66 ? 1 : (d - 0.34) / 0.32; return x * x * (3 - 2 * x); };
const NAVY = [19, 26, 92], ORANGE = [242, 150, 20], CREAM = [242, 236, 219];

export default function mount({ doc, reducedMotion, isStatic }) {
  const canvas = doc.querySelector('canvas.scene');
  if (!canvas) return;
  let W, H, S, u, v, u0, v0, d1, d2, e1, e2, p, div, img, data, flip = 0, hands = [];
  const IX = (x, y) => x + y * S;

  function bounds(b, x) {
    for (let i = 1; i <= W; i++) { x[IX(i, 0)] = b === 2 ? -x[IX(i, 1)] : x[IX(i, 1)]; x[IX(i, H + 1)] = b === 2 ? -x[IX(i, H)] : x[IX(i, H)]; }
    for (let j = 1; j <= H; j++) { x[IX(0, j)] = b === 1 ? -x[IX(1, j)] : x[IX(1, j)]; x[IX(W + 1, j)] = b === 1 ? -x[IX(W, j)] : x[IX(W, j)]; }
  }
  function advect(b, d, d0, uu, vv, dt) {
    for (let j = 1; j <= H; j++) for (let i = 1; i <= W; i++) {
      let x = i - dt * uu[IX(i, j)], y = j - dt * vv[IX(i, j)];
      x = x < 0.5 ? 0.5 : x > W + 0.5 ? W + 0.5 : x; y = y < 0.5 ? 0.5 : y > H + 0.5 ? H + 0.5 : y;
      const i0 = x | 0, j0 = y | 0, s1 = x - i0, t1 = y - j0, k = IX(i0, j0);
      d[IX(i, j)] = (1 - s1) * ((1 - t1) * d0[k] + t1 * d0[k + S]) + s1 * ((1 - t1) * d0[k + 1] + t1 * d0[k + S + 1]);
    }
    bounds(b, d);
  }
  function project() {
    for (let j = 1; j <= H; j++) for (let i = 1; i <= W; i++) {
      div[IX(i, j)] = -0.5 * (u[IX(i + 1, j)] - u[IX(i - 1, j)] + v[IX(i, j + 1)] - v[IX(i, j - 1)]); p[IX(i, j)] = 0;
    }
    bounds(0, div); bounds(0, p);
    for (let it = 0; it < 10; it++) {
      for (let j = 1; j <= H; j++) for (let i = 1; i <= W; i++) p[IX(i, j)] = (div[IX(i, j)] + p[IX(i - 1, j)] + p[IX(i + 1, j)] + p[IX(i, j - 1)] + p[IX(i, j + 1)]) / 4;
      bounds(0, p);
    }
    for (let j = 1; j <= H; j++) for (let i = 1; i <= W; i++) {
      u[IX(i, j)] -= 0.5 * (p[IX(i + 1, j)] - p[IX(i - 1, j)]); v[IX(i, j)] -= 0.5 * (p[IX(i, j + 1)] - p[IX(i, j - 1)]);
    }
    bounds(1, u); bounds(2, v);
  }
  // push the fluid along (fx, fy) around (cx, cy) and drop ink of one colour there
  function stir(cx, cy, fx, fy, r, ink) {
    const x0 = Math.max(1, (cx - r) | 0), x1 = Math.min(W, (cx + r) | 0), y0 = Math.max(1, (cy - r) | 0), y1 = Math.min(H, (cy + r) | 0);
    for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) {
      const d = Math.hypot(i - cx, j - cy) / r; if (d > 1) continue;
      const w = (1 - d * d), k = IX(i, j);
      u[k] += fx * w; v[k] += fy * w;
      if (ink === 1) d1[k] = Math.min(1.4, d1[k] + w * 0.35); else if (ink === 2) d2[k] = Math.min(1.4, d2[k] + w * 0.35);
    }
  }
  function step() {
    u0.set(u); v0.set(v); advect(1, u, u0, u0, v0, 1); advect(2, v, v0, u0, v0, 1);
    for (let k = 0; k < u.length; k++) { u[k] *= 0.998; v[k] *= 0.998; }
    project();
    e1.set(d1); e2.set(d2); advect(0, d1, e1, u, v, 1); advect(0, d2, e2, u, v, 1);
    for (let k = 0; k < d1.length; k++) { const a = d1[k], b = d2[k]; d1[k] = (a + 0.7 * a * (1 - a) * (2 * a - 1)) * (a < 0.4 ? 0.985 : 0.9985); d2[k] = (b + 0.7 * b * (1 - b) * (2 * b - 1)) * (b < 0.4 ? 0.985 : 0.9985); }
  }
  // a hidden hand that keeps the ink moving when nobody drags
  function hand(t) {
    for (const [k, f] of [[0, 1], [1, 1.7]]) {
      const x = W * (0.5 + 0.4 * Math.sin(t * 0.00037 * f + k * 2) * Math.cos(t * 0.00011 * f)), y = H * (0.5 + 0.38 * Math.sin(t * 0.00051 * f + 1 + k));
      if (hands[k]) stir(x, y, (x - hands[k][0]) * 1.6, (y - hands[k][1]) * 1.6, H * 0.07, Math.sin(t * 0.0006 * f + k * 3) > 0.2 ? 1 : Math.sin(t * 0.0006 * f + k * 3) < -0.2 ? 2 : 0);
      hands[k] = [x, y];
    }
  }

  function setup(w, h) {
    W = w; H = h; S = W + 2;
    const n = S * (H + 2);
    [u, v, u0, v0, d1, d2, e1, e2, p, div] = Array.from({ length: 10 }, () => new Float32Array(n));
    img = canvas.getContext('2d').createImageData(W, H); data = img.data;
    // paint the first ink, then let it swirl
    const blob = (arr, cx, cy, rx, ry, rot) => { for (let j = 1; j <= H; j++) for (let i = 1; i <= W; i++) { const x = (i / W - cx) , y = (j / H - cy), a = Math.cos(rot) * x + Math.sin(rot) * y, b = -Math.sin(rot) * x + Math.cos(rot) * y; if ((a / rx) ** 2 + (b / ry) ** 2 < 1) arr[IX(i, j)] = 1; } };
    blob(d1, 0.62, 0.3, 0.26, 0.04, -0.5); blob(d1, 0.4, 0.55, 0.08, 0.16, 0.4); blob(d1, 0.8, 0.7, 0.03, 0.2, 0.1); blob(d1, 0.2, 0.2, 0.15, 0.025, 0.7);
    blob(d2, 0.25, 0.6, 0.2, 0.05, 0.2); blob(d2, 0.55, 0.62, 0.1, 0.03, -0.4); blob(d2, 0.12, 0.85, 0.08, 0.08, 0); blob(d2, 0.45, 0.1, 0.07, 0.025, 0.3); blob(d2, 0.78, 0.88, 0.07, 0.025, -0.6);
    hands = [];
    for (let i = 0; i < 50; i++) { hand(i * 60); step(); }
  }

  function frame(time, dt, ctx, _W, _H, ptr) {
    if (!isStatic && !reducedMotion) {
      hand(time);
      if (ptr.down && (ptr.vx || ptr.vy)) { flip++; stir(ptr.x, ptr.y, ptr.vx * 0.9, ptr.vy * 0.9, H * 0.06, (flip >> 3) % 2 ? 1 : 2); }
      step();
    }
    for (let j = 0, o = 0; j < H; j++) for (let i = 0; i < W; i++, o += 4) {
      const k = IX(i + 1, j + 1), a = sm(d1[k]), b = sm(d2[k]);
      for (let c = 0; c < 3; c++) {
        let x = CREAM[c]; x += (NAVY[c] - x) * a; x += (ORANGE[c] - x) * b * (1 - a * 0.6);
        data[o + c] = x;
      }
      data[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }

  return runScene(canvas, { px: 4, isStatic, reducedMotion, setup, frame });
}
