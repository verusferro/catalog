// Ferro Opal: material studies under a moving light, after gokayfem/glsl-studies (MIT).
// The hero is a full-bleed material field per palette (black opal colour-play cells, hammered
// copper facets, white-opal thin film on porcelain); the pointer is the lamp. UI surfaces get
// a specular glint and a cast-shadow direction from the same lamp. Pre-baked posters in
// assets/mats cover static mode and a missing WebGL2.

const VERT = `#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0., 1.);
}`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uCtr;    // field centre, canvas px (GL origin)
uniform float uRad;   // field unit (half the short side), canvas px
uniform float uTime;
uniform vec2 uLight;  // lamp, field units
uniform int uMode;    // 0 black opal, 1 hammered copper, 2 white opal film
uniform float uAlt;   // 1 = close-up of the same material (closing band)
out vec4 fragColor;

vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i).x, hash2(i + vec2(1, 0)).x, f.x), mix(hash2(i + vec2(0, 1)).x, hash2(i + 1.0).x, f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return s;
}
// nearest and second-nearest feature distance, cell id, and rn = offset from the pixel to its own feature point
vec4 voronoi(vec2 x, out vec2 rn) {
  vec2 n = floor(x), f = fract(x);
  float d1 = 8.0, d2 = 8.0;
  vec2 id = vec2(0.0);
  rn = vec2(0.0);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j));
    vec2 r = g + (0.12 + 0.76 * hash2(n + g)) - f;
    float d = dot(r, r);
    if (d < d1) { d2 = d1; d1 = d; id = n + g; rn = r; }
    else if (d < d2) { d2 = d; }
  }
  return vec4(sqrt(d1), sqrt(d2), id);
}
vec3 spectrum(float t) { return 0.5 + 0.5 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67))); }

// ---------------------------------------------------------------- black opal: colour-play cells
// Each Voronoi cell is a tiny tilted facet; its flash depends on the half vector to the lamp.
vec3 play(vec2 q, float scale, vec2 seed, vec2 p, vec2 Lp, float gain, float zone) {
  vec2 rn; vec4 v = voronoi(q * scale + seed, rn);
  vec2 h = hash2(v.zw);
  vec3 N = normalize(vec3((h - 0.5) * 1.0 + rn * 0.45, 1.0));
  vec3 L = normalize(vec3(Lp - p, 0.9));
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float NH = dot(N, H), NL = max(dot(N, L), 0.0);
  float edge = smoothstep(0.015, 0.10, v.y - v.x);
  float lit = smoothstep(0.30, 0.62, fract(h.x * 13.7 + h.y * 5.3)) * zone;
  float flash = pow(0.5 + 0.5 * cos(h.x * 6.283 + NH * 15.0 + uTime * 0.35 * (h.y - 0.5)), 3.0) * lit;
  vec3 hue = spectrum(0.40 + 0.30 * h.y + 0.45 * zone - (1.0 - NH) * 2.0 + uTime * 0.02);
  float stri = 0.84 + 0.16 * sin(dot(q, vec2(cos(h.x * 6.28), sin(h.x * 6.28))) * scale * 38.0);
  vec3 fire = hue * hue * flash * stri * 2.1 * (0.30 + 1.0 * NL) + hue * 0.03 * (0.4 + 0.6 * NL);
  return (fire * gain + vec3(0.85, 0.95, 1.0) * pow(max(NH, 0.0), 220.0) * (scale > 5.0 ? 1.8 : 0.3)) * edge;
}
vec3 opal(vec2 p, vec2 Lp) {
  float t = uTime;
  vec2 w = vec2(fbm(p * 0.8 + t * 0.03), fbm(p * 0.8 + 5.2 - t * 0.025)) - 0.5;
  vec2 q = p + w * 0.45;
  float pool = exp(-0.55 * dot(p - Lp, p - Lp));
  float body = fbm(p * 1.4 + w * 2.0);
  vec3 col = mix(vec3(0.010, 0.014, 0.030), vec3(0.030, 0.050, 0.085), smoothstep(0.35, 0.75, body)) + vec3(0.02, 0.05, 0.06) * pool;
  // colour-play comes in patches, as in real stone: dark body, bright seams of fire
  float zone = 0.12 + 0.88 * smoothstep(0.40, 0.66, fbm(p * 1.0 + w * 1.6 + vec2(t * 0.015, 0.0)));
  float zone2 = 0.10 + 0.90 * smoothstep(0.42, 0.70, fbm(p * 1.7 + 7.0 - w * 1.2));
  col += play(q, 2.7, vec2(0.0), p, Lp, 0.85, zone) * (0.38 + 1.2 * pool);
  col += play(q - Lp * 0.05, 6.3, vec2(3.1, -1.7), p, Lp, 0.8, zone2) * (0.34 + 1.3 * pool);
  col += play(q + Lp * 0.04, 14.0, vec2(-4.4, 8.3), p, Lp, 0.55, zone) * (0.20 + 1.5 * pool);
  return col;
}

// ---------------------------------------------------------------- hammered copper
// Concave dents: the normal tilts toward each cell's own feature point (rn), so facets are
// smooth bowls with creases between them and never follow the integer lattice.
vec3 copper(vec2 p, vec2 Lp) {
  float t = uTime;
  vec2 q = p * 3.3 + (vec2(fbm(p * 0.9 + 2.0), fbm(p * 0.9 - 4.0)) - 0.5) * 0.35;
  vec2 rn; vec4 v = voronoi(q, rn);
  vec2 h = hash2(v.zw);
  float crease = 1.0 - smoothstep(0.0, 0.16, v.y - v.x);
  vec2 rn2; vec4 v2 = voronoi(q * 2.7 + vec2(5.0, 2.0), rn2);
  vec2 g = vec2(vnoise(p * 160.0), vnoise(p * 160.0 + 9.1)) - 0.5;
  vec3 N = normalize(vec3(rn * 0.95 + (h - 0.5) * 0.30 + rn2 * 0.32 + g * 0.05, 1.0));
  vec3 Pp = vec3(p, 0.0);
  vec3 Lv = vec3(Lp, 0.75) - Pp;
  float dist2 = dot(Lv, Lv);
  vec3 L = normalize(Lv), V = vec3(0.0, 0.0, 1.0), H = normalize(L + V);
  float att = 1.6 / (1.0 + 0.55 * dist2);
  float NL = max(dot(N, L), 0.0), NH = max(dot(N, H), 0.0);
  vec3 R = reflect(-V, N);
  vec3 env = mix(vec3(0.05, 0.05, 0.06), vec3(1.0, 0.58, 0.38), smoothstep(-0.5, 0.9, R.y + 0.35 * R.x + 0.2 * sin(t * 0.3)));
  vec3 cu = mix(vec3(0.62, 0.26, 0.15), vec3(0.95, 0.50, 0.28), h.x) * (0.9 + 0.2 * h.y);
  vec3 col = cu * (0.06 + 0.95 * NL * att) + cu * env * 0.55
           + vec3(1.0, 0.66, 0.42) * (pow(NH, 36.0) * 1.7 + pow(NH, 7.0) * 0.14) * att;
  col *= 1.0 - 0.45 * crease * (1.0 - NL * 0.5);
  col += vec3(1.0, 0.72, 0.5) * crease * pow(NH, 14.0) * 0.22 * att;
  float patina = smoothstep(0.58, 0.78, fbm(p * 2.4 + 3.0 + h * 0.4)) * (0.35 + 0.65 * crease);
  col = mix(col, vec3(0.07, 0.30, 0.25) * (0.3 + 0.5 * NL * att), patina * 0.55);
  return col;
}

// ---------------------------------------------------------------- white opal: thin film on porcelain
vec3 porcelain(vec2 p, vec2 Lp) {
  float t = uTime;
  vec2 rn; vec4 v = voronoi(p * 2.6 + 3.0, rn);
  vec2 h = hash2(v.zw);
  float crack = 1.0 - smoothstep(0.0, 0.03, v.y - v.x);
  vec3 N = normalize(vec3(rn * 0.22 + (h - 0.5) * 0.10, 1.0));
  vec3 L = normalize(vec3(Lp - p, 1.1)), H = normalize(L + vec3(0.0, 0.0, 1.0));
  float NH = max(dot(N, H), 0.0), NL = max(dot(N, L), 0.0);
  vec2 w = vec2(fbm(p * 1.2 + t * 0.05), fbm(p * 1.2 + 4.0 - t * 0.04));
  float d = length(p - Lp);
  float th = fbm(p * 1.5 + w * 1.8 + vec2(0.0, t * 0.04)) + 0.12 * sin(d * 7.0 - t * 1.1) * exp(-0.30 * d * d) + 0.30 * exp(-0.5 * d * d);
  vec3 film = 0.5 + 0.5 * cos(6.28318 * (th * vec3(1.0, 1.17, 1.38) * 2.5 + 0.08 + (N.x + N.y) * 0.5));
  vec3 base = vec3(0.945, 0.955, 0.972) - 0.05 * (1.0 - NL);
  vec3 col = mix(base, film * 0.97 + 0.03, 0.46 + 0.18 * smoothstep(0.3, 0.75, th));
  col = mix(col, vec3(0.40, 0.45, 0.52), crack * 0.22);
  col += vec3(1.0) * pow(NH, 70.0) * 0.45;
  return clamp(col, 0.0, 1.0);
}

void main() {
  vec2 p = (gl_FragCoord.xy - uCtr) / uRad;
  float z = 1.0 + 0.9 * uAlt;
  vec2 off = vec2(7.3, 3.1) * uAlt;
  vec2 Lp = uLight * z + off;
  p = p * z + off;
  vec3 col = uMode == 1 ? copper(p, Lp) : uMode == 2 ? porcelain(p, Lp) : opal(p, Lp);
  vec2 s = gl_FragCoord.xy / uRes - 0.5;
  col *= 1.0 - (uMode == 2 ? 0.08 : 0.38) * dot(s, s) * 2.2;
  fragColor = vec4(col, 1.0);
}`;

function compile(gl) {
  const mk = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader err');
    return s;
  };
  const vs = mk(gl.VERTEX_SHADER, VERT);
  const fs = mk(gl.FRAGMENT_SHADER, FRAG);
  const p = gl.createProgram();
  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.linkProgram(p);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link err');
  return p;
}

// The field fills the canvas; its unit is half the short side. The band canvas draws a close-up.
function stage(w, h) {
  return { cx: w / 2, cy: h / 2, rad: Math.min(w, h) / 2 };
}

function attachShader(canvas, mode, { alt, reducedMotion, isPhone, afterReveal, lamp }) {
  const gl = canvas.getContext('webgl2', {
    alpha: false, antialias: false, depth: false, stencil: false,
    powerPreference: isPhone ? 'low-power' : 'default',
  });
  if (!gl) return () => {};
  let prog;
  try { prog = compile(gl); } catch { return () => {}; }
  const u = (n) => gl.getUniformLocation(prog, n);
  const uRes = u('uRes'), uCtr = u('uCtr'), uRad = u('uRad'), uTime = u('uTime'), uLight = u('uLight'), uMode = u('uMode'), uAlt = u('uAlt');

  let disposed = false, visible = true, raf = 0, elapsed = 2, last = 0, scale = 1, lay = { cx: 0, cy: 0, rad: 1 }, w = 1, h = 1;

  const resize = () => {
    if (disposed) return;
    const rect = canvas.getBoundingClientRect();
    const cw = Math.max(160, rect.width || innerWidth);
    const ch = Math.max(120, rect.height || 300);
    const capDpr = isPhone ? 1.0 : 1.25;
    const maxPx = isPhone ? 260_000 : 900_000;
    scale = Math.min(Math.min(devicePixelRatio || 1, capDpr), Math.sqrt(maxPx / (cw * ch)));
    const pw = Math.max(160, Math.round(cw * scale));
    const phh = Math.max(120, Math.round(ch * scale));
    if (canvas.width !== pw || canvas.height !== phh) {
      canvas.width = pw;
      canvas.height = phh;
      gl.viewport(0, 0, pw, phh);
    }
    w = cw; h = ch;
    lay = stage(cw, ch);
  };

  const draw = () => {
    if (disposed) return;
    const l = lamp(canvas.getBoundingClientRect(), lay, elapsed);
    gl.useProgram(prog);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uCtr, lay.cx * scale, (h - lay.cy) * scale);
    gl.uniform1f(uRad, lay.rad * scale);
    gl.uniform1f(uTime, elapsed);
    gl.uniform2f(uLight, l[0], l[1]);
    gl.uniform1i(uMode, mode);
    gl.uniform1f(uAlt, alt ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  resize();
  draw();
  canvas.classList.add('fo-live');

  let pending = 0;
  const redraw = () => { if (!pending && !raf && !disposed) pending = requestAnimationFrame(() => { pending = 0; draw(); }); };
  const start = () => {
    if (raf || disposed || !visible || document.hidden || reducedMotion) return;
    last = 0;
    raf = requestAnimationFrame(tick);
  };
  const tick = (now) => {
    raf = 0;
    if (disposed || !visible || document.hidden) return;
    elapsed += last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    draw();
    raf = requestAnimationFrame(tick);
  };

  const ro = new ResizeObserver(() => { resize(); draw(); });
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
  io.observe(canvas);
  document.addEventListener('visibilitychange', start);
  // Reduced motion: one still frame, but the lamp still follows the pointer on demand.
  if (reducedMotion) lamp.on(redraw);
  else if (afterReveal) void afterReveal.then(() => { if (!disposed) start(); });
  else start();

  return (after) => {
    disposed = true;
    cancelAnimationFrame(raf);
    cancelAnimationFrame(pending);
    canvas.classList.remove('fo-live');
    if (reducedMotion) lamp.off(redraw);
    ro.disconnect();
    io.disconnect();
    document.removeEventListener('visibilitychange', start);
    const cleanup = () => {
      gl.deleteProgram(prog);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
    if (after) void after.then(cleanup);
    else cleanup();
  };
}

// The lamp: pointer (or a touch) while it is active, otherwise a slow orbit. Returns the
// lamp position in a canvas's object units.
function makeLamp() {
  const ptr = { x: 0, y: 0, at: -1e9 };
  const subs = new Set();
  const poke = (e) => {
    ptr.x = e.clientX; ptr.y = e.clientY; ptr.at = performance.now();
    subs.forEach((f) => f());
  };
  addEventListener('pointermove', poke, { passive: true });
  addEventListener('pointerdown', poke, { passive: true });
  let mix = 0;
  const lamp = (rect, lay, t) => {
    const active = performance.now() - ptr.at < 3500 ? 1 : 0;
    mix += (active - mix) * 0.08;
    const ix = 0.5 + 1.5 * Math.cos(t * 0.42), iy = 0.85 + 0.7 * Math.sin(t * 0.33);
    const px = (ptr.x - rect.left - lay.cx) / lay.rad, py = -(ptr.y - rect.top - lay.cy) / lay.rad;
    const c = (v) => Math.max(-3.2, Math.min(3.2, v));
    return [ix + (c(px) - ix) * mix, iy + (c(py) - iy) * mix];
  };
  lamp.on = (f) => subs.add(f);
  lamp.off = (f) => subs.delete(f);
  lamp.stop = () => {
    removeEventListener('pointermove', poke);
    removeEventListener('pointerdown', poke);
    subs.clear();
  };
  return lamp;
}

// UI lighting: a glint under the pointer on the hovered surface (--px/--py, --pxp/--pyp),
// and the cast-shadow offset (--fo-sx/--fo-sy on root) pointing away from the lamp.
const LIT = '.card, .stat, .pricing, .phone, .btn, .badge, .tag, .accordion details, .quotes blockquote, .menu, dialog.dialog';
function lightSurfaces(root) {
  let cur = null, frame = 0, ex = 0, ey = 0, sx = null, sy = null;
  const clear = () => {
    if (!cur) return;
    cur.classList.remove('is-lit');
    cur.style.removeProperty('--px'); cur.style.removeProperty('--py');
    cur.style.removeProperty('--pxp'); cur.style.removeProperty('--pyp');
    cur = null;
  };
  const apply = () => {
    frame = 0;
    const el = document.elementFromPoint(ex, ey)?.closest(LIT) ?? null;
    if (el !== cur) { clear(); cur = el; el?.classList.add('is-lit'); }
    if (cur) {
      const r = cur.getBoundingClientRect();
      const x = ex - r.left, y = ey - r.top;
      cur.style.setProperty('--px', x + 'px'); cur.style.setProperty('--py', y + 'px');
      cur.style.setProperty('--pxp', (100 * x / r.width).toFixed(1) + '%');
      cur.style.setProperty('--pyp', (100 * y / r.height).toFixed(1) + '%');
    }
    // shadows fall away from the lamp, quantised so the page restyles only on a real change
    const nx = Math.round(-((ex / innerWidth) - 0.5) * 12), ny = Math.round(-((ey / innerHeight) - 0.5) * 8);
    if (nx !== sx || ny !== sy) {
      sx = nx; sy = ny;
      root.style.setProperty('--fo-sx', nx); root.style.setProperty('--fo-sy', ny);
    }
  };
  const move = (e) => { ex = e.clientX; ey = e.clientY; if (!frame) frame = requestAnimationFrame(apply); };
  const up = () => { cancelAnimationFrame(frame); frame = 0; clear(); };
  addEventListener('pointermove', move, { passive: true });
  addEventListener('pointerdown', move, { passive: true });
  addEventListener('pointerup', up, { passive: true });
  addEventListener('pointercancel', up, { passive: true });
  document.addEventListener('pointerleave', up);
  return () => {
    removeEventListener('pointermove', move);
    removeEventListener('pointerdown', move);
    removeEventListener('pointerup', up);
    removeEventListener('pointercancel', up);
    document.removeEventListener('pointerleave', up);
    cancelAnimationFrame(frame);
    clear();
    root.style.removeProperty('--fo-sx'); root.style.removeProperty('--fo-sy');
  };
}

export default function mount({ root, doc, reducedMotion, isStatic, afterReveal }) {
  if (isStatic) return () => {};
  const palette = root.dataset.palette;
  const mode = palette === 'copper' ? 1 : palette === 'porcelain' ? 2 : 0;
  const isPhone = matchMedia('(max-width: 600px), (pointer: coarse)').matches;
  const lamp = makeLamp();
  const stops = [lightSurfaces(root)];

  const hero = doc.querySelector('canvas.scene');
  if (hero) stops.push(attachShader(hero, mode, { alt: false, reducedMotion, isPhone, afterReveal, lamp }));

  // A close-up of the same field under the same lamp behind the closing band.
  const band = doc.querySelector('.band');
  let bandCanvas = null;
  if (band && !isPhone) {
    bandCanvas = doc.createElement('canvas');
    bandCanvas.className = 'fo-band-canvas';
    bandCanvas.setAttribute('aria-hidden', 'true');
    band.prepend(bandCanvas);
    stops.push(attachShader(bandCanvas, mode, { alt: true, reducedMotion, isPhone, afterReveal, lamp }));
  }

  return (after) => {
    lamp.stop();
    for (const stop of stops) stop(after);
    bandCanvas?.remove();
  };
}
