// Private PR regression helpers. Nothing here publishes or needs a token.
//   node scripts/compare-presentations.mjs families <base-ref>
//       prints "all", "none" or the changed family slugs, from git diff <base-ref>..HEAD
//   node scripts/compare-presentations.mjs diff <base-shots> <current-shots> <out-dir>
//       compares review-presentations.mjs outputs; writes summary.md and changed/ (changed captures only)
// Exit 1 only for functional regressions. Visual changes need a human to look at the artifact.
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const [mode, ...args] = process.argv.slice(2);

if (mode === 'families') {
  const files = execFileSync('git', ['diff', '--name-only', `${args[0]}..HEAD`], { encoding: 'utf8' }).split('\n').filter(Boolean);
  // Anything the runtime, build or this tooling touches can change every style.
  const shared = /^(template\/|scripts\/(build\.mjs|lib\/|review-presentations\.mjs|compare-presentations\.mjs)|package(-lock)?\.json$|\.github\/workflows\/)/;
  const families = new Set();
  let all = false;
  for (const f of files) {
    const m = f.match(/^styles\/([^/]+)\/./);
    if (m) families.add(m[1]);
    else if (f.startsWith('styles/') || shared.test(f)) all = true;
  }
  console.log(all ? 'all' : families.size ? [...families].join(' ') : 'none');
} else if (mode === 'diff') {
  await diff(...args);
} else {
  throw Error('Usage: compare-presentations.mjs families <base-ref> | diff <base-shots> <current-shots> <out-dir>');
}

async function diff(baseDir, curDir, out) {
  // Rendering noise tolerance: per-channel delta, then the share of pixels that must exceed it.
  const CHANNEL = 24, SHARE = 0.0005, MAX_IMAGES = 80;
  const list = async dir => new Set((await readdir(dir)).filter(f => /\.(jpg|png)$/.test(f)));
  const [a, b] = await Promise.all([list(baseDir), list(curDir)]);
  const imageDir = join(out, 'changed');
  await mkdir(imageDir, { recursive: true });
  let written = 0;
  // Copy base/current (and a red diff) for changed captures only, written as found so big pages are not held in memory.
  async function emit(name, status, mask, cur) {
    if (written++ >= MAX_IMAGES) return;
    const dir = join(imageDir, name.replace(/\.[^.]+$/, ''));
    await mkdir(dir, { recursive: true });
    const ext = name.match(/\.[^.]+$/)[0];
    if (status !== 'added') await copyFile(join(baseDir, name), join(dir, `base${ext}`));
    if (status !== 'removed') await copyFile(join(curDir, name), join(dir, `current${ext}`));
    if (!mask) return;
    const px = Buffer.from(cur.data); // current screenshot dimmed, changed pixels red
    for (let p = 0; p < mask.length; p++) {
      const i = p * 4;
      if (mask[p]) { px[i] = 255; px[i + 1] = 0; px[i + 2] = 0; px[i + 3] = 255; }
      else { px[i] = 230 + px[i] / 10; px[i + 1] = 230 + px[i + 1] / 10; px[i + 2] = 230 + px[i + 2] / 10; }
    }
    await sharp(px, { raw: { width: cur.width, height: cur.height, channels: 4 } }).png().toFile(join(dir, 'diff.png'));
  }
  const results = [];
  for (const name of [...new Set([...a, ...b])].sort()) {
    if (!a.has(name)) { results.push({ name, status: 'added' }); await emit(name, 'added'); continue; }
    if (!b.has(name)) { results.push({ name, status: 'removed' }); await emit(name, 'removed'); continue; }
    const load = async dir => { const { data, info } = await sharp(join(dir, name)).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return { data, ...info }; };
    const [x, y] = await Promise.all([load(baseDir), load(curDir)]);
    if (x.width !== y.width || x.height !== y.height) {
      results.push({ name, status: 'resized', note: `${x.width}x${x.height} -> ${y.width}x${y.height}` });
      await emit(name, 'resized');
      continue;
    }
    const mask = Buffer.alloc(x.width * x.height);
    let n = 0, x0 = x.width, y0 = x.height, x1 = -1, y1 = -1;
    for (let i = 0, p = 0; p < mask.length; i += 4, p++) {
      if (Math.abs(x.data[i] - y.data[i]) > CHANNEL || Math.abs(x.data[i + 1] - y.data[i + 1]) > CHANNEL || Math.abs(x.data[i + 2] - y.data[i + 2]) > CHANNEL) {
        mask[p] = 1; n++;
        const px = p % x.width, py = (p - px) / x.width;
        if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py;
      }
    }
    const share = n / mask.length;
    if (share < SHARE) continue;
    results.push({ name, status: 'changed', share, note: `${(share * 100).toFixed(2)}% of pixels, region x ${x0}-${x1}, y ${y0}-${y1} of ${x.width}x${x.height}` });
    await emit(name, 'changed', mask, y);
  }

  const changed = results.sort((p, q) => (q.share ?? 1) - (p.share ?? 1));

  // Interaction and state checks come from report.json, not pixels.
  const rep = async dir => JSON.parse(await readFile(join(dir, 'report.json'), 'utf8').catch(() => '{"captures":[],"errors":[]}'));
  const [rb, rc] = await Promise.all([rep(baseDir), rep(curDir)]);
  const key = c => `${c.width} ${c.route}`;
  const before = new Map(rb.captures.map(c => [key(c), c]));
  const regressions = [], notes = [];
  for (const c of rc.captures) {
    const o = before.get(key(c)), k = key(c);
    if (c.overflow > 0 && c.overflow > (o?.overflow ?? 0)) regressions.push(`${k}: horizontal overflow ${o?.overflow ?? 0} -> ${c.overflow}px`);
    if (c.menuOpened === false) regressions.push(`${k}: Ninth Moon menu did not open`);
    if (c.menu && Object.values(c.menu).some(v => v < 0)) regressions.push(`${k}: menu button outside its card ${JSON.stringify(c.menu)}`);
    if (c.hover !== undefined && c.hover !== c.rest) regressions.push(`${k}: hovering Specimen changed the room ${c.rest} -> ${c.hover}`);
    if (!o) continue;
    const lost = o.sections.filter(s => !c.sections.includes(s));
    if (lost.length) regressions.push(`${k}: sections missing: ${lost.join(', ')}`);
    if (o.current !== c.current) regressions.push(`${k}: current page link "${o.current}" -> "${c.current}"`);
    if (JSON.stringify(o.links) !== JSON.stringify(c.links)) notes.push(`${k}: page links changed`);
    if (o.menu && JSON.stringify(o.menu) !== JSON.stringify(c.menu)) notes.push(`${k}: menu placement ${JSON.stringify(o.menu)} -> ${JSON.stringify(c.menu)}`);
  }
  const baseErrors = new Set(rb.errors.map(e => JSON.stringify(e)));
  for (const e of rc.errors) if (!baseErrors.has(JSON.stringify(e))) regressions.push(`new page or HTTP error: ${e.join(' ')}`);

  const md = [
    '## Presentation comparison',
    `${rc.captures.length} routes captured on this branch, ${rb.captures.length} on the base. ${changed.length} files changed visually (tolerance: ${CHANNEL}/255 per channel, ${SHARE * 100}% of pixels).`,
    rb.chromium !== rc.chromium ? `Chromium differs (${rb.chromium} vs ${rc.chromium}); expect noise.` : '',
    '', regressions.length ? '### Functional regressions' : '### No functional regressions',
    ...regressions.map(r => `- ${r}`),
    notes.length ? '\n### Changed interaction data (review)' : '', ...notes.map(r => `- ${r}`),
    '\n### Changed screenshots',
    changed.length ? '| File | Status | Detail |\n| --- | --- | --- |' : 'None.',
    ...changed.map(r => `| ${r.name} | ${r.status} | ${r.note ?? ''} |`),
    changed.length > MAX_IMAGES ? `\nOnly the first ${MAX_IMAGES} changes (by file name) have images in the artifact.` : '',
    changed.length ? '\nImages are in the artifact `changed/<file>/{base,current,diff}`. Review them before merging; changes are not approved automatically.' : '',
  ].filter(s => s !== '').join('\n');
  await writeFile(join(out, 'summary.md'), md + '\n');
  await writeFile(join(out, 'summary.json'), JSON.stringify({ regressions, notes, changed }, null, 2));
  console.log(md);
  if (regressions.length) process.exitCode = 1;
}
