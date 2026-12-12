// Snow Y2K: a pale, fog-lit room of CRTs and hanging cables drawn into canvas.scene (index only),
// plus sparkle bursts on clicks, spring-in reveals on every page and the phone CRT switch-on. CSS carries the rest.
const TARGETS = '.section-title, .card, .stat, .chart, .feature-media, .quotes blockquote, .table-wrap, .swatch, .type-family, .settings-group, .phone, .pricing, .panel';
const CRT = '.btn-lg, .hero-actions .btn, .pricing .btn-block';

export default function mount({ root, doc, reducedMotion, isStatic, afterReveal }) {
  const undo = [];
  const calm = isStatic || reducedMotion;

  // ---- sparkle bursts: four-point stars scatter from a pressed toggle or a primary button
  if (!calm) {
    const burst = (e) => {
      const t = e.target.closest?.('.icon-btn[aria-pressed], .btn-primary, .btn-danger');
      if (!t || t.disabled) return;
      if (t.matches('.icon-btn') && t.getAttribute('aria-pressed') !== 'true') return;
      const r = t.getBoundingClientRect();
      const b = doc.createElement('div');
      b.className = 'y2k-burst';
      b.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px`;
      const n = 8;
      for (let k = 0; k < n; k++) {
        const i = doc.createElement('i');
        const far = (k % 2 ? 34 : 52) + r.width / 5;
        i.style.cssText = `--a:${Math.round((k / n) * 360 + (k % 2 ? 14 : -6))}deg;--r:${far}px;--s:${k % 3 ? 14 : 20}px;--c:${k % 3 === 0 ? '#ffc63d' : k % 3 === 1 ? '#7d9de7' : '#ffffff'}`;
        b.append(i);
      }
      doc.body.append(b);
      setTimeout(() => b.remove(), 900);
    };
    doc.addEventListener('click', burst);
    undo.push(() => { doc.removeEventListener('click', burst); doc.querySelectorAll('.y2k-burst').forEach((b) => b.remove()); });

    // The phone's CRT effect follows native activation, including via keyboard.
    const phone = matchMedia('(max-width: 480px)');
    const crtOn = (e) => {
      if (!phone.matches) return;
      const t = e.target.closest?.(CRT);
      if (t && !t.disabled) t.classList.add('y2k-crt-on');
    };
    const crtOff = (e) => {
      if (e.animationName === 'y2k-band') e.target.classList.remove('y2k-crt-on');
    };
    doc.addEventListener('click', crtOn);
    doc.addEventListener('animationend', crtOff);
    doc.addEventListener('animationcancel', crtOff);
    undo.push(() => {
      doc.removeEventListener('click', crtOn);
      doc.removeEventListener('animationend', crtOff);
      doc.removeEventListener('animationcancel', crtOff);
      doc.querySelectorAll('.y2k-crt-on').forEach((b) => b.classList.remove('y2k-crt-on'));
    });

    // ---- reveal: things spring up as they scroll in, siblings staggered
    if ('IntersectionObserver' in window) {
      const marked = new Set();
      const io = new IntersectionObserver((entries) => {
        let i = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          e.target.style.setProperty('--y2k-i', Math.min(i++, 7));
          e.target.classList.add('y2k-in');
        }
      }, { rootMargin: '0px 0px -6% 0px' });
      for (const el of doc.querySelectorAll(TARGETS)) { marked.add(el); io.observe(el); }
      root.classList.add('y2k-motion');
      undo.push(() => {
        io.disconnect();
        root.classList.remove('y2k-motion');
        for (const el of marked) { el.classList.remove('y2k-in'); el.style.removeProperty('--y2k-i'); }
      });
    }
  }

  // ---- the scene
  const canvas = doc.querySelector('canvas.scene');
  if (canvas) {
    let dead = false;
    let stop = () => {};
    const start = async () => {
      const THREE = await import('./assets/three/three.module.min.js');
      if (!dead) stop = buildScene(THREE, canvas, { reducedMotion, isStatic });
    };
    // Without WebGL the hero falls back to the key art (see .y2k-no-scene in style.css).
    void Promise.resolve(afterReveal).then(start).catch((err) => { if (!dead) root.classList.add('y2k-no-scene'); console.error('snow scene failed', err); });
    undo.push((after) => { dead = true; root.classList.remove('y2k-no-scene'); stop(after); });
  }

  return (after) => { for (const u of undo.reverse()) u(after); };
}

function buildScene(THREE, canvas, { reducedMotion, isStatic }) {
  const still = reducedMotion || isStatic;
  const FOG = 0xf1f4fc;
  const rnd = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; })();

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(FOG, 9, 30);
  const camera = new THREE.PerspectiveCamera(30, 1.6, 0.1, 80);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xbfcdf0, 1.7));
  const sun = new THREE.DirectionalLight(0xffffff, 1.3);
  sun.position.set(-4, 7, 6);
  scene.add(sun);

  const disposables = [];
  const keep = (o) => { disposables.push(o); return o; };

  // ---- canvas textures
  const tex = (c, repeat) => {
    const t = keep(new THREE.CanvasTexture(c));
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 2;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    return t;
  };
  const star = (g, x, y, r, fill) => {
    g.beginPath();
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 - Math.PI / 2; const d = i % 2 ? r * 0.22 : r; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); }
    g.closePath(); g.fillStyle = fill; g.fill();
  };
  const screenTex = (word) => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 192;
    const g = c.getContext('2d');
    g.fillStyle = '#eef3ff'; g.fillRect(0, 0, 256, 192);
    g.strokeStyle = '#a9bdee'; g.lineWidth = 1.5;
    for (let x = 0; x <= 256; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 192); g.stroke(); }
    for (let y = 0; y <= 192; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
    const v = g.createRadialGradient(128, 96, 40, 128, 96, 170);
    v.addColorStop(0, 'rgba(255,255,255,0)'); v.addColorStop(1, 'rgba(90,120,200,0.38)');
    g.fillStyle = v; g.fillRect(0, 0, 256, 192);
    g.save(); g.translate(128, 98); g.rotate(-0.2);
    g.strokeStyle = '#7d9de7'; g.lineWidth = 7; g.beginPath(); g.ellipse(0, 0, 104, 34, 0, 0, Math.PI * 2); g.stroke();
    g.restore();
    const font = (px) => `italic 900 ${px}px "TeX Gyre Adventor", "Century Gothic", system-ui, sans-serif`;
    let px = 42;
    g.font = font(px);
    while (px > 18 && g.measureText(word).width > 210) g.font = font(px -= 2);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineJoin = 'round'; g.lineWidth = 10; g.strokeStyle = '#ffffff'; g.strokeText(word, 128, 98);
    g.lineWidth = 3; g.strokeStyle = '#4a6fe0'; g.strokeText(word, 128, 98);
    g.fillStyle = '#6f93ee'; g.fillText(word, 128, 98);
    star(g, 214, 40, 15, '#ffffff'); star(g, 214, 40, 15, 'rgba(90,120,220,.5)'); star(g, 212, 38, 12, '#ffffff'); star(g, 44, 150, 8, '#ffffff');
    return tex(c);
  };

  // Product media cropped to fill a screen of w x h; the texture fills in when the file arrives.
  const loader = new THREE.TextureLoader();
  const photo = (img, w, h, done) => {
    if (!img) return null;
    const t = keep(loader.load(img.currentSrc || img.src, () => {
      const a = t.image.width / t.image.height, s = w / h;
      if (a > s) { t.repeat.set(s / a, 1); t.offset.set((1 - s / a) / 2, 0); } else { t.repeat.set(1, a / s); t.offset.set(0, (1 - a / s) / 2); }
      done();
    }));
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const redraw = () => { if (!raf) draw(performance.now()); };

  // ---- channels: one per section the visitor can jump to from the nav or the hero. An idle screen
  // carries the section's own title; a selected screen switches on to the section's first image.
  const ids = [...new Set([...document.querySelectorAll('.page-nav-links a[href^="#"], .hero a[href^="#"]')].map((a) => a.hash.slice(1)))];
  const channels = ids.map((id) => document.getElementById(id)).filter((sec) => sec?.matches('[data-section]:not([data-section="hero"])')).map((sec) => ({
    id: sec.id,
    idle: screenTex(sec.querySelector('.section-title')?.textContent.trim().toUpperCase() ?? ''),
    live: photo(sec.querySelector('img'), 0.86, 0.64, redraw),
  }));
  if (!channels.length) channels.push({ id: null, idle: screenTex(''), live: null });

  const scanC = document.createElement('canvas'); scanC.width = 4; scanC.height = 128;
  { const g = scanC.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 128);
    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.55)'); gr.addColorStop(0.62, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 4, 128);
    for (let y = 0; y < 128; y += 4) { g.fillStyle = 'rgba(70,100,190,0.10)'; g.fillRect(0, y, 4, 1); } }
  const scanTex = tex(scanC, true);

  const gridC = document.createElement('canvas'); gridC.width = gridC.height = 128;
  { const g = gridC.getContext('2d'); g.fillStyle = '#f4f7ff'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#a9c0f0'; g.lineWidth = 3; g.strokeRect(0, 0, 128, 128); }
  const gridTex = tex(gridC, true);
  gridTex.repeat.set(30, 30);

  const dotC = document.createElement('canvas'); dotC.width = dotC.height = 64;
  { const g = dotC.getContext('2d'); const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.65, 'rgba(240,245,255,0.95)'); gr.addColorStop(0.9, 'rgba(170,190,230,0.3)'); gr.addColorStop(1, 'rgba(170,190,230,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }
  const dotTex = tex(dotC);

  // ---- materials and parts
  const M = (color) => keep(new THREE.MeshLambertMaterial({ color }));
  const silver = M(0xc9ccd6), silverBack = M(0xaab0c0), dark = M(0x2d3341), darkBack = M(0x1d222d), rackMat = M(0x242b3a), slab = M(0x10141c);
  const boxGeo = keep(new THREE.BoxGeometry(1, 1, 1));
  const box = (mat, w, h, d, x, y, z) => { const m = new THREE.Mesh(boxGeo, mat); m.scale.set(w, h, d); m.position.set(x, y, z); return m; };
  const screenGeo = keep(new THREE.PlaneGeometry(0.86, 0.64));
  const frameGeo = keep(new THREE.PlaneGeometry(0.98, 0.76)), frameMat = M(0x9aa1b6);

  const crts = [];
  const crt = (opts) => {
    const g = new THREE.Group();
    const [body, back] = opts.dark ? [dark, darkBack] : [silver, silverBack];
    g.add(box(body, 1.1, 0.95, 0.28, 0, 0, 0));
    g.add(box(back, 0.8, 0.7, 0.62, 0, 0.02, -0.44));
    g.add(box(back, 0.6, 0.08, 0.5, 0, -0.5, -0.3));
    const fr = new THREE.Mesh(frameGeo, opts.dark ? slab : frameMat); fr.position.set(0, 0.06, 0.141); g.add(fr);
    for (const k of [-1, 0, 1]) g.add(box(opts.dark ? slab : frameMat, 0.05, 0.05, 0.02, 0.3 + k * 0.07, -0.36, 0.145));
    const ch = channels[opts.screen % channels.length];
    const sm = keep(new THREE.MeshBasicMaterial({ map: ch.idle, fog: false }));
    const s = new THREE.Mesh(screenGeo, sm); s.position.set(0, 0.06, 0.142); g.add(s);
    const sc = keep(new THREE.MeshBasicMaterial({ map: scanTex, transparent: true, depthWrite: false, fog: false }));
    const o = new THREE.Mesh(screenGeo, sc); o.position.set(0, 0.06, 0.145); g.add(o);
    g.position.set(opts.x, opts.y, opts.z);
    g.rotation.set(opts.rx || 0, opts.ry || 0, opts.rz || 0);
    g.scale.setScalar(opts.s || 1);
    g.userData = { ch, sm, s, on: 0 };
    crts.push(g);
    return g;
  };

  // ---- desktop pile: scattered CRTs, a flat panel and a server rack
  const pile = new THREE.Group();
  [
    { x: 0.5, y: 0.5, z: 1.0, ry: 0.45, s: 0.95, screen: 0 },
    { x: 1.9, y: 0.52, z: 0.7, ry: -0.3, s: 1.0, screen: 1 },
    { x: 1.3, y: 1.45, z: 0.1, ry: 0.3, rz: 0.04, s: 1.1, screen: 2, dark: true },
    { x: 0.7, y: 2.3, z: -0.4, ry: 0.5, rz: 0.12, s: 1.0, screen: 3 },
    { x: 2.9, y: 1.15, z: 0.4, ry: -0.55, rz: -0.08, s: 1.0, screen: 4 },
    { x: 3.5, y: 0.5, z: 1.3, ry: -0.7, s: 0.8, screen: 5, dark: true },
  ].forEach((o) => pile.add(crt(o)));

  const flat = new THREE.Group();
  flat.add(box(dark, 2.7, 1.75, 0.12, 0, 0, 0));
  const flatMat = keep(new THREE.MeshBasicMaterial({ map: gridTex.clone(), fog: false }));
  const flatScreen = new THREE.Mesh(keep(new THREE.PlaneGeometry(2.4, 1.45)), flatMat);
  flatMat.map.repeat.set(4, 2.4); flatMat.map.needsUpdate = true;
  // the big panel plays the hero key art once it has loaded
  const art = photo(document.querySelector('[data-section="hero"] .hero-art img'), 2.4, 1.45, () => { flatMat.map = art; flatMat.needsUpdate = true; redraw(); });
  flatScreen.position.z = 0.065; flat.add(flatScreen);
  flat.position.set(2.6, 1.0, -1.3); flat.scale.setScalar(0.8); flat.rotation.set(-0.1, 0.25, 0.1);
  pile.add(flat);

  const rack = new THREE.Group();
  rack.add(box(rackMat, 1.5, 4.2, 1.1, 0, 2.1, 0));
  const leds = [];
  for (let i = 0; i < 13; i++) {
    const y = 0.5 + i * 0.28;
    rack.add(box(slab, 1.3, 0.2, 0.03, 0, y, 0.55));
    const lm = keep(new THREE.MeshBasicMaterial({ color: i % 3 ? 0x34e06b : 0xff8a2a, fog: false }));
    lm.userData.hex = lm.color.getHex();
    const led = new THREE.Mesh(boxGeo, lm); led.scale.set(0.05, 0.035, 0.02); led.position.set(-0.5 + (i % 4) * 0.08, y, 0.575);
    rack.add(led); leds.push(lm);
  }
  rack.position.set(4.7, 0, -0.8);
  pile.add(rack);

  // snow lumps along the base
  const lumpGeo = keep(new THREE.IcosahedronGeometry(0.2, 0)), lumpMat = keep(new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }));
  for (let i = 0; i < 16; i++) {
    const m = new THREE.Mesh(lumpGeo, lumpMat);
    m.position.set(-1.2 + rnd() * 5.2, 0.08, 1.2 + rnd() * 1.4); m.scale.set(0.6 + rnd() * 1.1, 0.4 + rnd() * 0.5, 0.6 + rnd());
    m.rotation.y = rnd() * 6; pile.add(m);
  }
  scene.add(pile);

  // ---- phone composition: a tower of CRTs in front of a grid wall
  const tower = new THREE.Group();
  [{ x: 0.1, ry: 0.1 }, { x: -0.25, ry: -0.14 }, { x: 0.2, ry: 0.12, dark: true }].forEach((o, i) =>
    tower.add(crt({ x: o.x, y: 1.05 + i * 2, z: 0, ry: o.ry, s: 1.9, screen: i, dark: o.dark }))); // each set stands on the one below: 1.93 tall, 2 apart
  scene.add(tower);

  const wall = new THREE.Mesh(keep(new THREE.PlaneGeometry(60, 40)), keep(new THREE.MeshBasicMaterial({ map: gridTex, fog: true })));
  wall.position.set(0, 12, -7);
  scene.add(wall);

  const floorMat = keep(new THREE.MeshBasicMaterial({ color: 0xf1f4fc }));
  const floor = new THREE.Mesh(keep(new THREE.PlaneGeometry(80, 80)), floorMat);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  const shC = document.createElement('canvas'); shC.width = shC.height = 64;
  { const g = shC.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(60,80,150,0.38)'); gr.addColorStop(1, 'rgba(60,80,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }
  const shadowMat = keep(new THREE.MeshBasicMaterial({ map: tex(shC), transparent: true, depthWrite: false, fog: false }));
  const shadowGeo = keep(new THREE.PlaneGeometry(1, 1));
  const blob = (parent, x, z, w, d) => { const m = new THREE.Mesh(shadowGeo, shadowMat); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.01, z); m.scale.set(w, d, 1); parent.add(m); };
  blob(pile, 1.6, 0.8, 7, 3.4); blob(pile, 4.7, -0.8, 3.2, 2.6); blob(pile, 2.6, -1.3, 3.2, 1.4); blob(tower, 0, 0, 3.6, 2.6);

  // ---- hanging cables: pivot at the top so the whole line sways
  const cables = new THREE.Group();
  const cableMats = [0x6f8fe0, 0x4a6bc4, 0x8fb0ee, 0x2a3040, 0x5b7fd8].map(M);
  const anchorsDesk = [[2.6, 3.5, 2.5], [3.1, 3, 1.8], [4.4, 3, 1.3], [5.1, 3.4, 4], [3.6, 3.5, 2], [1.2, 3.2, 2.2], [2.2, 3.0, 3.3], [4.9, 3, 2.7]];
  const mkCable = (ax, ay, az, tx, ty, tz, i) => {
    const pts = [];
    const dx = tx - ax, dz = tz - az, dy = ty - ay;
    for (let k = 0; k <= 5; k++) {
      const u = k / 5, bow = Math.sin(u * Math.PI);
      pts.push(new THREE.Vector3(dx * u * u + (rnd() - 0.5) * 0.5 * bow, dy * u, dz * u * u + (rnd() - 0.5) * 0.4 * bow));
    }
    const geo = keep(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.014 + rnd() * 0.018, 4, false));
    const m = new THREE.Mesh(geo, cableMats[i % cableMats.length]);
    m.position.set(ax, ay, az); m.userData.ph = rnd() * 6; return m;
  };
  const cableDesk = new THREE.Group(), cableTower = new THREE.Group();
  // Cables hang behind the hardware (everything sits at z > -1.9) so no run can pass through a CRT or the rack.
  for (let i = 0; i < 16; i++) {
    const a = anchorsDesk[i % anchorsDesk.length];
    cableDesk.add(mkCable(a[0] + (rnd() - 0.5) * 2.5, 11, -2.6 - rnd() * 2, a[0] + (rnd() - 0.5) * 1.2, a[1] * rnd() * 0.9 + 0.2, -2.2 - rnd() * 0.8, i));
  }
  for (let i = 0; i < 12; i++) {
    const side = i % 2 ? 1 : -1;
    cableTower.add(mkCable(side * (1.4 + rnd() * 3), 12, -2.6 - rnd() * 3, side * (1.4 + rnd() * 2.2), 0.2 + rnd() * 2.5, -2.2 - rnd() * 0.8, i));
  }
  cables.add(cableDesk, cableTower);
  scene.add(cables);

  // ---- snow
  const N = 420;
  const pos = new Float32Array(N * 3), seed = new Float32Array(N);
  for (let i = 0; i < N; i++) { pos[i * 3] = (rnd() - 0.3) * 22; pos[i * 3 + 1] = rnd() * 10; pos[i * 3 + 2] = -6 + rnd() * 14; seed[i] = rnd() * 6.28; }
  const snowGeo = keep(new THREE.BufferGeometry());
  snowGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const snow = new THREE.Points(snowGeo, keep(new THREE.PointsMaterial({ map: dotTex, size: 0.2, transparent: true, depthWrite: false, fog: false })));
  snow.frustumCulled = false;
  scene.add(snow);

  // ---- layout per aspect
  let portrait = false, aspect = 1.6, W = 0, H = 0;
  const base = new THREE.Vector3(), look = new THREE.Vector3();
  function layout() {
    portrait = aspect < 0.85;
    pile.visible = !portrait; cableDesk.visible = !portrait;
    tower.visible = portrait; cableTower.visible = portrait; wall.visible = portrait;
    gridTex.repeat.set(30, 30);
    floorMat.map = null; floorMat.color.set(0xf1f4fc); floorMat.needsUpdate = true;
    if (portrait) {
      // Fit the tower (about 6 x 2.1 units, centred at y 3) into the open band between the lede and the buttons.
      // layout offsets, not client rects: the copy pops in with a transform, and a mid-animation rect puts the tower on the text
      const yOf = (el) => { let y = 0; for (let e = el; e; e = e.offsetParent) y += e.offsetTop; return y; };
      const lede = document.querySelector('.hero-lede'), actions = document.querySelector('.hero-actions'), c0 = yOf(canvas);
      const top = lede ? yOf(lede) + lede.offsetHeight - c0 : H * 0.3;
      const bottom = actions ? yOf(actions) - c0 : H * 0.7;
      const ppw = Math.min(Math.max(bottom - top, 200) * 0.9 / 6, (0.8 * W) / 2.1);
      const d = H / (ppw * 2 * Math.tan(Math.PI / 9));
      const y = 3 + ((top + bottom) / 2 - H / 2) / ppw;
      camera.fov = 40; base.set(0, y, d); look.set(0, y, 0);
      floorMat.map = gridTex; floorMat.color.set(0xffffff); floorMat.needsUpdate = true;
      scene.fog.near = d - 3; scene.fog.far = d + 25;
    } else {
      // Look straight ahead with the pile's centre about 75% across, so it stays clear of the copy on the left.
      const k = Math.min(Math.max(1.8 / aspect, 1), 1.7), d = 15 * k;
      const cx = 2.4 - 0.5 * d * Math.tan(Math.PI / 12) * aspect;
      camera.fov = 30; base.set(cx, 2.4, d); look.set(cx, 1.7, 0);
      scene.fog.near = 12 * k; scene.fog.far = 36 * k;
    }
    camera.aspect = aspect; camera.updateProjectionMatrix();
  }
  function resize() {
    const w = Math.max(1, canvas.clientWidth), h = Math.max(1, canvas.clientHeight);
    if (w === W && h === H) return;
    W = w; H = h; aspect = w / h;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h, false);
    layout();
    if (!raf) draw(clock0);
  }

  // ---- channel focus and camera travel. Pointing at or focusing an in-page link lights its CRT and
  // leans the camera in; activating it flies the camera into that screen, then follows the link.
  const byHash = new Map();
  for (const g of crts) if (g.parent === pile && g.userData.ch.id && !byHash.has(g.userData.ch.id)) byHash.set(g.userData.ch.id, g);
  const linkOf = (e) => { const a = e.target.closest?.('a[href^="#"]'); return a && byHash.has(a.hash.slice(1)) ? a : null; };
  let hover = null, lean = null, travel = null, timer = 0;
  const towerCrts = crts.filter((g) => g.parent === tower);
  const apply = (g) => {
    if (g === hover) return false;
    hover = g;
    if (g) lean = g; // the camera eases back from the last screen it leaned toward
    for (const c of crts) {
      const { ch, sm, s } = c.userData;
      sm.map = c === g && ch.live?.image ? ch.live : ch.idle;
      sm.color.setScalar(g && c !== g ? 0.7 : 1);
      s.scale.y = 1;
    }
    if (g) g.userData.on = performance.now();
    return true;
  };
  const setFocus = (g) => { if (apply(g)) redraw(); };
  // Phone: the tower CRT nearest the middle of the viewport is the lit one, as in the source's scroll focus.
  const v = new THREE.Vector3();
  const tuneTower = () => {
    const r = canvas.getBoundingClientRect();
    let best = null, gap = r.height * 0.1 + 60;
    for (const g of towerCrts) {
      g.userData.s.getWorldPosition(v).project(camera);
      const d = Math.abs(r.top + ((1 - v.y) / 2) * r.height - innerHeight / 2);
      if (d < gap) { gap = d; best = g; }
    }
    apply(best);
  };
  // Runs in the capture phase ahead of the template's in-page scrolling, then replays the click to it.
  const TRAVEL = 650;
  let replaying = false;
  const go = (a) => {
    travel = null; setFocus(null);
    replaying = true; a.click(); replaying = false;
  };
  // The CRTs are targets too: pointing at a pile CRT lights it like its link, and clicking or tapping any CRT
  // (the phone tower included) follows its section link.
  const hero = canvas.closest('[data-section="hero"]');
  const pileCrts = crts.filter((g) => g.parent === pile && g.userData.ch.id);
  const tapCrts = crts.filter((g) => g.parent === tower && g.userData.ch.id);
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let tv = null;
  const crtAt = (e) => {
    // the phone tower stands in the copy's open band, so only real text and controls block it
    if (!onscreen || !e.target.closest?.('[data-section="hero"]') || e.target.closest('a, button, input, select, textarea, label, .hero-title, .hero-lede, .hero-note, .hero-season')) return null;
    const list = portrait ? tapCrts : pileCrts;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
    ray.setFromCamera(ndc, camera);
    let o = ray.intersectObjects(list, true)[0]?.object;
    while (o && !list.includes(o)) o = o.parent;
    return o ?? null;
  };
  const linkTo = (g) => document.querySelector(`a[href="#${g.userData.ch.id}"]`);
  const onTv = (e) => {
    if (travel) return;
    const g = portrait ? null : crtAt(e); // the tower lights by scroll position; touch has no hover
    if (g === tv) return;
    if (tv && !g) setFocus(byHash.get(linkOf(e)?.hash.slice(1)) ?? null);
    tv = g;
    hero.style.cursor = g ? 'pointer' : '';
    if (g) setFocus(g);
  };
  const onClick = (e) => {
    if (replaying || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || travel) return;
    const g = linkOf(e) ? null : crtAt(e);
    const a = g ? linkTo(g) : linkOf(e);
    if (!a) return;
    if (portrait && g && !still) { e.preventDefault(); setFocus(g); timer = setTimeout(go, 300, a); return; } // the tapped set switches on, then the page scrolls
    if (still || portrait || !onscreen) { if (g) { e.preventDefault(); go(a); } return; }
    e.preventDefault();
    e.stopImmediatePropagation();
    setFocus(g ?? byHash.get(a.hash.slice(1)));
    travel = { g: hover, t0: performance.now() };
    timer = setTimeout(go, TRAVEL + 100, a);
  };
  const onOver = (e) => { if (!travel && !portrait && !tv) setFocus(byHash.get(linkOf(e)?.hash.slice(1)) ?? null); };
  const onOut = (e) => { if (!travel && !tv && !e.relatedTarget) setFocus(null); };

  // ---- loop
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  const onMove = (e) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1; };
  const eye = new THREE.Vector3(), aim = new THREE.Vector3(), glass = new THREE.Vector3();
  let clock0 = 0, raf = 0, onscreen = true, last = 0, pull = 0;
  function draw(t) {
    const s = t / 1000;
    if (!still) {
      mouse.sx += (mouse.x - mouse.sx) * 0.04; mouse.sy += (mouse.y - mouse.sy) * 0.04;
      cables.children.forEach((grp) => grp.children.forEach((c) => { c.rotation.z = Math.sin(s * 0.5 + c.userData.ph) * 0.012; c.rotation.x = Math.cos(s * 0.4 + c.userData.ph) * 0.008; }));
      const p = snowGeo.attributes.position.array;
      for (let i = 0; i < N; i++) {
        p[i * 3 + 1] -= 0.012 + (seed[i] % 1) * 0.01;
        p[i * 3] += Math.sin(s * 0.6 + seed[i]) * 0.003;
        if (p[i * 3 + 1] < 0) p[i * 3 + 1] = 10;
      }
      snowGeo.attributes.position.needsUpdate = true;
      scanTex.offset.y = -((s * 0.18) % 1);
      leds.forEach((m, i) => m.color.setHex(m.userData.hex).multiplyScalar(Math.sin(s * 3 + i * 1.7) > 0.2 ? 1 : 0.25));
      // switch-on: the picture opens from a bright line
      if (hover) {
        const k = Math.min(1, Math.max(0, t - hover.userData.on) / 280);
        hover.userData.s.scale.y = 0.03 + 0.97 * (1 - (1 - k) ** 3);
        hover.userData.sm.color.setScalar(1 + 0.6 * (1 - k));
      }
    }
    const sway = still ? 0 : 1, follow = portrait ? 0 : sway; // a touch drag must not swing the tower
    camera.position.set(base.x + (mouse.sx * 0.7 * follow + Math.sin(s * 0.17) * 0.18 * sway), base.y - mouse.sy * 0.3 * follow + Math.sin(s * 0.13) * 0.08 * sway, base.z);
    aim.copy(look);
    const want = travel ? Math.min(1, (t - travel.t0) / TRAVEL) : hover && !still && !portrait ? 0.22 : 0;
    pull = travel ? want : pull + (want - pull) * 0.08;
    const g = travel?.g ?? hover ?? lean;
    if (g && pull > 0.001) {
      const k = 0.94 * (travel ? (pull < 0.5 ? 4 * pull ** 3 : 1 - (-2 * pull + 2) ** 3 / 2) : pull);
      g.updateWorldMatrix(true, false);
      g.localToWorld(eye.set(0, 0.06, 1.35));
      g.localToWorld(glass.set(0, 0.06, 0.14));
      camera.position.lerp(eye, k);
      aim.lerp(glass, k);
    }
    camera.lookAt(aim);
    if (portrait && !isStatic) { camera.updateMatrixWorld(); tuneTower(); }
    renderer.render(scene, camera);
  }
  const frame = (t) => { raf = requestAnimationFrame(frame); if (t - last > 20) { last = t; draw(t); } };
  const sync = () => {
    const want = !still && onscreen && !document.hidden;
    if (want && !raf) raf = requestAnimationFrame(frame);
    else if (!want && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  const io = new IntersectionObserver(([e]) => { onscreen = e.isIntersecting; sync(); });
  io.observe(canvas);
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const copy = document.querySelector('.hero-copy');
  if (copy) ro.observe(copy); // web fonts and wrapping move the band the phone tower fits into
  document.addEventListener('visibilitychange', sync);
  if (!still) addEventListener('pointermove', onMove, { passive: true });
  if (!isStatic) {
    document.addEventListener('click', onClick, true);
    addEventListener('pointermove', onTv, { passive: true });
    document.addEventListener('pointerover', onOver);
    document.addEventListener('focusin', onOver);
    document.addEventListener('focusout', onOut);
    addEventListener('scroll', redraw, { passive: true });
  }
  resize();
  draw(0);
  sync();

  return (afterReveal) => {
    if (raf) cancelAnimationFrame(raf); raf = 0;
    clearTimeout(timer);
    io.disconnect(); ro.disconnect();
    document.removeEventListener('visibilitychange', sync);
    removeEventListener('pointermove', onMove);
    removeEventListener('pointermove', onTv);
    hero.style.cursor = '';
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('pointerover', onOver);
    document.removeEventListener('focusin', onOver);
    document.removeEventListener('focusout', onOut);
    removeEventListener('scroll', redraw);
    const dispose = () => {
      scene.traverse((o) => { o.geometry?.dispose?.(); });
      disposables.forEach((d) => d.dispose?.());
      renderer.dispose();
      renderer.forceContextLoss();
    };
    if (afterReveal) void afterReveal.then(dispose);
    else dispose();
  };
}
