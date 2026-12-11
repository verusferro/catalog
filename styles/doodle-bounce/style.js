// Doodle Bounce: things pop in as they scroll into view, siblings staggered by 60 ms,
// and a fresh page load opens with the sand curtain. CSS does the motion; this only marks elements.
const TARGETS = '.section-title, .card, .stat, .chart, .feature-media, .quotes blockquote, .table-wrap, .swatch, .type-family, .motion-tokens div, .settings-group, .phone, .hero-art';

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
    doc.removeEventListener('click', burst);
    doc.querySelectorAll('.db-burst').forEach((b) => b.remove());
    clearTimeout(timer);
    endCurtain();
    root.classList.remove('db-motion');
    for (const el of marked) { el.classList.remove('db-in'); el.style.removeProperty('--db-i'); }
  };
}
