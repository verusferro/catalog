// Pixel Terminal / vault: a first-person sandstone corridor. A teal drone floats in, gets shot, bursts and scores.
import { tiny, mulberry } from '../../style.js';
import { corridor, hash, mix } from '../corridor.js';

const TEAL = '#2bb9b4', DEEP = '#0f6f74', GOLD = '#ffd88a';
const CYCLE = 9;

export default function mount({ doc, reducedMotion, isStatic }) {
  const canvas = doc.querySelector('canvas.scene');
  if (!canvas) return;
  const rand = mulberry(5);
  let parts = [], fired = -1, shots = 0, flash = 0, aimX = 0.5, aimY = 0.45;

  function shade(kind, a, u, t) {
    if (kind < 2) { // sandstone blocks, lit from the left, torch glow every 4 units
      const bx = Math.floor(u / 0.6), by = Math.floor((a + 0.62) / 0.31);
      const fu = u / 0.6 - bx, fv = (a + 0.62) / 0.31 - by;
      let c = [0xc99d62, 0xd6ab6e, 0xbf9358, 0xcfa56a][(hash(bx, by, kind) * 4) | 0];
      if (fu < 0.07 || fv < 0.1) c = 0x7a5630; else if (fv > 0.86) c = mix(c, 0xf2d8a0, 0.35);
      if (kind === 1) c = mix(c, 0x20140a, 0.28);
      const d = ((u % 4) + 4) % 4 - 2, g = Math.exp(-(d * d) / 0.45 - ((a - 0.08) * (a - 0.08)) / 0.12);
      return g > 0.04 ? mix(c, 0xffc060, Math.min(0.75, g)) : c;
    }
    if (kind === 2) { // planks across the floor
      const row = Math.floor(u / 0.35), fv = u / 0.35 - row, bx = Math.floor((a + 1) / 0.5 + hash(row) * 2);
      let c = [0x7a5230, 0x6b4527, 0x84582f][(hash(bx, row) * 3) | 0];
      if (fv < 0.12) c = 0x3d2815;
      return c;
    }
    const beam = ((u % 1.6) + 1.6) % 1.6 < 0.22;
    return beam ? 0x4a3420 : 0x2a1d12;
  }

  function sprites(ctx, { W, H, vx, cam, time: now, project, ptr, dt }) {
    const time = isStatic || reducedMotion ? 5200 : now; // a still frame shows the drone close
    const sc = H / 180;
    // torches
    for (let k = 4; k > 0; k--) for (const side of [-1, 1]) {
      const z = 4 * Math.ceil(cam / 4 + k - 1) - cam + 2;
      if (z < 0.6) continue;
      const [sx, sy, s] = project(side * 0.95, 0.08, z);
      const w = Math.max(1, s * 0.05), fl = Math.sin(time * 0.02 + z * 3) > 0 ? 1 : 0;
      ctx.fillStyle = '#3a2410'; ctx.fillRect(sx - w, sy, w * 2, s * 0.16);
      ctx.fillStyle = '#ffb03a'; ctx.fillRect(sx - w, sy - s * (0.07 + fl * 0.02), w * 2, s * 0.08);
      ctx.fillStyle = '#fff2b0'; ctx.fillRect(sx - w / 2, sy - s * 0.045, w, s * 0.04);
    }
    // the drone cycle: approach, shot, burst, empty corridor
    const ph = (time / 1000) % CYCLE, cyc = Math.floor(time / 1000 / CYCLE);
    const hit = 6.1;
    if (ph < hit + 0.2) {
      const z = 12 - Math.min(ph, hit) * 1.45 + 0.0, bob = Math.sin(time * 0.004) * 0.05, swx = Math.sin(time * 0.0017 + cyc) * 0.25;
      const [sx, sy, s] = project(swx, 0.02 + bob, z), r = Math.max(1.5, s * 0.17);
      const grd = ctx.createRadialGradient(sx, sy, r * 0.5, sx, sy, r * 2.2);
      grd.addColorStop(0, 'rgba(43,185,180,0.4)'); grd.addColorStop(1, 'rgba(43,185,180,0)');
      ctx.fillStyle = grd; ctx.fillRect(sx - r * 2.2, sy - r * 2.2, r * 4.4, r * 4.4);
      ctx.fillStyle = DEEP; ctx.fillRect(Math.round(sx - r), Math.round(sy - r * 0.6), Math.round(r * 2), Math.round(r * 1.2));
      ctx.fillRect(Math.round(sx - r * 0.6), Math.round(sy - r), Math.round(r * 1.2), Math.round(r * 2));
      ctx.fillStyle = TEAL; ctx.fillRect(Math.round(sx - r * 0.9), Math.round(sy - r * 0.5), Math.round(r * 1.8), Math.round(r * 1));
      ctx.fillRect(Math.round(sx - r * 0.5), Math.round(sy - r * 0.9), Math.round(r), Math.round(r * 1.8));
      ctx.fillStyle = '#dff8f6'; const e = Math.max(1, Math.round(r * 0.42)); ctx.fillRect(Math.round(sx - e), Math.round(sy - e), e * 2, e * 2);
      ctx.fillStyle = '#05221f'; ctx.fillRect(Math.round(sx - e / 2 + Math.sin(time * 0.003) * e * 0.4), Math.round(sy - e / 2), Math.max(1, Math.round(e)), Math.max(1, Math.round(e)));
      ctx.fillStyle = TEAL; ctx.fillRect(Math.round(sx - 1), Math.round(sy - r * 1.3), 1, Math.round(r * 0.4));
      for (const l of [-1, 1]) { ctx.fillStyle = '#c7ecea'; ctx.fillRect(Math.round(sx + l * r * 0.6), Math.round(sy + r * 0.9), Math.max(1, Math.round(r * 0.25)), Math.max(1, Math.round(r * 0.35))); }
      aimX = sx / W; aimY = sy / H;
      if (ph > hit - 0.12 && ph < hit) { // tracer from the gun
        const k = (ph - (hit - 0.12)) / 0.12;
        ctx.fillStyle = GOLD; for (let i = 0; i < 6; i++) { const q = Math.max(0, k - i * 0.04); ctx.fillRect(Math.round(W * vx + (sx - W * vx) * q), Math.round(H * 0.62 + (sy - H * 0.62) * q), 2, 2); }
      }
      if (fired !== cyc && ph >= hit) { fired = cyc; flash = 1; shots += 100; burst(sx, sy, r); }
    }
    if (ph >= hit) {
      const age = ph - hit;
      if (age < 1.7) { // score floats up
        const [sx, sy] = project(0, 0.2, 3.2);
        tiny(ctx, '+100', Math.round(W * vx - 8 * sc), Math.round(H * 0.4 - age * 8 * sc), '#ffe9b0', Math.max(1, Math.round(sc * 1.2)));
      }
    }
    // burst particles
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.x += p.vx * dt * 0.06; p.y += p.vy * dt * 0.06; p.vy += 0.012 * dt * 0.06; p.l -= dt;
      if (p.l <= 0) { parts.splice(i, 1); continue; }
      ctx.globalAlpha = Math.min(1, p.l / 400); ctx.fillStyle = p.c; ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
    }
    ctx.globalAlpha = 1;
    // click or tap fires a shot
    if (ptr.down && !sprites.held) { sprites.held = true; flash = 1; }
    if (!ptr.down) sprites.held = false;
    // crosshair
    const cx = ptr.over ? ptr.x : aimX * W, cy = ptr.over ? ptr.y : aimY * H;
    ctx.fillStyle = '#fff3d6'; const q = Math.max(1, Math.round(sc * 1.6));
    for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) ctx.fillRect(Math.round(cx + dx * q - q / 2), Math.round(cy + dy * q - q / 2), q, q);
    // gun
    const gx = W * vx + (cx - W * vx) * 0.06, top = H * 0.6;
    for (let y = Math.round(top); y < H; y++) {
      const t = (y - top) / (H - top), hw = Math.round(2 + t * W * 0.045);
      const band = Math.floor((y - top) / (H * 0.045)) % 2 === 1;
      ctx.fillStyle = band && t < 0.8 ? '#e2a93c' : t > 0.5 ? '#16204a' : '#1d2a5c';
      ctx.fillRect(Math.round(gx - hw), y, hw * 2, 1);
      ctx.fillStyle = band && t < 0.8 ? '#fff0b0' : '#3b4c92'; ctx.fillRect(Math.round(gx - hw * 0.2), y, Math.max(1, Math.round(hw * 0.25)), 1);
    }
    const d = Math.max(2, Math.round(H * 0.035));
    for (let i = -d; i <= d; i++) { const w = d - Math.abs(i); ctx.fillStyle = flash > 0.5 ? '#fff6c8' : '#ffb03a'; ctx.fillRect(Math.round(gx - w), Math.round(top - d + i), w * 2 + 1, 1); }
    if (flash > 0) { ctx.fillStyle = `rgba(255,214,120,${flash * 0.6})`; const rr = d * 3 * flash; ctx.fillRect(Math.round(gx - rr), Math.round(top - rr), Math.round(rr * 2), Math.round(rr * 2)); flash = Math.max(0, flash - dt / 150); }
  }

  function burst(x, y, r) {
    for (let i = 0; i < 46; i++) {
      const a = rand() * 6.283, sp = 0.4 + rand() * 1.8;
      parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, l: 500 + rand() * 600, s: rand() > 0.7 ? 2 : 1, c: ['#2bb9b4', '#dff8f6', '#ffd88a', '#0f6f74'][(rand() * 4) | 0] });
    }
  }

  return corridor(canvas, { isStatic, reducedMotion, px: 5, vx: 0.6, speed: 0.6, fog: 0x1a1008, fogDensity: 0.075, shade, sprites, warm: 0 });
}
