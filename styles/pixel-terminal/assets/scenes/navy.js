// Pixel Terminal / navy: a low-res fireworks harbor in the hero and a braille-dot ridgeline behind the band.
import { PX, animateVisible, mulberry } from '../../style.js';

// ---------------------------------------------------------------- fireworks over a pixel harbor
function fireworks(canvas, { reducedMotion, isStatic }) {
  const ctx = canvas.getContext('2d');
  const still = reducedMotion || isStatic;
  const bg = canvas.ownerDocument.createElement('canvas'), g = bg.getContext('2d');
  let W = 0, H = 0, rand = mulberry(7), parts = [], rockets = [], acc = 0, nextLaunch = 4, time = 0, needsSize = true;
  const SKY = ['#070f2b', '#0a1840', '#0e2252', '#132a62', '#1a3474'];

  function size() {
    needsSize = false;
    const r = canvas.getBoundingClientRect(), px = PX();
    const width = Math.max(40, Math.ceil(r.width / px)), height = Math.max(30, Math.ceil(r.height / px));
    if (width === W && height === H) return false;
    bg.width = canvas.width = W = width;
    bg.height = canvas.height = H = height;
    parts.length = rockets.length = 0;
    const r2 = mulberry(11), horizon = Math.floor(H * 0.78);
    // banded sky, dithered at the band edges
    const bands = SKY.length;
    for (let y = 0; y < horizon; y++) {
      const f = (y / horizon) * bands, i = Math.min(bands - 1, Math.floor(f));
      for (let x = 0; x < W; x++) {
        const dith = (x + y) % 2 === 0 && f - i > 0.7 && i < bands - 1;
        g.fillStyle = SKY[dith ? i + 1 : i]; g.fillRect(x, y, 1, 1);
      }
    }
    for (let i = 0; i < W * horizon * 0.0035; i++) { g.fillStyle = r2() > 0.8 ? '#a9b8e8' : '#4a5a8c'; g.fillRect(Math.floor(r2() * W), Math.floor(r2() * horizon * 0.8), 1, 1); }
    // skyline: towers taller toward the right, lit windows
    const base = horizon;
    let x = 0;
    while (x < W) {
      const bw = 4 + Math.floor(r2() * 8), fall = x / W;
      const bh = Math.floor((0.05 + r2() * 0.1 + fall * fall * 0.34 + (r2() > 0.92 ? 0.1 * fall : 0)) * H);
      g.fillStyle = r2() > 0.5 ? '#04060d' : '#070a14'; g.fillRect(x, base - bh, bw, bh);
      if (bw > 6 && r2() > 0.7) { g.fillRect(x + 2, base - bh - 3, 2, 3); }
      for (let wy = base - bh + 2; wy < base - 1; wy += 3) for (let wx = x + 1; wx < x + bw - 1; wx += 2) {
        if (r2() > 0.62) { g.fillStyle = r2() > 0.85 ? '#fff2b0' : '#f2b94a'; g.fillRect(wx, wy, 1, 1); }
      }
      x += bw + (r2() > 0.7 ? 1 : 0);
    }
    // suspension bridge on the left
    const by = base - Math.floor(H * 0.055);
    g.fillStyle = '#b8472f';
    for (const tx of [Math.floor(W * 0.12), Math.floor(W * 0.34)]) {
      g.fillRect(tx, by - Math.floor(H * 0.13), 3, Math.floor(H * 0.13) + 4);
      g.fillRect(tx - 1, by - Math.floor(H * 0.08), 5, 1);
    }
    g.fillRect(0, by, Math.floor(W * 0.46), 1);
    for (let px = 0; px < W * 0.46; px++) {
      const t = px / (W * 0.46);
      const sag = by - Math.floor(H * 0.12 * (1 - 4 * Math.pow(((t * 2) % 1) - 0.5, 2) * 0.95));
      g.fillStyle = '#c9553a'; g.fillRect(px, Math.min(sag, by), 1, 1);
      if (px % 4 === 0) { g.fillStyle = '#7a2f22'; g.fillRect(px, Math.min(sag, by), 1, by - Math.min(sag, by)); }
    }
    // water
    for (let y = horizon; y < H; y++) { g.fillStyle = y % 2 ? '#09163a' : '#0b1b46'; g.fillRect(0, y, W, 1); }
    bg.horizon = horizon;
    return true;
  }

  function stillFrame() {
    if (!size()) return;
    rand = mulberry(3);
    nextLaunch = 4;
    for (let i = 0; i < 150; i++) step();
    draw(0);
  }

  function burst(x, y, kind) {
    const n = kind === 'ring' ? 54 : 84, hue = rand();
    const pal = hue < 0.4 ? ['#fff2b0', '#f6b24c', '#ff6a55'] : hue < 0.7 ? ['#ffffff', '#ff6a55', '#ff9fb0'] : ['#e8ecf2', '#62cdf5', '#fff2b0'];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rand() * 0.1, s = kind === 'ring' ? 0.85 : 0.3 + rand() * 0.9;
      parts.push({ x, y, vx: Math.cos(a) * s * (H / 150 + 0.4), vy: Math.sin(a) * s * (H / 150 + 0.4), life: 52 + rand() * 30, age: 0, c: pal[Math.floor(rand() * pal.length)], trail: [] });
    }
  }

  function launch() {
    rockets.push({ x: W * (0.2 + rand() * 0.7), y: bg.horizon - 2, vy: -(1.6 + rand() * 0.6) * (H / 140 + 0.3), top: H * (0.14 + rand() * 0.34), kind: rand() > 0.7 ? 'ring' : 'sphere' });
  }

  function step() {
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i]; r.y += r.vy; r.vy *= 0.985;
      if (r.y <= r.top || r.vy > -0.35) { burst(r.x, r.y, r.kind); rockets.splice(i, 1); }
    }
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.trail.push([p.x, p.y]); if (p.trail.length > 4) p.trail.shift();
      p.x += p.vx; p.y += p.vy; p.vy += 0.018 * (H / 150 + 0.4); p.vx *= 0.975; p.vy *= 0.985;
      if (++p.age > p.life) parts.splice(i, 1);
    }
    if (--nextLaunch <= 0) { launch(); nextLaunch = 18 + Math.floor(rand() * 34); }
  }

  function draw(t) {
    ctx.drawImage(bg, 0, 0);
    // water: reflect the strip above the horizon with a per-row shimmer
    const hz = bg.horizon, depth = H - hz;
    for (let y = 0; y < depth; y++) {
      const sy = hz - 1 - Math.floor(y * 1.4), sh = Math.round(Math.sin(y * 0.9 + t * 0.002) * (1 + y * 0.04));
      if (sy < hz - H * 0.3) break;
      ctx.globalAlpha = 0.38 * (1 - y / depth);
      ctx.drawImage(bg, 0, sy, W, 1, sh, hz + y, W, 1);
    }
    ctx.globalAlpha = 1;
    for (const r of rockets) { ctx.fillStyle = '#fff2b0'; ctx.fillRect(Math.round(r.x), Math.round(r.y), 1, 2); ctx.fillStyle = '#f6b24c'; ctx.fillRect(Math.round(r.x), Math.round(r.y) + 2, 1, 3); }
    for (const p of parts) {
      const f = 1 - p.age / p.life;
      ctx.globalAlpha = f > 0.45 ? 1 : Math.max(0.15, f * 2.2); ctx.fillStyle = p.c;
      const sz = f > 0.5 ? 2 : 1; ctx.fillRect(Math.round(p.x), Math.round(p.y), sz, sz);
      ctx.globalAlpha *= 0.4;
      for (const [tx, ty] of p.trail) ctx.fillRect(Math.round(tx), Math.round(ty), 1, 1);
      // faint mirror in the water
      const my = hz + (hz - p.y) * 0.5;
      if (my < H && my > hz) { ctx.globalAlpha = f * 0.25; ctx.fillRect(Math.round(p.x), Math.round(my), 1, 1); }
    }
    ctx.globalAlpha = 1;
  }

  const ro = new ResizeObserver(() => { if (still) stillFrame(); else needsSize = true; });
  ro.observe(canvas);
  if (still) {
    stillFrame();
    return () => ro.disconnect();
  }
  const stop = animateVisible(canvas, (dt) => {
    if (needsSize) size();
    time += dt;
    acc += dt;
    while (acc >= 1000 / 40) { step(); acc -= 1000 / 40; }
    draw(time);
  });
  return () => { stop(); ro.disconnect(); };
}

// ---------------------------------------------------------------- braille-dot ridgeline behind the band
function ridgeline(band, { reducedMotion, isStatic }) {
  const canvas = band.ownerDocument.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;z-index:-1;width:100%;height:100%;image-rendering:pixelated;pointer-events:none;opacity:.9';
  band.append(canvas);
  const ctx = canvas.getContext('2d');
  const ROWS = 24, STEP = 3;
  const still = isStatic || reducedMotion;
  let W = 0, H = 0, time = 2000, needsSize = true;
  const noise = (row, x) => { const r = mulberry(row * 9973 + Math.floor(x * 40)); return r(); };
  const hump = (x, c, w) => Math.exp(-((x - c) ** 2) / (2 * w * w));
  const amp = (row, x) => {
    const n = noise(row, x), n2 = noise(row + 31, x * 0.5);
    return (hump(x, 0.38, 0.1) * (0.8 + n * 0.45) + hump(x, 0.78, 0.035) * (0.55 + n2 * 0.7) * 0.8 + n * 0.05) * (0.55 + 0.45 * Math.sin(row * 0.9));
  };

  function size() {
    needsSize = false;
    const r = canvas.getBoundingClientRect();
    const width = Math.ceil(r.width / STEP), height = Math.ceil(r.height / STEP);
    if (width === W && height === H) return false;
    canvas.width = W = width; canvas.height = H = height;
    return true;
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    const phase = (t * 0.00035) % 1, left = W * 0.42, span = W * 0.58 - 4, top = H * 0.12, bottom = H * 0.86;
    for (let k = ROWS; k >= 0; k--) {
      const row = k - phase, depth = row / ROWS; // 0 front .. 1 back
      const id = Math.floor(t * 0.00035) * 1 + k;
      const y0 = bottom - (bottom - top) * Math.pow(depth, 0.85), scale = 1 - depth * 0.45;
      const w = span * (0.45 + 0.55 * (1 - depth * 0.6)), x0 = left + (span - w) / 2;
      const peak = (H * 0.5) * scale;
      const fade = 1 - depth * 0.7;
      let prev = null;
      for (let x = 0; x < w; x++) {
        const u = x / w, a = amp(id, u), y = Math.round(y0 - a * peak * 0.8);
        // occlude what is behind this ridge
        ctx.fillStyle = '#060a12'; ctx.fillRect(x0 + x, y, 1, Math.ceil(H - y));
        if (x % 2 === 0 || (prev !== null && Math.abs(y - prev) > 1)) {
          const tail = u > 0.66 && u < 0.9 && a > 0.2;
          ctx.fillStyle = tail ? `rgb(246 178 76 / ${fade})` : `rgb(233 237 245 / ${fade * 0.85})`;
          const lo = prev === null ? y : Math.min(y, prev), hi = prev === null ? y : Math.max(y, prev);
          for (let yy = lo; yy <= hi; yy += 2) ctx.fillRect(Math.round(x0 + x), yy, 1, 1);
        }
        prev = y;
      }
    }
  }

  const ro = new ResizeObserver(() => {
    if (!still) needsSize = true;
    else if (size()) draw(time);
  });
  ro.observe(canvas);
  if (still && size()) draw(time);
  const stop = still ? null : animateVisible(canvas, (dt) => {
    if (needsSize) size();
    draw(time += dt);
  });
  return () => { stop?.(); ro.disconnect(); canvas.remove(); };
}

export default function mount({ doc, reducedMotion, isStatic }) {
  const undo = [];
  const scene = doc.querySelector('canvas.scene');
  if (scene) undo.push(fireworks(scene, { reducedMotion, isStatic }));
  const band = doc.querySelector('.band');
  if (band) undo.push(ridgeline(band, { reducedMotion, isStatic }));
  return () => undo.forEach((u) => u());
}
