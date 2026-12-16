// The live MIT-licensed WebGPU renderer from omp.sh. CSS owns the matching still posters as fallback.
let factory;
// navigator.gpu can exist with no adapter (blocklisted GPU, headless); the renderer would then throw from inside wasm.
const loadRenderer = () => factory ??= navigator.gpu.requestAdapter().then((adapter) => {
  if (!adapter) throw new Error('no WebGPU adapter');
  return import('./assets/planet/poster.js');
}).then(async (module) => {
  await module.default();
  return module.create_stencil;
});
if (typeof navigator !== 'undefined' && navigator.gpu) void loadRenderer().catch(() => {});

export default function mount({ root, doc, reducedMotion, isStatic, afterReveal }) {
  if (reducedMotion || isStatic || !navigator.gpu) return;

  const targets = new Map();
  const visible = new Set();
  const hero = doc.querySelector('canvas.scene');
  // Watch the canvas, not the hero: where scroll-driven animation is supported the canvas stays fixed behind the page
  if (hero) targets.set(hero, { canvas: hero, hue: root.dataset.palette === 'omp' ? 41 : 329 });
  else if (doc.body.dataset.page !== 'index') {
    // App and specimen have no scene canvas: draw the same horizon as a dim fixed backdrop of our own.
    const canvas = doc.createElement('canvas');
    canvas.className = 'ph-backdrop';
    canvas.setAttribute('aria-hidden', 'true');
    doc.body.append(canvas);
    targets.set(canvas, { canvas, hue: root.dataset.palette === 'omp' ? 41 : 329, own: true });
  }
  const band = doc.querySelector('.band');
  if (band) {
    const canvas = doc.createElement('canvas');
    canvas.className = 'ph-planet';
    canvas.setAttribute('aria-hidden', 'true');
    band.append(canvas);
    targets.set(band, { canvas, hue: 41, own: true });
  }
  if (!targets.size) return;

  let frame = 0;
  let disposed = false;
  function schedule() {
    if (frame || disposed || doc.hidden) return;
    for (const scene of visible) {
      if (scene.renderer) { frame = requestAnimationFrame(draw); break; }
    }
  }
  function release(scene, after) {
    const renderer = scene.renderer;
    scene.renderer = null;
    scene.canvas.classList.remove('ph-live');
    if (!renderer) return;
    if (after) void after.then(() => renderer.free());
    else renderer.free();
  }
  function draw(now) {
    frame = 0;
    for (const scene of visible) {
      if (!scene.renderer) continue;
      try {
        if (scene.dirty) {
          const { clientWidth: width, clientHeight: height } = scene.canvas;
          const w = Math.max(320, width);
          const h = Math.max(240, height);
          const scale = Math.max(0.55, Math.min(Math.max(1, devicePixelRatio), Math.sqrt(2_200_000 / (w * h))));
          scene.renderer.resize(Math.round(w * scale), Math.round(h * scale));
          scene.dirty = false;
        }
        if (scene.last != null) scene.time += now - scene.last;
        scene.last = now;
        scene.renderer.render(scene.time);
        if (!scene.presented) scene.presented = scene.canvas.classList.toggle('ph-live', true);
      } catch (error) {
        release(scene);
        console.warn('Pixel Horizon render stopped; showing the still poster.', error);
      }
    }
    schedule();
  }
  async function boot(scene) {
    scene.started = true;
    try {
      const create = await loadRenderer();
      if (disposed) return;
      scene.renderer = await create(scene.canvas, scene.hue);
      if (disposed) { release(scene); return; }
      scene.dirty = true;
      scene.time = 0;
      // Render and present frame 0 immediately so the real WebGPU planet is visible right away.
      const { clientWidth: width, clientHeight: height } = scene.canvas;
      const w = Math.max(320, width);
      const h = Math.max(240, height);
      const scale = Math.max(0.55, Math.min(Math.max(1, devicePixelRatio), Math.sqrt(2_200_000 / (w * h))));
      scene.renderer.resize(Math.round(w * scale), Math.round(h * scale));
      scene.dirty = false;
      scene.renderer.render(0);
      scene.presented = scene.canvas.classList.toggle('ph-live', true);
      if (afterReveal) await afterReveal;
      if (!disposed) schedule();
    } catch (error) {
      if (!disposed) console.warn('Pixel Horizon WebGPU unavailable; showing the still poster.', error);
    }
  }
  function sync() {
    if (!doc.hidden) {
      for (const scene of visible) if (!scene.started) void boot(scene);
      schedule();
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      for (const scene of visible) scene.last = null;
    }
  }
  // A fixed hero canvas stays in view, so it keeps drawing however far the page scrolls.
  const intersection = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const scene = targets.get(entry.target);
      if (entry.isIntersecting) visible.add(scene);
      else { visible.delete(scene); scene.last = null; }
    }
    sync();
  }, { rootMargin: '60% 0px 0px 0px' });
  const resize = new ResizeObserver((entries) => {
    for (const scene of targets.values()) scene.dirty = true;
    schedule();
  });
  for (const [host, scene] of targets) { intersection.observe(host); resize.observe(host); resize.observe(scene.canvas); }
  doc.addEventListener('visibilitychange', sync);
  return (after) => {
    disposed = true;
    cancelAnimationFrame(frame);
    intersection.disconnect();
    resize.disconnect();
    doc.removeEventListener('visibilitychange', sync);
    for (const scene of targets.values()) {
      release(scene, after);
      if (scene.own) scene.canvas.remove();
    }
  };
}
