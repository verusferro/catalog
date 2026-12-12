// Ferro Opal: material studies under a moving light, after gokayfem/glsl-studies (MIT).
// The hero is one lit object per palette (black opal cabochon, hammered copper vase,
// thin-film bubbles) in the reference's staging; the pointer is the lamp. UI surfaces get
// a specular glint and a cast-shadow direction from the same lamp. Pre-baked posters in
// assets/mats cover static mode and a missing WebGL2.

const VERT = `#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0., 1.);
}`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uCtr;    // object centre, canvas px (GL origin)
uniform float uRad;   // object unit, canvas px
uniform float uTime;
uniform vec2 uLight;  // lamp, object units
uniform int uMode;    // 0 black opal, 1 hammered copper, 2 thin-film bubbles
out vec4 fragColor;

vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}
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

// ---------------------------------------------------------------- black opal cabochon
vec3 opal(vec2 p) {
  float t = uTime;
  vec3 bg = vec3(0.030, 0.036, 0.048) + vec3(0.075, 0.09, 0.115) * exp(-0.30 * dot(p - uLight * 0.7, p - uLight * 0.7));
  vec2 sc = vec2(0.0, -0.10) - normalize(uLight + 1e-3) * 0.14;
  bg *= 1.0 - 0.75 * smoothstep(1.35, 0.55, length((p - sc) / vec2(1.32, 0.95)));
  bg *= 0.72 + 0.28 * smoothstep(3.2, 0.4, length(p));

  float a = -0.52, c = cos(a), s = sin(a);
  vec2 q = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  vec2 ab = vec2(1.18, 0.80);
  float r2 = dot(q / ab, q / ab);
  if (r2 >= 1.0) return bg;
  float hh = 0.62, z = sqrt(1.0 - r2), zc = max(z, 0.16);
  vec3 nq = normalize(vec3(hh * q / (ab * ab) / zc, 1.0));
  vec3 N = vec3(c * nq.x + s * nq.y, -s * nq.x + c * nq.y, nq.z);
  N = normalize(N + vec3(sin(t * 0.33), cos(t * 0.27), 0.0) * 0.07);
  vec3 P = vec3(p, hh * z);
  vec3 L = normalize(vec3(uLight, 1.7) - P), H = normalize(L + vec3(0.0, 0.0, 1.0));
  float NH = dot(N, H), NL = max(dot(N, L), 0.0);

  vec2 rn; vec4 v = voronoi(q * 4.4, rn);
  vec2 h = hash2(v.zw);
  float edge = smoothstep(0.012, 0.075, v.y - v.x);
  float ph = h.x * 6.283 + NH * 11.0 + dot(N.xy, vec2(h.y - 0.5, 0.5 - h.x)) * 7.0;
  float lit = smoothstep(0.15, 0.5, fract(h.x * 13.7 + h.y * 5.3));
  float flash = pow(0.5 + 0.5 * cos(ph), 3.2) * lit;
  vec3 hue = spectrum(0.52 + 0.55 * h.y - (1.0 - NH) * 2.4);
  float stri = 0.82 + 0.18 * sin(dot(q, vec2(cos(h.x * 6.28), sin(h.x * 6.28))) * 130.0);
  vec3 fire = hue * hue * flash * edge * stri * 2.0 * (0.30 + 0.9 * NL) + hue * 0.035 * edge * (0.4 + 0.6 * NL);

  float fres = pow(1.0 - N.z, 2.5);
  vec3 col = vec3(0.010, 0.014, 0.028) + fire + vec3(0.07, 0.09, 0.12) * fres
           + vec3(1.0) * (pow(max(NH, 0.0), 260.0) * 3.2 + pow(max(NH, 0.0), 24.0) * 0.10);
  return mix(bg, col, smoothstep(1.0, 0.985, r2));
}

// ---------------------------------------------------------------- hammered copper vase
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
float vase(vec3 p) {
  float ca = cos(0.24), sa = sin(0.24);
  p = vec3(p.x, ca * p.y - sa * p.z, sa * p.y + ca * p.z);
  float body = length(p - vec3(0.0, -0.12, 0.0)) - 0.92;
  float nr = 0.27 + 0.20 * smoothstep(1.0, 1.5, p.y);
  float neck = max(length(p.xz) - nr, max(p.y - 1.5, 0.3 - p.y));
  return smin(body, neck, 0.30);
}
vec3 vaseN(vec3 p) {
  vec2 e = vec2(0.003, -0.003);
  return normalize(e.xyy * vase(p + e.xyy) + e.yyx * vase(p + e.yyx) + e.yxy * vase(p + e.yxy) + e.xxx * vase(p + e.xxx));
}
vec3 copper(vec2 p) {
  float t = uTime;
  vec2 sp = vec2(p.x, p.y);
  // wall above a dune floor, as in the reference
  float hz = -0.62;
  vec3 bg = mix(vec3(0.062, 0.074, 0.084), vec3(0.020, 0.026, 0.032), smoothstep(-0.6, 1.4, sp.y)) + vec3(0.08, 0.05, 0.04) * exp(-0.28 * dot(p - uLight * 0.7, p - uLight * 0.7));
  if (sp.y < hz) {
    float d = hz - sp.y;
    float rip = 0.5 + 0.5 * sin((d * 7.0 + 0.35 * sin(p.x * 1.6 + 0.7) + 0.2 * sin(p.x * 3.7)) * 6.2832 * 1.2);
    bg = vec3(0.17, 0.095, 0.075) * (0.62 + 0.38 * rip) * (0.35 + 0.65 * exp(-d * 0.9));
    bg += vec3(0.20, 0.10, 0.06) * exp(-0.45 * dot(p - vec2(uLight.x * 0.7, -0.8), p - vec2(uLight.x * 0.7, -0.8)));
  }
  vec2 sc = vec2(-uLight.x * 0.08, hz - 0.12);
  bg *= 1.0 - 0.8 * smoothstep(1.05, 0.15, length((p - sc) / vec2(0.95, 0.20)));

  vec3 ro = vec3(p * 1.32 + vec2(0.0, 0.18), 2.4), rd = vec3(0.0, 0.0, -1.0);
  float d = 0.0; bool hit = false; vec3 P = ro;
  for (int i = 0; i < 44; i++) {
    P = ro + rd * d;
    float m = vase(P);
    if (m < 0.002) { hit = true; break; }
    d += m;
    if (d > 4.2) break;
  }
  if (!hit) return bg;
  vec3 N = vaseN(P);
  float ca = cos(0.24), sa = sin(0.24);
  vec3 Pl = vec3(P.x, ca * P.y - sa * P.z, sa * P.y + ca * P.z);
  vec2 uv = vec2(atan(Pl.x, Pl.z) * 3.3 + t * 0.12, Pl.y * 3.4);
  vec2 rn; vec4 v = voronoi(uv, rn);
  float ridge = smoothstep(0.0, 0.15, v.y - v.x);
  vec2 hv = hash2(v.zw) - 0.5;
  vec3 T = normalize(cross(vec3(0.0, 1.0, 0.0), N) + 1e-4), B = cross(N, T);
  vec3 Nf = normalize(N - (T * rn.x + B * rn.y) * 0.95 + (T * hv.x + B * hv.y) * 0.10 + N * (ridge - 1.0) * 0.10);
  vec3 L = normalize(vec3(uLight * 1.32, 2.3) - P), V = vec3(0.0, 0.0, 1.0), H = normalize(L + V);
  float NL = max(dot(Nf, L), 0.0), NH = max(dot(Nf, H), 0.0);
  vec3 R = reflect(-V, Nf);
  vec3 env = mix(vec3(0.05, 0.06, 0.07), vec3(0.95, 0.55, 0.38), smoothstep(-0.3, 0.9, R.y)) * 0.55;
  vec3 cu = vec3(0.84, 0.40, 0.22);
  vec3 col = cu * (0.10 + 0.95 * NL) * (0.80 + 0.20 * ridge) + cu * env * 0.9
           + vec3(1.0, 0.78, 0.58) * (pow(NH, 40.0) * 1.3 + pow(NH, 8.0) * 0.18)
           + vec3(0.04, 0.24, 0.20) * (1.0 - ridge) * 0.22;
  col *= 0.55 + 0.45 * smoothstep(-1.2, 0.9, Pl.y);
  return col;
}

// ---------------------------------------------------------------- thin-film bubbles
vec3 floorBg(vec2 p) {
  vec3 c = mix(vec3(0.82, 0.85, 0.89), vec3(0.95, 0.965, 0.98), smoothstep(-1.4, 1.2, p.y));
  vec2 g = vec2(p.x + p.y * 0.5, p.y) * 1.8;
  vec2 f = abs(fract(g) - 0.5);
  c -= 0.05 * smoothstep(0.47, 0.5, max(f.x, f.y)) * smoothstep(-1.2, 0.2, -p.y);
  c += 0.08 * exp(-0.35 * dot(p - uLight * 0.7, p - uLight * 0.7));
  return c;
}
vec3 bubble(vec3 col, vec2 p, vec2 c, float r, float seed) {
  vec2 d = (p - c) / r;
  float r2 = dot(d, d);
  if (r2 >= 1.0) return col;
  float t = uTime, z = sqrt(1.0 - r2);
  vec3 N = vec3(d, z);
  float th = 0.52 - 0.34 * N.y + 0.13 * sin(3.0 * N.x + 2.0 * N.y + t * 0.55 + seed * 7.0) + 0.08 * sin(7.0 * N.y - t * 0.8 + seed);
  vec3 film = 0.5 + 0.5 * cos(6.28318 * (th * (0.55 + 0.45 * z) * vec3(1.0, 1.17, 1.38) * 2.1 + 0.08));
  float refl = 0.16 + 0.74 * pow(1.0 - z, 1.3);
  vec3 Ld = normalize(vec3(uLight, 1.5));
  vec3 Rv = vec3(2.0 * z * N.x, 2.0 * z * N.y, 2.0 * z * z - 1.0);
  float hl = smoothstep(0.972, 0.995, dot(Rv, Ld)) * 1.3 + pow(max(dot(Rv, Ld), 0.0), 16.0) * 0.30;
  float hl2 = smoothstep(0.985, 0.998, dot(Rv, normalize(vec3(-Ld.xy * 0.8, Ld.z)))) * 0.55;
  vec3 behind = floorBg(p + N.xy * 0.07 * r);
  vec3 o = mix(behind * 0.90, film * film * 1.15, clamp(refl, 0.0, 0.9)) + vec3(hl + hl2);
  return mix(col, o, smoothstep(1.0, 0.985, r2));
}
vec3 bubbles(vec2 p) {
  float t = uTime;
  vec3 c = floorBg(p);
  vec2 ls = normalize(uLight + 1e-3);
  vec2 b0 = vec2(0.30, 0.10 + 0.02 * sin(t * 0.4)), b1 = vec2(-0.55, -0.74 + 0.03 * sin(t * 0.5 + 1.0));
  vec2 b2 = vec2(1.05, -0.62 + 0.03 * sin(t * 0.45 + 2.0)), b3 = vec2(-0.55, 0.82 + 0.04 * sin(t * 0.6 + 3.0));
  float sh = 0.0;
  sh = max(sh, smoothstep(1.0, 0.2, length((p - (b0 - vec2(0.0, 0.92) - ls * 0.12)) / vec2(1.0, 0.16))));
  sh = max(sh, smoothstep(1.0, 0.2, length((p - (b1 - vec2(0.0, 0.5) - ls * 0.08)) / vec2(0.5, 0.09))));
  sh = max(sh, smoothstep(1.0, 0.2, length((p - (b2 - vec2(0.0, 0.56) - ls * 0.09)) / vec2(0.56, 0.1))));
  c *= 1.0 - 0.22 * sh;
  c = bubble(c, p, b0, 0.84, 0.0);
  c = bubble(c, p, b1, 0.44, 1.0);
  c = bubble(c, p, b2, 0.50, 2.0);
  c = bubble(c, p, b3, 0.28, 3.0);
  return c;
}

void main() {
  vec2 p = (gl_FragCoord.xy - uCtr) / uRad;
  vec3 col = uMode == 1 ? copper(p) : uMode == 2 ? bubbles(p) : opal(p);
  vec2 s = gl_FragCoord.xy / uRes - 0.5;
  col *= 1.0 - (uMode == 2 ? 0.10 : 0.35) * dot(s, s) * 2.2;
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

// Where the object sits, in CSS px of the canvas. macro = fill the band with a close-up of the material.
function stage(canvas, w, h, macro) {
  if (macro) return { cx: w * 0.5, cy: h * 0.5, rad: Math.max(w, h) * 0.5 };
  const lift = parseFloat(getComputedStyle(canvas).getPropertyValue('--fo-stage'));
  if (lift > 0) return { cx: w / 2, cy: lift / 2, rad: Math.min(w * 0.3, lift * 0.4) };
  return { cx: w * 0.65, cy: h * 0.40, rad: Math.min(h * 0.32, w * 0.22) };
}

function attachShader(canvas, mode, { macro, reducedMotion, isPhone, afterReveal, lamp }) {
  const gl = canvas.getContext('webgl2', {
    alpha: false, antialias: false, depth: false, stencil: false,
    powerPreference: isPhone ? 'low-power' : 'default',
  });
  if (!gl) return () => {};
  let prog;
  try { prog = compile(gl); } catch { return () => {}; }
  const u = (n) => gl.getUniformLocation(prog, n);
  const uRes = u('uRes'), uCtr = u('uCtr'), uRad = u('uRad'), uTime = u('uTime'), uLight = u('uLight'), uMode = u('uMode');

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
    lay = stage(canvas, cw, ch, macro);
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
  if (hero) stops.push(attachShader(hero, mode, { macro: false, reducedMotion, isPhone, afterReveal, lamp }));

  // A close-up of the same material under the same lamp behind the closing band.
  const band = doc.querySelector('.band');
  let bandCanvas = null;
  if (band && !isPhone) {
    bandCanvas = doc.createElement('canvas');
    bandCanvas.className = 'fo-band-canvas';
    bandCanvas.setAttribute('aria-hidden', 'true');
    band.prepend(bandCanvas);
    stops.push(attachShader(bandCanvas, mode, { macro: true, reducedMotion, isPhone, afterReveal, lamp }));
  }

  return (after) => {
    lamp.stop();
    for (const stop of stops) stop(after);
    bandCanvas?.remove();
  };
}
