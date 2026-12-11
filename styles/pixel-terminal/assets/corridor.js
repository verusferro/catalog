// Pseudo-3D corridor for the vault and runner scenes: a straight tunnel drawn per pixel from precomputed
// rays, with the camera moving along it. The variant supplies colours (shade) and things in the tunnel (sprites).
import { runScene } from '../style.js';

// shade(kind, a, u, t, ctxData) -> 0xRRGGBB; kind 0 left wall, 1 right wall, 2 floor, 3 ceiling;
// a = height on walls or lateral position on floor and ceiling; u = distance along the tunnel; t = ray distance.
// sprites(ctx, state): state = { W, H, f, hy, cam, time, dt, ptr, project(x, y, z) -> [sx, sy, scale] }.
export function corridor(canvas, { isStatic, reducedMotion, px = 5, half = 1, up = 0.62, down = 0.62, vx = 0.5, speed = 2, fog = 0x000000, fogDensity = 0.1, shade, sprites, warm = 40 }) {
  let kind, A, T, F, img, data, f, hy, cam = 0;
  const fr = (fog >> 16) & 255, fg = (fog >> 8) & 255, fb = fog & 255;
  return runScene(canvas, {
    px, isStatic, reducedMotion, warm,
    setup(W, H, ctx) {
      f = Math.min(W, H * 1.25) * 0.62; hy = H * 0.5;
      const n = W * H;
      kind = new Uint8Array(n); A = new Float32Array(n); T = new Float32Array(n); F = new Float32Array(n);
      for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) {
        const dx = (x + 0.5 - W * vx) / f, dy = (hy - y - 0.5) / f;
        const tw = dx === 0 ? 1e9 : half / Math.abs(dx), tf = dy < 0 ? down / -dy : 1e9, tc = dy > 0 ? up / dy : 1e9;
        const t = Math.min(tw, tf, tc);
        kind[i] = t === tw ? (dx < 0 ? 0 : 1) : t === tf ? 2 : 3;
        A[i] = kind[i] < 2 ? dy * t : dx * t;
        T[i] = t; F[i] = Math.exp(-t * fogDensity);
      }
      img = ctx.createImageData(W, H); data = img.data;
    },
    frame(time, dt, ctx, W, H, ptr) {
      cam += (speed * dt) / 1000;
      for (let i = 0, o = 0, n = W * H; i < n; i++, o += 4) {
        const c = shade(kind[i], A[i], T[i] + cam, T[i]), k = F[i];
        data[o] = ((c >> 16) & 255) * k + fr * (1 - k);
        data[o + 1] = ((c >> 8) & 255) * k + fg * (1 - k);
        data[o + 2] = (c & 255) * k + fb * (1 - k);
        data[o + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      sprites?.(ctx, { W, H, f, hy, vx, cam, time, dt, ptr, project: (x, y, z) => [W * vx + (x * f) / z, hy - (y * f) / z, f / z] });
    },
  });
}

export const hash = (a, b = 0, c = 0) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 2147483647); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export const mix = (a, b, k) => { const r = (a >> 16) & 255, g = (a >> 8) & 255, bl = a & 255; return ((r + (((b >> 16) & 255) - r) * k) << 16) | ((g + (((b >> 8) & 255) - g) * k) << 8) | (bl + ((b & 255) - bl) * k); };
