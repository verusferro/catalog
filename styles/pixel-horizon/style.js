// The dithered planet, drawn procedurally into canvas.scene (hero) and a canvas inside .band.
// Geometry, palette and dither follow the source's 2D poster fallback (stencil.so/tern); the motion is
// the source's renderer: dust grains swing back and forth along the limb at their own speeds, and the
// rim glow carries a slow brightness wave around the arc. [inference: wave speed, dust phase rate]
const TAU = Math.PI * 2;
const SKY = [56, 189, 248], VIOLET = [192, 132, 252], PLUM = [70, 15, 85], SILVER = [250, 250, 252], BLACK = [9, 9, 11];
const MAX_PIXELS = 22e5, MAX_DUST = 3e4;

const hash = (n) => {
  n >>>= 0;
  n = Math.imul(n ^ (n >>> 16), 2146121005);
  n = Math.imul(n ^ (n >>> 15), 2221713035);
  return (n ^ (n >>> 16)) >>> 0;
};
const rnd = (n) => (hash(n) >>> 8) / 16777216;

// hue-rotate matrix, as CSS hue-rotate()
const palette = (deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  const m = [
    [0.213 + c * 0.787 - s * 0.213, 0.715 - c * 0.715 - s * 0.715, 0.072 - c * 0.072 + s * 0.928],
    [0.213 - c * 0.213 + s * 0.143, 0.715 + c * 0.285 + s * 0.14, 0.072 - c * 0.072 - s * 0.283],
    [0.213 - c * 0.213 - s * 0.787, 0.715 - c * 0.715 + s * 0.715, 0.072 + c * 0.928 + s * 0.072],
  ];
  const rot = (v) => m.map((r) => Math.min(255, Math.max(0, r[0] * v[0] + r[1] * v[1] + r[2] * v[2])));
  return { sky: rot(SKY), violet: rot(VIOLET), plum: rot(PLUM), silver: rot(SILVER), black: rot(BLACK) };
};

// Circle centre, radius and the angular span the canvas covers.
const geometry = (w, h) => {
  const k = Math.min(2, Math.max(0.5, Math.sqrt((w * h) / 2073600)));
  const i = -724 * k + (w - 1920 * k) * 0.4, s = 2000 * k, t = 2500 * k;
  const d = i + Math.sqrt(t * t - s * s), a = w - i;
  const x = t > a ? s - Math.sqrt(t * t - a * a) : Infinity;
  const hh = Math.min(d, w * 0.405), kk = Math.min(x, h * 0.585);
  const C = w - hh, F = kk, P = Math.hypot(C, F), g = P * 0.062;
  const radius = (P * P) / (8 * g) + g * 0.5;
  const cx = (hh + w) * 0.5 - (F / P) * (radius - g), cy = kk * 0.5 + (C / P) * (radius - g);
  let lo = Infinity, hi = -Infinity;
  for (let q = 0; q <= 32; q++) {
    const f = q / 32;
    for (const [px, py] of [[w * f, 0], [w * f, h], [0, h * f], [w, h * f]]) {
      const th = Math.atan2(py - cy, px - cx);
      if (th < lo) lo = th;
      if (th > hi) hi = th;
    }
  }
  return { k, cx, cy, radius, lo: lo - 0.04, hi: hi + 0.04 };
};

// Builds the still planet once (rim, body dither, vignette, star speckle) and returns a frame function.
function planet(canvas, w, h, hue) {
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const pal = palette(hue);
  const { k, cx, cy, radius, lo, hi } = geometry(w, h);
  const waves = (TAU * 2.2) / (hi - lo);
  const dustBand = 500 * k;
  const dustCount = Math.min(MAX_DUST, Math.round(0.1 * 0.25 * (hi - lo) * (radius - dustBand / 2) * dustBand * 0.25));
  const img = ctx.createImageData(w, h);
  const base = new Uint8ClampedArray(img.data.length);
  const vig = (x, y) => {
    const u = Math.hypot(x - w / 2, y - h / 2) / (1600 * k);
    return Math.max(0.2, 1 - u * u * u);
  };

  const fw = Math.ceil(w / 2), fh = Math.ceil(h / 2);
  const col = new Float32Array(fw * fh * 3);
  const lit = new Uint8Array(fw * fh);
  const rimCells = []; // cells whose brightness rides the wave: [cell, wave angle]
  const L = 14 * k, Y = 120 * k, Z = 600 * k, D = 10 * k, V = 30 * k, EDGE = 5 * k;
  for (let j = 0; j < fh; j++) {
    const y = j * 2, dy = y - cy;
    for (let i = 0; i < fw; i++) {
      const x = i * 2, dx = x - cx, p = Math.hypot(dx, dy) - radius;
      if (p < 0) continue;
      let c = null, b = vig(x + 1, y + 1), onRim = false;
      if (p < EDGE) { c = pal.sky; onRim = true; }
      else {
        const A = Math.exp(-p / L), H = Math.exp(-p / Y) * Math.min(1, p / D) * 0.85, W = Math.exp(-p / Z) * Math.min(1, p / V) * 0.7;
        const X = Math.min(1, A + H + W);
        if (X > 0.003) {
          const o = rnd(j * fw + i ^ 539363090);
          if (o < A) { c = pal.sky; onRim = true; }
          else if (o < A + H) c = pal.violet;
          else if (o < X) c = pal.plum;
        }
      }
      if (!c) continue;
      const cell = j * fw + i;
      lit[cell] = 1;
      col[cell * 3] = c[0] * b; col[cell * 3 + 1] = c[1] * b; col[cell * 3 + 2] = c[2] * b;
      if (onRim) rimCells.push(cell, Math.atan2(dy, dx) * waves);
    }
  }
  // wave brightness is applied per frame; the still holds the phase-0 value (1 + .16 sin(a))
  for (let n = 0; n < rimCells.length; n += 2) {
    const cell = rimCells[n], f = 1 + 0.16 * Math.sin(rimCells[n + 1]);
    col[cell * 3] *= f; col[cell * 3 + 1] *= f; col[cell * 3 + 2] *= f;
  }
  for (let y = 0, o = 0, px = 0; y < h; y++) {
    const row = (y >> 1) * fw;
    for (let x = 0; x < w; x++, px++, o += 4) {
      const n = (rnd(px ^ 2654435769) - 0.5) * 24, cell = row + (x >> 1);
      let r, g, b;
      if (lit[cell]) { r = col[cell * 3]; g = col[cell * 3 + 1]; b = col[cell * 3 + 2]; }
      else { const v = vig(x + 0.5, y + 0.5); r = pal.black[0] * v; g = pal.black[1] * v; b = pal.black[2] * v; }
      base[o] = r + n; base[o + 1] = g + n; base[o + 2] = b + n; base[o + 3] = 255;
    }
  }
  // star speckle, 512px tile of black and white grains at 10% opacity
  for (let y = 0, o = 0; y < h; y++) {
    const row = (y & 511) * 512;
    for (let x = 0; x < w; x++, o += 4) {
      const m = rnd(row + (x & 511) ^ 3266489909);
      if (m < 0.045) {
        const t = m < 0.023 ? 0 : 255;
        base[o] += (t - base[o]) * (10 / 255); base[o + 1] += (t - base[o + 1]) * (10 / 255); base[o + 2] += (t - base[o + 2]) * (10 / 255);
      }
    }
  }
  // rim cells in pixel terms: first pixel offset, wave angle, still brightness
  const rim = new Float32Array(rimCells.length / 2 * 2);
  const rimAt = new Uint32Array(rimCells.length / 2);
  for (let n = 0, m = 0; n < rimCells.length; n += 2, m++) {
    const cell = rimCells[n];
    rimAt[m] = ((cell / fw | 0) * 2 * w + (cell % fw) * 2) * 4;
    rim[m * 2] = rimCells[n + 1];
    rim[m * 2 + 1] = 1 + 0.16 * Math.sin(rimCells[n + 1]);
  }

  // dust: grains orbiting on arcs; angle swings by amp/rate around its anchor
  const dust = new Float32Array(dustCount * 6);
  for (let n = 0; n < dustCount; n++) {
    const s = hash(n ^ 2769414579);
    const th = lo + (hi - lo) * rnd(s);
    const span = dustBand * (1 - Math.cbrt(rnd(s ^ 1675113877)));
    const m = Math.max(span, 14 * k);
    const depth = rnd(s ^ 3266489909) * m, rr = radius - depth;
    const rate = 0.004 + rnd(s ^ 668265263) * 0.011, phase = rnd(s ^ 374761393) * TAU;
    const alpha = Math.max(0, Math.min(depth / 3, (m - depth) / (m * 0.25)));
    if (alpha <= 0) continue;
    dust.set([th, rr, rate, phase, alpha, (0.06 * k) / rate], n * 6);
  }
  const out = new Uint8ClampedArray(img.data.buffer);
  const sv = pal.silver;

  return (ms) => {
    const f = ms / (1000 / 60);
    out.set(base);
    for (let m = 0; m < rimAt.length; m++) {
      const o = rimAt[m], ratio = (1 + 0.16 * Math.sin(rim[m * 2] - ms * 0.0006)) / rim[m * 2 + 1];
      for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) {
        const q = o + dy * w * 4 + dx * 4;
        out[q] *= ratio; out[q + 1] *= ratio; out[q + 2] *= ratio;
      }
    }
    for (let n = 0; n < dust.length; n += 6) {
      const a = dust[n + 4];
      if (a === 0) continue;
      const rr = dust[n + 1];
      const ang = dust[n] - dust[n + 5] * Math.cos(dust[n + 3] + dust[n + 2] * f) / Math.max(rr, 1);
      const x = cx + rr * Math.cos(ang), y = cy + rr * Math.sin(ang), v = vig(x, y);
      const x0 = Math.ceil(x - 1.5), y0 = Math.ceil(y - 1.5);
      for (let yy = y0; yy < y0 + 2; yy++) {
        if (yy < 0 || yy >= h) continue;
        for (let xx = x0; xx < x0 + 2; xx++) {
          if (xx < 0 || xx >= w) continue;
          const q = (yy * w + xx) * 4;
          out[q] += (sv[0] * v - out[q]) * a; out[q + 1] += (sv[1] * v - out[q + 1]) * a; out[q + 2] += (sv[2] * v - out[q + 2]) * a;
        }
      }
    }
    ctx.putImageData(img, 0, 0);
  };
}

export default function mount({ doc, reducedMotion, isStatic }) {
  const targets = [];
  const hero = doc.querySelector('canvas.scene');
  if (hero) targets.push({ canvas: hero, hue: doc.documentElement.dataset.palette === 'omp' ? 41 : 329, host: hero.parentElement });
  const band = doc.querySelector('.band');
  if (band) {
    const canvas = doc.createElement('canvas');
    canvas.className = 'ph-planet';
    canvas.setAttribute('aria-hidden', 'true');
    band.append(canvas);
    targets.push({ canvas, hue: 41, host: band, own: true });
  }
  if (!targets.length) return () => {};

  const animate = !reducedMotion && !isStatic;
  let raf = 0, t0 = 0, gone = false;
  const fonts = doc.fonts.ready; // the hero changes height as fonts land, and the limb depends on the aspect
  const live = new Set();
  const draw = (t) => { for (const x of live) x.frame?.(t); };
  let last = 0;
  const tick = (now) => {
    raf = live.size ? requestAnimationFrame(tick) : 0;
    if (now - last < 32) return; // 30 fps is plenty for slow drift
    last = now;
    draw(now - t0);
  };
  const build = (x) => {
    x.dirty = false;
    const r = x.host.getBoundingClientRect();
    // the limb is tuned for 16:9: a wider box gets a 16:9 canvas and a tall one a square, anchored to the bottom edge so the planet keeps its size
    const cw = Math.max(320, r.width), tall = r.height > cw, ch = Math.max(240, tall ? cw : Math.max(r.height, (cw * 9) / 16));
    x.canvas.style.cssText = `position:absolute;inset:auto 0 ${tall ? "22%" : "0"} 0;height:${ch}px`; // tall boxes keep the limb above the stacked cards
    const s = Math.max(0.55, Math.min(Math.max(1, devicePixelRatio || 1), Math.sqrt(MAX_PIXELS / (cw * ch))));
    x.frame = planet(x.canvas, Math.round(cw * s), Math.round(ch * s), x.hue);
    x.frame(performance.now() - t0);
  };
  const ro = new ResizeObserver((entries) => {
    for (const e of entries) {
      const x = targets.find((t) => t.host === e.target);
      x.dirty = true;
      clearTimeout(x.wait);
      if (x.frame && live.has(x)) x.wait = setTimeout(() => { if (x.dirty && live.has(x)) build(x); }, 150);
    }
  });
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const x = targets.find((t) => t.host === e.target);
      if (e.isIntersecting) {
        live.add(x);
        if (!x.frame || x.dirty) fonts.then(() => {
          if (!gone && live.has(x) && (!x.frame || x.dirty)) build(x);
        });
      } else {
        live.delete(x);
      }
    }
    if (animate && live.size && !raf) raf = requestAnimationFrame(tick);
  });
  t0 = performance.now();
  for (const x of targets) {
    x.canvas.style.imageRendering = 'pixelated';
    ro.observe(x.host);
    io.observe(x.host);
  }
  return () => {
    gone = true;
    cancelAnimationFrame(raf);
    for (const x of targets) clearTimeout(x.wait);
    ro.disconnect();
    io.disconnect();
    for (const x of targets) if (x.own) x.canvas.remove();
  };
}
