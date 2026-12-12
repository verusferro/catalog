#!/usr/bin/env node
// Cold agent discovery check, HTTP only. Usage: node scripts/check-discovery.mjs http://127.0.0.1:8932
// Starts at the catalog root, follows only what the built files advertise, resolves one real variant (or style)
// down to its component CSS, tokens, assets and source, and rebuilds that component in a scratch folder.
// Serve a build first: npm run check -- --out "$d/web" --base http://127.0.0.1:8932 && python3 -m http.server 8932 --directory "$d/web"
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const base = new URL(process.argv[2] ?? '').origin;
const failures = [];
const ok = (cond, msg) => { if (!cond) failures.push(msg); };
const seen = new Map();
// URLs in the files carry the build's --base; fetch them from the server under test
const local = (u) => { const x = new URL(u, base); return `${base}${x.pathname}${x.search}`; };
// At most 8 requests in flight: simple static servers (python -m http.server in CI) reset connections under bursts
let active = 0;
const queue = [];
async function limited(url) {
  if (active >= 8) await new Promise((go) => queue.push(go));
  active++;
  try { const r = await fetch(url); const buf = Buffer.from(await r.arrayBuffer()); return { ok: r.ok, status: r.status, buf, body: buf.toString('utf8') }; }
  finally { active--; queue.shift()?.(); }
}
async function get(u) {
  const url = local(u);
  if (!seen.has(url)) seen.set(url, limited(url));
  const r = await seen.get(url);
  ok(r.ok, `GET ${u} -> ${r.status}`);
  return r;
}
const getJson = async (u) => { const r = await get(u); try { return JSON.parse(r.body); } catch { failures.push(`${u}: not JSON`); return null; } };
const all = (urls) => Promise.all(urls.map(get));

// 1. root: machine links in <head>, nothing in the visitor shell that opens reference pages
const root = (await get('/')).body;
const head = root.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? '';
const rel = (href) => new RegExp(`<link[^>]+rel="alternate"[^>]+href="${href}"`).test(head);
ok(rel('/styles.json'), 'root <head> has no rel=alternate /styles.json');
ok(rel('/llms.txt'), 'root <head> has no rel=alternate /llms.txt');
const app = (await get(/<script[^>]+src="(\/catalog-ui\/app\.js[^"]*)"/.exec(root)?.[1] ?? '/catalog-ui/app.js')).body;
for (const [where, text] of [['/', root], ['/board/', (await get('/board/')).body], ['app.js', app]]) {
  ok(!/>\s*Details\s*</.test(text) && !/['"`]Details['"`]/.test(text), `${where}: a Details control is exposed`);
  ok(!/href=["'`]\/s\//.test(text), `${where}: links to a /s/ reference page`);
}

// 2. llms.txt and the manifest
const llms = (await get('/llms.txt')).body;
ok(llms.length < 20000, `llms.txt is ${llms.length} bytes; keep it compact`);
ok(/\/styles\.json/.test(llms) && /\/sources\.json/.test(llms) && /\/template\/CONTRACT\.md/.test(llms), 'llms.txt must name styles.json, sources.json and CONTRACT.md');
const manifest = await getJson('/styles.json');
assert(Array.isArray(manifest) && manifest.length, 'styles.json is empty');
const flat = manifest.flatMap((e) => [e, ...(e.variants ?? [])]).filter((e) => e.slug !== 'default');
assert.equal(new Set(flat.map((e) => e.slug)).size, flat.length, 'duplicate slugs in styles.json');
for (const e of flat) ok(llms.includes(e.slug), `llms.txt does not list ${e.slug}`);

// 3. every style resolves: json, ordered CSS, parts and their dependencies, notes, assets, behavior
const docs = new Map();
await Promise.all(flat.map(async (e) => {
  const d = await getJson(e.json);
  if (!d) return;
  docs.set(e.slug, d);
  ok(d.slug === e.slug && d.use, `${e.slug}: style.json has no use block`);
  ok(JSON.stringify(d.use.load.css) === JSON.stringify(e.load.css), `${e.slug}: manifest load.css differs from style.json`);
  if (d.parent) ok(d.use.load.css.length === 2 && d.inherits?.from === d.parent, `${e.slug}: variant must load parent then own css`);
  const parts = Object.values(d.use.parts);
  await all([...d.use.load.css, ...d.use.load.js, ...parts.flatMap((p) => [...p.css, ...p.md, ...p.needs]), ...d.use.assets.map((a) => a.url), ...d.use.behavior.imports,
    ...Object.values(d.use.behavior.presentations).map((p) => p.js), ...d.palettes.map((p) => p.preview), ...[e.cover_art, d.urls.contract, d.urls.page].filter(Boolean)]);
}));

// 4. sources: one canonical record per reference, nothing private
const srcs = await getJson('/sources.json');
const byId = new Map(srcs.map((s) => [s.id, s]));
const FORBIDDEN = new Set(['note', 'capture_notes', 'submitted_by', 'links', 'posts']);
const scan = (v, where) => { if (Array.isArray(v)) v.forEach((x) => scan(x, where)); else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) { ok(!FORBIDDEN.has(k), `${where}: private key "${k}"`); scan(x, where); } };
scan(manifest, 'styles.json'); scan(srcs, 'sources.json'); docs.forEach((d, slug) => scan(d, `${slug}/style.json`));
ok(new Set(srcs.map((s) => s.id)).size === srcs.length, 'sources.json repeats an id');
for (const [slug, d] of docs) for (const id of d.use.sources) ok(byId.has(id), `${slug}: source ${id} missing from sources.json`);
for (const s of srcs) {
  ok(new URL(s.page).hash === `#${s.id}` && new URL(s.page).pathname === '/sources/', `${s.id}: page anchor is ${s.page}`);
  for (const u of s.used_by) ok(docs.has(u.slug), `${s.id}: used_by ${u.slug} is not a style`);
}
await all(srcs.flatMap((s) => s.media.slice(0, 1)));
for (const p of ['/sources/', '/coverage/', ...[...docs.values()].slice(0, 3).map((d) => d.urls.page)]) await get(p);

// 5. cold slice: one variant (else style) with its own component CSS, rebuilt standalone from fetched metadata only
const CATS = ['components', 'widgets', 'layout', 'data', 'reading', 'interaction'];
const own = (d) => CATS.find((c) => d.provides.includes(c)); // a layer's own rules; inherited ones also resolve
const ordered = flat.map((e) => docs.get(e.slug)).filter(Boolean); // manifest order, not fetch order
const pick = ordered.find((d) => d.parent && own(d)) ?? ordered.find(own);
assert(pick, 'no style provides component-like CSS');
const cat = own(pick);
const need = ['tokens', cat].filter((c) => pick.use.parts[c]);
const dir = mkdtempSync(join(tmpdir(), 'catalog-reuse-'));
const save = async (u) => { const p = join(dir, new URL(u).pathname.slice(1)); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, (await get(u)).buf); return p; };
const bundle = [];
for (const c of need) for (const u of pick.use.parts[c].css) { await save(u); bundle.push(`@import url("${new URL(u).pathname}");`); }
const needs = [...new Set(need.flatMap((c) => pick.use.parts[c].needs))];
for (const u of needs) await save(u);
const html = `<!doctype html><meta charset="utf-8"><title>${pick.name} ${cat}</title><link rel="stylesheet" href="reuse.css"><body class="page"><button class="btn">Play</button>\n`;
writeFileSync(join(dir, 'reuse.css'), `${bundle.join('\n')}\n`);
writeFileSync(join(dir, 'index.html'), html);
for (const c of need) for (const u of pick.use.parts[c].css) {
  const css = readFileSync(join(dir, new URL(u).pathname.slice(1)), 'utf8');
  ok((css.match(/\{/g) ?? []).length === (css.match(/\}/g) ?? []).length, `${u}: unbalanced braces`);
}
// presentations: the module must really export the host the metadata names
for (const [host, p] of Object.entries(pick.use.behavior.presentations)) {
  const files = [p.js, ...pick.use.behavior.imports];
  for (const u of files) await save(u.replace(/\?.*/, ''));
  const mod = await import(`${pathToFileURL(join(dir, new URL(p.js).pathname.slice(1))).href}?c=${Date.now()}`).catch((e) => { failures.push(`${p.js}: import failed: ${e.message}`); return null; });
  if (mod) ok(typeof mod.presentations?.[host] === 'function', `${p.js} does not export presentations["${host}"]`);
}
const origin = pick.use.sources.map((id) => byId.get(id)).filter(Boolean);
ok(origin.length && origin.every((s) => /^https?:/.test(s.url)), `${pick.slug}: no resolvable source with an original link`);
// components: every declared one must resolve to fetchable markup, CSS, dependencies, module, mount helper and demo
const comps = [...docs.values()].flatMap((d) => Object.entries(d.use.components ?? {}).map(([h, c]) => [d.slug, h, c]));
for (const [slug, h, c] of comps) {
  await all([c.markup, ...c.css, ...c.needs, c.js.module, c.runtime, c.demo]);
  ok((await get(c.markup)).body.includes(`data-component="${h}"`), `${slug}: ${c.markup} is not the ${h} host`);
  ok((await get(c.runtime)).body.includes('export function present'), `${c.runtime}: no present export`);
}
ok(comps.length, 'no style declares a reusable component');

console.log(`Cold start: ${base}/ -> ${flat.length} style layer(s), ${srcs.length} source(s), ${seen.size} URLs fetched`);
console.log(`Reuse: ${pick.slug} ${cat}: ${pick.use.parts[cat].css.join(' + ')} (+ tokens, ${needs.length} dependency file(s), ${pick.use.assets.length} asset(s)) -> ${dir}`);
console.log(`Source: ${origin.map((s) => `${s.id} ${s.url} (${s.limits.join('; ') || 'no limits'}) ${s.page}`).join('\n        ')}`);
const uniq = [...new Set(failures)];
if (uniq.length) { console.error(`FAIL ${uniq.length}:\n${uniq.map((f) => `  - ${f}`).join('\n')}`); process.exit(1); }
console.log('OK');
