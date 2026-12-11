// Network room: an orange stipple point cloud shaped like a hardcover book tumbles slowly on the left, edges dense, faces sparse.
// 2D canvas with a tiny perspective projection. [inference: point counts, tumble rates]
import { stage } from '../assets/stage.js';

const N = 9000;
const DIMS = [1.15, 1.6, 0.34]; // book width, height, thickness
const rand = (i) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };

// points on the six faces; coordinates pushed toward the edges so rims read dense like a halftone
const pts = new Float32Array(N * 3);
for (let i = 0; i < N; i++) {
  const face = Math.floor(rand(i) * 6), axis = face >> 1, sign = face & 1 ? -1 : 1;
  const u = rand(i + 9000) * 2 - 1, v = rand(i + 19000) * 2 - 1;
  const e = (x) => Math.sign(x) * (1 - Math.pow(1 - Math.abs(x), 3.2));
  const o = [0, 0, 0], a = (axis + 1) % 3, b = (axis + 2) % 3;
  o[axis] = sign * DIMS[axis] / 2; o[a] = e(u) * DIMS[a] / 2; o[b] = e(v) * DIMS[b] / 2;
  pts.set(o, i * 3);
}

export default function mount(ctx) {
  return stage(ctx, (c, { w, h, t, hero, px, py }) => {
    const size = Math.min(w, h) * (w < 560 ? 0.62 : 0.78) * (hero ? 1 : 0.8);
    const cx = (hero ? (w < 760 ? w * 0.32 : w * 0.24) : w * 0.2) + (px - 0.5) * 26, cy = h * 0.52 + (py - 0.5) * 18;
    const ay = t * 0.38, ax = 0.55 + Math.sin(t * 0.21) * 0.5, az = Math.sin(t * 0.17) * 0.6;
    const [sy, cyy, sx, cx2, sz, cz] = [Math.sin(ay), Math.cos(ay), Math.sin(ax), Math.cos(ax), Math.sin(az), Math.cos(az)];
    const d = 3.2, dot = w < 560 ? 1.4 : 1.8;
    c.fillStyle = '#ff732d';
    for (let i = 0; i < N; i++) {
      let x = pts[i * 3], y = pts[i * 3 + 1], z = pts[i * 3 + 2];
      let x1 = x * cyy + z * sy, z1 = -x * sy + z * cyy; x = x1; z = z1;
      const y1 = y * cx2 - z * sx; z = y * sx + z * cx2; y = y1;
      x1 = x * cz - y * sz; y = x * sz + y * cz; x = x1;
      const s = d / (d + z);
      c.globalAlpha = (hero ? (w > 760 ? 0.85 : 0.6) : 0.5) * Math.min(1, 0.45 + (1 - z) * 0.4);
      c.fillRect(cx + x * s * size, cy + y * s * size, dot, dot);
    }
    c.globalAlpha = 1;
  });
}
