// Mint Grid: the source's intro stage, drawn into canvas.scene (index hero only).
// A white 120px grid draws itself in over black and drifts diagonally; a beam of flat grey blocks
// twists like a screw, and its white back-face outline splits into jagged shards as the twist grows.
// Geometry is original (a beam of boxes); the look follows the source's renderer: grid shader,
// inverted-hull outline, screw-twist vertex shader. [inference: beam shape, twist period, shard noise]
const TWIST_MAX = 1.35; // radians per world unit at full twist
const BLOCKS = [[-3.9, 1.35, 0.8, 0.62], [-2.4, 1.5, 1.0, 0.7], [-0.7, 1.9, 0.86, 0.66], [0.95, 1.4, 1.1, 0.74], [2.55, 1.7, 0.9, 0.6], [4.1, 1.2, 0.74, 0.56]]; // x, length, height, depth

const GRID_FRAG = `
uniform vec2 uRes; uniform float uCell; uniform float uTime; uniform float uIntro; uniform float uLine;
varying vec2 vUv;
float ease(float t) { return 1.0 - pow(1.0 - t, 3.0); }
float draw(float start, float span, float along) {
  float p = ease(clamp((uIntro - start) / span, 0.0, 1.0));
  return step(along, p);
}
void main() {
  vec2 off = mod(vec2(1.0, -1.0) * uTime * 15.0, uCell);
  vec2 pos = (vUv * uRes + off) / uCell;
  vec2 d = min(fract(pos), 1.0 - fract(pos)) * uCell;
  vec2 e = 1.0 - smoothstep(vec2(uLine * 0.5), vec2(uLine * 0.5 + uLine), d);
  float rows = uRes.y / uCell, cols = uRes.x / uCell;
  float rh = floor(rows - pos.y + 0.5), cv = floor(pos.x + 0.5);
  float h = draw(0.3 + 0.6 * clamp(rh / rows, 0.0, 1.0) * 0.5, 0.4, vUv.x);
  float v = draw(0.0 + 0.6 * clamp(cv / cols, 0.0, 1.0) * 0.5, 0.4, 1.0 - vUv.y);
  float c = max(e.y * h, e.x * v) * pow(vUv.y, 0.7);
  gl_FragColor = vec4(vec3(1.0), c * 0.32);
}`;

const TWIST_GLSL = `
uniform float uTwist;
vec3 screw(vec3 p, float x) { float a = x * uTwist; float c = cos(a), s = sin(a); return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); }
float hash3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }`;

const FILL_VERT = `${TWIST_GLSL}
varying vec3 vN;
void main() {
  vec3 p = screw(position, position.x);
  vN = normalize(normalMatrix * screw(normal, position.x));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;
// two flat tones, like the source's cel fill
const FILL_FRAG = `varying vec3 vN;
void main() {
  float l = dot(normalize(vN), normalize(vec3(-0.35, 0.8, 0.5)));
  float g = l > 0.35 ? 0.69 : (l > -0.25 ? 0.6 : 0.5);
  gl_FragColor = vec4(vec3(g), 1.0);
}`;
const HULL_VERT = `${TWIST_GLSL}
uniform float uThick; uniform float uJag;
void main() {
  vec3 n = screw(normal, position.x);
  vec3 p = screw(position, position.x);
  // each face copy gets its own random push, so the shell cracks into spikes once the beam is twisted
  float k = uThick + uJag * (hash3(position * 7.0 + floor(normal * 3.0)) - 0.2);
  p += n * k;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;
const HULL_FRAG = `void main() { gl_FragColor = vec4(1.0); }`;

function buildScene(THREE, canvas, { reducedMotion, isStatic }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'low-power' });
  renderer.setClearColor(0x000000, 1);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 60);
  camera.position.set(0, 0, 14);

  // ---- grid: one full-screen triangle-pair in clip space
  const gridMat = new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false,
    uniforms: { uRes: { value: new THREE.Vector2(1, 1) }, uCell: { value: 120 }, uTime: { value: 0 }, uIntro: { value: 0 }, uLine: { value: 2 } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 1.0, 1.0); }',
    fragmentShader: GRID_FRAG,
  });
  const grid = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), gridMat);
  grid.frustumCulled = false;
  grid.renderOrder = -1;
  scene.add(grid);

  // ---- beam: flat fill + outline shell sharing one twist uniform
  const twist = { value: 0 }, thick = { value: 0.035 }, jag = { value: 0 };
  const fillMat = new THREE.ShaderMaterial({ uniforms: { uTwist: twist }, vertexShader: FILL_VERT, fragmentShader: FILL_FRAG });
  const hullMat = new THREE.ShaderMaterial({ uniforms: { uTwist: twist, uThick: thick, uJag: { value: 0 } }, vertexShader: HULL_VERT, fragmentShader: HULL_FRAG, side: THREE.BackSide });
  // the shards: the same shell as a wireframe with a random push per vertex, so it reads as jagged white lines
  const wireMat = new THREE.ShaderMaterial({ uniforms: { uTwist: twist, uThick: thick, uJag: jag }, vertexShader: HULL_VERT, fragmentShader: HULL_FRAG, wireframe: true, side: THREE.DoubleSide });
  const beam = new THREE.Group();
  const geos = [];
  for (const [x, len, h, d] of BLOCKS) {
    const g = new THREE.BoxGeometry(len, h, d, Math.round(len * 6), 3, 3);
    g.translate(x, 0, 0);
    geos.push(g);
    beam.add(new THREE.Mesh(g, fillMat), new THREE.Mesh(g, hullMat), new THREE.Mesh(g, wireMat));
  }
  scene.add(beam);

  // two thin white rings round the beam that turn about their vertical axis, like the source's logo ring
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  const rings = new THREE.Group();
  const ringGeos = [new THREE.RingGeometry(4.55, 4.6, 72), new THREE.RingGeometry(3.95, 3.99, 72)];
  for (const g of ringGeos) rings.add(new THREE.Mesh(g, ringMat));
  rings.rotation.z = -0.28;
  scene.add(rings);

  const pr = Math.min(window.devicePixelRatio || 1, 1.5);
  const size = () => {
    const w = Math.max(1, canvas.clientWidth), h = Math.max(1, canvas.clientHeight);
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    gridMat.uniforms.uRes.value.set(w * pr, h * pr);
    gridMat.uniforms.uCell.value = 120 * pr * Math.min(1, Math.max(0.7, Math.min(w / 768, h / 600)));
    gridMat.uniforms.uLine.value = 2 * pr;
    // beam: fit the width on phones, sit right of the copy on wide screens
    const s = Math.min(1, (w / h) * 0.62);
    beam.scale.setScalar(s * 0.92);
    if (w / h > 1.15) beam.position.set(2.4 * s, 0.9, 0);
    else {
      // phones: centre it in the open band between the pinned bar and the title, never under the bar
      const top = canvas.getBoundingClientRect().top;
      const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 0;
      const title = document.querySelector('.hero-title')?.getBoundingClientRect().top ?? top + h * 0.3;
      const mid = (Math.max(nav, top) + title) / 2 - top; // px from the canvas top
      beam.position.set(0, (0.5 - mid / h) * 2 * 14 * Math.tan(Math.PI / 12), 0);
    }
    rings.position.copy(beam.position);
    rings.scale.setScalar(s * 0.66);
  };
  size();

  const frame = (t) => {
    const k = Math.sin(t * 0.42 - 1.2) * 0.5 + 0.5; // 0 straight .. 1 fully wound
    twist.value = -TWIST_MAX * k * k;
    jag.value = 1.0 * k * k;
    thick.value = 0.03 + 0.05 * k;
    beam.rotation.set(t * 0.11, 0, -0.33 + Math.sin(t * 0.2) * 0.06);
    rings.rotation.y = t * 0.7;
    gridMat.uniforms.uTime.value = t;
    gridMat.uniforms.uIntro.value = Math.min(1, t / 3.2);
    renderer.render(scene, camera);
  };

  let raf = 0, visible = true, acc = 0, last = 0;
  const calm = isStatic || reducedMotion;
  const loop = (now) => {
    raf = 0;
    if (!visible || document.hidden) return;
    if (!last) last = now;
    acc += (now - last) / 1000;
    last = now;
    frame(acc);
    raf = requestAnimationFrame(loop);
  };
  const start = () => { if (!raf && !calm) { last = 0; raf = requestAnimationFrame(loop); } };

  if (calm) { gridMat.uniforms.uIntro.value = 1; acc = 4.2; frame(acc); }
  else start();

  const ro = new ResizeObserver(() => { size(); if (calm) frame(acc); });
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
  io.observe(canvas);
  const onVis = () => { if (!document.hidden) start(); };
  document.addEventListener('visibilitychange', onVis);

  const dispose = () => {
    geos.forEach((g) => g.dispose());
    ringGeos.forEach((g) => g.dispose());
    ringMat.dispose();
    fillMat.dispose();
    hullMat.dispose();
    wireMat.dispose();
    gridMat.dispose();
    grid.geometry.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
  return (afterReveal) => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    document.removeEventListener('visibilitychange', onVis);
    if (afterReveal) afterReveal.then(dispose); // keep the outgoing canvas backing alive through the wipe
    else dispose();
  };
}

export default function mount({ reducedMotion, isStatic, doc, afterReveal }) {
  const canvas = doc.querySelector('canvas.scene');
  if (!canvas) return () => {};
  let dead = false;
  let stop = () => {};
  const start = () => {
    if (dead) return;
    import('../assets/three.min.js').then((THREE) => {
      if (!dead) stop = buildScene(THREE, canvas, { reducedMotion, isStatic });
    }).catch(() => {});
  };
  // Shader compilation and the first draws compete with the reveal's frames.
  if (afterReveal) afterReveal.then(start);
  else start();
  return (afterReveal) => { dead = true; stop(afterReveal); };
}
