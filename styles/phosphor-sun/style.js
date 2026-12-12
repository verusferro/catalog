// Phosphor Sun — procedural pixel-art hero scene (suspended phosphor bulb, CRT silhouettes, drifting firefly motes)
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
  const canvas = doc.querySelector('canvas.scene');
  if (!canvas) return () => {};

  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const palKey = doc.documentElement.dataset.palette || 'base';
  const pal = PALETTES[palKey] || PALETTES.base;

  // Low-res virtual pixel grid (crisp 3px-4px pixels)
  const PIXEL = 4;
  let vw = 320;
  let vh = 180;
  let disposed = false;
  let rafId = 0;
  let visible = true;
  let pointerX = 0;
  let pointerY = 0;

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

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(160, Math.round(rect.width || 1280));
    const h = Math.max(100, Math.round(rect.height || 640));
    vw = Math.max(120, Math.round(w / PIXEL));
    vh = Math.max(80, Math.round(h / PIXEL));
    if (canvas.width !== vw || canvas.height !== vh) {
      canvas.width = vw;
      canvas.height = vh;
    }
    ctx.imageSmoothingEnabled = false;
  }

  function drawCrt(x, y, w, h, t) {
    // CRT outer housing
    ctx.fillStyle = pal.crtBody;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.crtEdge;
    ctx.fillRect(x, y, w, 1);
    ctx.fillRect(x, y + h - 1, w, 1);
    ctx.fillRect(x, y, 1, h);
    ctx.fillRect(x + w - 1, y, 1, h);

    // Inner scanlined screen
    const pad = 4;
    const sx = x + pad;
    const sy = y + pad;
    const sw = Math.max(4, w - pad * 2);
    const sh = Math.max(4, h - pad * 2 - 2);
    ctx.fillStyle = pal.crtScreen;
    ctx.fillRect(sx, sy, sw, sh);

    ctx.fillStyle = pal.crtScan;
    ctx.globalAlpha = 0.28;
    for (let row = 0; row < sh; row += 2) {
      ctx.fillRect(sx, sy + row, sw, 1);
    }
    // Moving scan bar
    const scanY = Math.floor(((t * 14 + x) % sh + sh) % sh);
    ctx.globalAlpha = 0.45;
    ctx.fillRect(sx, sy + scanY, sw, 1);
    ctx.globalAlpha = 1;

    // Power LED
    ctx.fillStyle = pal.glowMid;
    ctx.fillRect(x + w - 6, y + h - 3, 2, 1);
  }

  function drawBulb(cx, cy, r, t) {
    const pulse = 1 + 0.06 * Math.sin(t * 2.2);
    const maxR = Math.round(r * 3.8 * pulse);

    // Dithered concentric phosphor halo
    const step = 2;
    const x0 = Math.max(0, Math.floor((cx - maxR) / step) * step);
    const x1 = Math.min(vw, Math.ceil((cx + maxR) / step) * step);
    const y0 = Math.max(0, Math.floor((cy - maxR) / step) * step);
    const y1 = Math.min(vh, Math.ceil((cy + maxR) / step) * step);

    for (let py = y0; py < y1; py += step) {
      const dy = py - cy;
      for (let px = x0; px < x1; px += step) {
        const dx = px - cx;
        const d = Math.hypot(dx, dy);
        if (d > maxR) continue;
        const norm = 1 - d / maxR;
        const thresh = (BAYER[(py >> 1) & 3][(px >> 1) & 3] + 0.5) / 16;
        if (norm * 1.15 > thresh) {
          if (norm > 0.72) ctx.fillStyle = pal.glowMid;
          else if (norm > 0.45) ctx.fillStyle = pal.glowOuter;
          else ctx.fillStyle = pal.glowDeep;
          ctx.globalAlpha = norm > 0.72 ? 0.45 : norm > 0.45 ? 0.34 : 0.24;
          ctx.fillRect(px, py, step, step);
        }
      }
    }
    ctx.globalAlpha = 1;

    // Cord from top edge
    ctx.fillStyle = pal.crtEdge;
    ctx.fillRect(cx - 1, 0, 2, Math.max(0, cy - r - 5));

    // Brass screw socket
    ctx.fillStyle = pal.glowDeep;
    ctx.fillRect(cx - 4, cy - r - 6, 8, 6);
    ctx.fillStyle = pal.glowOuter;
    ctx.fillRect(cx - 3, cy - r - 5, 6, 1);
    ctx.fillRect(cx - 3, cy - r - 3, 6, 1);

    // Pixel circle glass bulb
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        const d = Math.hypot(dx, dy);
        if (d <= r) {
          if (d >= r - 1.3) ctx.fillStyle = pal.glowOuter;
          else if (d >= r - 2.6) ctx.fillStyle = pal.glowMid;
          else ctx.fillStyle = pal.glowInner;
          ctx.fillRect(cx + dx, cy + dy, 1, 1);
        }
      }
    }

    // Glowing filament loop inside bulb
    ctx.fillStyle = pal.glowOuter;
    ctx.fillRect(cx - 2, cy - r + 2, 1, 5);
    ctx.fillRect(cx + 1, cy - r + 2, 1, 5);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx - 3, cy - 1, 6, 2);
    ctx.fillRect(cx - 2, cy - 2, 4, 1);
    ctx.fillRect(cx - 2, cy + 1, 4, 1);
  }

  function render(t) {
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, vw, vh);

    // Subtle background CRT scanlines
    ctx.fillStyle = pal.crtScan;
    ctx.globalAlpha = 0.05;
    for (let y = 0; y < vh; y += 3) {
      ctx.fillRect(0, y, vw, 1);
    }
    ctx.globalAlpha = 1;

    // Stacked World Machine CRT silhouettes on right edge
    const baseRight = Math.round(vw * 0.72);
    const pxOff = Math.round(pointerX * 3);
    const pyOff = Math.round(pointerY * 2);

    // Cables between monitors
    ctx.fillStyle = pal.crtEdge;
    ctx.globalAlpha = 0.5;
    ctx.fillRect(baseRight + 18 + pxOff, Math.round(vh * 0.12), 2, Math.round(vh * 0.85));
    ctx.fillRect(baseRight + 46 + pxOff, Math.round(vh * 0.25), 2, Math.round(vh * 0.75));
    ctx.globalAlpha = 1;

    drawCrt(baseRight + 8 + pxOff, Math.round(vh * 0.08) + pyOff, 46, 34, t);
    drawCrt(baseRight + 32 + pxOff, Math.round(vh * 0.44) + pyOff, 54, 38, t + 1.4);
    drawCrt(baseRight - 4 + pxOff, Math.round(vh * 0.66) + pyOff, 38, 28, t + 2.7);

    // Suspended glowing phosphor sun bulb
    const bulbX = Math.round(vw * 0.64) + Math.round(pointerX * 5);
    const bulbY = Math.round(vh * 0.36) + Math.round(Math.sin(t * 1.4) * 2) + Math.round(pointerY * 3);
    const bulbR = Math.max(9, Math.min(15, Math.round(Math.min(vw, vh) * 0.085)));
    drawBulb(bulbX, bulbY, bulbR, t);

    // Rising firefly / phosphor motes
    for (const m of motes) {
      const my = ((m.y - t * m.speed) % 1 + 1) % 1;
      const mx = (m.x + Math.sin(t * 1.2 + m.phase) * m.amp + 1) % 1;
      const x = Math.floor(mx * vw);
      const y = Math.floor(my * vh);
      const twinkle = 0.45 + 0.55 * Math.abs(Math.sin(t * 2.4 + m.phase));
      ctx.globalAlpha = twinkle * 0.85;
      ctx.fillStyle = m.alt ? pal.mote2 : pal.mote1;
      ctx.fillRect(x, y, m.size, m.size);
    }
    ctx.globalAlpha = 1;
  }

  resize();
  // Paint frame 0 immediately so initial render and wipe transitions are never blank
  render(0);

  if (isStatic || reducedMotion) {
    return () => {};
  }

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => {
    if (!disposed) {
      resize();
      render(performance.now() * 0.001);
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
    pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };
  doc.addEventListener('pointermove', onMove, { passive: true });

  let start = 0;
  let lastDraw = 0;
  function tick(now) {
    if (disposed) return;
    rafId = requestAnimationFrame(tick);
    if (!visible || doc.hidden) return;
    // Stepped ~15 fps retro animation cadence
    if (now - lastDraw < 66) return;
    lastDraw = now;
    if (!start) start = now;
    render((now - start) * 0.001);
  }

  const startLoop = () => {
    if (!disposed) rafId = requestAnimationFrame(tick);
  };
  if (afterReveal && typeof afterReveal.then === 'function') {
    afterReveal.then(startLoop);
  } else {
    startLoop();
  }

  return () => {
    disposed = true;
    if (rafId) cancelAnimationFrame(rafId);
    ro?.disconnect();
    io?.disconnect();
    doc.removeEventListener('pointermove', onMove);
  };
}
