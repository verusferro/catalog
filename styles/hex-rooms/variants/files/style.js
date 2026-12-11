// Files room: a lattice of hexagon cells fades in cell by cell; a glow wave sweeps across it and cells light up near the pointer.
// Pitch matches the source's 178px cells. [inference: the wave]
import { stage } from '../assets/stage.js';

const hexPath = (c, x, y, r) => { c.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + (i * Math.PI) / 3; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); };

export default function mount(ctx) {
  return stage(ctx, (c, { w, h, t, hero, px, py }) => {
    const pitch = w < 560 ? 112 : 178, r = pitch * 0.37;
    const cols = Math.ceil(w / pitch) + 1, rows = Math.ceil(h / pitch) + 1;
    const mx = px * innerWidth, my = hero ? py * innerHeight : py * h;
    const fade = Math.min(1, t / 1.6);
    const sweep = ((t * 0.12) % 1.6) * (w + h) - h * 0.4;
    c.lineWidth = 1.2;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = (i + 0.5) * pitch, y = (j + 0.5) * pitch;
      const enter = Math.min(1, Math.max(0, fade * 3 - (i + j) * 0.18));
      if (enter <= 0) continue;
      const wave = Math.max(0, 1 - Math.abs(x + y * 0.6 - sweep) / 220);
      const near = Math.max(0, 1 - Math.hypot(x - mx, y - my) / 190);
      const glow = Math.max(wave * 0.8, near);
      hexPath(c, x, y, r * (0.9 + 0.1 * enter));
      c.fillStyle = `rgba(0,0,0,${0.55 * enter})`; c.fill();
      c.strokeStyle = `rgba(255,121,18,${(0.2 + glow * 0.75) * enter * (hero ? 1 : 0.7)})`;
      if (glow > 0.15) { c.shadowColor = 'rgba(255,121,18,0.9)'; c.shadowBlur = 14 * glow; }
      c.stroke();
      c.shadowBlur = 0;
    }
  });
}
