#!/usr/bin/env node
// Catalog inbox: receives mixes, feedback, friend submissions and comments from the static catalog site.
// No dependencies. Config via env:
//   PORT (default 8787), HOST (default 127.0.0.1), DATA_DIR (required), KEYS (comma-separated name:secret pairs, e.g. "owner:abc,friend:def")
// Data: DATA_DIR/<item-id>/item.json (+ uploaded files). Reads are public (the board is public); writes need a key.
import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync, createReadStream, statSync } from 'node:fs';
import { join, extname, basename } from 'node:path';

const PORT = +(process.env.PORT ?? 8787);
const HOST = process.env.HOST ?? '127.0.0.1';
const DATA = process.env.DATA_DIR;
if (!DATA) { console.error('DATA_DIR is required'); process.exit(1); }
mkdirSync(DATA, { recursive: true });
const KEYS = new Map((process.env.KEYS ?? '').split(',').filter(Boolean).map((p) => p.split(':')).map(([n, s]) => [s, n]));

const MAX_BODY = 40 * 1024 * 1024;          // whole request
const MAX_FILE = 15 * 1024 * 1024;          // one upload
const MAX_FILES = 12;
const KINDS = new Set(['mix', 'feedback', 'submission', 'comment']);
const IMG = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.avif': 'image/avif', '.mp4': 'video/mp4', '.webm': 'video/webm', '.mov': 'video/quicktime' };
const hits = new Map(); // ip -> [timestamps], 30 writes per 10 min

const str = (v, max = 4000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const slugs = (v) => (Array.isArray(v) ? v : []).map((s) => str(s, 80)).filter((s) => /^[a-z0-9-]+$/.test(s)).slice(0, 3);
const links = (v) => (Array.isArray(v) ? v : []).map((s) => str(s, 2000)).filter((s) => /^https?:\/\//.test(s)).slice(0, 30);
const send = (res, code, body) => { res.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(body)); };

function readItem(id) { try { return JSON.parse(readFileSync(join(DATA, id, 'item.json'), 'utf8')); } catch { return null; } }
function allItems() {
  return readdirSync(DATA, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => readItem(d.name)).filter(Boolean)
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

async function body(req) {
  let size = 0; const chunks = [];
  for await (const c of req) { size += c.length; if (size > MAX_BODY) throw Object.assign(new Error('too large'), { code: 413 }); chunks.push(c); }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

// files: [{ name, data: "data:<mime>;base64,..." | base64 }]
function saveFiles(dir, files) {
  const out = [];
  for (const f of (Array.isArray(files) ? files : []).slice(0, MAX_FILES)) {
    const ext = extname(str(f.name, 200)).toLowerCase();
    if (!IMG[ext]) continue;
    const buf = Buffer.from(String(f.data ?? '').replace(/^data:[^,]*,/, ''), 'base64');
    if (!buf.length || buf.length > MAX_FILE) continue;
    const name = `${String(out.length + 1).padStart(2, '0')}-${basename(str(f.name, 120)).replace(/[^\w.-]+/g, '_')}`;
    writeFileSync(join(dir, name), buf);
    out.push({ name, size: buf.length });
  }
  return out;
}

async function create(req, res, who) {
  const b = await body(req);
  const kind = str(b.kind, 20);
  if (!KINDS.has(kind)) return send(res, 400, { error: 'kind must be mix, feedback, submission or comment' });
  const id = `${new Date().toISOString().slice(0, 10)}-${kind}-${randomBytes(4).toString('hex')}`;
  const item = { id, kind, by: who, created_at: new Date().toISOString(), status: 'new' };
  if (kind === 'mix') Object.assign(item, { slugs: slugs(b.slugs), notes: str(b.notes) });
  if (kind === 'feedback') Object.assign(item, { slug: slugs([b.slug])[0] ?? null, text: str(b.text ?? b.notes) });
  if (kind === 'comment') Object.assign(item, { slug: slugs([b.slug])[0] ?? null, parent: str(b.parent, 80) || null, text: str(b.text), links: links(b.links) });
  if (kind === 'submission') Object.assign(item, { style_name: str(b.style_name, 120), text: str(b.text), links: links(b.links), parent: str(b.parent, 80) || null });
  if (kind === 'mix' && item.slugs.length < 2) return send(res, 400, { error: 'mix needs 2 or 3 slugs' });
  if (kind === 'submission' && !item.style_name && !item.parent) return send(res, 400, { error: 'submission needs style_name (new) or parent (adding to one)' });
  if (item.parent && !/^[\w-]+$/.test(item.parent) || item.parent && !readItem(item.parent)) return send(res, 400, { error: 'parent not found' });
  const dir = join(DATA, id);
  mkdirSync(dir);
  item.files = saveFiles(dir, b.files);
  writeFileSync(join(dir, 'item.json'), JSON.stringify(item, null, 2) + '\n');
  send(res, 201, item);
}

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    const path = url.pathname.replace(/^\/api/, '');
    if (req.method === 'GET' && path === '/health') return send(res, 200, { ok: true });
    if (req.method === 'GET' && path === '/items') {
      const kind = url.searchParams.get('kind'); const slug = url.searchParams.get('slug');
      return send(res, 200, allItems().filter((i) => (!kind || i.kind === kind) && (!slug || i.slug === slug || i.slugs?.includes(slug))));
    }
    let m;
    if (req.method === 'GET' && (m = path.match(/^\/items\/([\w-]+)$/))) { const i = readItem(m[1]); return i ? send(res, 200, i) : send(res, 404, { error: 'not found' }); }
    if (req.method === 'GET' && (m = path.match(/^\/files\/([\w-]+)\/([\w.-]+)$/))) {
      const f = join(DATA, m[1], m[2]);
      if (m[2] === 'item.json' || !existsSync(f) || !IMG[extname(f).toLowerCase()]) return send(res, 404, { error: 'not found' });
      res.writeHead(200, { 'content-type': IMG[extname(f).toLowerCase()], 'content-length': statSync(f).size, 'cache-control': 'public, max-age=86400', 'x-content-type-options': 'nosniff' });
      return createReadStream(f).pipe(res);
    }
    if (req.method === 'POST' && path === '/items') {
      const who = KEYS.get(req.headers['x-catalog-key'] ?? '');
      if (!who) return send(res, 401, { error: 'wrong or missing passcode' });
      const ip = req.headers['x-real-ip'] ?? req.socket.remoteAddress; const now = Date.now();
      const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
      if (recent.length >= 30) return send(res, 429, { error: 'too many requests, try later' });
      hits.set(ip, [...recent, now]);
      return await create(req, res, who);
    }
    send(res, 404, { error: 'not found' });
  } catch (e) {
    send(res, e.code === 413 ? 413 : e instanceof SyntaxError ? 400 : 500, { error: e.code === 413 ? 'too large' : e instanceof SyntaxError ? 'invalid JSON' : 'server error' });
    if (!(e instanceof SyntaxError) && e.code !== 413) console.error(e);
  }
}).listen(PORT, HOST, () => console.log(`inbox on http://${HOST}:${PORT}, data in ${DATA}, ${KEYS.size} key(s)`));
