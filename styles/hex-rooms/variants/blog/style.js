// Blog room: a huge ring of dark blocks turns behind the panels, one lap a minute like the source's backdrop logo,
// and leans a little toward the pointer. [inference: block sizes and spacing]
import { stage } from '../assets/stage.js';

const rand = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const SEGMENTS = Array.from({ length: 16 }, (_, i) => ({ span: 0.2 + rand(i) * 0.26, inner: 0.52 + rand(i + 40) * 0.2, outer: 0.92 + rand(i + 80) * 0.08 }));
const GAP = 0.05;

export default function mount(ctx) {
  return stage(ctx, (c, { w, h, t, hero, px, py }) => {
    const R = Math.max(h, w * 0.5) * 0.85;
    const cx = (hero ? w * 0.72 : w * 0.5) + (px - 0.5) * 30;
    const cy = h * 0.5 + (py - 0.5) * 20;
    c.save();
    c.translate(cx, cy);
    c.scale(1, 0.94 + (py - 0.5) * 0.06);
    c.rotate((t * Math.PI * 2) / 60);
    c.fillStyle = hero ? 'rgb(40 44 62 / 0.38)' : 'rgb(40 44 62 / 0.3)';
    const total = SEGMENTS.reduce((a, s) => a + s.span + GAP, 0);
    let a = 0;
    for (const s of SEGMENTS) {
      const a1 = a + (s.span / total) * Math.PI * 2;
      c.beginPath();
      c.arc(0, 0, R * s.outer, a, a1);
      c.arc(0, 0, R * s.inner, a1, a, true);
      c.closePath();
      c.fill();
      a = a1 + (GAP / total) * Math.PI * 2;
    }
    c.restore();
  });
}
