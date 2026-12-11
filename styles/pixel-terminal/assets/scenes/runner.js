// Pixel Terminal / runner: a server-room corridor seen from a runner. Pink diamonds come down the lanes and burst when collected.
import { corridor, hash, mix } from '../corridor.js';

export default function mount({ doc, reducedMotion, isStatic }) {
  const canvas = doc.querySelector('canvas.scene');
  if (!canvas) return;
  let pops = [];
  const lastLane = new Map();

  function shade(kind, a, u, t) {
    if (kind < 2) { // racks: dark units with blinking LEDs
      const unit = Math.floor((a + 0.62) / 0.115), uu = Math.floor(u / 0.5), fu = u / 0.5 - uu;
      if (fu < 0.05 || fu > 0.96) return 0x0d1424;
      let c = (unit + uu) % 5 === 0 ? 0x2f3d57 : 0x1d2940;
      if (kind === 1) c = mix(c, 0x0d1424, 0.2);
      const cell = Math.floor(fu * 8), h = hash(uu, unit, kind);
      if (cell === 6 && h > 0.35) return h > 0.8 ? 0xf2b230 : h > 0.6 ? 0x4aa3f5 : 0x3fd18a;
      if (cell === 1 && h > 0.7) return 0x3a4a68;
      return c;
    }
    if (kind === 2) { // pale floor panels with vents, a blue light strip along each wall
      const x = a;
      if (Math.abs(x) > 0.93) return 0x4aa3f5;
      const row = Math.floor(u / 0.55), fv = u / 0.55 - row;
      let c = (row & 1) ? 0xc9d2df : 0xd5dce7;
      if (fv < 0.06) c = 0x98a4b8;
      if (Math.abs(x) < 0.45 && fv > 0.3 && fv < 0.55 && Math.floor((x + 1) * 14) % 2 === 0) c = 0x8d99ae;
      return c;
    }
    // ceiling: cable trays with yellow rungs, a light panel between
    const ax = Math.abs(a), rung = ((u % 0.5) + 0.5) % 0.5 < 0.14;
    if (ax > 0.42 && ax < 0.74) return rung ? 0xf2c230 : ax > 0.6 || ax < 0.5 ? 0x3fd18a : 0x2a3a50;
    if (ax < 0.25 && ((u % 6) + 6) % 6 < 1.1) return 0xf4f8ff;
    return 0x1a2438;
  }

  function sprites(ctx, { W, H, cam, time, project, dt }) {
    const sc = H / 180, still = isStatic || reducedMotion;
    // diamonds every 5 units, each in a lane of its own
    for (let k = 7; k >= 0; k--) {
      const idx = Math.ceil(cam / 5) + k, z = idx * 5 - cam;
      if (z < 0.5) continue;
      const lane = [-0.55, 0.45, -0.1, 0.6, -0.4][Math.floor(hash(idx) * 5)];
      const [sx, sy, s] = project(lane, -0.3 + Math.sin(time * 0.004 + idx) * 0.04, z), r = Math.max(1.5, s * 0.13);
      const grd = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 2.6);
      grd.addColorStop(0, 'rgba(255,95,165,0.45)'); grd.addColorStop(1, 'rgba(255,95,165,0)');
      ctx.fillStyle = grd; ctx.fillRect(sx - r * 2.6, sy - r * 2.6, r * 5.2, r * 5.2);
      for (let i = -Math.round(r); i <= r; i++) { const w = Math.round(r - Math.abs(i)); ctx.fillStyle = Math.abs(i) < r * 0.5 ? '#ffffff' : '#ff5fa5'; ctx.fillRect(Math.round(sx - w), Math.round(sy + i), w * 2 + 1, 1); }
      if (z < 0.9 && lastLane.get(idx) == null) { lastLane.set(idx, 1); pops.push({ x: sx, y: sy, age: 0 }); if (lastLane.size > 20) lastLane.delete(lastLane.keys().next().value); }
    }
    for (let i = pops.length - 1; i >= 0; i--) {
      const p = pops[i]; p.age += dt; if (p.age > 500) { pops.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(255,255,255,${1 - p.age / 500})`;
      for (let a = 0; a < 12; a++) { const an = (a / 12) * 6.283, rr = p.age * 0.05 * sc; ctx.fillRect(Math.round(p.x + Math.cos(an) * rr), Math.round(p.y + Math.sin(an) * rr), 1, 1); }
    }
  }

  return corridor(canvas, { isStatic, reducedMotion, px: 5, vx: 0.6, speed: 3.2, fog: 0x0b1020, fogDensity: 0.09, shade, sprites, warm: 0 });
}
