// Shop room: a hologram turns above a glowing ring with a star inside, in a hexagon frame, under a rising light cone.
// Scene drawn in 2D with a small 3D projection. [inference: the source turns product renders; this turns a hexagonal crystal]
import { stage } from '../assets/stage.js';

const LILAC = '243,180,255';
const PINK = '255,175,223';
const SIDES = 6;
const hex = (c, x, y, r, rot = Math.PI / 2) => { c.beginPath(); for (let i = 0; i < 6; i++) { const a = rot + (i * Math.PI) / 3; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); };

export default function mount(ctx) {
  return stage(ctx, (c, { w, h, t, hero, px }) => {
    const wide = w >= 832;
    const alpha = hero ? 1 : 0.35;
    const base = hero ? (wide ? Math.min(h * 0.26, w * 0.18) : Math.min(w * 0.28, 132)) : Math.min(h * 0.14, w * 0.14);
    const cx = hero ? (wide ? Math.max(w * 0.28, w / 2 - 300) : w / 2) : w * 0.86;
    const floorY = hero ? (wide ? h * 0.78 : base * 2.55) : h * 0.9;
    const bob = Math.sin(t * 1.4) * base * 0.05;
    const midY = floorY - base * 1.15 + bob;
    c.save();
    c.globalAlpha = alpha;

    // light cone from the ring to the frame
    const cone = c.createLinearGradient(0, floorY, 0, midY);
    cone.addColorStop(0, `rgba(${LILAC},0.5)`); cone.addColorStop(1, `rgba(${LILAC},0)`);
    c.fillStyle = cone;
    c.beginPath(); c.moveTo(cx - base * 1.05, floorY); c.lineTo(cx - base * 0.7, midY); c.lineTo(cx + base * 0.7, midY); c.lineTo(cx + base * 1.05, floorY); c.closePath(); c.fill();

    // floor ring: two ellipses and a star turning slowly, flattened to the floor plane
    const rx = base * 1.15, ry = rx * 0.26;
    c.lineWidth = 2.5; c.strokeStyle = `rgba(${LILAC},0.95)`; c.shadowColor = `rgba(${LILAC},0.9)`; c.shadowBlur = 16;
    c.beginPath(); c.ellipse(cx, floorY, rx, ry, 0, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 1.5; c.strokeStyle = `rgba(${LILAC},0.6)`;
    c.beginPath(); c.ellipse(cx, floorY, rx * 0.86, ry * 0.86, 0, 0, Math.PI * 2); c.stroke();
    c.beginPath();
    for (let i = 0; i < 6; i++) {
      const p = (j) => { const aa = t * 0.35 + j * 4 * Math.PI / 5; return [cx + Math.cos(aa) * rx * 0.86, floorY + Math.sin(aa) * ry * 0.86]; };
      const [x, y] = p(i); i ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.stroke();
    c.shadowBlur = 0;

    // hexagon frame behind the hologram, with a glow
    c.lineWidth = 2; c.strokeStyle = `rgba(255,255,255,0.9)`; c.shadowColor = `rgba(${LILAC},1)`; c.shadowBlur = 18;
    hex(c, cx, midY, base * 0.95); c.stroke();
    c.shadowBlur = 0; c.lineWidth = 1; c.strokeStyle = `rgba(${LILAC},0.5)`;
    hex(c, cx, midY, base * 1.1); c.stroke();

    // crystal: hexagonal prism turning about its vertical axis, with a pointer-driven lean
    const rot = t * 0.9 + (px - 0.5) * 0.8, rr = base * 0.5, hh = base * 0.55, f = 5;
    const proj = (x, y, z) => { const s = f / (f + z / base); return [cx + x * s, midY + y * s]; };
    const ring = (y) => Array.from({ length: SIDES }, (_, i) => { const a = rot + (i * Math.PI * 2) / SIDES; return proj(Math.cos(a) * rr, y, Math.sin(a) * rr); });
    const top = ring(-hh), bot = ring(hh);
    const faces = [];
    for (let i = 0; i < SIDES; i++) {
      const j = (i + 1) % SIDES, a = rot + ((i + 0.5) * Math.PI * 2) / SIDES;
      faces.push({ z: Math.sin(a), pts: [top[i], top[j], bot[j], bot[i]], shade: 0.18 + 0.22 * (0.5 + 0.5 * Math.cos(a)) });
    }
    faces.sort((a, b) => b.z - a.z);
    c.lineJoin = 'round';
    for (const fc of faces) {
      c.beginPath(); fc.pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath();
      c.fillStyle = `rgba(${PINK},${fc.shade})`; c.fill();
      c.strokeStyle = `rgba(255,255,255,${0.35 + fc.shade})`; c.lineWidth = 1.4; c.stroke();
    }
    c.beginPath(); top.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath();
    c.fillStyle = `rgba(255,255,255,0.22)`; c.fill(); c.strokeStyle = '#fff'; c.stroke();

    // scan line rising through the frame
    const sy = midY + base * 0.95 - ((t * 0.45) % 1) * base * 1.9;
    const sg = c.createLinearGradient(0, sy - 6, 0, sy + 6);
    sg.addColorStop(0, `rgba(${PINK},0)`); sg.addColorStop(0.5, `rgba(${PINK},0.55)`); sg.addColorStop(1, `rgba(${PINK},0)`);
    c.fillStyle = sg; c.fillRect(cx - base * 0.8, sy - 6, base * 1.6, 12);
    c.restore();
  });
}
