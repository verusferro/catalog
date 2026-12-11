#!/usr/bin/env node
// Renders covers the way the catalog shows them, for reviewing cover art.
// Usage: node scripts/cover-review.mjs <outdir> [cover paths...]   (default: every styles/**/cover.*)
// Writes <outdir>/shelf.png (all covers at 44 px and 112 px, rounded like the top bar)
// and <outdir>/<name>.png per given cover: 384 px at 0 s, 1.5 s and 3 s into its animation.
// One Chromium; wraps itself in the shared browser lock when run through flock (see AGENTS.md).
import { createServer } from 'node:http';
import { readFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve, extname } from 'node:path';
import sharp from 'sharp';

const ROOT = resolve(import.meta.dirname, '..');
const [out, ...picked] = process.argv.slice(2);
if (!out) { console.error('usage: cover-review.mjs <outdir> [cover paths...]'); process.exit(2); }
mkdirSync(out, { recursive: true });
process.env.PLAYWRIGHT_BROWSERS_PATH ??= join(process.env.HOME, '.local/share/ms-playwright');
const { chromium } = await import('playwright'); // after the env var: playwright reads it on import

const all = [];
for (const s of readdirSync(join(ROOT, 'styles'))) {
  const base = join('styles', s);
  for (const f of ['cover.svg', 'cover.webp', 'cover.png']) if (existsSync(join(ROOT, base, f))) { all.push(join(base, f)); break; }
  const vdir = join(ROOT, base, 'variants');
  if (existsSync(vdir)) for (const v of readdirSync(vdir)) for (const f of ['cover.svg', 'cover.webp', 'cover.png']) if (existsSync(join(vdir, v, f))) { all.push(join(base, 'variants', v, f)); break; }
}
const focus = picked.length ? picked.map((p) => resolve(p).slice(ROOT.length + 1)) : all;

const TYPES = { '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.html': 'text/html' };
const imgs = (list, size, r) => list.map((f) => `<img src="/${f}" width="${size}" height="${size}" style="border-radius:${r}px">`).join('');
const pages = {
  '/shelf.html': `<body style="margin:0;background:#f3f3f3;font:0/0 a"><div style="display:flex;gap:6px;padding:10px">${imgs(all, 44, 8)}</div><div style="display:flex;flex-wrap:wrap;gap:10px;padding:10px">${imgs(all, 112, 12)}</div></body>`,
};
const server = createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (pages[url]) { res.writeHead(200, { 'content-type': 'text/html' }); return res.end(pages[url]); }
  if (url.startsWith('/one/')) { res.writeHead(200, { 'content-type': 'text/html' }); return res.end(`<body style="margin:0;background:#888"><img src="/${url.slice(5)}" width="384" height="384"></body>`); }
  try { res.writeHead(200, { 'content-type': TYPES[extname(url)] ?? 'application/octet-stream' }); res.end(readFileSync(join(ROOT, url))); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const base = `http://localhost:${server.address().port}`;

const browser = await chromium.launch({ args: ['--disable-dev-shm-usage'] });
try {
  const p = await browser.newPage({ viewport: { width: Math.max(800, all.length * 50 + 20), height: 400 }, deviceScaleFactor: 2 });
  await p.goto(base + '/shelf.html'); await p.waitForTimeout(800);
  await p.screenshot({ path: join(out, 'shelf.png'), fullPage: true });
  for (const f of focus) {
    const q = await browser.newPage({ viewport: { width: 384, height: 384 } });
    await q.goto(`${base}/one/${f}`);
    const shots = [];
    for (const t of [0, 1500, 3000]) { await q.waitForTimeout(t ? 1500 : 300); shots.push(await q.screenshot()); }
    await q.close();
    const name = f.replace(/^styles\//, '').replace(/\/cover\.\w+$/, '').replace(/\//g, '--');
    await sharp({ create: { width: 384 * 3 + 16, height: 384, channels: 3, background: '#888' } })
      .composite(shots.map((input, i) => ({ input, left: i * 392, top: 0 }))).png().toFile(join(out, `${name}.png`));
    console.log(join(out, `${name}.png`));
  }
  console.log(join(out, 'shelf.png'));
} finally { await browser.close(); server.close(); }
