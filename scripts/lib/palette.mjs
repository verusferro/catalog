// Dominant colours of an image: k-means in OKLab on a 200px nearest-neighbour downsample (keeps dither pixels pure), ranked by pixel share.
import sharp from 'sharp';
import { converter, formatHex } from 'culori';

const toLab = converter('oklab');

export async function palette(path, k = 8) {
  const { data, info } = await sharp(path).resize(200, 200, { fit: 'inside', kernel: 'nearest' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = [];
  for (let i = 0; i < data.length; i += info.channels) {
    const c = toLab({ mode: 'rgb', r: data[i] / 255, g: data[i + 1] / 255, b: data[i + 2] / 255 });
    px.push([c.l, c.a, c.b]);
  }
  // deterministic init: k evenly spaced pixels sorted by lightness
  const sorted = [...px].sort((p, q) => p[0] - q[0]);
  let cents = Array.from({ length: k }, (_, i) => sorted[Math.floor((i + 0.5) * sorted.length / k)]);
  let assign = new Array(px.length).fill(0);
  for (let iter = 0; iter < 12; iter++) {
    assign = px.map((p) => { let best = 0, bd = Infinity; cents.forEach((c, j) => { const d = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2; if (d < bd) { bd = d; best = j; } }); return best; });
    cents = cents.map((c, j) => { const m = px.filter((_, i) => assign[i] === j); return m.length ? [0, 1, 2].map((d) => m.reduce((s, p) => s + p[d], 0) / m.length) : c; });
  }
  const counts = cents.map((_, j) => assign.filter((a) => a === j).length);
  const out = cents.map((c, j) => ({ hex: formatHex({ mode: 'oklab', l: c[0], a: c[1], b: c[2] }), share: +(counts[j] / px.length).toFixed(3) }))
    .filter((c) => c.share > 0.005).sort((a, b) => b.share - a.share);
  // merge near-duplicates (ΔOKLab < 0.04)
  const merged = [];
  for (const c of out) {
    const l = toLab(c.hex);
    const twin = merged.find((m) => { const n = toLab(m.hex); return Math.hypot(l.l - n.l, l.a - n.a, l.b - n.b) < 0.04; });
    if (twin) twin.share = +(twin.share + c.share).toFixed(3); else merged.push(c);
  }
  return merged;
}
