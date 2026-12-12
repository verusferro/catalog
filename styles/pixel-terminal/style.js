// Pixel Terminal: the pixelate filter for photos, a terminal status line (key hints and a measured fps counter) and the active palette's scene (assets/scenes/<palette>.js,
// navy when no palette is set). Also exports what the scenes build on (mulberry, PX, runScene, tiny).
const CELL = 5; // css px per photo pixel (matches --pt-cell in style.css)

export const PX = (n = 4) => (innerWidth < 500 ? Math.max(2, n - 1) : n); // css px per scene pixel
export const mulberry = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// Leave no frame queued while the canvas is offscreen or the document is hidden.
export function animateVisible(canvas, frame) {
  const doc = canvas.ownerDocument;
  let onscreen = false, raf = 0, last = 0;
  const tick = (now) => {
    raf = 0;
    if (!onscreen || doc.hidden) return;
    const dt = last ? Math.min(64, now - last) : 16;
    last = now;
    frame(dt);
    raf = requestAnimationFrame(tick);
  };
  const sync = () => {
    if (!onscreen || doc.hidden) {
      cancelAnimationFrame(raf);
      raf = last = 0;
    } else if (!raf) {
      raf = requestAnimationFrame(tick);
    }
  };
  const observer = new IntersectionObserver(([entry]) => {
    onscreen = entry.isIntersecting;
    sync();
  });
  observer.observe(canvas);
  doc.addEventListener('visibilitychange', sync);
  return () => {
    observer.disconnect();
    doc.removeEventListener('visibilitychange', sync);
    cancelAnimationFrame(raf);
  };
}

// Low-res canvas loop. setup(W, H, ctx) runs when the backing size changes; frame(t, dt, ctx, W, H, ptr) draws.
// Static or reduced motion: prepare a still, optionally after `warm` steps. Animated scenes pause offscreen or hidden.
// ptr (hero pointer in canvas pixels): { x, y, vx, vy, down, over, moved }, clear `moved` after reading.
export function runScene(canvas, { px = 4, isStatic, reducedMotion, ctxType = '2d', warm = 0, setup, frame }) {
  const ctx = canvas.getContext(ctxType);
  const hero = canvas.parentElement;
  const still = isStatic || reducedMotion;
  const ptr = { x: 0, y: 0, vx: 0, vy: 0, down: false, over: false, moved: false };
  let W = 0, H = 0, t = 0, needsSize = true;

  function size() {
    needsSize = false;
    const r = canvas.getBoundingClientRect(), p = PX(px);
    const width = Math.max(40, Math.ceil(r.width / p)), height = Math.max(30, Math.ceil(r.height / p));
    if (width === W && height === H) return;
    canvas.width = W = width; canvas.height = H = height;
    setup?.(W, H, ctx);
    if (still) { t = 0; for (let i = 0; i < warm; i++) frame(t += 16, 16, ctx, W, H, ptr); frame(t += 16, 16, ctx, W, H, ptr); }
  }
  const draw = (dt) => {
    if (needsSize) size();
    t += dt;
    frame(t, dt, ctx, W, H, ptr);
    ptr.vx = ptr.vy = 0;
  };
  const at = (e) => {
    const r = canvas.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W, y = ((e.clientY - r.top) / r.height) * H;
    if (ptr.over) { ptr.vx += x - ptr.x; ptr.vy += y - ptr.y; }
    ptr.x = x; ptr.y = y; ptr.moved = true;
  };
  const on = {
    pointermove: (e) => { ptr.over = true; at(e); },
    pointerdown: (e) => { ptr.over = true; ptr.down = true; at(e); },
    pointerup: () => { ptr.down = false; },
    pointercancel: () => { ptr.down = false; },
    pointerleave: () => { ptr.over = false; ptr.down = false; },
  };
  const ro = new ResizeObserver(() => { if (still) size(); else needsSize = true; });
  ro.observe(canvas);
  if (still) {
    size();
    return () => ro.disconnect();
  }
  for (const k in on) hero.addEventListener(k, on[k]);
  const stop = animateVisible(canvas, draw);
  return () => { stop(); ro.disconnect(); for (const k in on) hero.removeEventListener(k, on[k]); };
}

// 3x5 pixel glyphs (rows as 3-bit numbers) for the few words a scene writes into its own canvas.
const GLYPHS = { p: [7,5,7,4,4], a: [2,5,7,5,5], i: [7,2,2,2,7], n: [6,5,5,5,5], t: [7,2,2,2,2], g: [7,4,5,5,7], l: [4,4,4,4,7], o: [2,5,5,5,2], b: [4,6,5,5,6], e: [7,4,7,4,7], c: [7,4,4,4,7], k: [5,5,6,5,5], h: [5,5,7,5,5], r: [6,5,6,5,5], 0: [7,5,5,5,7], 1: [2,6,2,2,7], 2: [7,1,7,4,7], 3: [7,1,7,1,7], 4: [5,5,7,1,1], 5: [7,4,7,1,7], 6: [7,4,7,5,7], 7: [7,1,1,1,1], 8: [7,5,7,5,7], 9: [7,5,7,1,7], '+': [0,2,7,2,0] };
export function tiny(ctx, text, x, y, color, s = 1) {
  ctx.fillStyle = color;
  for (const ch of text) {
    const g = GLYPHS[ch];
    if (g) g.forEach((row, r) => { for (let c = 0; c < 3; c++) if (row & (4 >> c)) ctx.fillRect(x + c * s, y + r * s, s, s); });
    x += 4 * s;
  }
}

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

// Terminal status line: key hints on the left (they drive the page's real links and fields), the fps readout on the right.
function statusLine(doc, still) {
  const bar = doc.createElement('div');
  bar.className = 'pt-status';
  bar.setAttribute('role', 'note');
  const hints = doc.createElement('span');
  hints.className = 'pt-keys';
  hints.setAttribute('aria-label', 'Keyboard shortcuts');
  const fps = doc.createElement('span');
  fps.className = 'pt-fps';
  fps.setAttribute('aria-hidden', 'true');
  fps.textContent = '60 fps';
  const links = [...doc.querySelectorAll('[data-component="page-switch"] a')];
  const keys = new Map();
  const hint = (key, label) => {
    const k = doc.createElement('kbd');
    k.textContent = key;
    keys.set(key, k);
    hints.append(k, doc.createTextNode(label + ' '));
  };
  links.forEach((a, i) => hint(String(i + 1), a.textContent.trim().toLowerCase()));
  hint('/', 'search'); hint('j', 'down'); hint('k', 'up'); hint('g', 'top');
  bar.append(hints, fps);
  doc.body.append(bar);

  let flashing = 0;
  const flash = (key) => {
    const k = keys.get(key);
    if (!k) return;
    k.classList.add('on');
    clearTimeout(flashing);
    flashing = setTimeout(() => k.classList.remove('on'), 160);
  };
  const win = doc.defaultView;
  const onKey = (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    const t = e.target;
    if (t.closest?.('input, textarea, select, [contenteditable], [role="dialog"], dialog[open]')) return;
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const smooth = still ? 'auto' : 'smooth', step = Math.round(win.innerHeight * 0.3);
    if (key >= '1' && key <= '9' && links[key - 1]) links[key - 1].click();
    else if (key === '/') { const q = doc.querySelector('input[type="search"]'); if (!q) return; q.focus(); }
    else if (key === 'j') win.scrollBy({ top: step, behavior: smooth });
    else if (key === 'k') win.scrollBy({ top: -step, behavior: smooth });
    else if (key === 'g') win.scrollTo({ top: e.shiftKey ? doc.documentElement.scrollHeight : 0, behavior: smooth });
    else return;
    e.preventDefault();
    flash(e.shiftKey && key === 'g' ? 'g' : key);
  };
  doc.addEventListener('keydown', onKey);

  let raf = 0;
  if (!still) {
    let n = 0, t0 = performance.now();
    const tick = (t) => {
      n++;
      if (t - t0 >= 500) { fps.textContent = `${Math.min(60, Math.round((n * 1000) / (t - t0)))} fps`; n = 0; t0 = t; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
  return () => { doc.removeEventListener('keydown', onKey); clearTimeout(flashing); cancelAnimationFrame(raf); bar.remove(); };
}

export default function mount({ doc, reducedMotion, isStatic }) {
  const undo = [pixelFilter(doc), statusLine(doc, isStatic || reducedMotion)];
  let gone = false;
  // a variant (e.g. pane) draws its own scene
  if (!doc.getElementById('skin-variant')) import(`./assets/scenes/${doc.documentElement.dataset.palette ?? 'navy'}.js`).then((m) => {
    if (gone) return;
    const stop = m.default({ doc, reducedMotion, isStatic });
    if (stop) undo.push(stop);
  }).catch((err) => console.error('pixel-terminal scene failed', err));
  return () => { gone = true; undo.forEach((u) => u()); };
}
