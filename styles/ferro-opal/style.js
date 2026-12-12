// Ferro Opal: instant-compile (<15ms) WebGL2 shader engine inspired by MIT-licensed
// gokayfem/glsl-studies (10_opal, 06_thinfilm, 05_hammered). Heavy material textures
// are pre-baked offline into assets/mats/*.webp so switching is instantaneous on desktop and mobile.

const VERT = `#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0., 1.);
}`;

const FRAG = `#version 300 es
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPtr;
uniform int uMode; // 0 = black opal, 1 = hammered copper, 2 = white opal
out vec4 fragColor;

vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}

// Fast 2-nearest Voronoi returning (d1, d2, cellId.x, cellId.y)
vec4 voronoi(vec2 x) {
  vec2 n = floor(x), f = fract(x);
  float d1 = 8.0, d2 = 8.0;
  vec2 id = vec2(0.0);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash2(n + g);
      vec2 r = g + (0.15 + 0.7 * o) - f;
      float d = dot(r, r);
      if (d < d1) { d2 = d1; d1 = d; id = n + g; }
      else if (d < d2) { d2 = d; }
    }
  }
  return vec4(sqrt(d1), sqrt(d2), id);
}

// Spectral thin-film interference approximation (CIE rainbow)
vec3 spectrum(float t) {
  return 0.52 + 0.48 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67)));
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);
  vec2 ptr = (uPtr - 0.5) * 1.1;
  float t = uTime * 0.25;

  if (uMode == 1) {
    // Hand-raised hammered copper facets
    vec2 q = p * 5.2 + vec2(sin(t * 0.3) * 0.12, cos(t * 0.22) * 0.08);
    vec4 v = voronoi(q);
    float ridge = smoothstep(0.0, 0.16, v.y - v.x);
    vec2 cellH = hash2(v.zw) - 0.5;
    vec3 N = normalize(vec3(cellH * 0.55 + (fract(q) - 0.5) * 0.25, 1.0));
    vec3 L = normalize(vec3(cos(t * 0.8) * 0.55 + ptr.x * 0.7, sin(t * 0.6) * 0.45 + 0.35 - ptr.y * 0.6, 0.85));
    vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
    float diff = max(dot(N, L), 0.0);
    float spec = pow(max(dot(N, H), 0.0), 34.0);
    vec3 copper = vec3(0.78, 0.36, 0.20);
    vec3 col = vec3(0.045, 0.020, 0.014) + copper * (0.18 + 0.48 * diff) * (0.72 + 0.28 * ridge)
      + vec3(1.0, 0.76, 0.56) * spec * 0.95
      + vec3(0.05, 0.22, 0.20) * (1.0 - ridge) * 0.25;
    float vig = smoothstep(1.45, 0.25, length(p * vec2(0.85, 1.0)));
    fragColor = vec4(col * (0.48 + 0.52 * vig), 1.0);
    return;
  }

  // Cellular Bragg-diffracted Opal + drifting thin-film iridescence
  bool lightHost = (uMode == 2);
  vec2 q = p * 4.4 + vec2(t * 0.14, -t * 0.09);
  vec4 v1 = voronoi(q);
  vec4 v2 = voronoi(q * 1.65 + vec2(3.1, -1.7));
  vec2 h1 = hash2(v1.zw);
  vec2 h2 = hash2(v2.zw);

  float angle = dot(p - ptr * 0.55, vec2(cos(t * 0.6 + h1.x * 6.28), sin(t * 0.6 + h1.x * 6.28)));
  float flash1 = pow(max(0.0, cos(angle * 2.2 + h1.y * 6.28 + t)), 4.0) * smoothstep(0.02, 0.16, v1.y - v1.x);
  float flash2 = pow(max(0.0, cos(angle * 2.8 - h2.x * 6.28 - t * 1.2)), 5.0) * smoothstep(0.02, 0.14, v2.y - v2.x);

  vec3 fire = spectrum(h1.x * 0.85 + t * 0.08 + p.x * 0.15) * flash1 * 0.95
            + spectrum(h2.y * 0.85 - t * 0.06 + p.y * 0.18) * flash2 * 0.75;
  vec3 film = spectrum(length(p) * 0.9 + sin(p.x * 2.2 - p.y * 1.7 + t * 0.7) * 0.35);

  vec3 col;
  if (lightHost) {
    col = vec3(0.93, 0.945, 0.965) - vec3(0.04, 0.03, 0.02) * length(p)
        + (fire * 0.38 + film * 0.16) - vec3(0.06);
    col = clamp(col, 0.0, 1.0);
  } else {
    col = vec3(0.042, 0.055, 0.072) + fire * 0.92 + film * 0.13;
    float vig = smoothstep(1.45, 0.25, length(p * vec2(0.85, 1.0)));
    col *= (0.45 + 0.55 * vig);
  }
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

function attachShader(canvas, mode, { reducedMotion, isPhone, afterReveal, getPtr }) {
  const gl = canvas.getContext('webgl2', {
    alpha: false, antialias: false, depth: false, stencil: false,
    powerPreference: isPhone ? 'low-power' : 'default',
  });
  if (!gl) return () => {};
  let prog;
  try { prog = compile(gl); } catch { return () => {}; }
  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uPtr = gl.getUniformLocation(prog, 'uPtr');
  const uMode = gl.getUniformLocation(prog, 'uMode');

  let disposed = false, visible = true, raf = 0, elapsed = 0, last = 0;

  const resize = () => {
    if (disposed) return;
    const rect = canvas.getBoundingClientRect();
    const cw = Math.max(160, rect.width || innerWidth);
    const ch = Math.max(120, rect.height || 300);
    const capDpr = isPhone ? 1.0 : 1.35;
    const maxPx = isPhone ? 240_000 : 720_000;
    const scale = Math.min(Math.min(devicePixelRatio || 1, capDpr), Math.sqrt(maxPx / (cw * ch)));
    const w = Math.max(160, Math.round(cw * scale));
    const h = Math.max(120, Math.round(ch * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  };

  const draw = (t) => {
    if (disposed) return;
    const [px, py] = getPtr();
    gl.useProgram(prog);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, t);
    gl.uniform2f(uPtr, px, py);
    gl.uniform1i(uMode, mode);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  resize();
  draw(0);
  canvas.classList.add('fo-live');

  let ro = null, io = null;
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
    draw(elapsed);
    raf = requestAnimationFrame(tick);
  };

  if (!reducedMotion) {
    ro = new ResizeObserver(() => { resize(); draw(elapsed); });
    ro.observe(canvas);
    io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
    io.observe(canvas);
    document.addEventListener('visibilitychange', start);
    if (afterReveal) void afterReveal.then(() => { if (!disposed) start(); });
    else start();
  }

  return (after) => {
    disposed = true;
    cancelAnimationFrame(raf);
    ro?.disconnect();
    io?.disconnect();
    document.removeEventListener('visibilitychange', start);
    const cleanup = () => {
      gl.deleteProgram(prog);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
    if (after) void after.then(cleanup);
    else cleanup();
  };
}

export default function mount({ root, doc, reducedMotion, isStatic, afterReveal }) {
  if (isStatic) return () => {};
  const palette = root.dataset.palette;
  const mode = palette === 'copper' ? 1 : palette === 'porcelain' ? 2 : 0;
  const isPhone = matchMedia('(max-width: 600px), (pointer: coarse)').matches;

  let px = 0.5, py = 0.5, tx = 0.5, ty = 0.5;
  const onMove = (e) => {
    if (e.pointerType === 'touch') return;
    tx = Math.min(1, Math.max(0, e.clientX / Math.max(1, innerWidth)));
    ty = Math.min(1, Math.max(0, e.clientY / Math.max(1, innerHeight)));
  };
  addEventListener('pointermove', onMove, { passive: true });
  const getPtr = () => {
    px += (tx - px) * 0.1;
    py += (ty - py) * 0.1;
    return [px, py];
  };

  const stops = [];
  const hero = doc.querySelector('canvas.scene');
  if (hero) stops.push(attachShader(hero, mode, { reducedMotion, isPhone, afterReveal, getPtr }));

  // Live shader canvas inside .band too so the bottom of the page is also alive
  const band = doc.querySelector('.band');
  let bandCanvas = null;
  if (band && !isPhone) {
    bandCanvas = doc.createElement('canvas');
    bandCanvas.className = 'fo-band-canvas';
    bandCanvas.setAttribute('aria-hidden', 'true');
    band.prepend(bandCanvas);
    stops.push(attachShader(bandCanvas, mode, { reducedMotion, isPhone, afterReveal, getPtr }));
  }

  return (after) => {
    removeEventListener('pointermove', onMove);
    for (const stop of stops) stop(after);
    bandCanvas?.remove();
  };
}
