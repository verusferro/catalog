// Doodle Bounce: things pop in as they scroll into view, siblings staggered by 60 ms,
// and a fresh page load opens with the sand curtain. CSS does the motion; this only marks elements.
const TARGETS = '.section-title, .card, .stat, .chart, .feature-media, .quotes blockquote, .table-wrap, .swatch, .type-family, .motion-tokens div, .settings-group, .phone, .hero-art';

// Toys: a few loose blocks dropped on the hero's loader tiles. Throw them, poke them; they squash on every landing.
// Desktop with a mouse only, and only in the two margins beside the 46rem column, so they never cover product content.
const KINDS = [['ink', 1], ['sun', 1], ['paper', 1], ['pink', -1], ['sand', -1], ['paper', -1]];
const G = 1500, BOUNCE = 0.45;

function mountToys(doc, hero) {
  const layer = doc.createElement('div');
  layer.className = 'db-toys';
  layer.setAttribute('aria-hidden', 'true');
  hero.append(layer);
  const toys = KINDS.map(([k, side], n) => {
    const el = doc.createElement('div');
    el.className = 'db-toy';
    el.dataset.k = k;
    layer.append(el);
    const r = el.offsetWidth / 2;
    return { el, side, r, round: k === 'ink' || k === 'sand' || k === 'pink', x: 0, y: -200 - n * 60, vx: 0, vy: 0, a: 0, q: 0, qv: 0, wake: 500 + n * 220, held: false };
  });
  let W = 0, floor = 0, raf = 0, last = 0, drag = null;

  // each side owns the margin between the page edge and the centre column
  const bounds = (t) => {
    const m = Math.max(0, (W - 736) / 2 - 16);
    return t.side < 0 ? [t.r + 4, m - t.r] : [W - m + t.r, W - t.r - 4];
  };
  const measure = () => {
    W = hero.clientWidth;
    floor = Math.min(hero.clientHeight, 744 + 24) - 10;
    for (const t of toys) { const [lo, hi] = bounds(t); if (!t.x) t.x = lo + Math.random() * (hi - lo); t.x = Math.min(hi, Math.max(lo, t.x)); if (t.y > floor - t.r) t.y = floor - t.r; }
    kick();
  };
  const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };

  const step = (now) => {
    raf = 0;
    const dt = Math.min(0.032, (now - last) / 1000);
    last = now;
    let busy = false;
    for (const t of toys) {
      if (t.wake > 0) { t.wake -= dt * 1000; busy = true; t.el.style.opacity = 0; continue; }
      t.el.style.opacity = '';
      const [lo, hi] = bounds(t);
      if (!t.held) {
        t.vy += G * dt;
        t.x += t.vx * dt; t.y += t.vy * dt;
        if (t.x < lo) { t.x = lo; t.vx = Math.abs(t.vx) * BOUNCE; }
        if (t.x > hi) { t.x = hi; t.vx = -Math.abs(t.vx) * BOUNCE; }
        if (t.y > floor - t.r) {
          const hit = t.vy;
          t.y = floor - t.r;
          t.vy = hit > 160 ? -hit * BOUNCE : 0;
          t.vx *= 0.9;
          if (hit > 160) t.qv += Math.min(hit / 9000, 0.16) * 60; // landing squash
        } else if (t.y < t.r - 400) { t.y = t.r - 400; t.vy = 0; }
        if (t.round) t.a += (t.vx / t.r) * dt;
        else t.a += ((Math.max(-0.4, Math.min(0.4, t.vx / 1500))) - t.a) * Math.min(1, dt * 12);
      }
      // squash spring around rest
      t.qv += (-260 * t.q - 30 * t.qv) * dt;
      t.q += t.qv * dt;
      const alive = t.held || Math.abs(t.vx) + Math.abs(t.vy) > 6 || t.y < floor - t.r - 0.5 || Math.abs(t.q) > 0.002 || Math.abs(t.qv) > 0.02;
      if (!alive) t.vx = t.vy = 0;
      busy ||= alive;
    }
    // blocks on the same side shoulder each other aside
    for (let i = 0; i < toys.length; i++) for (let j = i + 1; j < toys.length; j++) {
      const p = toys[i], q = toys[j];
      if (p.side !== q.side || p.wake > 0 || q.wake > 0) continue;
      const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 0.01, min = p.r + q.r;
      if (d >= min) continue;
      const nx = dx / d, ny = dy / d, push = (min - d) / 2;
      const pm = p.held ? 0 : 1, qm = q.held ? 0 : 1, tot = pm + qm || 1;
      p.x -= nx * push * 2 * pm / tot; p.y -= ny * push * 2 * pm / tot;
      q.x += nx * push * 2 * qm / tot; q.y += ny * push * 2 * qm / tot;
      const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
      if (rel < 0) { const j2 = -rel * 0.7; p.vx -= nx * j2 * pm; p.vy -= ny * j2 * pm; q.vx += nx * j2 * qm; q.vy += ny * j2 * qm; busy = true; }
    }
    for (const t of toys) {
      t.y = Math.min(t.y, floor - t.r);
      t.el.style.transform = `translate(${t.x.toFixed(1)}px, ${(t.y + t.r * t.q).toFixed(1)}px) scale(${(1 + t.q).toFixed(3)}, ${(1 - t.q).toFixed(3)}) rotate(${t.a.toFixed(3)}rad)`;
    }
    if (busy) raf = requestAnimationFrame(step);
  };

  const hold = (e) => {
    const t = toys.find((o) => o.el === e.target);
    if (!t || e.button) return;
    e.preventDefault();
    t.el.setPointerCapture(e.pointerId);
    const b = hero.getBoundingClientRect();
    drag = { t, id: e.pointerId, ox: b.left, oy: b.top, dx: t.x - (e.clientX - b.left), dy: t.y - (e.clientY - b.top), px: e.clientX, py: e.clientY, pt: e.timeStamp, moved: 0 };
    t.held = true; t.vx = t.vy = 0; t.qv += 4; // grabbed: it puffs up
    t.el.classList.add('is-held');
    kick();
  };
  const move = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { t } = drag, dt = Math.max(0.001, (e.timeStamp - drag.pt) / 1000);
    const [lo, hi] = bounds(t);
    const nx = Math.min(hi, Math.max(lo, e.clientX - drag.ox + drag.dx));
    const ny = Math.min(floor - t.r, e.clientY - drag.oy + drag.dy);
    // a smoothed throw velocity
    t.vx = t.vx * 0.5 + ((nx - t.x) / dt) * 0.5;
    t.vy = t.vy * 0.5 + ((ny - t.y) / dt) * 0.5;
    drag.moved += Math.abs(nx - t.x) + Math.abs(ny - t.y);
    t.x = nx; t.y = ny; drag.pt = e.timeStamp;
    kick();
  };
  const drop = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { t } = drag;
    // a still hand leaves no throw; a tap pokes it into the air
    if (e.timeStamp - drag.pt > 80) t.vx = t.vy = 0;
    if (drag.moved < 6) { t.vy = -650; t.vx = (Math.random() - 0.5) * 160; t.qv -= 5; }
    t.vx = Math.max(-1300, Math.min(1300, t.vx)); t.vy = Math.max(-1300, Math.min(1300, t.vy));
    t.held = false;
    t.el.classList.remove('is-held');
    drag = null;
    kick();
  };
  layer.addEventListener('pointerdown', hold);
  layer.addEventListener('pointermove', move);
  layer.addEventListener('pointerup', drop);
  layer.addEventListener('pointercancel', drop);
  const ro = new ResizeObserver(measure);
  ro.observe(hero);
  measure();
  return () => { cancelAnimationFrame(raf); ro.disconnect(); layer.remove(); };
}

export default function mount({ root, doc, reducedMotion, isStatic }) {
  if (isStatic || reducedMotion || !('IntersectionObserver' in window)) return () => {};

  const marked = new Set();
  const io = new IntersectionObserver((entries) => {
    // stagger only the elements that arrive together, in document order
    let i = 0;
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      e.target.style.setProperty('--db-i', Math.min(i++, 8));
      e.target.classList.add('db-in');
    }
  }, { rootMargin: '0px 0px -8% 0px' });

  for (const el of doc.querySelectorAll(TARGETS)) { marked.add(el); io.observe(el); }
  root.classList.add('db-motion');

  // toys only where there is a margin for them and a mouse to throw them with
  const hero = doc.querySelector('[data-section="hero"]');
  const mq = matchMedia('(min-width: 75rem) and (pointer: fine)');
  let stopToys;
  const sync = () => {
    if (mq.matches && hero && !stopToys) stopToys = mountToys(doc, hero);
    else if (!mq.matches && stopToys) { stopToys(); stopToys = null; }
  };
  mq.addEventListener('change', sync);
  sync();

  // click bursts: pink hearts-and-dots on a liked heart, ink and marigold on the black pill
  const burst = (e) => {
    const t = e.target.closest?.('.icon-btn[aria-pressed], .btn-primary');
    if (!t || t.disabled || (t.matches('.icon-btn') && t.getAttribute('aria-pressed') !== 'true')) return;
    const r = t.getBoundingClientRect();
    const b = doc.createElement('div');
    b.className = 'db-burst';
    b.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;--c:${t.matches('.icon-btn') ? 'var(--db-pink)' : 'var(--c-accent-2)'}`;
    const n = 9;
    for (let k = 0; k < n; k++) {
      const i = doc.createElement('i');
      i.style.cssText = `--k:${k};--a:${Math.round((k / n) * 360 + (k % 2 ? 12 : -8))}deg;--r:${(k % 2 ? 30 : 44) + r.width / 4}px${k % 3 ? '' : ';--c:var(--c-fg)'}`;
      b.append(i);
    }
    doc.body.append(b);
    setTimeout(() => b.remove(), 1000);
  };
  doc.addEventListener('click', burst);

  // curtain only on a fresh page load, not on every style swap in the catalog
  const fresh = performance.now() < 8000; // fonts can hold the first mount for a few seconds
  let timer;
  const endCurtain = () => root.classList.remove('db-curtain');
  if (fresh) {
    root.classList.add('db-curtain');
    timer = setTimeout(endCurtain, 1200);
  }

  return () => {
    io.disconnect();
    mq.removeEventListener('change', sync);
    stopToys?.();
    doc.removeEventListener('click', burst);
    doc.querySelectorAll('.db-burst').forEach((b) => b.remove());
    clearTimeout(timer);
    endCurtain();
    root.classList.remove('db-motion');
    for (const el of marked) { el.classList.remove('db-in'); el.style.removeProperty('--db-i'); }
  };
}
