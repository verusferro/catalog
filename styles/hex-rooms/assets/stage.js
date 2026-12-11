// Scene runner shared by the room variants. Draws 2D into the hero's canvas.scene when the page has one (index),
// else into a fixed canvas behind the page. draw(ctx, { w, h, t, hero, px, py }) works in CSS pixels; px/py = pointer 0..1.
export function stage({ doc, reducedMotion, isStatic }, draw) {
  const hero = doc.querySelector('canvas.scene');
  const canvas = hero ?? doc.createElement('canvas');
  if (!hero) { canvas.className = 'hx-stage'; canvas.setAttribute('aria-hidden', 'true'); doc.body.prepend(canvas); }
  const ctx = canvas.getContext('2d');
  const s = { w: 1, h: 1, t: 0, hero: !!hero, px: 0.5, py: 0.5 };
  let pr = 1, raf = 0, last = 0, visible = true;
  const calm = isStatic || reducedMotion;
  const size = () => {
    pr = Math.min(window.devicePixelRatio || 1, 1.5);
    s.w = Math.max(1, canvas.clientWidth); s.h = Math.max(1, canvas.clientHeight);
    canvas.width = Math.round(s.w * pr); canvas.height = Math.round(s.h * pr);
  };
  const frame = () => { ctx.setTransform(pr, 0, 0, pr, 0, 0); ctx.clearRect(0, 0, s.w, s.h); draw(ctx, s); };
  const loop = (now) => {
    raf = 0;
    if (!visible || document.hidden) return;
    s.t += last ? Math.min(0.1, (now - last) / 1000) : 0;
    last = now;
    frame();
    raf = requestAnimationFrame(loop);
  };
  const start = () => { if (!raf && !calm) { last = 0; raf = requestAnimationFrame(loop); } };
  size();
  if (calm) { s.t = 4; frame(); } else start();
  const ro = new ResizeObserver(() => { size(); if (calm) frame(); });
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
  io.observe(canvas);
  const onVis = () => { if (!document.hidden) start(); };
  const onMove = (e) => { s.px = e.clientX / innerWidth; s.py = e.clientY / innerHeight; };
  document.addEventListener('visibilitychange', onVis);
  if (!calm) addEventListener('pointermove', onMove, { passive: true });
  return () => {
    cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
    document.removeEventListener('visibilitychange', onVis);
    removeEventListener('pointermove', onMove);
    if (!hero) canvas.remove();
  };
}
