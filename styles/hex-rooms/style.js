// Each room shares one rail. The product supplies the actual links and current page.
export const presentations = {
  'page-switch'(slots) {
    const rail = document.createElement('ul');
    rail.className = 'hx-rail';
    for (const slot of slots) {
      const item = document.createElement('li');
      item.append(slot);
      rail.append(item);
    }
    return rail;
  },
};

// Shared chrome behaviour: the yellow sprite pointer. It trails the real position, squashes on press and swells over controls.
// Fine pointers only; the native cursor is hidden while it runs (see @category interaction).
const LINKS = 'a, button, summary, label, [role="tab"], [role="menuitem"], [role="menuitemradio"], input, select, textarea, [tabindex]';

export default function mount({ root, doc, reducedMotion, isStatic }) {
  if (isStatic || !matchMedia('(pointer: fine)').matches) return () => {};
  const el = doc.createElement('div');
  el.className = 'hx-cursor';
  el.setAttribute('aria-hidden', 'true');
  el.hidden = true;
  doc.body.append(el);
  let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
  const tick = () => {
    raf = 0;
    x += (tx - x) * 0.35;
    y += (ty - y) * 0.35;
    // Position outside the sprite's hover rotation and press scale.
    el.style.translate = `${x}px ${y}px`;
    if (Math.abs(tx - x) + Math.abs(ty - y) > 0.3) raf = requestAnimationFrame(tick);
  };
  const move = (e) => {
    if (e.pointerType === 'touch') return;
    tx = e.clientX; ty = e.clientY;
    if (el.hidden) { x = tx; y = ty; el.hidden = false; root.classList.add('hx-sprite'); }
    el.classList.toggle('is-link', !!e.target.closest?.(LINKS));
    if (reducedMotion) { x = tx; y = ty; tick(); }
    else if (!raf) raf = requestAnimationFrame(tick);
  };
  const down = () => el.classList.add('is-down');
  const up = () => el.classList.remove('is-down');
  const leave = () => { el.hidden = true; root.classList.remove('hx-sprite'); };
  doc.addEventListener('pointermove', move, { passive: true });
  doc.addEventListener('pointerdown', down);
  doc.addEventListener('pointerup', up);
  doc.documentElement.addEventListener('pointerleave', leave);
  return () => {
    cancelAnimationFrame(raf);
    doc.removeEventListener('pointermove', move);
    doc.removeEventListener('pointerdown', down);
    doc.removeEventListener('pointerup', up);
    doc.documentElement.removeEventListener('pointerleave', leave);
    root.classList.remove('hx-sprite');
    el.remove();
  };
}
