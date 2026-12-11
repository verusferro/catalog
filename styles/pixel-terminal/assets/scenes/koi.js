// Pixel Terminal / koi: a school of koi on deep blue water. They circle the pointer; moving or pressing makes ripples.
import { runScene, mulberry } from '../../style.js';

const TAU = Math.PI * 2;
const disc = (ctx, x, y, r) => {
  r = Math.max(0.7, r);
  for (let dy = -Math.floor(r); dy <= r; dy++) { const w = Math.floor(Math.sqrt(r * r - dy * dy)); ctx.fillRect(Math.round(x - w), Math.round(y + dy), w * 2 + 1, 1); }
};
const ring = (ctx, x, y, r) => { const n = Math.max(12, Math.round(r * 5)); for (let i = 0; i < n; i++) { const a = (i / n) * TAU; ctx.fillRect(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r), 1, 1); } };

export default function mount({ doc, reducedMotion, isStatic }) {
  const canvas = doc.querySelector('canvas.scene');
  if (!canvas) return;
  let fish = [], blobs = [], ripples = [], base = 4, lastRipple = 0;

  function setup(W, H) {
    const rand = mulberry(21);
    base = Math.max(1.8, Math.min(W, H * 1.6) * (W < H * 1.25 ? 0.045 : 0.026));
    blobs = Array.from({ length: 12 }, () => ({ x: rand() * W, y: rand() * H, r: (2 + rand() * 5) * base * 0.5, streak: rand() > 0.5, a: rand() * 3, vx: (rand() - 0.5) * 0.04, vy: (rand() - 0.5) * 0.04 }));
    fish = Array.from({ length: 9 }, (_, i) => {
      const x = W * (0.3 + rand() * 0.4), y = H * (0.3 + rand() * 0.4), n = 14;
      return { gold: i === 0, size: base * 0.5 * (i === 0 ? 1.15 : 0.85 + rand() * 0.3), a: rand() * TAU, x, y, ph: rand() * TAU, sp: 0.8 + rand() * 0.35, dir: rand() > 0.5 ? 1 : -1, off: rand() * TAU, spine: Array.from({ length: n }, () => ({ x, y })), patch: Array.from({ length: n }, (_, i) => (Math.floor(i / 3) + ((rand() * 2) | 0)) % 2 === 0) };
    });
    ripples = [];
  }

  function frame(time, dt, ctx, W, H, ptr) {
    const k = dt / 16.7;
    ctx.fillStyle = '#060d5c'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(8,16,110,0.5)'; ctx.fillRect(0, 0, W, Math.round(H * 0.5));
    for (const b of blobs) {
      b.x = (b.x + b.vx * k + W) % W; b.y = (b.y + b.vy * k + H) % H;
      ctx.fillStyle = 'rgba(60,90,220,0.11)';
      if (b.streak) for (let i = -3; i <= 3; i++) disc(ctx, b.x + Math.cos(b.a) * i * b.r * 0.7, b.y + Math.sin(b.a) * i * b.r * 0.7, b.r * (1 - Math.abs(i) * 0.12));
      else disc(ctx, b.x, b.y, b.r);
    }
    // target: the pointer, else a slow wander
    const wander = { x: W * (0.46 + 0.22 * Math.sin(time * 0.00021)), y: H * (0.42 + 0.22 * Math.sin(time * 0.00029 + 1)) };
    const tgt = ptr.over ? ptr : wander;
    if ((ptr.over && ptr.down && time - lastRipple > 200) || (ptr.over && Math.hypot(ptr.vx, ptr.vy) > 2 && time - lastRipple > 420) || (!ptr.over && time - lastRipple > 2600)) {
      ripples.push({ x: tgt.x, y: tgt.y, age: 0 }); lastRipple = time;
    }
    ptr.moved = false;
    for (const f of fish) {
      const tx = tgt.x + (f.gold ? 0 : Math.cos(f.off + time * 0.0006) * base * 2), ty = tgt.y + (f.gold ? 0 : Math.sin(f.off + time * 0.0006) * base * 2);
      const dx = tx - f.x, dy = ty - f.y, dist = Math.hypot(dx, dy);
      let da = Math.atan2(dy, dx) - f.a; da = Math.atan2(Math.sin(da), Math.cos(da));
      if (dist < base * 7) da += f.dir * 1.1;
      f.a += Math.max(-0.07, Math.min(0.07, da * 0.12 + Math.sin(time * 0.004 + f.ph) * 0.02)) * k;
      const sp = base * 0.2 * f.sp * (dist < base * 7 ? 0.8 : 1.4) * k;
      f.x += Math.cos(f.a) * sp; f.y += Math.sin(f.a) * sp;
      const s = f.spine; s[0].x = f.x; s[0].y = f.y;
      for (let i = 1; i < s.length; i++) {
        const ax = s[i - 1].x - s[i].x, ay = s[i - 1].y - s[i].y, d = Math.hypot(ax, ay) || 1, step = base * 0.4;
        s[i].x = s[i - 1].x - (ax / d) * step; s[i].y = s[i - 1].y - (ay / d) * step;
      }
    }
    // shadows, then bodies
    for (const pass of [0, 1]) for (const f of fish) {
      const s = f.spine, n = s.length, o = pass === 0 ? base * 0.9 : 0;
      const col = (c) => { ctx.fillStyle = pass === 0 ? 'rgba(2,6,60,0.4)' : c; };
      const wig = (j) => Math.sin(time * 0.008 * f.sp + f.ph - j * 0.55);
      const L = { x: s[n - 1].x - s[n - 2].x, y: s[n - 1].y - s[n - 2].y }, ll = Math.hypot(L.x, L.y) || 1, dx = L.x / ll, dy = L.y / ll;
      for (let sd = -1; sd <= 1; sd++) for (let j = 1; j <= 8; j++) {
        const w = wig(j) * j * base * 0.12, px = s[n - 1].x + dx * j * base * 0.3 + -dy * (sd * j * base * 0.17 + w) + o, py = s[n - 1].y + dy * j * base * 0.3 + dx * (sd * j * base * 0.17 + w) + o;
        col(sd === 0 ? '#f7ece6' : '#f08a6a'); disc(ctx, px, py, Math.max(0.7, base * 0.32 - j * 0.03 * base));
      }
      for (let i = n - 1; i >= 0; i--) {
        const prof = [0.55, 0.85, 1, 1, 0.97, 0.92, 0.84, 0.74, 0.64, 0.54, 0.44, 0.36, 0.28, 0.22][i] * f.size;
        col(f.gold && i < 6 ? '#f2a62a' : f.patch[i] && i > 0 ? '#e0452a' : i === 0 && f.patch[0] ? '#e0452a' : '#f5efe6');
        disc(ctx, s[i].x + o, s[i].y + o, prof);
        if (i === 2 || i === 3) for (const sd of [-1, 1]) {
          const nx = -(s[i - 1].y - s[i + 1].y), ny = s[i - 1].x - s[i + 1].x, nl = Math.hypot(nx, ny) || 1, fl = 1.2 + wig(i) * 0.4;
          col('#f7ece6'); disc(ctx, s[i].x + (sd * nx / nl) * f.size * fl + o, s[i].y + (sd * ny / nl) * f.size * fl + o, f.size * 0.45);
        }
      }
    }
    // ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i]; r.age += dt;
      if (r.age > 2600) { ripples.splice(i, 1); continue; }
      for (const m of [1, 0.65, 0.38]) {
        const rr = (r.age * 0.012 * base) * m; if (rr < 1) continue;
        ctx.fillStyle = `rgba(190,205,255,${Math.max(0, (1 - r.age / 2600)) * 0.75})`; ring(ctx, r.x, r.y, rr);
      }
    }
    if (ptr.over) { ctx.fillStyle = '#ffd25a'; for (const [x, y] of [[-5, -3], [4, -6], [6, 3], [-2, 6], [-7, 2]]) ctx.fillRect(Math.round(ptr.x + x * base * 0.4), Math.round(ptr.y + y * base * 0.4), 1, 1); }
  }

  return runScene(canvas, { px: 3, isStatic, reducedMotion, warm: 150, setup, frame });
}
