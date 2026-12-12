// Ferro Opal: live WebGL2 shader engine powered by MIT-licensed GLSL ES 3.00 modules
// from gokayfem/glsl-studies (00_common, 06_thinfilm, 10_opal, 05_hammered).
// Uses a single WebGL2 context for both the live hero scene and procedural CSS material tiles.

const VERT = `#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0., 1.);
}`;

const HERO_FRAG_MAIN = `
uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
uniform int uMode; // 0 = black opal + thinfilm, 1 = hammered copper, 2 = white opal + thinfilm
out vec4 fragColor;

vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
  vec2 p = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
  vec2 ptr = (uPointer - 0.5) * 1.4;
  float t = uTime * 0.28;

  // Gently curved mineral dome normal so light sweeps naturally across the viewport
  vec3 n = normalize(vec3(p.x * 0.42 + sin(p.y * 2.2 + t) * 0.06, p.y * 0.42 + cos(p.x * 2.0 - t * 0.8) * 0.06, 1.0));
  vec3 view = normalize(vec3(-p * 0.35 + ptr * 0.25, 1.0));
  vec3 light = normalize(vec3(
    cos(t * 0.9) * 0.55 + ptr.x * 0.75,
    sin(t * 0.7) * 0.45 + 0.35 - ptr.y * 0.65,
    0.85
  ));

  vec3 col = vec3(0.0);

  if (uMode == 1) {
    // Hand-raised hammered copper (05_hammered.glsl)
    HammeredSpec hs = hammeredSpec();
    hs.spacing = 0.095;
    hs.radius = 0.72;
    hs.depth = 0.024;
    hs.face = 0.55;
    hs.pile = 0.30;
    hs.course = 0.78;
    hs.latMin = -1.25;
    hs.latMax = 1.25;
    hs.seed = 4.2;

    vec3 d0 = normalize(vec3(p.x * 0.72 + sin(t * 0.2) * 0.03, p.y * 0.72, 1.0));
    float eps = 0.0024;
    float h0 = hammered(d0, hs).h;
    float hx = hammered(normalize(d0 + vec3(eps, 0.0, 0.0)), hs).h;
    float hy = hammered(normalize(d0 + vec3(0.0, eps, 0.0)), hs).h;
    vec3 hn = normalize(vec3((h0 - hx) * 48.0, (h0 - hy) * 48.0, 1.0));
    vec3 N = normalize(mix(n, hn, 0.90));

    vec3 H = normalize(light + view);
    float ndl = max(dot(N, light), 0.0);
    float ndv = max(dot(N, view), 0.05);
    float ndh = max(dot(N, H), 0.0);
    vec3 copper = vec3(0.76, 0.34, 0.19);
    vec3 F = copper + (1.0 - copper) * pow(1.0 - ndv, 5.0);
    float spec = pow(ndh, 54.0) * 2.2 + pow(ndh, 12.0) * 0.38;
    float ridge = smoothstep(-0.002, 0.004, h0);
    col = vec3(0.035, 0.015, 0.010) + copper * (0.14 * ndl * (0.65 + 0.35 * ridge)) + F * spec * 0.85;
    // Subtle verdigris patina in deep struck valleys
    col += vec3(0.02, 0.13, 0.12) * smoothstep(0.0, -0.016, h0) * 0.35;
  } else {
    // Precious Opal (10_opal.glsl) + Airy thin-film sheen (06_thinfilm.glsl)
    bool lightHost = (uMode == 2);
    OpalSpec os = opalSpecHost(opalSpec(), lightHost ? OPAL_HOST_WHITE : OPAL_HOST_BLACK);
    os.layers = 3; // phone-friendly 3-layer Bragg lattice
    os.scale = 1.0;
    os.fire = lightHost ? 2.2 : 1.9;
    os.shimmer = 0.55;
    os.coverage = 0.92;
    os.seed = 2.7;

    vec3 pos = vec3(p * 3.6 + vec2(t * 0.12, -t * 0.08), 0.0);
    OpalDomain od = opalDomains(pos, n, view, 0.24, light, os);
    col = od.color;

    // Layer physical Airy thin-film iridescence along grazing angles
    float ndv = max(dot(n, view), 0.08);
    float nm = 390.0 + 260.0 * sin(p.x * 2.8 - p.y * 2.1 + t * 0.85) + 95.0 * cos(length(p) * 3.8 - t);
    vec3 film = soapFilmReflectance(abs(nm), ndv, 1.38);
    float fres = pow(1.0 - ndv, 2.2);
    col += film * (lightHost ? 0.55 : 0.75) * (0.20 + fres);
    if (lightHost) {
      col = mix(vec3(0.93, 0.94, 0.96), col * 1.15, 0.72);
    }
  }

  // Gentle vignette so hero copy stays crisp
  float vig = smoothstep(1.35, 0.28, length(p * vec2(0.85, 1.0)));
  if (uMode == 2) col = mix(vec3(0.92, 0.93, 0.95), col, 0.45 + 0.55 * vig);
  else col *= (0.48 + 0.52 * vig);

  col = pow(aces(col), vec3(1.0 / 2.2));
  fragColor = vec4(col, 1.0);
}
`;

const MAT_FRAG_MAIN = `
uniform vec2 uResolution;
uniform int uKind; // 0=opal-accent, 1=hammered-dark, 2=copper-accent, 3=hammered-copper, 4=pearl-accent, 5=pearl-surface
out vec4 fragColor;

vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
  vec2 p = uv * 2.0 - 1.0;
  vec3 col = vec3(0.0);

  if (uKind == 0 || uKind == 4) {
    // Iridescent thin-film + opal accent texture for buttons, badges, progress bars
    float nm = (uKind == 4 ? 520.0 : 410.0)
      + 190.0 * sin(uv.x * 6.28318 + uv.y * 3.14159)
      + 85.0 * cos((uv.x - uv.y) * 6.28318);
    vec3 film = soapFilmReflectance(nm, 0.72 + 0.2 * sin(uv.x * 3.14159), 1.38);
    vec3 base = uKind == 4 ? vec3(0.32, 0.48, 0.62) : vec3(0.06, 0.22, 0.26);
    col = base + film * (uKind == 4 ? 0.95 : 1.35);
  } else if (uKind == 2) {
    // Molten hammered copper accent strip
    HammeredSpec hs = hammeredSpec();
    hs.spacing = 0.14; hs.radius = 0.75; hs.depth = 0.02; hs.face = 0.6; hs.seed = 9.1;
    vec3 d0 = normalize(vec3(p * 0.55, 1.0));
    float e = 0.004;
    float h0 = hammered(d0, hs).h;
    float hx = hammered(normalize(d0 + vec3(e, 0.0, 0.0)), hs).h;
    float hy = hammered(normalize(d0 + vec3(0.0, e, 0.0)), hs).h;
    vec3 N = normalize(vec3((h0 - hx) * 12.0, (h0 - hy) * 12.0, 1.0));
    vec3 L = normalize(vec3(0.4, 0.5, 0.8));
    float spec = pow(max(dot(N, normalize(L + vec3(0,0,1))), 0.0), 22.0);
    col = vec3(0.76, 0.38, 0.22) * (0.65 + 0.45 * max(dot(N, L), 0.0)) + vec3(1.0, 0.76, 0.56) * spec * 0.75;
  } else {
    // Tactile sculpted hammered/mineral surface for cards & panels
    HammeredSpec hs = hammeredSpec();
    hs.spacing = 0.13; hs.radius = 0.74; hs.depth = 0.015; hs.face = 0.7; hs.pile = 0.22; hs.seed = 3.3;
    vec3 d0 = normalize(vec3(p * 0.65, 1.0));
    float e = 0.004;
    float h0 = hammered(d0, hs).h;
    float hx = hammered(normalize(d0 + vec3(e, 0.0, 0.0)), hs).h;
    float hy = hammered(normalize(d0 + vec3(0.0, e, 0.0)), hs).h;
    vec3 N = normalize(vec3((h0 - hx) * 9.0, (h0 - hy) * 9.0, 1.0));
    float shade = max(dot(N, normalize(vec3(0.35, 0.5, 0.8))), 0.0);
    float spec = pow(max(dot(N, normalize(vec3(0.2, 0.3, 1.0))), 0.0), 28.0);
    if (uKind == 1) col = vec3(0.045, 0.052, 0.062) + vec3(0.04, 0.06, 0.075) * shade + vec3(0.10, 0.18, 0.20) * spec * 0.35;
    else if (uKind == 3) col = vec3(0.065, 0.042, 0.032) + vec3(0.08, 0.048, 0.032) * shade + vec3(0.26, 0.14, 0.08) * spec * 0.35;
    else col = vec3(0.93, 0.94, 0.955) + vec3(0.035, 0.04, 0.05) * (shade - 0.5) + vec3(0.05, 0.08, 0.10) * spec * 0.2;
  }

  col = pow(aces(col), vec3(1.0 / 2.2));
  fragColor = vec4(col, 1.0);
}
`;

let shaderLibPromise;
function loadShaderLib() {
  return (shaderLibPromise ??= Promise.all(
    ['common.glsl', 'thinfilm.glsl', 'opal.glsl', 'hammered.glsl'].map((f) =>
      fetch(new URL(`./assets/shaders/${f}`, import.meta.url)).then((r) => {
        if (!r.ok) throw new Error(`Missing shader ${f}`);
        return r.text();
      }),
    ),
  ).then((parts) => `#version 300 es\nprecision highp float;\n${parts.join('\n')}\n`));
}

function compileProgram(gl, fragSrc) {
  const mk = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(s);
      gl.deleteShader(s);
      throw new Error(log || 'Shader compile error');
    }
    return s;
  };
  const vs = mk(gl.VERTEX_SHADER, VERT);
  const fs = mk(gl.FRAGMENT_SHADER, fragSrc);
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(prog);
    gl.deleteProgram(prog);
    throw new Error(log || 'Program link error');
  }
  return prog;
}

const bakedCache = new Map();

function paletteMode(palette) {
  if (palette === 'copper') return 1;
  if (palette === 'porcelain') return 2;
  return 0;
}

function bakeMaterials(gl, matProg, mode) {
  if (bakedCache.has(mode)) return bakedCache.get(mode);
  const kinds = mode === 1 ? [2, 3] : mode === 2 ? [4, 5] : [0, 1];
  const size = 256;
  const oldW = gl.canvas.width, oldH = gl.canvas.height;
  gl.canvas.width = size;
  gl.canvas.height = size;
  gl.viewport(0, 0, size, size);
  gl.useProgram(matProg);
  const uRes = gl.getUniformLocation(matProg, 'uResolution');
  const uKind = gl.getUniformLocation(matProg, 'uKind');
  const urls = kinds.map((k) => {
    gl.uniform2f(uRes, size, size);
    gl.uniform1i(uKind, k);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return gl.canvas.toDataURL('image/png');
  });
  gl.canvas.width = oldW;
  gl.canvas.height = oldH;
  const result = { accent: urls[0], surface: urls[1] };
  bakedCache.set(mode, result);
  return result;
}

export default function mount({ root, doc, reducedMotion, isStatic, afterReveal }) {
  const mode = paletteMode(root.dataset.palette);
  const heroCanvas = doc.querySelector('canvas.scene');
  if (isStatic) return () => {};

  let disposed = false;
  let raf = 0;
  let gl = null;
  let heroProg = null;
  let matProg = null;
  let visible = true;
  let px = 0.5, py = 0.5, tx = 0.5, ty = 0.5;
  let elapsed = 0, last = 0;
  const isPhone = matchMedia('(max-width: 600px), (pointer: coarse)').matches;

  const onMove = (e) => {
    if (e.pointerType === 'touch') return;
    tx = Math.min(1, Math.max(0, e.clientX / Math.max(1, innerWidth)));
    ty = Math.min(1, Math.max(0, e.clientY / Math.max(1, innerHeight)));
  };
  addEventListener('pointermove', onMove, { passive: true });

  let ro = null;
  let io = null;

  (async () => {
    try {
      const lib = await loadShaderLib();
      if (disposed) return;

      const canvas = heroCanvas ?? doc.createElement('canvas');
      gl = canvas.getContext('webgl2', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        preserveDrawingBuffer: true,
        powerPreference: isPhone ? 'low-power' : 'default',
      });
      if (!gl) return;

      matProg = compileProgram(gl, lib + MAT_FRAG_MAIN);
      const mats = bakeMaterials(gl, matProg, mode);
      if (disposed) return;

      // Apply live GLSL-baked procedural material textures directly into the stylesheet tokens.
      root.style.setProperty('--fo-mat-accent', `url("${mats.accent}")`);
      root.style.setProperty('--fo-mat-surface', `url("${mats.surface}")`);

      if (!heroCanvas) {
        // Non-hero pages (app.html, specimen.html): release offscreen context immediately after baking!
        gl.deleteProgram(matProg);
        matProg = null;
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        gl = null;
        return;
      }

      heroProg = compileProgram(gl, lib + HERO_FRAG_MAIN);
      const uRes = gl.getUniformLocation(heroProg, 'uResolution');
      const uTime = gl.getUniformLocation(heroProg, 'uTime');
      const uPtr = gl.getUniformLocation(heroProg, 'uPointer');
      const uMode = gl.getUniformLocation(heroProg, 'uMode');

      const resize = () => {
        if (!gl || disposed) return;
        const rect = heroCanvas.getBoundingClientRect();
        const cw = Math.max(160, rect.width || innerWidth);
        const ch = Math.max(160, rect.height || innerHeight);
        const capDpr = isPhone ? 1.1 : 1.5;
        const maxPx = isPhone ? 320_000 : 850_000;
        const scale = Math.min(Math.min(devicePixelRatio || 1, capDpr), Math.sqrt(maxPx / (cw * ch)));
        const w = Math.max(160, Math.round(cw * scale));
        const h = Math.max(160, Math.round(ch * scale));
        if (heroCanvas.width !== w || heroCanvas.height !== h) {
          heroCanvas.width = w;
          heroCanvas.height = h;
          gl.viewport(0, 0, w, h);
        }
      };

      const renderFrame = (t) => {
        if (!gl || !heroProg || disposed) return;
        gl.useProgram(heroProg);
        gl.uniform2f(uRes, heroCanvas.width, heroCanvas.height);
        gl.uniform1f(uTime, t);
        gl.uniform2f(uPtr, px, py);
        gl.uniform1i(uMode, mode);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };

      resize();
      renderFrame(0);
      heroCanvas.classList.add('fo-live');

      if (reducedMotion) return;
      if (afterReveal) await afterReveal;
      if (disposed) return;

      const tick = (now) => {
        raf = 0;
        if (disposed || !visible || doc.hidden) return;
        const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
        last = now;
        elapsed += dt;
        px += (tx - px) * 0.08;
        py += (ty - py) * 0.08;
        renderFrame(elapsed);
        raf = requestAnimationFrame(tick);
      };
      const start = () => { if (!raf && visible && !doc.hidden && !disposed) { last = 0; raf = requestAnimationFrame(tick); } };

      ro = new ResizeObserver(() => { resize(); renderFrame(elapsed); });
      ro.observe(heroCanvas);
      io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
      io.observe(heroCanvas);
      doc.addEventListener('visibilitychange', start);
      start();
    } catch (err) {
      if (!disposed) console.warn('Ferro Opal WebGL2 fallback to baked posters:', err);
    }
  })();

  return (after) => {
    disposed = true;
    cancelAnimationFrame(raf);
    removeEventListener('pointermove', onMove);
    ro?.disconnect();
    io?.disconnect();
    root.style.removeProperty('--fo-mat-accent');
    root.style.removeProperty('--fo-mat-surface');
    const disposeGl = () => {
      if (!gl) return;
      if (heroProg) gl.deleteProgram(heroProg);
      if (matProg) gl.deleteProgram(matProg);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      gl = null;
    };
    if (after) void after.then(disposeGl);
    else disposeGl();
  };
}
