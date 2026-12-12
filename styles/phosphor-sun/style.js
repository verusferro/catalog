// Phosphor Sun: a pendulum sun-bulb hero scene lit onto the real hero boxes, plus a pointer-carried lamp over every page.
// Follows template/CONTRACT.md §4.

const PALETTES = {
  base: {
    bg: '#0d0712',
    crtBody: '#150a1c',
    crtEdge: '#6442a5',
    crtScreen: '#241236',
    crtScan: '#9664ff',
    glowInner: '#ffffce',
    glowMid: '#ffde29',
    glowOuter: '#ff921e',
    glowDeep: '#b34f1a',
    mote1: '#ffde29',
    mote2: '#9664ff',
  },
  'violet-crt': {
    bg: '#07050c',
    crtBody: '#100a1c',
    crtEdge: '#6442a5',
    crtScreen: '#1f1238',
    crtScan: '#9664ff',
    glowInner: '#f2ecff',
    glowMid: '#b996ff',
    glowOuter: '#9664ff',
    glowDeep: '#6442a5',
    mote1: '#b996ff',
    mote2: '#ffde29',
  },
  'phosphor-cyan': {
    bg: '#060c10',
    crtBody: '#0b161e',
    crtEdge: '#196f71',
    crtScreen: '#102933',
    crtScan: '#35cdd2',
    glowInner: '#e8f9fa',
    glowMid: '#6ef2f6',
    glowOuter: '#35cdd2',
    glowDeep: '#196f71',
    mote1: '#35cdd2',
    mote2: '#ffd26a',
  },
  'firefly-moss': {
    bg: '#060e09',
    crtBody: '#0c1a12',
    crtEdge: '#0a8a49',
    crtScreen: '#112c1b',
    crtScan: '#3fd564',
    glowInner: '#e8faee',
    glowMid: '#7ef29a',
    glowOuter: '#3fd564',
    glowDeep: '#0a8a49',
    mote1: '#3fd564',
    mote2: '#ffd26a',
  },
  'neon-crimson': {
    bg: '#0f060c',
    crtBody: '#1a0a15',
    crtEdge: '#a31852',
    crtScreen: '#300f23',
    crtScan: '#ff5c9c',
    glowInner: '#ffedf5',
    glowMid: '#ff85b5',
    glowOuter: '#d5216a',
    glowDeep: '#6a103e',
    mote1: '#ff5c9c',
    mote2: '#ff921e',
  },
};

// 4x4 Bayer matrix for stepped pixel dithering
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export default function mount({ doc, reducedMotion, isStatic, afterReveal }) {
  const root = doc.documentElement;
  const cleanups = [];
  let disposed = false;

  // --- The lamp: the sun hangs on the pointer and lights the windows (CSS overlay reads --ps-lx/--ps-ly).
  // Fine pointers only; touch and static thumbnails never get it.
  const fine = typeof matchMedia === 'function' && matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine && !isStatic) {
    let tx = 0;
    let ty = 0;
    let lx = 0;
    let ly = 0;
    let raf = 0;
    let seen = false;
    const hero = doc.querySelector('[data-section="hero"]');
    const apply = () => {
      root.style.setProperty('--ps-lx', `${Math.round(lx)}px`);
      root.style.setProperty('--ps-ly', `${Math.round(ly)}px`);
    };
    const step = () => {
      raf = 0;
      lx += (tx - lx) * 0.2;
      ly += (ty - ly) * 0.2;
      apply();
      if (Math.abs(tx - lx) + Math.abs(ty - ly) > 0.8) raf = requestAnimationFrame(step);
    };
    const onLamp = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      // the hero has its own bulb: the lamp only lights the rest of the page
      const hb = hero?.getBoundingClientRect();
      if (hb && tx >= hb.left && tx <= hb.right && ty >= hb.top && ty <= hb.bottom) {
        delete root.dataset.psLamp;
        seen = false;
        return;
      }
      if (!seen) {
        seen = true;
        lx = tx;
        ly = ty;
        root.dataset.psLamp = '';
      }
      if (reducedMotion) {
        lx = tx;
        ly = ty;
        apply();
      } else if (!raf) raf = requestAnimationFrame(step);
    };
    const onLeave = () => { delete root.dataset.psLamp; seen = false; };
    doc.addEventListener('pointermove', onLamp, { passive: true });
    doc.documentElement.addEventListener('pointerleave', onLeave);
    cleanups.push(() => {
      doc.removeEventListener('pointermove', onLamp);
      doc.documentElement.removeEventListener('pointerleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
      delete root.dataset.psLamp;
      root.style.removeProperty('--ps-lx');
      root.style.removeProperty('--ps-ly');
    });
  }

  // --- Hero scene (index only)
  const canvas = doc.querySelector('canvas.scene');
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return () => cleanups.forEach((fn) => fn());

  const pal = PALETTES[root.dataset.palette || 'base'] || PALETTES.base;
  const PIXEL = 4;
  let vw = 320;
  let vh = 180;
  let rafId = 0;
  let visible = true;
  let pointer = null; // virtual-pixel pointer position inside the hero, else null
  let layout = { ax: 160, len: 60, r: 11, crt: [], title: 0 };

  const rng = seeded(20161208);
  const motes = Array.from({ length: 42 }, (_, i) => ({
    x: rng(),
    y: rng(),
    speed: 0.012 + rng() * 0.022,
    amp: 0.008 + rng() * 0.018,
    phase: rng() * Math.PI * 2,
    size: i % 5 === 0 ? 2 : 1,
    alt: i % 3 === 0,
  }));

  // Pendulum state: angle from the cord anchor
  let theta = 0.06;
  let omega = 0;

  // Place the bulb and the CRT stack from the real hero boxes so nothing sits on copy.
  function measure() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(160, Math.round(rect.width || 1280));
    const h = Math.max(100, Math.round(rect.height || 640));
    vw = Math.max(80, Math.round(w / PIXEL));
    vh = Math.max(60, Math.round(h / PIXEL));
    if (canvas.width !== vw || canvas.height !== vh) {
      canvas.width = vw;
      canvas.height = vh;
    }
    ctx.imageSmoothingEnabled = false;

    const v = (el) => {
      const b = el?.getBoundingClientRect();
      return b ? { x: (b.left - rect.left) / PIXEL, y: (b.top - rect.top) / PIXEL, w: b.width / PIXEL, h: b.height / PIXEL } : null;
    };
    const title = v(doc.querySelector('.hero-title'));
    const season = v(doc.querySelector('.hero-season'));
    const narrow = w < 720;
    const titleTop = title ? title.y : vh * 0.4;
    let r = Math.max(6, Math.min(14, Math.round(Math.min(vw, vh) * 0.085)));
    let ax;
    let len;
    if (narrow) {
      // phone: hang from the top-right, above the title, small and still
      r = Math.max(5, Math.min(7, Math.floor((titleTop - 14) / 2.4)));
      ax = Math.round(vw * 0.82);
      len = Math.max(2, Math.floor(titleTop - r * 2 - 10));
    } else {
      ax = Math.round(season ? season.x - 34 : vw * 0.58);
      len = Math.round(Math.min(vh * 0.5, Math.max(30, (season ? season.y : vh * 0.55) * 0.6)));
    }
    // CRT stack sits on top of the season card (desktop only), clipped by the card if too tall
    const crt = [];
    if (!narrow && season) {
      const floor = season.y - 3;
      const room = floor - 8;
      const defs = [
        [season.w * 0.62, 0.78, 0.04],
        [season.w * 0.5, 0.62, 0.54],
        [season.w * 0.44, 0.5, 0.14],
      ];
      let y = floor;
      for (const [w2, ratio, dx] of defs) {
        const cw = Math.round(Math.min(w2, 56));
        const ch = Math.round(cw * ratio);
        if (y - ch < 6 || room < ch) break;
        crt.push({ x: Math.round(season.x + season.w * dx), y: y - ch, w: cw, h: ch });
        y -= ch + 2;
      }
    }
    layout = { ax, len, r, crt, narrow };
  }

  function drawCrt(c, t, lit) {
    const { x, y, w, h } = c;
    ctx.fillStyle = pal.crtBody;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.crtEdge;
    ctx.fillRect(x, y, w, 1);
    ctx.fillRect(x, y + h - 1, w, 1);
    ctx.fillRect(x, y, 1, h);
    ctx.fillRect(x + w - 1, y, 1, h);
    const sx = x + 3;
    const sy = y + 3;
    const sw = w - 6;
    const sh = h - 7;
    ctx.fillStyle = pal.crtScreen;
    ctx.fillRect(sx, sy, sw, sh);
    // the bulb lights the glass: phosphor glow rises as it swings near
    ctx.fillStyle = pal.glowOuter;
    ctx.globalAlpha = 0.03 + 0.3 * lit;
    ctx.fillRect(sx, sy, sw, sh);
    ctx.fillStyle = pal.crtScan;
    ctx.globalAlpha = 0.35;
    for (let row = 0; row < sh; row += 2) ctx.fillRect(sx, sy + row, sw, 1);
    ctx.globalAlpha = 0.5;
    ctx.fillRect(sx, sy + Math.floor((((t * 12 + x) % sh) + sh) % sh), sw, 1);
    ctx.globalAlpha = 1;
    ctx.fillStyle = pal.glowMid;
    ctx.fillRect(x + w - 5, y + h - 3, 2, 1);
  }

  function line(x0, y0, x1, y1, w) {
    // stepped cord with a light sag
    const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0)));
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      ctx.fillRect(Math.round(x0 + (x1 - x0) * u), Math.round(y0 + (y1 - y0) * u), w, 1);
    }
  }

  function drawHalo(cx, cy, r, t) {
    const pulse = 1 + 0.05 * Math.sin(t * 2.2);
    const maxR = Math.round((layout.narrow ? r * 4.2 : Math.max(r * 5, vw * 0.2)) * pulse);
    const step = 2;
    const x0 = Math.max(0, Math.floor((cx - maxR) / step) * step);
    const x1 = Math.min(vw, Math.ceil((cx + maxR) / step) * step);
    const y0 = Math.max(0, Math.floor((cy - maxR) / step) * step);
    const y1 = Math.min(vh, Math.ceil((cy + maxR) / step) * step);
    for (let py = y0; py < y1; py += step) {
      for (let px = x0; px < x1; px += step) {
        const d = Math.hypot(px - cx, (py - cy) * 1.1);
        if (d > maxR) continue;
        const norm = 1 - d / maxR;
        const thresh = (BAYER[(py >> 1) & 3][(px >> 1) & 3] + 0.5) / 16;
        if (norm * 1.25 > thresh) {
          if (norm > 0.7) {
            ctx.fillStyle = pal.glowMid;
            ctx.globalAlpha = 0.22;
          } else if (norm > 0.38) {
            ctx.fillStyle = pal.glowOuter;
            ctx.globalAlpha = 0.28;
          } else {
            ctx.fillStyle = pal.glowDeep;
            ctx.globalAlpha = 0.2;
          }
          ctx.fillRect(px, py, step, step);
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawBulb(cx, cy, r) {
    // brass socket, glass, filament
    ctx.fillStyle = pal.glowDeep;
    ctx.fillRect(cx - 4, cy - r - 6, 8, 6);
    ctx.fillStyle = pal.glowOuter;
    ctx.fillRect(cx - 3, cy - r - 5, 6, 1);
    ctx.fillRect(cx - 3, cy - r - 3, 6, 1);
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        const d = Math.hypot(dx, dy);
        if (d > r) continue;
        ctx.fillStyle = d >= r - 1.3 ? pal.glowOuter : d >= r - 2.6 ? pal.glowMid : pal.glowInner;
        ctx.fillRect(cx + dx, cy + dy, 1, 1);
      }
    }
    ctx.fillStyle = pal.glowOuter;
    ctx.fillRect(cx - 2, cy - r + 2, 1, 5);
    ctx.fillRect(cx + 1, cy - r + 2, 1, 5);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx - 3, cy - 1, 6, 2);
    ctx.fillRect(cx - 2, cy - 2, 4, 1);
    ctx.fillRect(cx - 2, cy + 1, 4, 1);
  }

  let lastT = 0;
  function render(t) {
    const dt = Math.min(0.1, Math.max(0, t - lastT));
    lastT = t;
    const { ax, len, r } = layout;

    // pendulum: pointer pulls the bulb sideways, otherwise it idles
    const reach = len + r + 4;
    const aim = layout.narrow || !pointer ? 0.05 * Math.sin(t * 0.9) : Math.max(-0.95, Math.min(0.95, (pointer.x - ax) / reach));
    if (!isStatic && !reducedMotion) {
      omega += (-26 * (theta - aim) - 3.2 * omega) * dt;
      theta += omega * dt;
    } else theta = 0.05;
    const cx = Math.round(ax + Math.sin(theta) * len);
    const cy = Math.round(Math.cos(theta) * len) + r + 6;

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, vw, vh);
    ctx.fillStyle = pal.crtScan;
    ctx.globalAlpha = 0.05;
    for (let y = 0; y < vh; y += 3) ctx.fillRect(0, y, vw, 1);
    ctx.globalAlpha = 1;

    // the light goes down first, so hardware and motes sit in it
    drawHalo(cx, cy, r, t);

    for (const c of layout.crt) {
      const d = Math.hypot(c.x + c.w / 2 - cx, c.y + c.h / 2 - cy);
      drawCrt(c, t, Math.max(0, 1 - d / (vw * 0.45)));
    }

    // cord from the anchor with a small stepped sag
    ctx.fillStyle = pal.crtEdge;
    line(ax, 0, cx, cy - r - 6, 2);

    drawBulb(cx, cy, r);

    for (const m of motes) {
      const my = (((m.y - t * m.speed) % 1) + 1) % 1;
      const mx = (m.x + Math.sin(t * 1.2 + m.phase) * m.amp + 1) % 1;
      const x = Math.floor(mx * vw);
      const y = Math.floor(my * vh);
      // fireflies drift toward the sun
      const near = Math.max(0, 1 - Math.hypot(x - cx, y - cy) / (vw * 0.3));
      ctx.globalAlpha = Math.min(1, (0.35 + 0.5 * Math.abs(Math.sin(t * 2.4 + m.phase))) * (0.6 + near));
      ctx.fillStyle = m.alt ? pal.mote2 : pal.mote1;
      ctx.fillRect(x, y, m.size, m.size);
    }
    ctx.globalAlpha = 1;
  }
  measure();
  render(0);
  if (isStatic || reducedMotion) return () => cleanups.forEach((fn) => fn());

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => {
    if (!disposed) {
      measure();
      render(lastT);
    }
  }) : null;
  ro?.observe(canvas);
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting);
  }) : null;
  io?.observe(canvas);

  const onMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const inside = e.clientY >= rect.top && e.clientY <= rect.bottom && e.clientX >= rect.left && e.clientX <= rect.right;
    pointer = inside && e.pointerType !== 'touch' ? { x: (e.clientX - rect.left) / PIXEL, y: (e.clientY - rect.top) / PIXEL } : null;
  };
  doc.addEventListener('pointermove', onMove, { passive: true });

  let start = 0;
  let lastDraw = 0;
  function tick(now) {
    if (disposed) return;
    rafId = requestAnimationFrame(tick);
    if (!visible || doc.hidden) return;
    if (now - lastDraw < 50) return; // ~20 fps retro cadence, sub-stepped physics
    lastDraw = now;
    if (!start) start = now;
    render((now - start) * 0.001);
  }
  const startLoop = () => {
    if (!disposed) rafId = requestAnimationFrame(tick);
  };
  if (afterReveal && typeof afterReveal.then === 'function') afterReveal.then(startLoop);
  else startLoop();

  return () => {
    disposed = true;
    if (rafId) cancelAnimationFrame(rafId);
    ro?.disconnect();
    io?.disconnect();
    doc.removeEventListener('pointermove', onMove);
    cleanups.forEach((fn) => fn());
  };
}
