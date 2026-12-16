#!/usr/bin/env node
// Ingest one reference into sources/<id>/. Usage:
//   node scripts/ingest.mjs <url|file> [--note "why I saved this"] [--by name] [--all-replies] [--no-extract]
// Prints the source id. Re-ingesting an existing id is a no-op (delete the folder to redo).
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, extname, join, resolve } from 'node:path';
import { homedir } from 'node:os';
import sharp from 'sharp';
import { palette } from './lib/palette.mjs';

process.env.PLAYWRIGHT_BROWSERS_PATH ??= join(homedir(), '.local/share/ms-playwright');
const ROOT = resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const flag = (name) => { const i = args.indexOf(name); return i < 0 ? undefined : args.splice(i, 2)[1]; };
const bool = (name) => { const i = args.indexOf(name); return i >= 0 && !!args.splice(i, 1); };
const note = flag('--note') ?? '';
const by = flag('--by') ?? 'owner';
const allReplies = bool('--all-replies');
const noExtract = bool('--no-extract');
const click = flag('--click'); // text of a button to press after load (intro gates, "Proceed anyway" walls)
const settle = +(flag('--wait') ?? 2500); // ms to wait after load (raise for WebGL scenes)
const input = args[0];
if (!input) { console.error('usage: ingest.mjs <url|file> [--note ..] [--by ..] [--all-replies] [--no-extract] [--click "Enter"] [--wait ms]'); process.exit(2); }

const IMG = /\.(png|jpe?g|webp|gif|avif)$/i;
const VID = /\.(mp4|mov|webm|m4v)$/i;
const slug = (s) => s.toLowerCase().replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

async function download(url, path) {
  const res = await fetch(url, { headers: { 'user-agent': 'style-catalog/1.0 (personal moodboard)' } });
  if (!res.ok) throw new Error(`GET ${url}: ${res.status}`);
  writeFileSync(path, Buffer.from(await res.arrayBuffer()));
}

// Image file → thumb + palette; video → frames + contact sheet. Returns file records.
async function processMedia(dir, file) {
  const path = join(dir, file);
  if (IMG.test(file)) {
    const meta = await sharp(path).metadata();
    await sharp(path).resize({ width: 960, withoutEnlargement: true }).webp({ quality: 82 }).toFile(join(dir, `thumb-${basename(file, extname(file))}.webp`));
    return [{ path: file, kind: 'original', width: meta.width, height: meta.height, palette: await palette(path) },
      { path: `thumb-${basename(file, extname(file))}.webp`, kind: 'thumb' }];
  }
  if (VID.test(file)) {
    const stem = basename(file, extname(file));
    mkdirSync(join(dir, `frames-${stem}`), { recursive: true });
    // every scene change (cuts in edited videos come fast, so a low threshold), plus contact sheets covering the WHOLE video: 16 tiles per sheet, ≤128 tiles total
    execFileSync('ffmpeg', ['-loglevel', 'error', '-i', path, '-vf', "select='gt(scene,0.12)+eq(n,0)',scale=640:-2", '-vsync', 'vfr', '-frames:v', '120', join(dir, `frames-${stem}/%03d.jpg`)]);
    const secs = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path]).toString()) || 60;
    const fps = Math.min(2, 128 / secs).toFixed(3);
    execFileSync('ffmpeg', ['-loglevel', 'error', '-i', path, '-vf', `fps=${fps},scale=320:-2,tile=4x4`, '-vsync', 'vfr', join(dir, `contact-${stem}-%02d.jpg`)]);
    const sheets = readdirSync(dir).filter((f) => f.startsWith(`contact-${stem}-`)).sort();
    return [{ path: file, kind: 'video' }, { path: `frames-${stem}/`, kind: 'frames' }, ...sheets.map((s) => ({ path: s, kind: 'contact-sheet', note: `${fps} fps, 16 tiles per sheet` }))];
  }
  return [{ path: file, kind: 'file' }];
}

function begin(id) {
  const dir = join(ROOT, 'sources', id);
  if (existsSync(join(dir, 'source.json'))) { console.log(id, '(exists)'); process.exit(0); }
  mkdirSync(dir, { recursive: true });
  return dir;
}

// Private fields go to notes.json, which Git ignores (the repo is public); source.json holds the public record.
const PRIVATE = ['submitted_by', 'note', 'capture_notes', 'links', 'posts'];
function finish(dir, record) {
  const full = { captured_at: new Date().toISOString(), submitted_by: by, note, publish_media: true, ...record };
  const notes = Object.fromEntries(PRIVATE.filter((k) => k in full).map((k) => [k, full[k]]));
  for (const k of PRIVATE) delete full[k];
  writeFileSync(join(dir, 'source.json'), JSON.stringify(full, null, 2) + '\n');
  writeFileSync(join(dir, 'notes.json'), JSON.stringify(notes, null, 2) + '\n');
  console.log(record.id);
}

async function ingestX(url) {
  const id = url.match(/status(?:es)?\/(\d+)/)[1];
  const dir = begin(`x-${id}`);
  // fxtwitter (unofficial, no key); the conversation endpoint includes replies.
  const res = await fetch(`https://api.fxtwitter.com/2/conversation/${id}`);
  if (!res.ok) throw new Error(`fxtwitter ${res.status}; fallback: screenshot the post with ingest of its URL as a site`);
  const conv = await res.json();
  writeFileSync(join(dir, 'post.json'), JSON.stringify(conv, null, 2));
  const main = conv.status;
  const replies = (conv.replies ?? []).filter((r) => allReplies || r.author.screen_name === main.author.screen_name);
  const posts = [main, ...replies];
  const files = [];
  for (const p of posts) {
    for (const [i, m] of (p.media?.all ?? []).entries()) {
      const src = m.type === 'photo' ? m.url : (m.variants ?? []).filter((v) => v.content_type === 'video/mp4').sort((a, b) => (b.bitrate ?? 0) - (a.bitrate ?? 0))[0]?.url ?? m.url;
      const ext = m.type === 'photo' ? (extname(new URL(src).pathname) || '.jpg') : '.mp4';
      const name = `${p.id}-${i + 1}${ext}`;
      await download(src, join(dir, name));
      for (const f of await processMedia(dir, name)) files.push({ ...f, post: p.id });
    }
  }
  const links = posts.flatMap((p) => (p.raw_text?.facets ?? []).filter((f) => f.type === 'url').map((f) => f.replacement ?? f.original));
  finish(dir, {
    id: `x-${id}`, type: 'x', url: main.url, title: main.text?.slice(0, 120) || `Post by @${main.author.screen_name}`,
    author: { name: main.author.name, handle: main.author.screen_name, url: main.author.url },
    posts: posts.map((p) => ({ id: p.id, url: p.url, author: p.author.screen_name, text: p.text, created_at: p.created_at })),
    links, files,
  });
}

async function ingestFile(path) {
  const buf = readFileSync(path);
  const id = `file-${createHash('sha256').update(buf).digest('hex').slice(0, 12)}`;
  const dir = begin(id);
  const name = `original${extname(path).toLowerCase() || ''}`;
  // trust bytes, not the extension (chat uploads can be PNGs named .jpg)
  const fmt = IMG.test(path) ? (await sharp(buf).metadata()).format : null;
  const fixed = fmt ? `original.${fmt === 'jpeg' ? 'jpg' : fmt}` : name;
  copyFileSync(path, join(dir, fixed));
  finish(dir, { id, type: VID.test(path) ? 'video' : IMG.test(path) ? 'image' : 'file', url: null, title: basename(path), files: await processMedia(dir, fixed) });
}

async function ingestSite(url) {
  const wb = url.match(/web\.archive\.org\/web\/(\d+)[a-z_]*\/(.+)$/);
  const id = wb ? `site-${slug(wb[2])}-${wb[1].slice(0, 8)}` : `site-${slug(url)}-${new Date().toISOString().slice(0, 10).replaceAll('-', '')}`;
  const dir = begin(id);
  // Wayback: use the toolbar-free if_ form so screenshots show only the page
  const target = wb ? `https://web.archive.org/web/${wb[1]}if_/${wb[2]}` : url;
  const { chromium } = await import('playwright');
  // no GPU in the container: software WebGL so three.js/canvas sites render instead of erroring
  const browser = await chromium.launch({ args: ['--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader-webgl', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const files = [];
  let title = url;
  for (const [name, viewport] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: name === 'mobile' ? 2 : 1, isMobile: name === 'mobile', hasTouch: name === 'mobile', recordVideo: name === 'desktop' ? { dir, size: viewport } : undefined });
    const page = await ctx.newPage();
    // heavy WebGL pages can crash the renderer (little RAM, software GL): keep whatever was captured so far
    try {
      await page.goto(target, { waitUntil: 'networkidle', timeout: 90_000 }).catch((e) => console.error('nav:', e.message.split('\n')[0]));
      if (click) await page.getByText(click, { exact: false }).first().click({ timeout: 10_000 }).catch(() => console.error(`--click: "${click}" not found`));
      await page.waitForTimeout(settle);
      title = await page.title();
      await page.screenshot({ path: join(dir, `${name}.png`), timeout: 60_000 });
      if (name === 'desktop') {
        // slow scroll so scroll-triggered motion plays in the recording, keeping a viewport shot every screen
        // pages that scroll an inner container (app shells, tern) report a 900px document: measure the tallest scroller instead
        await page.mouse.move(720, 450);
        const { h, inner } = await page.evaluate(() => {
          const doc = document.documentElement.scrollHeight;
          let best = 0;
          for (const el of document.querySelectorAll('*')) {
            if (el.scrollHeight > el.clientHeight + 50 && /auto|scroll/.test(getComputedStyle(el).overflowY)) best = Math.max(best, el.scrollHeight);
          }
          return { h: Math.min(Math.max(doc, best), 20000), inner: best > doc };
        });
        const shots = [];
        let last = '';
        for (let y = 0; y < h; y += 900) {
          const shot = await page.screenshot({ timeout: 60_000 });
          const sig = createHash('md5').update(shot).digest('hex');
          if (sig === last) break; // wheel stopped moving anything
          last = sig;
          shots.push(shot);
          for (let s = 0; s < 3; s++) { await page.mouse.wheel(0, 300); await page.waitForTimeout(300); }
          await page.waitForTimeout(400);
        }
        await page.evaluate(() => scrollTo(0, 0));
        await page.waitForTimeout(500);
        const stitch = () => sharp({ create: { width: 1440, height: shots.length * 900, channels: 3, background: '#fff' } })
          .composite(shots.map((input, i) => ({ input, left: 0, top: i * 900 }))).png().toFile(join(dir, 'desktop-full.png'));
        if (inner) await stitch(); // a full-page screenshot cannot see inside an inner scroller
        else {
          try { await page.screenshot({ path: join(dir, 'desktop-full.png'), fullPage: true, clip: { x: 0, y: 0, width: 1440, height: h } }); }
          catch { await stitch(); } // some animated pages refuse a full-page capture
        }
      }
    } catch (e) { console.error(`${name} capture stopped early:`, e.message.split('\n')[0]); }
    const video = page.video();
    await ctx.close().catch(() => {});
    if (video) { const v = await video.path().catch(() => null); if (v && existsSync(v)) execFileSync('mv', [v, join(dir, 'scroll.webm')]); }
  }
  await browser.close();
  for (const f of ['desktop.png', 'mobile.png', 'desktop-full.png']) if (existsSync(join(dir, f))) files.push(...await processMedia(dir, f));
  if (existsSync(join(dir, 'scroll.webm'))) files.push({ path: 'scroll.webm', kind: 'video' });
  if (!noExtract) {
    // designlang: measured tokens, motion, hover/focus states, DESIGN.md draft
    try {
      execFileSync('npx', ['designlang', target, '-o', join(dir, 'extraction'), '-n', 'site', '-w', '1440', '--height', '900', '--wait', '2500',
        '--motion-runtime', '--interactions', '--palette', '12', '--no-history', '--no-credit', '--no-prompts', '-q'], { cwd: ROOT, stdio: 'inherit', timeout: 300_000 });
      files.push({ path: 'extraction/', kind: 'extraction' });
    } catch (e) { console.error('designlang failed (screenshots kept):', e.message.split('\n')[0]); }
  }
  finish(dir, { id, type: 'site', url, archived_from: wb ? wb[2] : undefined, archived_at: wb?.[1], title, files });
}

if (/^https?:\/\/(x|twitter|mobile\.twitter)\.com\/.+\/status/.test(input)) await ingestX(input);
else if (/^https?:\/\//.test(input)) await ingestSite(input);
else await ingestFile(resolve(input));
