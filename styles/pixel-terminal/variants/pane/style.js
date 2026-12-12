// Pixel Terminal / pane: a beige desktop with four panes (paint, chart, globe, clock). A pointer drags the clock pane across the others;
// the real season card is a pane too: drag its title bar (mouse or pen), or move it with the arrow keys while focused, Escape puts it back.
import { runScene, tiny } from '../style.js';

const INK = '#1c1b22', BLUE = '#1f4fd0', YEL = '#f2b705', FACE = '#fbf9f2', GREY = '#7f869c';
const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) * (1 - x));

export default function mount({ doc, reducedMotion, isStatic }) {
  const canvas = doc.querySelector('canvas.scene');
  if (!canvas) return;

  function frame(time, dt, ctx, W, H) {
    const t = isStatic || reducedMotion ? 3200 : time;
    const narrow = W < H * 1.25, sz = Math.max(1, Math.min((W * (narrow ? 0.9 : 0.46)) / 84, (H * (narrow ? 0.85 : 0.52)) / 80));
    const ox = Math.round(narrow ? (W - 84 * sz) / 2 : W * 0.5), oy = Math.round(narrow ? (H - 80 * sz) / 2 : H * 0.07);
    const R = (n) => Math.round(n * sz), ts = Math.max(1, Math.round(sz * 0.8));
    ctx.fillStyle = '#ddd7c8'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#c3bba7'; for (let y = 4; y < H; y += 8) for (let x = 4; x < W; x += 8) ctx.fillRect(x, y, 1, 1);

    const box = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(ox + R(x), oy + R(y), R(w), R(h)); };
    function win(x, y, w, h, title, active) {
      box(x + 1.2, y + 1.2, w, h, INK);
      box(x - 0.5, y - 0.5, w + 1, h + 1, INK);
      box(x, y, w, h, FACE);
      box(x, y, w, 7, active ? BLUE : GREY);
      box(x + 1.5, y + 1.5, 4, 4, active ? YEL : '#d4d6e0');
      tiny(ctx, title, ox + R(x + 7.5), oy + R(y + 1.2), '#fff', ts);
    }
    const disc = (cxu, cyu, r, c) => { ctx.fillStyle = c; const rr = R(r), cx = ox + R(cxu), cy = oy + R(cyu); for (let dy = -rr; dy <= rr; dy++) { const w = Math.floor(Math.sqrt(rr * rr - dy * dy)); ctx.fillRect(cx - w, cy + dy, w * 2 + 1, 1); } };
    const line = (x0, y0, x1, y1, c, wd = 1) => { ctx.fillStyle = c; const n = Math.max(2, R(Math.hypot(x1 - x0, y1 - y0)) * 2); for (let i = 0; i <= n; i++) { const k = i / n; ctx.fillRect(ox + R(x0 + (x1 - x0) * k) - (wd >> 1), oy + R(y0 + (y1 - y0) * k) - (wd >> 1), wd, wd); } };

    // clock drag cycle: rest, cursor walks to the title bar, drags the pane, drops it, walks back
    const cyc = (t / 1000) % 9, home = [28, 30], away = [34, 8];
    let cl = home, cur = [58, 70], act = 'globe';
    if (cyc < 1.5) { cur = lerp([58, 70], [home[0] + 24, home[1] + 3], ease(cyc / 1.5)); }
    else if (cyc < 2.2) { cur = [home[0] + 24, home[1] + 3]; act = 'clock'; }
    else if (cyc < 4) { const k = ease((cyc - 2.2) / 1.8); cl = lerp(home, away, k); cur = [cl[0] + 24, cl[1] + 3]; act = 'clock'; }
    else if (cyc < 5.2) { cl = away; cur = [away[0] + 24, away[1] + 3]; act = 'clock'; }
    else if (cyc < 6.6) { const k = ease((cyc - 5.2) / 1.4); cl = lerp(away, home, k); cur = [cl[0] + 24, cl[1] + 3]; act = 'clock'; }
    else { cur = lerp([home[0] + 24, home[1] + 3], [58, 70], ease(Math.min(1, (cyc - 6.6) / 1.4))); }

    // paint
    win(0, 0, 56, 46, 'paint', false);
    for (let i = 0; i < 4; i++) box(3, 10 + i * 8, 5, 5, [BLUE, YEL, INK, '#cc3a28'][i]);
    const prog = Math.min(1, (t / 1000 % 7) / 4.5);
    for (let k = 0; k <= prog * 60; k++) { const u = k / 60, x = (1 - u) * (1 - u) * 14 + 2 * u * (1 - u) * 30 + u * u * 50, y = (1 - u) * (1 - u) * 38 + 2 * u * (1 - u) * 4 + u * u * 30; box(x, y, 2.2, 2.2, BLUE); }
    // chart
    win(6, 42, 56, 40, 'chart', false);
    for (let i = 0; i < 16; i++) { const h = (0.25 + 0.75 * Math.abs(Math.sin(t * 0.0009 + i * 0.55))) * 24; box(4 + i * 3.3, 78 - h, 2.4, h, i === 15 ? YEL : BLUE); }
    box(4, 78, 52, 0.8, INK);
    // globe
    win(42, 12, 40, 44, 'globe', act === 'globe');
    box(43.5, 20, 37, 35, '#0a1030');
    const gr = R(15.5), gx = ox + R(61.5), gy = oy + R(37.5), rot = t * 0.0006;
    for (let y = -gr; y <= gr; y++) for (let x = -gr; x <= gr; x++) {
      const nx = x / gr, ny = y / gr, rr = nx * nx + ny * ny; if (rr > 1) continue;
      const nz = Math.sqrt(1 - rr), lon = Math.atan2(nx, nz) + rot, lat = Math.asin(ny);
      const land = Math.sin(lon * 2 + 1) * Math.cos(lat * 1.6) + 0.55 * Math.sin(lon * 3.1 + lat * 2.4) > 0.55, lit = -nx * 0.45 - ny * 0.45 + nz * 0.8;
      ctx.fillStyle = land ? (lit > 0.45 ? '#ece0bc' : lit > 0.1 ? '#cfc197' : '#8d8460') : lit > 0.55 ? '#2a58e0' : lit > 0.2 ? '#1f45b8' : '#14298a';
      ctx.fillRect(gx + x, gy + y, 1, 1);
    }
    // clock
    win(cl[0], cl[1], 40, 46, 'clock', act === 'clock');
    const ccx = cl[0] + 20, ccy = cl[1] + 27;
    disc(ccx, ccy, 16.5, INK); disc(ccx, ccy, 15, '#ffffff');
    for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; line(ccx + Math.sin(a) * 13, ccy - Math.cos(a) * 13, ccx + Math.sin(a) * 14.5, ccy - Math.cos(a) * 14.5, INK); }
    const now = new Date(), sec = now.getSeconds() + now.getMilliseconds() / 1000, min = now.getMinutes() + sec / 60, hr = (now.getHours() % 12) + min / 60;
    const hand = (a, len, c, wd) => line(ccx, ccy, ccx + Math.sin(a) * len, ccy - Math.cos(a) * len, c, wd);
    hand((hr / 12) * 6.283, 8, INK, Math.max(1, ts)); hand((min / 60) * 6.283, 12, INK, Math.max(1, ts)); hand((Math.floor(sec) / 60) * 6.283, 13, BLUE, 1);
    disc(ccx, ccy, 1.3, YEL);
    // cursor
    const cxp = ox + R(cur[0]), cyp = oy + R(cur[1]);
    const arrow = ['X', 'XX', 'XWX', 'XWWX', 'XWWWX', 'XWWWWX', 'XWWWWWX', 'XWWWWXXXX', 'XWWXWX', 'XWX XWX', 'XX  XWX', 'X    XX'];
    arrow.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ' ') { ctx.fillStyle = ch === 'X' ? INK : '#fff'; ctx.fillRect(cxp + i, cyp + j, 1, 1); } }));
  }
  const lerp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];

  const stopScene = runScene(canvas, { px: 3, isStatic, reducedMotion, frame });
  const stopPane = dragPane(doc.querySelector('.hero-season'));
  return () => { stopScene(); stopPane(); };
}

function dragPane(pane) {
  if (!pane) return () => {};
  const at = { x: 0, y: 0 }, set = () => { pane.style.setProperty('--pane-x', at.x + 'px'); pane.style.setProperty('--pane-y', at.y + 'px'); };
  let from = null, moved = 0;
  const down = (e) => {
    if (e.pointerType === 'touch' || e.button !== 0 || e.offsetY > 16 * (pane.getBoundingClientRect().width / pane.offsetWidth)) return;
    from = { x: e.clientX - at.x, y: e.clientY - at.y }; moved = 0;
    pane.setPointerCapture(e.pointerId); pane.classList.add('is-dragging');
  };
  const move = (e) => { if (!from) return; moved = Math.max(moved, Math.hypot(e.clientX - from.x - at.x, e.clientY - from.y - at.y)); at.x = e.clientX - from.x; at.y = e.clientY - from.y; set(); };
  const up = () => { from = null; pane.classList.remove('is-dragging'); };
  const click = (e) => { if (moved > 4) { e.preventDefault(); e.stopPropagation(); } moved = 0; };
  const key = (e) => {
    const d = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key];
    if (e.key === 'Escape') at.x = at.y = 0;
    else if (d && e.shiftKey) { at.x += d[0]; at.y += d[1]; }
    else return;
    e.preventDefault(); set();
  };
  pane.addEventListener('pointerdown', down); pane.addEventListener('pointermove', move); pane.addEventListener('pointerup', up);
  pane.addEventListener('pointercancel', up); pane.addEventListener('click', click, true); pane.addEventListener('keydown', key);
  return () => {
    pane.removeEventListener('pointerdown', down); pane.removeEventListener('pointermove', move); pane.removeEventListener('pointerup', up);
    pane.removeEventListener('pointercancel', up); pane.removeEventListener('click', click, true); pane.removeEventListener('keydown', key);
    pane.classList.remove('is-dragging'); pane.style.removeProperty('--pane-x'); pane.style.removeProperty('--pane-y');
  };
}
