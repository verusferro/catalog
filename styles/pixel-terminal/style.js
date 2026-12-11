// Pixel Terminal: the pixelate filter for photos, a measured fps counter, a low-res fireworks harbor in the hero
// and a braille-dot ridgeline in the band. Everything is decoration on existing elements and is removed on teardown.
const CELL = 5; // css px per photo pixel (matches --pt-cell in style.css)
const PX = () => (innerWidth < 500 ? 3 : 4); // css px per scene pixel

const mulberry = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

function pixelFilter(doc) {
  const levels = '0 0.14 0.29 0.43 0.57 0.71 0.86 1';
  const holder = doc.createElement('div');
  holder.setAttribute('aria-hidden', 'true');
  holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  const c = Math.floor(CELL / 2);
  holder.innerHTML = `<svg width="0" height="0"><filter id="pt-pixel" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
<feFlood x="${c}" y="${c}" width="1" height="1"/><feComposite width="${CELL}" height="${CELL}"/><feTile result="t"/>
<feComposite in="SourceGraphic" in2="t" operator="in"/><feMorphology operator="dilate" radius="${c}"/>
<feColorMatrix type="saturate" values="1.25"/>
<feComponentTransfer><feFuncR type="discrete" tableValues="${levels}"/><feFuncG type="discrete" tableValues="${levels}"/><feFuncB type="discrete" tableValues="${levels}"/></feComponentTransfer>
</filter></svg>`;
  doc.body.append(holder);
  return () => holder.remove();
}

function fpsCounter(doc, isStatic) {
  const el = doc.createElement('div');
  el.setAttribute('aria-hidden', 'true');
  el.textContent = '60 fps';
  el.style.cssText = 'position:fixed;right:12px;bottom:10px;z-index:40;padding:1px 6px;pointer-events:none;color:#8f9ab0;background:rgb(5 8 15 / .78);font:13px "Departure Mono",monospace';
  doc.body.append(el);
  let raf = 0;
  if (!isStatic) {
    let n = 0, t0 = performance.now();
    const tick = (t) => {
      n++;
      if (t - t0 >= 500) { el.textContent = `${Math.min(60, Math.round((n * 1000) / (t - t0)))} fps`; n = 0; t0 = t; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
  return () => { cancelAnimationFrame(raf); el.remove(); };
}

// ---------------------------------------------------------------- fireworks over a pixel harbor
function fireworks(canvas, { reducedMotion, isStatic }) {
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, bg, rand = mulberry(7), parts = [], rockets = [], raf = 0, last = 0, acc = 0, nextLaunch = 0, ro;
  const SKY = ['#070f2b', '#0a1840', '#0e2252', '#132a62', '#1a3474'];

  function build() {
    const r = canvas.getBoundingClientRect();
    W = Math.max(40, Math.ceil(r.width / PX())); H = Math.max(30, Math.ceil(r.height / PX()));
    canvas.width = W; canvas.height = H;
    const g = (bg = document.createElement('canvas')).getContext('2d');
    bg.width = W; bg.height = H;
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

  const loop = (t) => {
    if (!last) last = t;
    acc += Math.min(100, t - last); last = t;
    while (acc >= 1000 / 40) { step(); acc -= 1000 / 40; }
    draw(t);
    raf = requestAnimationFrame(loop);
  };

  build();
  nextLaunch = 4;
  if (isStatic || reducedMotion) {
    rand = mulberry(3); for (let i = 0; i < 150; i++) step(); draw(0);
  } else {
    raf = requestAnimationFrame(loop);
  }
  ro = new ResizeObserver(() => { build(); parts = []; rockets = []; if (isStatic || reducedMotion) { rand = mulberry(3); nextLaunch = 4; for (let i = 0; i < 150; i++) step(); draw(0); } });
  ro.observe(canvas);
  return () => { cancelAnimationFrame(raf); ro.disconnect(); };
}

// ---------------------------------------------------------------- braille-dot ridgeline behind the band
function ridgeline(band, { reducedMotion, isStatic }) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;z-index:-1;width:100%;height:100%;image-rendering:pixelated;pointer-events:none;opacity:.9';
  band.append(canvas);
  const ctx = canvas.getContext('2d');
  const ROWS = 24, STEP = 3;
  let W = 0, H = 0, raf = 0, ro;
  const noise = (row, x) => { const r = mulberry(row * 9973 + Math.floor(x * 40)); return r(); };
  const hump = (x, c, w) => Math.exp(-((x - c) ** 2) / (2 * w * w));
  const amp = (row, x) => {
    const n = noise(row, x), n2 = noise(row + 31, x * 0.5);
    return (hump(x, 0.38, 0.1) * (0.8 + n * 0.45) + hump(x, 0.78, 0.035) * (0.55 + n2 * 0.7) * 0.8 + n * 0.05) * (0.55 + 0.45 * Math.sin(row * 0.9));
  };

  function size() { const r = canvas.getBoundingClientRect(); W = Math.ceil(r.width / STEP); H = Math.ceil(r.height / STEP); canvas.width = W; canvas.height = H; }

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

  const loop = (t) => { draw(t); raf = requestAnimationFrame(loop); };
  size();
  if (isStatic || reducedMotion) draw(2000); else raf = requestAnimationFrame(loop);
  ro = new ResizeObserver(() => { size(); if (isStatic || reducedMotion) draw(2000); });
  ro.observe(canvas);
  return () => { cancelAnimationFrame(raf); ro.disconnect(); canvas.remove(); };
}

export default function mount({ doc, reducedMotion, isStatic }) {
  const undo = [pixelFilter(doc), fpsCounter(doc, isStatic)];
  const scene = doc.querySelector('canvas.scene');
  if (scene) undo.push(fireworks(scene, { reducedMotion, isStatic }));
  const band = doc.querySelector('.band');
  if (band) undo.push(ridgeline(band, { reducedMotion, isStatic }));
  return () => undo.forEach((u) => u());
}
