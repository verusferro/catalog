#!/usr/bin/env node
// Build the catalog site. Usage:
//   node scripts/build.mjs                 build to /tmp/catalog-build, then rsync into site/
//   node scripts/build.mjs --check         validate and build to /tmp/catalog-build only
//   node scripts/build.mjs --out <dir>     build into <dir> only (no rsync)
//   --styles <dir> --sources <dir> --template <dir>   input folders (defaults: styles/, sources/, template/)
//   --base <url>                           absolute URL prefix in llms.txt and JSON (default https://catalog.verusferro.com)
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, extname, join, relative, resolve } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { marked } from 'marked';
import sharp from 'sharp';
import { converter } from 'culori';

const ROOT = resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const arg = (name) => { const i = args.indexOf(name); return i < 0 ? undefined : args[i + 1]; };
const dirArg = (name, dflt) => resolve(arg(name) ?? dflt);
const check = args.includes('--check');
const OUT = dirArg('--out', '/tmp/catalog-build');
const STYLES = dirArg('--styles', join(ROOT, 'styles'));
const SOURCES = dirArg('--sources', join(ROOT, 'sources'));
const TEMPLATE = dirArg('--template', join(ROOT, 'template'));
const BASE = (arg('--base') ?? 'https://catalog.verusferro.com').replace(/\/+$/, '');
const UI = join(ROOT, 'catalog-ui');
const SITE = join(ROOT, 'site');
const deploy = !check && !args.includes('--out');
if (OUT === SITE) { console.error('Build into a temp folder, not site/ (it is live).'); process.exit(2); }

const BIG = 3 * 1024 * 1024; // originals above this ship as their webp thumb only
const IMG = /\.(png|jpe?g|webp|gif|avif)$/i;
const STATUSES = ['published', 'draft'];
// What a palette rule may set (CONTRACT §1): colour, texture, filters, scene interaction; contract tokens for type, shape, space, motion and icons are off limits.
const PALETTE_PROPS = /^(color|color-scheme|background(-[a-z-]+)?|border(-(top|right|bottom|left|block|inline)(-(start|end))?)?-color|outline-color|box-shadow|text-shadow|text-decoration-color|filter|backdrop-filter|-webkit-backdrop-filter|opacity|mix-blend-mode|accent-color|caret-color|fill|stroke|stop-color|scrollbar-color|animation(-[a-z-]+)?|cursor|touch-action|user-select|-webkit-user-select|image-rendering)$/;
const PALETTE_BANNED_TOKENS = /^--(font-|fw-|ls-|lh-|tt-|fs-|r-|bw$|border-style$|divider$|sp$|container$|gutter$|section-gap$|dur-|ease-|measure$|scrollbar-width$|icon-)/;
const paletteProp = (prop) => (prop.startsWith('--') ? !PALETTE_BANNED_TOKENS.test(prop) : PALETTE_PROPS.test(prop));
// Coverage groups and categories as in template/CONTRACT.md §5: [group, [[category, definition]]].
const GROUPS = [
  ['Look', [['palette', 'colour roles, light/dark'], ['typography', 'families, scale, case, tracking'], ['icons', 'custom icon set and icon styling'], ['imagery', 'photo treatment, textures, patterns, illustration'], ['scene', '3D/WebGL/WebGPU/canvas hero scenes drawn by style.js']]],
  ['Build', [['layout', 'grid, density, app shells, page structure'], ['components', 'buttons, forms, cards, navigation, feedback'], ['widgets', 'player, calendar, chat, notifications, clock'], ['data', 'charts, stats, tables'], ['reading', 'long-form type, TOC, progress, scrollbar, selection'], ['mobile', 'dedicated phone UI (different chrome, layout, or scene on mobile; not basic reflow)']]],
  ['Move', [['motion', 'page and section entrances, ambient animations, transitions, timing and easing'], ['interaction', 'micro-interactions: hover/press feedback, toggles, menus, focus rings, cursor']]],
];
const CATEGORIES = GROUPS.flatMap(([, cs]) => cs.map(([c]) => c));
const label = (c) => (c === 'interaction' ? 'micro-interactions' : c);
const COVERS = ['cover.svg']; // the style's square cover art (raster art goes inside it as a data-URI <image>)
const LEVELS = ['sourced', 'derived', 'default'];
const PART_NAMES = ['tokens', ...CATEGORIES];
const MARKER = /^[ \t]*\/\*\s*@category\s+(\S+?)\s*\*\/[ \t]*$/gm;

// ---------- load + validate ----------
const errors = [];
const day = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v == null ? '' : String(v));
const dirs = (d) => (existsSync(d) ? readdirSync(d, { withFileTypes: true }).filter((e) => e.isDirectory() && !e.name.startsWith('.')).map((e) => e.name) : []);
const slugify = (t) => t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
// DESIGN.md heading -> coverage category, where the match is obvious.
const categoryOf = (title) => {
  const t = title.toLowerCase();
  if (/^colou?r/.test(t)) return 'palette';
  if (/^(type|typography|font)/.test(t)) return 'typography';
  return CATEGORIES.find((c) => t.startsWith(c.replace(/s$/, ''))) ?? null;
};

// style.css -> Map(part name -> css). Text before the first marker goes to tokens.
function splitCss(css) {
  const parts = new Map();
  const add = (name, text) => { if (text.trim()) parts.set(name, `${parts.get(name) ?? ''}${text.trim()}\n`); };
  let name = 'tokens';
  let last = 0;
  for (const m of css.matchAll(MARKER)) {
    add(name, css.slice(last, m.index));
    name = m[1];
    last = m.index + m[0].length;
  }
  add(name, css.slice(last));
  return parts;
}
// Parts live one folder down (parts/), so the style's relative url()/@import paths need ../
const rebase = (css) => css
  .replace(/url\(\s*(['"]?)(?![a-z][a-z0-9+.-]*:|\/|#|%23)([^'")]+)\1\s*\)/gi, 'url($1../$2$1)')
  .replace(/@import\s+(['"])(?![a-z][a-z0-9+.-]*:|\/)/gi, '@import $1../');

// DESIGN.md -> { md, frontmatter, tokens, body, intro, sections[{title, slug, category, md}] }
function parseDesign(md, where) {
  const fm = md.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  let tokens = null;
  if (fm) try { tokens = parseYaml(fm[1]); } catch (e) { errors.push(`${where}/DESIGN.md front matter: ${e.message}`); }
  const body = fm ? md.slice(fm[0].length) : md;
  let intro = '';
  const sections = [];
  const seen = new Set();
  for (const t of marked.lexer(body)) {
    if (t.type === 'heading' && t.depth === 2) {
      let slug = slugify(t.text);
      for (let n = 2; seen.has(slug); n++) slug = `${slugify(t.text)}-${n}`;
      seen.add(slug);
      sections.push({ title: t.text, slug, category: categoryOf(t.text), md: t.raw });
    } else if (sections.length) sections.at(-1).md += t.raw;
    else intro += t.raw;
  }
  return { md, frontmatter: fm?.[1] ?? null, tokens, body, intro, sections };
}

const sources = new Map();
for (const id of dirs(SOURCES)) {
  const file = join(SOURCES, id, 'source.json');
  if (!existsSync(file)) continue;
  try { sources.set(id, JSON.parse(readFileSync(file, 'utf8'))); } catch (e) { errors.push(`sources/${id}/source.json: ${e.message}`); }
}

const SLUG = /^[a-z0-9][a-z0-9-]*$/; // template.js validates ?style= with the same pattern (per path segment)

// One style folder (style.yaml) or one variant folder (variant.yaml, given its parent). null = work in progress.
async function loadStyle(dir, slug, parent) {
  const file = parent ? 'variant.yaml' : 'style.yaml';
  const where = `styles/${slug}`;
  // a style session writes the yaml last, so a folder without one is work in progress, not an error
  if (!existsSync(join(dir, file))) { console.warn(`${where}: no ${file} yet, skipped`); return null; }
  if (!SLUG.test(basename(dir))) errors.push(`${where}: folder name must match ${SLUG}`);
  // a variant is served at /styles/<parent>/<variant>/, next to the parent's own folders
  if (parent && ['assets', 'parts', 'sections', 'versions', 'variants'].includes(basename(dir))) errors.push(`${where}: "${basename(dir)}" is reserved`);
  let meta;
  try { meta = parseYaml(readFileSync(join(dir, file), 'utf8')) ?? {}; } catch (e) { errors.push(`${where}/${file}: ${e.message}`); return null; }
  for (const key of ['name', 'summary', 'status', 'version']) if (meta[key] == null || meta[key] === '') errors.push(`${where}/${file}: missing "${key}"`);
  if (meta.status && !STATUSES.includes(meta.status)) errors.push(`${where}/${file}: status must be ${STATUSES.join(' or ')}, got "${meta.status}"`);
  for (const s of meta.sources ?? []) if (!sources.has(s.id)) errors.push(`${where}/${file}: source "${s.id}" not found in ${SOURCES}`);
  const cov = meta.coverage ?? {};
  if (typeof cov !== 'object' || Array.isArray(cov)) errors.push(`${where}/${file}: coverage must be a map of category: level`);
  else for (const [k, v] of Object.entries(cov)) {
    if (!CATEGORIES.includes(k)) errors.push(`${where}/${file}: coverage has unknown category "${k}" (known: ${CATEGORIES.join(', ')})`);
    else if (!LEVELS.includes(v)) errors.push(`${where}/${file}: coverage.${k} must be ${LEVELS.join('|')}, got "${v}"`);
  }
  // alternate palettes: CSS under :root[data-palette="<id>"] (CONTRACT §1). A variant sits on its parent's CSS, so it inherits them.
  const palettes = meta.palettes ?? parent?.palettes ?? [];
  if (!Array.isArray(palettes)) errors.push(`${where}/${file}: palettes must be a list of { id, name, dark?, palette? }`);
  else palettes.forEach((pl, i) => {
    if (!SLUG.test(pl?.id ?? '')) errors.push(`${where}/${file}: palettes[${i}].id must match ${SLUG}`);
    if (!pl?.name) errors.push(`${where}/${file}: palettes[${i}] missing "name"`);
    if (palettes.findIndex((x) => x?.id === pl?.id) !== i) errors.push(`${where}/${file}: palette id "${pl?.id}" repeats`);
  });
  // every colour list names its page, text and signature colours: the catalog's palette dots are picked by role (CONTRACT §1)
  for (const [label, list] of [['palette', meta.palette], ...(Array.isArray(palettes) && meta.palettes ? palettes.map((pl) => [`palettes.${pl?.id}`, pl?.palette]) : [])]) {
    if (!Array.isArray(list) || !list.length) continue;
    const roles = list.map((c) => String(c?.role ?? '').toLowerCase());
    const missing = [[/\bpage\b|background|backdrop/, 'page (or background)'], [/\btext\b|\bink\b/, 'text (or ink)'], [/accent|primary/, 'accent (or primary)']]
      .filter(([re]) => !roles.some((r) => re.test(r))).map(([, name]) => name);
    if (missing.length) errors.push(`${where}/${file}: ${label} needs a colour whose role says ${missing.join(', ')} (CONTRACT §1)`);
  }
  if ('themes' in meta) errors.push(`${where}/${file}: "themes" is replaced by "dark: true" and "palettes" (CONTRACT §1)`);
  let css = null;
  if (!existsSync(join(dir, 'style.css'))) errors.push(`${where}: missing style.css`);
  else {
    css = readFileSync(join(dir, 'style.css'), 'utf8');
    for (const m of css.matchAll(/@category\s+([^\s*]+)/g)) {
      if (!PART_NAMES.includes(m[1])) errors.push(`${where}/style.css: marker "@category ${m[1]}" is not a known category (known: ${PART_NAMES.join(', ')})`);
    }
    // palettes change colour, texture and the scene only (CONTRACT §1); geometry, type or layout changes belong in a variant
    for (const [, sel, body] of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{};]*\[data-palette=[^{}]*)\{([^{}]*)\}/g)) {
      for (const decl of body.replace(/url\([^)]*\)|"[^"]*"|'[^']*'/g, '""').split(';')) {
        const prop = decl.split(':')[0].trim().toLowerCase();
        if (prop && !paletteProp(prop)) errors.push(`${where}/style.css: "${prop}" in palette rule "${sel.trim().slice(0, 80)}": a palette may only change colour, texture, filters and the scene; size, spacing, shape, type or layout need a variant (CONTRACT §1)`);
      }
    }
  }
  const design = existsSync(join(dir, 'DESIGN.md')) ? parseDesign(readFileSync(join(dir, 'DESIGN.md'), 'utf8'), where) : null;
  const cover = COVERS.find((f) => existsSync(join(dir, f))) ?? null;
  if (cover) {
    // house rules (style-extract skill): square 256 viewBox, lettering as paths (an SVG shown as an image can't load web fonts)
    const svg = readFileSync(join(dir, cover), 'utf8');
    if (!/viewBox="0 0 256 256"/.test(svg)) errors.push(`${where}/${cover}: needs viewBox="0 0 256 256"`);
    if (/<text[\s>]/.test(svg)) errors.push(`${where}/${cover}: <text> renders in whatever font the device has; draw the name with scripts/text-path.py`);
  }
  const own = CATEGORIES.filter((c) => LEVELS.includes(cov?.[c]));
  return {
    ...meta, slug, dir, css, design, cover, palettes: Array.isArray(palettes) ? palettes : [], dark: meta.dark ?? parent?.dark ?? false, created: day(meta.created ?? parent?.created), updated: day(meta.updated ?? parent?.updated),
    // a variant inherits the parent's levels and identity data unless it sets its own
    coverage: Object.fromEntries(CATEGORIES.map((c) => [c, own.includes(c) ? cov[c] : parent?.coverage[c] ?? 'default'])),
    hasJs: existsSync(join(dir, 'style.js')),
    ...(parent && {
      parent, vslug: basename(dir), overrides: own, ownPalette: !!meta.palette,
      palette: meta.palette ?? parent.palette, fonts: meta.fonts ?? parent.fonts, tags: meta.tags ?? parent.tags, good_for: meta.good_for ?? parent.good_for,
      sources: meta.sources ?? [],
    }),
  };
}

const styles = [];
for (const slug of dirs(STYLES)) {
  if (slug === 'default') { errors.push(`styles/${slug}: "default" is reserved for the template base`); continue; }
  const dir = join(STYLES, slug);
  const s = await loadStyle(dir, slug, null);
  if (!s) continue;
  s.variants = [];
  for (const v of dirs(join(dir, 'variants')).sort()) {
    const x = await loadStyle(join(dir, 'variants', v), `${slug}/${v}`, s);
    if (x) s.variants.push(x);
  }
  if (s.default_variant && !s.variants.some((v) => v.vslug === s.default_variant)) errors.push(`styles/${slug}/style.yaml: default_variant "${s.default_variant}" is not a variant`);
  styles.push(s);
}
const every = styles.flatMap((s) => [s, ...s.variants]); // parents, each followed by its variants
const slugs = new Set(every.map((s) => s.slug));
for (const s of every) {
  for (const ref of [s.forked_from, ...(s.mixed_from ?? [])].filter(Boolean)) {
    if (!slugs.has(ref)) errors.push(`styles/${s.slug}/${s.parent ? 'variant' : 'style'}.yaml: style "${ref}" (forked_from/mixed_from) not found`);
  }
}
if (!existsSync(join(TEMPLATE, 'index.html'))) errors.push(`${TEMPLATE}/index.html not found`);
if (errors.length) {
  console.error(`Build failed, ${errors.length} problem(s):\n${errors.map((e) => `  - ${e}`).join('\n')}`);
  process.exit(1);
}

styles.sort((a, b) => a.name.localeCompare(b.name)); // a stable order: revising a style must not move it in the Switcher
const DEFAULT = {
  slug: 'default', name: 'Default', summary: 'The template with no style applied.', status: 'published', version: 1,
  dir: TEMPLATE, cover: existsSync(join(TEMPLATE, 'cover.svg')) ? 'cover.svg' : null,
  palette: [], fonts: {}, tags: {}, good_for: [], forked_from: null, mixed_from: [], palettes: [], dark: false, coverage: Object.fromEntries(CATEGORIES.map((c) => [c, 'default'])),
};
const all = [DEFAULT, ...styles];

// Per-style URLs and parts, shared by HTML and JSON.
for (const s of every) {
  const p = `/styles/${s.slug}`;
  // Cloudflare caches css/js for hours: version every style asset URL by content hash
  const fileHash = (f) => (existsSync(join(s.dir, f)) ? createHash('sha256').update(readFileSync(join(s.dir, f))).digest('hex').slice(0, 10) : null);
  s.v = { css: fileHash('style.css'), js: fileHash('style.js') };
  s.parts = s.css ? splitCss(s.css) : new Map();
  s.urls = {
    page: `/s/${s.slug}/`, preview: `/template/?style=${s.slug}`, contract: '/template/CONTRACT.md', json: `${p}/style.json`, css: `${p}/style.css?v=${s.v.css}`,
    js: s.hasJs ? `${p}/style.js?v=${s.v.js}` : null, design_md: s.design ? `${p}/DESIGN.md` : null,
    // parents come first in `every`, so their urls exist
    ...(s.parent && { base_css: s.parent.urls.css, base_js: s.parent.urls.js }),
  };
  s.sectionUrl = (sec) => `${p}/sections/${sec.slug}.md`;
  s.partOf = (name) => {
    const sec = s.design?.sections.find((x) => x.category === name && name !== 'tokens');
    return {
      css: s.parts.has(name) ? `${p}/parts/${name}.css` : null,
      md: sec ? s.sectionUrl(sec) : null,
      level: name === 'tokens' ? null : s.coverage[name],
    };
  };
}

// ---------- helpers ----------
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const abs = (path) => (path ? BASE + path : null);
const write = (path, text) => { mkdirSync(join(OUT, path, '..'), { recursive: true }); writeFileSync(join(OUT, path), text); };
const json = (path, data) => write(path, `${JSON.stringify(data, null, 2)}\n`);
const frameUrl = (slug, still, palette) => `/template/?style=${encodeURIComponent(slug).replace(/%2F/g, '/')}${still ? '&static=1' : ''}${palette ? `&palette=${palette}` : ''}`;
// for the catalog's palette picker: [id, name, swatch colours]
const toOklch = converter('oklch');
// a palette is drawn as a tiny page: [page, text, accent], picked by role. The accent is the primary/main
// accent role, else another accent, else the most saturated colour that is neither page nor text.
function swatch(list) {
  const cs = (list ?? []).map((c) => ({ hex: c.hex, role: String(c.role ?? '').toLowerCase(), ...toOklch(c.hex) })).filter((c) => c.l != null);
  if (cs.length < 3) return cs.map((c) => c.hex);
  const page = cs.find((c) => /\bpage\b|background|backdrop/.test(c.role)) ?? cs[0];
  const contrast = (c) => Math.abs(c.l - page.l);
  const text = cs.find((c) => c !== page && /\btext\b|\bink\b/.test(c.role) && !/secondary|muted|dim/.test(c.role))
    ?? cs.filter((c) => c !== page).sort((x, y) => contrast(y) - contrast(x))[0];
  const rest = cs.filter((c) => c !== page && c !== text);
  const vivid = rest.find((c) => /^accent|primary/.test(c.role)) ?? rest.find((c) => /accent/.test(c.role) && !/second/.test(c.role))
    ?? rest.find((c) => /accent/.test(c.role)) ?? [...rest].sort((x, y) => (y.c ?? 0) - (x.c ?? 0))[0];
  return [page.hex, text.hex, vivid.hex];
}
// first entry is the base look (id null)
const paletteData = (s) => esc(JSON.stringify(s.palettes.length ? [[null, 'Base', swatch(s.palette)], ...s.palettes.map((p) => [p.id, p.name, swatch(p.palette)])] : []));
const paletteChip = (s) => (s.palettes.length ? ` <span class="chip">${s.palettes.length + 1} palettes</span>` : '');
// Template pages for the switcher's page selector: [key (?page= and catalog:ready page), path, label]. Thumbnails and previews use the first.
const PAGES = [['index', '/template/', 'Home'], ['app', '/template/app.html', 'App'], ['specimen', '/template/specimen.html', 'Specimen']];
const hash = (file) => createHash('sha256').update(readFileSync(join(UI, file))).digest('hex').slice(0, 10);
const asset = Object.fromEntries(['app.css', 'app.js'].map((f) => [f, `/catalog-ui/${f}?v=${hash(f)}`]));
const tagList = (s) => [...(s.tags?.aesthetic ?? []), ...(s.tags?.mood ?? [])].slice(0, 3);
const sourced = (s) => CATEGORIES.filter((c) => s.coverage[c] === 'sourced');
const strip = (palette = []) => `<span class="strip" aria-hidden="true">${palette.map((p) => `<span style="background:${esc(p.hex)}"></span>`).join('')}</span>`;
// Square cover art: the style's cover file, else diagonal bands of its palette, else the neutral .art background (CSS).
// A variant with neither its own cover nor its own palette shows the parent's cover.
// versioned by content hash: the CDN and browsers cache for hours, so a redrawn cover needs a new URL
const coverUrl = (s) => (s.cover ? `/styles/${s.slug}/${s.cover}?v=${createHash('sha256').update(readFileSync(join(s.dir, s.cover))).digest('hex').slice(0, 10)}` : s.parent && !s.ownPalette ? coverUrl(s.parent) : null);
const art = (s, size) => {
  const url = coverUrl(s);
  return url
    ? `<img class="art" src="${url}" alt="" width="${size}" height="${size}" loading="lazy">`
    : `<span class="art" aria-hidden="true"${s.palette?.length ? ` style="background:linear-gradient(135deg, ${s.palette.map((p, i, a) => `${esc(p.hex)} ${(i * 100) / a.length}% ${((i + 1) / s.palette.length) * 100}%`).join(', ')})"` : ''}></span>`;
};
const chips = (s) => (sourced(s).length ? `<span class="chips">${sourced(s).map((c) => `<span class="chip">${c}</span>`).join('')}</span>` : '');
const firstLine = (t = '') => { const l = t.split('\n')[0].trim(); return l.length > 90 ? `${l.slice(0, 89)}…` : l; };

const page = ({ title, body, bodyAttrs = '', alternates = [] }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="darkreader-lock">
<title>${esc(title)}</title>
${alternates.map(([type, href]) => `<link rel="alternate" type="${type}" href="${esc(href)}">`).join('\n')}
<link rel="stylesheet" href="${asset['app.css']}">
<script src="${asset['app.js']}" defer></script>
</head>
<body ${bodyAttrs}>
${body}
</body>
</html>
`;

// The catalog's own icons: inline so their parts can animate on hover (app.css), one accent part each.
const ICONS = {
  switch: '<rect x="3" y="4" width="18" height="16" rx="3"/><path class="ac f wipe" d="M15 4h3a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-7z"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect class="ac f" x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path class="ac" d="m15 15 5 5"/>',
  target: '<circle class="ring" cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle class="ac f" cx="12" cy="12" r="1.8"/>',
  sparkle: '<path class="ac f big" d="M10 3c.7 4.3 2.2 5.8 6.5 6.5-4.3.7-5.8 2.2-6.5 6.5-.7-4.3-2.2-5.8-6.5-6.5C7.8 8.8 9.3 7.3 10 3z"/><path class="tw" d="M18.5 14.5v5M16 17h5"/><path class="tw tw2" d="M19 3.5v3M17.5 5h3"/>',
  mix: '<circle class="l" cx="9" cy="12" r="5.5"/><circle class="ac f r" cx="15" cy="12" r="5.5" fill-opacity=".6"/>',
  feedback: '<path d="M5 4.5h14a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-7.5L7 20.5v-3.5H5a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2z"/><g class="dots"><circle class="f" cx="8" cy="10.75" r="1.5"/><circle class="ac f" cx="12" cy="10.75" r="1.5"/><circle class="f" cx="16" cy="10.75" r="1.5"/></g>',
  pin: '<g class="pin"><path class="ac f" d="M8.5 3h7l-1.2 5.2L17.5 11h-11l3.2-2.8z"/><path d="M12 11v9.5"/></g>',
  matrix: '<g class="dots"><circle class="f" cx="6" cy="6" r="1.7"/><circle class="f" cx="12" cy="6" r="1.7"/><circle class="ac f" cx="18" cy="6" r="1.7"/><circle class="f" cx="6" cy="12" r="1.7"/><circle class="ac f" cx="12" cy="12" r="1.7"/><circle class="f" cx="18" cy="12" r="1.7"/><circle class="ac f" cx="6" cy="18" r="1.7"/><circle class="f" cx="12" cy="18" r="1.7"/><circle class="f" cx="18" cy="18" r="1.7"/></g>',
  picture: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 16.5 5-5 4 4 2.5-2.5 5.5 5"/><circle class="ac f sun" cx="16" cy="9.5" r="1.8"/>',
  up: '<path d="M4 4.5h16"/><path class="ac chev" d="m6 15 6-5.5 6 5.5"/>',
  down: '<path d="M4 4.5h16"/><path class="ac chev" d="m6 10 6 5.5 6-5.5"/>',
  dots: '<circle class="f" cx="5" cy="12" r="1.8"/><circle class="ac f" cx="12" cy="12" r="1.8"/><circle class="f" cx="19" cy="12" r="1.8"/>',
  phone: '<g class="ph"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path class="ac" d="M10.5 18.5h3"/></g>',
  close: '<path class="x" d="M6 6l12 12M18 6 6 18"/>',
  palette: '<path d="M12 3a9 9 0 0 0 0 18h1.2a2.3 2.3 0 0 0 1.6-3.9 2.3 2.3 0 0 1 1.6-3.9H18a3 3 0 0 0 3-3A7 7 0 0 0 12 3z"/><circle class="f" cx="8" cy="11" r="1.2"/><circle class="f" cx="11" cy="7.5" r="1.2"/><circle class="ac f sw" cx="15.5" cy="9" r="1.6"/>',
  typography: '<path d="M5 19 11 5h2l6 14"/><path class="ac tbar" d="M7.8 14h8.4"/>',
  icons: '<circle cx="7.5" cy="7.5" r="2.8"/><rect x="13.7" y="4.7" width="5.6" height="5.6" rx="1.2"/><path d="M7.5 14 4.5 19.5h6z"/><path class="ac f big" d="M16.5 13.5 19.5 16.5 16.5 19.5 13.5 16.5z"/>',
  scene: '<g class="cube"><path d="M12 3.5 20 8v8l-8 4.5L4 16V8z"/><path d="M12 12v8.5M4 8l8 4 8-4"/><path class="ac f" d="M12 3.5 20 8l-8 4-8-4z" fill-opacity=".35"/></g>',
  layout: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M9.5 4.5v15M9.5 11.5h11"/><rect class="ac f lay" x="5.5" y="6.5" width="2" height="11" rx="1"/>',
  components: '<rect x="3" y="7" width="18" height="10" rx="5"/><circle class="ac f knob" cx="9" cy="12" r="3"/>',
  widgets: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><circle cx="12" cy="12" r="5"/><path class="ac hand" d="M12 9.5V12l2 1.2"/>',
  data: '<path d="M4 19.5h16"/><rect x="5.5" y="12.5" width="3" height="7" rx="1"/><rect x="10.5" y="8.5" width="3" height="11" rx="1"/><rect class="ac f bar" x="15.5" y="4.5" width="3" height="15" rx="1"/>',
  reading: '<path d="M8.5 6.5h11M8.5 11.5h11M8.5 16.5h7"/><path class="ac rail" d="M4.5 6.5v10"/>',
  motion: '<path d="M4 17c3.5-5.5 7-8.5 12-9.5"/><path d="M4 12.5c2-2.5 4.5-4.5 8-5.5" opacity=".5"/><circle class="ac f orb" cx="17.5" cy="7.5" r="2.8"/>',
  interaction: '<path class="ptr" d="M6 4.5 17.5 11l-5 1.3-2.3 5z"/><path class="ac ring" d="M16.5 4.5a4 4 0 0 1 3 3"/>',
};
const ic = (name) => `<svg class="i i-${name}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
const catIcon = (c) => ic(c === 'imagery' ? 'picture' : c === 'mobile' ? 'phone' : c);

const topbar = (here) => `<header class="topbar">
  ${[['catalog', '/', 'Style catalog', 'switch'], ['coverage', '/coverage/', 'Coverage', 'matrix'], ['sources', '/sources/', 'Sources', 'picture'], ['board', '/board/', 'Board', 'pin']]
    .filter(([key]) => key === 'catalog' || (here === 'board' ? key === 'board' : key !== 'board'))
    .map(([key, href, label, i]) => `<a href="${href}"${here === key ? ' aria-current="page"' : ''}>${ic(i)}${label}</a>`).join('\n  ')}
</header>`;

// Post form for the inbox API (wired by app.js). title: show a style name field (new board submission).
const composer = (id, label, { title = false, button = 'Post' } = {}) => `<form class="composer" id="${id}" aria-label="${esc(label)}" novalidate>
  ${title ? `<div class="field"><label for="${id}-name">Style name</label><input id="${id}-name" name="style_name" maxlength="120" autocomplete="off" placeholder="Empty: agent picks"></div>` : ''}
  <div class="field"><label for="${id}-text">Text</label><textarea id="${id}-text" name="text" rows="3" maxlength="4000"></textarea></div>
  <div class="field"><label for="${id}-links">Links, one per line</label><textarea id="${id}-links" name="links" rows="2" autocorrect="off" autocapitalize="none" spellcheck="false"></textarea></div>
  <div class="field"><label for="${id}-files">Images or videos</label><input type="file" id="${id}-files" name="files" multiple accept="image/png,image/jpeg,image/webp,image/gif,image/avif,video/mp4,video/webm,video/quicktime"></div>
  <ul class="thumbs previews" hidden></ul>
  <div class="actions"><button type="submit">${button}</button><span role="status"></span></div>
</form>`;

// Clean human caption from a capture filename.
function mediaCaption(path, kind) {
  const stem = basename(path, extname(path));
  if (stem === 'desktop' || stem === 'desktop-home') return 'Desktop';
  if (stem === 'mobile') return 'Mobile';
  if (stem === 'desktop-full') return 'Full page';
  if (stem === 'mobile-full') return 'Mobile full';
  const cleaned = stem.replace(/^(contact-|desktop-|mobile-|live-|page-)/, '').replace(/[-_]+/g, ' ').trim();
  return cleaned || (kind === 'contact-sheet' ? 'Contact sheet' : stem);
}

// Media a source publishes: [{ kind, path, img, href, width, height, label }] plus the file list to copy.
// Public copy is a small reference sample: up to 8 screenshots as thumbnails and 4 contact sheets.
// Full-size captures and videos stay in the private repo for agents and the owner.
const MAX_SHOTS = 8, MAX_SHEETS = 4;
function media(src) {
  if (!src.publish_media) return { items: [], copy: [] };
  const dir = join(SOURCES, src.id);
  const files = src.files ?? [];
  const has = (p) => files.some((f) => f.path === p) && existsSync(join(dir, p));
  const items = [];
  let shots = 0, sheets = 0;
  for (const f of files) {
    if (!existsSync(join(dir, f.path))) continue;
    if (f.kind === 'original' && IMG.test(f.path) && shots < MAX_SHOTS) {
      const thumb = `thumb-${basename(f.path, extname(f.path))}.webp`;
      const img = has(thumb) ? thumb : statSync(join(dir, f.path)).size <= BIG ? f.path : null;
      if (!img) continue;
      shots++;
      items.push({ kind: 'screenshot', path: f.path, img, href: img, width: f.width, height: f.height, label: mediaCaption(f.path, 'screenshot') });
    } else if (f.kind === 'contact-sheet' && sheets < MAX_SHEETS) {
      sheets++;
      items.push({ kind: 'contact-sheet', path: f.path, img: f.path, href: f.path, label: mediaCaption(f.path, 'contact-sheet') });
    }
  }
  const copy = [...new Set(items.flatMap((i) => [i.img, i.href, i.video]).filter(Boolean))];
  return { items, copy };
}
const mediaUrls = (src) => media(src).items.map((i) => abs(`/sources/${src.id}/${i.video ?? i.href}`));
const usedBy = (id) => every.filter((s) => (s.sources ?? []).some((r) => r.id === id));

function credit(src) {
  const a = src.author;
  const who = a ? `<a href="${esc(a.url)}">${esc(a.name)}${a.handle ? ` (@${esc(a.handle)})` : ''}</a>` : esc(new URL(src.archived_from ?? src.url).hostname);
  const link = `<a href="${esc(src.url)}">${src.archived_from ? 'Archived copy' : 'Original'}</a>`;
  const when = src.archived_at ? `, archived ${esc(src.archived_at.replace(/^(\d{4})(\d{2})(\d{2}).*/, '$1-$2-$3'))}` : '';
  return `${who}${when} · ${link}`;
}

const gallery = (src) => {
  const { items } = media(src);
  if (!items.length) return '';
  const base = `/sources/${encodeURIComponent(src.id)}/`;
  const tile = (i) => (i.video
    ? `<li><figure><video controls preload="none" src="${base}${esc(i.video)}"></video><figcaption>${esc(i.label)}</figcaption></figure></li>`
    : `<li><figure><a href="${base}${esc(i.href)}"><img src="${base}${esc(i.img)}" alt="${esc(i.label)}" loading="lazy"${i.width ? ` width="${i.width}" height="${i.height}"` : ''}></a><figcaption>${esc(i.label)}</figcaption></figure></li>`);

  const shots = items.filter((i) => i.kind === 'screenshot');
  const videos = items.filter((i) => i.kind === 'video');
  const sheets = items.filter((i) => i.kind === 'contact-sheet');

  const drawers = [['Screenshots', shots], ['Videos', videos], ['Contact sheets', sheets]]
    .filter(([, group]) => group.length)
    .map(([name, group]) => `<details class="source-drawer"><summary>${name} <span class="count">${group.length}</span></summary><ul class="gallery">${group.map(tile).join('')}</ul></details>`);
  return `<div class="source-drawers">${drawers.join('')}</div>`;
};

// ---------- catalog app ----------
function renderCatalog() {
  const variantsOf = (s) => s.variants ?? [];
  // The looks a parent offers: itself (unless it names a default variant) then its variants.
  const looks = (s) => [...(s.default_variant ? [] : [[s, 'Base']]), ...variantsOf(s).map((v) => [v, v.name])];
  const hide = (s) => (s.status === 'draft' ? ' data-draft hidden' : '');
  const row = (s) => `<li class="row" data-slug="${esc(s.slug)}" data-name="${esc(s.name)}" data-palettes="${paletteData(s)}" data-sourced="${[...new Set([s, ...variantsOf(s)].flatMap((x) => sourced(x)))].join(' ')}"${s.default_variant ? ` data-default="${esc(s.default_variant)}"` : ''}${hide(s)}
  data-search="${esc([s, ...variantsOf(s)].flatMap((x) => [x.name, x.slug, x.summary, ...Object.values(x.tags ?? {}).flat(), ...(x.good_for ?? [])]).join(' ').toLowerCase())}">
  <button type="button" class="pick" title="${esc(s.name)}">${art(s, 36)}<span class="name">${esc(s.name)}</span></button>
  ${s.slug === 'default' ? '' : `<input type="checkbox" class="mixbox" value="${esc(s.slug)}" aria-label="Mix: ${esc(s.name)}">`}
</li>`;
  const variantRow = (s) => (variantsOf(s).length ? `<ul class="variants" data-parent="${esc(s.slug)}" aria-label="Variants of ${esc(s.name)}" hidden>${looks(s).map(([x, name]) => `
  <li class="variant" data-slug="${esc(x.slug)}" data-name="${esc(x.parent ? `${s.name} / ${x.name}` : s.name)}" data-palettes="${paletteData(x)}"${hide(x)}>
    <button type="button" class="vpick">${art(x, 24)}<span class="name">${esc(name)}</span></button>
    ${x.parent ? `<input type="checkbox" class="mixbox" value="${esc(x.slug)}" aria-label="Mix: ${esc(`${s.name} / ${x.name}`)}">` : ''}
  </li>`).join('')}</ul>` : '');
  const card = (s) => `<li class="card" data-slug="${esc(s.slug)}"${hide(s)}>
  <div class="card-media"><div class="thumb" inert><iframe title="${esc(s.name)} preview" src="${frameUrl(s.default_variant ? `${s.slug}/${s.default_variant}` : s.slug, true)}" loading="lazy" tabindex="-1"></iframe></div>${art(s, 112)}</div>
  <h2><button type="button" class="card-open">${esc(s.name)}</button>${s.status === 'draft' ? ' <span class="draft">Draft</span>' : ''}${paletteChip(s)}</h2>
  ${strip(s.palette)}
  <p class="tags">${tagList(s).map(esc).join(' · ')}</p>
  ${chips(s)}
  ${variantsOf(s).length ? `<ul class="card-variants" aria-label="Variants of ${esc(s.name)}">${looks(s).map(([x, name]) => `<li${hide(x)}><button type="button" class="card-variant" data-slug="${esc(x.slug)}">${art(x, 20)}<span>${esc(name)}</span></button></li>`).join('')}</ul>` : ''}
</li>`;

  return page({
    title: 'Style catalog',
    bodyAttrs: 'id="catalog" data-view="switch"',
    alternates: [['application/json', '/styles.json'], ['text/plain', '/llms.txt']],
    body: `<header class="catbar" id="catbar">
  <h1 class="visually-hidden">Style catalog</h1>
  <div class="toolrow">
    <div class="tools" id="tools" popover>
      <div class="views" role="group" aria-label="View">
        <button type="button" data-view="switch" aria-pressed="true">${ic('switch')}Switcher</button>
        <button type="button" data-view="grid" aria-pressed="false">${ic('grid')}Grid</button>
      </div>
      <label class="filter">${ic('search')}<span class="visually-hidden">Filter styles</span><input type="search" id="filter" placeholder="Filter" autocomplete="off"></label>
      <details class="has-filter" id="has-filter">
        <summary>${ic('target')}Sourced <span id="has-count"></span></summary>
        <div class="has-pop">${GROUPS.map(([g, cs]) => `<fieldset><legend>${g}</legend>${cs.map(([c]) => `<label><input type="checkbox" value="${c}">${catIcon(c)}<span>${label(c)}</span></label>`).join('')}</fieldset>`).join('\n          ')}</div>
      </details>
      <div class="mixgroup">
        <button type="button" id="mix" aria-pressed="false">${ic('mix')}<span id="mix-label">Mix</span></button>
        <button type="button" id="mix-cancel" hidden>${ic('close')}Cancel</button>
      </div>
      <button type="button" id="suggest">${ic('sparkle')}Suggest</button>
      <nav class="tool-links" aria-label="Pages"><a href="/board/">${ic('pin')}Board</a><a id="style-feedback" href="/board/" hidden>${ic('feedback')}Feedback</a></nav>
      <button type="button" id="bar-hide" aria-controls="catbar">${ic('up')}Hide bar</button>
    </div>
    <button type="button" id="menu-btn" popovertarget="tools">${ic('dots')}Menu</button>
  </div>
  <ul class="list" id="list" aria-label="Styles">${all.map(row).join('\n')}</ul>
  <p class="empty" id="list-empty" hidden>No matches</p>
</header>
<button type="button" id="bar-show" aria-controls="catbar" hidden>${ic('down')}Styles</button>
<main class="stage">
  <div class="dock" id="dock" aria-label="Current style" role="group">
    <nav class="vbar" id="vbar" aria-label="Variants">${styles.map(variantRow).join('')}</nav>
    <span class="dock-sep sep-vp" aria-hidden="true"></span>
    <div class="palettes" id="palettes" role="group" aria-label="Palette" hidden></div>
    <span class="dock-sep sep-m" aria-hidden="true"></span>
    <button type="button" id="mobile" aria-pressed="false">${ic('phone')}Mobile</button>
  </div>
  <iframe id="frame" title="Style preview" data-pages="${esc(JSON.stringify(PAGES.map(([key, path]) => [key, path])))}"></iframe>
  <ul class="grid" id="grid" hidden>${all.map(card).join('\n')}</ul>
</main>
<dialog id="mix-dialog" closedby="any" aria-labelledby="mix-title">
  <form method="dialog" class="dialog-head"><h1 id="mix-title">Mix styles</h1><button>Close</button></form>
  <p id="mix-list"></p>
  <div id="mix-notes-field" class="field"><label for="mix-notes">Notes</label><textarea id="mix-notes" rows="3"></textarea></div>
  <div class="field"><span class="label" id="mix-prompt-label">Prompt</span><pre class="prompt" id="mix-prompt" aria-labelledby="mix-prompt-label"></pre></div>
  <div class="actions"><button type="button" id="mix-copy" autofocus>Copy prompt</button><button type="button" id="mix-send">Send</button><span id="mix-status" role="status"></span></div>
</dialog>`,
  });
}

// ---------- style detail ----------
function renderDetail(s) {
  const link = (slug) => `<a href="/s/${esc(slug)}/">${esc(every.find((x) => x.slug === slug)?.name ?? slug)}</a>`;
  const meta = [s.parent && `Variant of ${link(s.parent.slug)}`, `Version ${esc(s.version)}`, s.updated && `Updated ${esc(s.updated)}`, s.forked_from && `Forked from ${link(s.forked_from)}`,
    s.mixed_from?.length && `Mixed from ${s.mixed_from.map(link).join(', ')}`].filter(Boolean).join(' · ');
  const variants = s.variants?.length ? `<section aria-labelledby="h-variants"><h2 id="h-variants">Variants</h2><ul class="variant-list">${s.variants.map((v) => `<li>${art(v, 64)}<div>
    <h3><a href="${v.urls.page}">${esc(v.name)}</a>${v.status === 'draft' ? ' <span class="draft">Draft</span>' : ''}${v.vslug === s.default_variant ? ' <span class="draft">Default</span>' : ''}</h3>
    <p>${esc(v.summary)}</p>
    ${v.overrides.filter((c) => v.coverage[c] !== s.coverage[c]).length ? `<span class="chips">${v.overrides.filter((c) => v.coverage[c] !== s.coverage[c]).map((c) => `<span class="chip">${label(c)} ${s.coverage[c]} → ${v.coverage[c]}</span>`).join('')}</span>` : ''}
  </div></li>`).join('')}</ul></section>` : '';
  const tags = Object.entries(s.tags ?? {}).filter(([, v]) => [v].flat().length).map(([k, v]) => `<dt>${esc(k.replace(/_/g, ' '))}</dt><dd>${[v].flat().map(esc).join(', ')}</dd>`).join('');
  const layers = s.parent ? [s.parent, s] : [s];
  const use = useOf(s);
  const coverage = GROUPS.map(([g, cs]) => {
    const rows = cs.map(([c]) => {
      const parts = layers.map(layer => ({ layer, ...layer.partOf(c) }));
      if (!parts.some(p => p.css || p.md) && s.coverage[c] === 'default') return '';
      const links = (key, name) => parts.filter(p => p[key]).map(p =>
        `<a href="${p[key]}">${s.parent ? esc(p.layer.name) : name}</a>`).join(' + ');
      return `<tr id="coverage-${c}"><th scope="row">${label(c)}</th><td>${s.coverage[c]}</td><td>${use.parts[c]?.implementation ?? ''}</td><td>${links('css', 'CSS')}</td><td>${links('md', 'Notes')}</td></tr>`;
    }).join('');
    return rows ? `<tr class="group"><th colspan="5">${g}</th></tr>${rows}` : '';
  }).join('');
  const components = Object.entries(use.components).map(([h, c]) => `<li><strong>${esc(h)}</strong> <a href="${c.demo}">On its own</a> · <a href="${c.markup}">Markup</a> · <a href="${c.js.module}">Module</a> (<code>presentations['${esc(h)}']</code>) · <a href="${c.runtime}">Mount helper</a></li>`).join('');
  const design = s.design?.sections.map(sec => `<li><a href="${s.sectionUrl(sec)}">${esc(sec.title)}</a></li>`).join('');
  const versions = join(s.dir, 'versions');
  const history = (s.history ?? []).map((h) => `<li><span class="when">v${esc(h.version)} · ${esc(day(h.date))}</span> ${esc(h.summary)}${
    existsSync(join(versions, `v${h.version}.css`)) && h.version !== s.version ? ` <a href="/styles/${esc(s.slug)}/versions/v${esc(h.version)}.css">Stylesheet</a>` : ''}</li>`).join('');
  const refs = new Map(layers.flatMap(layer => (layer.sources ?? []).map(ref => [ref.id, ref])));
  const srcs = [...refs.values()].map(ref => {
    const src = sources.get(ref.id);
    return `<li><a href="/sources/#${esc(src.id)}">${esc(firstLine(src.title) || src.id)}</a> <span class="muted">${esc(ref.role)}</span></li>`;
  }).join('');
  const files = layers.map(layer => {
    const links = [['Tokens', layer.partOf('tokens').css], ['Full CSS', layer.urls.css], ['Module', layer.urls.js], ['Design notes', layer.urls.design_md], ['JSON', layer.urls.json]];
    return `<li><strong>${esc(layer.name)}</strong> ${links.filter(([, url]) => url).map(([name, url]) => `<a href="${url}">${name}</a>`).join(' · ')}</li>`;
  }).join('');
  const swatches = colors => `<ul class="palette">${colors.map(p => `<li><button type="button" class="swatch" data-hex="${esc(p.hex)}" aria-label="Copy ${esc(p.name)} ${esc(p.hex)}"><span class="chip-color" style="background:${esc(p.hex)}"></span><span>${esc(p.name)}</span><code>${esc(p.hex)}</code>${p.role ? `<span class="muted">${esc(p.role)}</span>` : ''}</button></li>`).join('')}</ul>`;

  return page({
    title: `${s.name} - Style catalog`,
    bodyAttrs: `id="detail" data-slug="${esc(s.slug)}"`,
    alternates: [['application/json', s.urls.json], ...(s.urls.design_md ? [['text/markdown', s.urls.design_md]] : [])],
    body: `${topbar()}
<main class="detail">
  <div class="detail-head">${art(s, 88)}<div><h1>${esc(s.name)}${s.status === 'draft' ? ' <span class="draft">Draft</span>' : ''}${paletteChip(s)}</h1>
  <p class="summary">${esc(s.summary)}</p>
  <p class="meta">${meta}</p></div></div>
  <nav class="preview-links" aria-label="Preview">${PAGES.map(([, path, name]) => `<a href="${path}?style=${esc(s.slug)}">${name}</a>`).join(' · ')} · <a href="/?style=${esc(s.slug)}">Switcher</a></nav>
  ${s.good_for?.length ? `<p class="meta">Best for: ${s.good_for.map(esc).join(' · ')}</p>` : ''}
  <h2>${s.parent ? 'Load in order' : 'Implementation'}</h2>
  <ol class="load-order">${files}</ol>
  <p class="meta">Use <a href="/template/base.css">base CSS</a> and <a href="/template/CONTRACT.md">template markup</a> with the <a href="/template/template.js">runtime</a>. For a single part, start with tokens and keep relative assets from the JSON file list.</p>
  ${coverage ? `<section aria-labelledby="h-coverage"><h2 id="h-coverage">Parts</h2>
    <div class="matrix-wrap" tabindex="0" role="region" aria-label="Style parts"><table class="coverage-table">
      <thead><tr><th scope="col">Category</th><th scope="col">Evidence</th><th scope="col">Build</th><th scope="col">CSS</th><th scope="col">Design</th></tr></thead>
      <tbody>${coverage}</tbody>
    </table></div>
    <p class="meta">Evidence: sourced, derived or default. Build: themed (CSS over the shared markup), structural (a presentation rearranges the component) or standalone (style.js draws its own).</p>
  </section>` : ''}
  ${components ? `<section aria-labelledby="h-components"><h2 id="h-components">Components</h2><ul class="plain">${components}</ul>
    <p class="meta">Each runs without the scene or the rest of the style. Add <code>?tokens=&lt;slug&gt;</code> to the demo to try another style's tokens.</p></section>` : ''}
  ${variants}
  ${srcs ? `<section aria-labelledby="h-sources"><h2 id="h-sources">References</h2><ul class="plain">${srcs}</ul></section>` : ''}
  <div class="reference-folds">
    <details><summary>Colors, type and tags</summary>
      <div class="facts">
        <section><h3>Base</h3>${swatches(s.palette ?? [])}</section>
        ${s.palettes.map(pl => `<section><h3>${esc(pl.name)} · <a href="${esc(frameUrl(s.slug, false, pl.id))}">Preview</a></h3>${swatches(pl.palette ?? [])}</section>`).join('')}
        <section><h3>Fonts and tags</h3><dl>${Object.entries(s.fonts ?? {}).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}${tags}</dl></section>
      </div>
      <p id="hex-status" role="status" class="muted"></p>
    </details>
    ${design ? `<details><summary>Design by section</summary><ul class="plain">${design}</ul></details>` : ''}
    ${history ? `<details><summary>Version history</summary><ol class="history">${history}</ol></details>` : ''}
  </div>
</main>`,
  });
}

const discussion = `
  <section class="feedback" aria-labelledby="h-feedback"><h2 id="h-feedback">Feedback</h2>
    <textarea id="feedback" rows="3" aria-labelledby="h-feedback"></textarea>
    <div class="field"><span class="label" id="fb-prompt-label">Prompt</span><pre class="prompt" id="fb-prompt" aria-labelledby="fb-prompt-label"></pre></div>
    <div class="actions"><button type="button" id="fb-copy" disabled>Copy prompt</button><button type="button" id="fb-send" disabled>Send</button><span id="fb-status" role="status"></span></div>
  </section>

  <section class="comments" aria-labelledby="h-comments"><h2 id="h-comments">Comments</h2>
    <ul class="posts" id="comments"></ul>
    ${composer('comment-form', 'New comment')}
  </section>

`;

// ---------- coverage matrix ----------
function renderCoverage() {
  const DEFS = Object.fromEntries(GROUPS.flatMap(([, cs]) => cs));
  const groupStart = new Set(GROUPS.map(([, cs]) => cs[0][0]));
  const LEVEL_TEXT = { sourced: 'observed in a reference', derived: 'adapted to the product', default: 'shared template' };
  const rows = styles.flatMap((p) => [p, ...p.variants]).map((s) => {
    const draft = (s.parent ?? s).status === 'draft' || s.status === 'draft';
    const cells = CATEGORIES.map((c) => {
      const part = s.partOf(c);
      const inherited = s.parent && !s.overrides.includes(c);
      const available = part.css || part.md || s.parent?.partOf(c).css || s.parent?.partOf(c).md || part.level !== 'default';
      const impl = useOf(s).parts[c]?.implementation;
      const tip = `${s.name} ${label(c)}: ${part.level}${impl && part.level !== 'default' ? `, ${impl}` : ''}${inherited ? `, from ${s.parent.name}` : ''}`;
      const mark = `<span class="lv" aria-hidden="true"></span><span class="visually-hidden">${part.level}${inherited ? ' (inherited)' : ''}</span>`;
      return `<td class="lv-${part.level}${groupStart.has(c) ? ' group-start' : ''}"${inherited ? ' data-inherited' : ''}>${available ? `<a href="${s.urls.page}#coverage-${c}" title="${esc(tip)}">${mark}</a>` : `<span title="${esc(tip)}">${mark}</span>`}</td>`;
    }).join('');
    return `<tr class="${s.parent ? 'variant-row' : 'family-row'}"${draft ? ' data-draft hidden' : ''}><th scope="row"><a href="/s/${esc(s.slug)}/">${esc(s.name)}</a>${paletteChip(s)}</th>${cells}</tr>`;
  }).join('\n');
  return page({
    title: 'Coverage - Style catalog',
    bodyAttrs: 'id="coverage-page"',
    alternates: [['application/json', '/styles.json']],
    body: `${topbar('coverage')}
<main class="detail wide">
  <h1>Coverage</h1>
  <p class="meta">How much of each category a style takes from its references. Select a cell for that part's CSS and notes.</p>
  <ul class="legend">${LEVELS.map((l) => `<li class="lv-${l}"><span class="lv" aria-hidden="true"></span><b>${l[0].toUpperCase() + l.slice(1)}</b> ${LEVEL_TEXT[l]}</li>`).join('')}<li class="lv-sourced" data-inherited><span class="lv" aria-hidden="true"></span>Faded: inherited from the parent</li></ul>
  <div class="matrix-wrap" tabindex="0" role="region" aria-labelledby="matrix-caption"><table class="matrix">
    <caption id="matrix-caption" class="visually-hidden">Coverage level per style and category</caption>
    <thead><tr><td></td>${GROUPS.map(([g, cs]) => `<th scope="colgroup" colspan="${cs.length}" class="group">${g}</th>`).join('')}</tr>
    <tr><th scope="col">Style</th>${CATEGORIES.map((c) => `<th scope="col" title="${esc(DEFS[c])}"${groupStart.has(c) ? ' class="group-start"' : ''}><span class="cat-lbl">${catIcon(c)}${label(c)}</span></th>`).join('')}</tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
</main>`,
  });
}

// ---------- sources library ----------
function renderSources() {
  const groups = new Map(styles.map((s) => [s, []]));
  const unassigned = [];
  const newest = [...sources.values()].sort((a, b) => String(b.captured_at).localeCompare(String(a.captured_at)));
  for (const src of newest) {
    const users = usedBy(src.id);
    const entry = { src, users };
    if (!users.length) unassigned.push(entry);
    for (const family of new Set(users.map((s) => s.parent ?? s))) groups.get(family).push(entry);
  }
  const sections = [...groups].filter(([, entries]) => entries.length).map(([s, entries]) => ({
    id: `style-${s.slug}`, name: s.name, href: `/s/${s.slug}/`, entries,
  }));
  if (unassigned.length) sections.push({ id: 'unassigned', name: 'Unassigned', entries: unassigned });
  const shown = new Set();
  const card = ({ src, users }) => {
    const title = esc(firstLine(src.title) || src.id);
    // Link to the first full card instead of repeating its gallery in every family.
    if (shown.has(src.id)) return `<li class="source"><h3><a href="#${esc(src.id)}">${title}</a></h3></li>`;
    shown.add(src.id);
    const kind = src.type === 'x' ? 'Post' : src.type === 'site' ? 'Site' : src.type;
    const uses = users.map(s => {
      const ref = s.sources.find(r => r.id === src.id);
      return `<li><a href="${s.urls.page}">${esc(s.name)}</a> <span class="muted">${esc(ref.role)}</span>${ref.note ? ` · ${esc(ref.note)}` : ''}</li>`;
    }).join('');
    return `<li class="source" id="${esc(src.id)}">
  <div class="source-head">
    <h3>${title}</h3>
    <span class="chip">${esc(kind)}</span>
  </div>
  <p class="credit">${credit(src)} · <span class="muted">${esc(day(src.captured_at).slice(0, 10))}</span></p>
  ${uses ? `<ul class="source-uses">${uses}</ul>` : ''}
  ${gallery(src)}
</li>`;
  };
  const list = sections.map(({ id, name, href, entries }) => `<section class="source-group" aria-labelledby="${esc(id)}">
    <h2 id="${esc(id)}">${href ? `<a href="${esc(href)}">${esc(name)}</a>` : esc(name)}</h2>
    <ul class="sources">${entries.map(card).join('\n')}</ul>
  </section>`).join('\n');
  return page({
    title: 'Sources - Style catalog',
    bodyAttrs: 'id="sources-page"',
    alternates: [['application/json', '/sources.json']],
    body: `${topbar('sources')}
<main class="detail">
  <h1>Sources <span class="muted source-count">${sources.size}</span></h1>
  ${sections.length ? `<nav class="source-index" aria-label="Jump to style"><ul>${sections.map(({ id, name }) => `<li><a class="chip" href="#${esc(id)}">${esc(name)}</a></li>`).join('')}</ul></nav>` : ''}
  ${list}
</main>`,
  });
}

// ---------- board (friend submissions; filled in by app.js from /api) ----------
const renderBoard = () => page({
  title: 'Board - Style catalog',
  bodyAttrs: 'id="board"',
  body: `${topbar('board')}
<main class="detail board">
  <p class="crumb" hidden><a href="/board/">All submissions</a></p>
  <h1 id="board-title">Board</h1>
  <p id="board-status" class="muted" role="status"></p>
  <div id="board-list">
    <ul class="threads" id="threads"></ul>
    <section aria-labelledby="h-new"><h2 id="h-new">New submission</h2>${composer('submission-form', 'New submission', { title: true })}</section>
  </div>
  <div id="thread" hidden>
    <div id="thread-post"></div>
    <section aria-labelledby="h-additions"><h2 id="h-additions">Additions</h2><ul class="posts" id="additions"></ul>
      ${composer('addition-form', 'Add to this', { button: 'Add to this' })}</section>
    <section aria-labelledby="h-thread-comments"><h2 id="h-thread-comments">Comments</h2><ul class="posts" id="thread-comments"></ul>
      ${composer('thread-comment-form', 'New comment')}</section>
  </div>
  <div id="style-thread" hidden>${discussion}</div>
</main>`,
});

// ---------- agent endpoints ----------
// Public reference data only. NEVER copy src.note, capture_notes, submitted_by, links or posts: those are private capture notes and raw submissions.
const sourceRecord = (src) => {
  const items = media(src).items;
  const n = (kind) => items.filter((i) => i.kind === kind).length;
  return {
    id: src.id, type: src.type, title: src.title ?? null, url: src.url, archived_from: src.archived_from ?? null, author: src.author ?? null,
    captured_at: src.captured_at ?? null, page: abs(`/sources/#${src.id}`),
    evidence: { kind: src.type, screenshots: n('screenshot'), videos: n('video'), contact_sheets: n('contact-sheet') },
    limits: [!src.publish_media && 'media not republished', src.publish_media && !items.length && 'no published captures', src.archived_from && 'archived copy, not the live page'].filter(Boolean),
    used_by: usedBy(src.id).map((s) => { const ref = s.sources.find((r) => r.id === src.id); return { slug: s.slug, role: ref.role ?? null, used_for: ref.note ?? null, json: abs(s.urls.json) }; }),
    media: mediaUrls(src),
  };
};

// A style resolved for reuse: parent layer first, then the variant. Everything below reads built files, so it only runs after the write phase.
const chainOf = (s) => (s.parent ? [s.parent, s] : [s]);
const ownFiles = (s) => (s.fileList ??= (() => {
  const base = join(OUT, 'styles', s.slug);
  const variants = new Set((s.variants ?? []).map((v) => v.vslug)); // variant folders sit inside the parent's
  const found = [];
  const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) e.isDirectory() ? walk(join(d, e.name)) : found.push(relative(base, join(d, e.name))); };
  walk(base);
  const files = found.filter((f) => !variants.has(f.split('/')[0]));
  if (!files.includes('style.json')) files.push('style.json');
  return files.sort();
})());
// ponytail: presentation hosts are the top-level keys of `export const presentations = {` found by counting braces per line; a brace inside a string would fool it. Parse with an AST if that ever bites.
const jsInfo = (s) => (s.jsMeta ??= (() => {
  const text = s.hasJs ? readFileSync(join(s.dir, 'style.js'), 'utf8') : '';
  const hosts = [];
  const m = text.match(/export\s+const\s+presentations\s*=\s*\{/);
  if (m) {
    let depth = 1;
    for (const line of text.slice(m.index + m[0].length).split('\n')) {
      const key = depth === 1 && line.match(/^\s*(?:'([\w-]+)'|"([\w-]+)"|([A-Za-z_]\w*))\s*[(:]/);
      if (key) hosts.push(key[1] ?? key[2] ?? key[3]);
      depth += (line.match(/\{/g) ?? []).length - (line.match(/\}/g) ?? []).length;
      if (depth < 1) break;
    }
  }
  return { mount: /export\s+default\b/.test(text), hosts };
})());
// literal relative imports of a built module, transitively (the first entry is the module itself); template-string imports are not followed
function jsImports(path, seen = new Set([path])) {
  const file = join(OUT, path);
  if (!existsSync(file)) return seen;
  for (const m of readFileSync(file, 'utf8').matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)(['"])(\.{1,2}\/[^'"]+)\1/g)) {
    const dep = new URL(m[2], `http://x${path}`).pathname;
    if (!seen.has(dep)) { seen.add(dep); jsImports(dep, seen); }
  }
  return seen;
}
// files a CSS part needs: local url()/@import targets as absolute URLs, and remote ones as written
function cssRefs(css, at) {
  const local = new Set();
  const remote = new Set();
  for (const m of css.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)|@import\s+(['"])([^'"]+)\3/gi)) {
    const u = (m[2] ?? m[4]).trim();
    if (/^(data|blob):|^(#|%23)/i.test(u)) continue; // fragment refs like url(%23n) inside inline SVG are not files
    if (/^(https?:)?\/\//i.test(u)) remote.add(u);
    else local.add(abs(new URL(u, `http://x${at}`).pathname));
  }
  return { local: [...local], remote: [...remote] };
}

// Everything an agent needs to reuse a style or variant, parent layers resolved: load order, each category's CSS + notes + dependencies, assets, behavior.
// implementation (separate from the evidence level): themed = CSS over the shared markup; structural = a presentation rearranges the
// component's own nodes (components only); standalone = style.js draws something of its own (scene only).
function useOf(s) {
  const chain = chainOf(s);
  const presentations = {};
  for (const x of chain) for (const host of jsInfo(x).hosts) presentations[host] = { js: abs(x.urls.js), from: x.slug }; // a variant replaces only the hosts it supplies
  const js = chain.filter((x) => x.hasJs);
  const mount = js.some((x) => jsInfo(x).mount);
  const parts = {};
  for (const cat of PART_NAMES) {
    const layers = chain.filter((x) => x.parts.has(cat));
    const md = chain.map((x) => x.partOf(cat).md).filter(Boolean);
    if (!layers.length && !md.length) continue;
    const refs = layers.map((x) => cssRefs(rebase(x.parts.get(cat)), `/styles/${x.slug}/parts/${cat}.css`));
    parts[cat] = {
      level: cat === 'tokens' ? null : s.coverage[cat],
      implementation: cat === 'tokens' ? null : cat === 'scene' && mount && s.coverage.scene !== 'default' ? 'standalone'
        : cat === 'components' && Object.keys(presentations).length ? 'structural' : layers.length ? 'themed' : null,
      css: layers.map((x) => abs(x.partOf(cat).css)), md: md.map(abs),
      needs: [...new Set(refs.flatMap((r) => r.local))], remote: [...new Set(refs.flatMap((r) => r.remote))],
    };
  }
  // A reusable control: the host's markup, the CSS it reads, the module that frames it and the runtime that mounts the frame.
  const components = Object.fromEntries(Object.entries(presentations).filter(([h]) => HOSTS.has(h)).map(([h, p]) => [h, {
    markup: abs(`/template/components/${h}.html`),
    css: [abs('/template/base.css'), ...['tokens', 'typography', 'components'].flatMap((c) => parts[c]?.css ?? [])],
    needs: ['tokens', 'typography', 'components'].flatMap((c) => parts[c]?.needs ?? []),
    js: { module: p.js, export: 'presentations', key: h, from: p.from },
    runtime: abs('/template/present.js'),
    actions: "The host's own links and buttons: the frame only moves them, so keep their href, aria-current and listeners.",
    demo: abs(`/styles/${s.slug}/components/${h}.html`),
  }]));
  return {
    load: { css: chain.map((x) => abs(x.urls.css)), js: js.map((x) => abs(x.urls.js)) },
    parts,
    components,
    assets: chain.flatMap((x) => ownFiles(x).filter((f) => f.startsWith('assets/')).map((f) => ({ path: f, url: abs(`/styles/${x.slug}/${f}`) }))),
    behavior: { mount, presentations, imports: [...new Set(js.flatMap((x) => [...jsImports(`/styles/${x.slug}/style.js`)].slice(1)))].map(abs) },
    sources: [...new Set(chain.flatMap((x) => (x.sources ?? []).map((r) => r.id)))],
  };
}
// Standalone page for one component: shared base CSS, the style's tokens/typography/components layers, the host markup and its frame.
// ?tokens=<slug> swaps in another style's tokens to try a mix.
const componentDemo = (s, host, c) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(s.name)}: ${esc(host)} on its own</title>
${c.css.map((u) => `<link rel="stylesheet" href="${esc(new URL(u, BASE).pathname)}"${u.includes('/parts/tokens.css') ? ' data-tokens' : ''}>`).join('\n')}
<script>{ const t = new URLSearchParams(location.search).get('tokens'), ls = document.querySelectorAll('link[data-tokens]');
  if (/^[a-z0-9][a-z0-9-]*$/.test(t ?? '') && ls.length) { ls[0].href = '/styles/' + t + '/parts/tokens.css'; for (const l of [...ls].slice(1)) l.remove(); } }</script>
</head><body style="padding:24px">
${HOSTS.get(host)}
<script type="module">
import { present } from '/template/present.js';
import { presentations } from '${esc(new URL(c.js.module, BASE).pathname)}';
present(document.querySelector('[data-component="${esc(host)}"]'), presentations['${esc(host)}']);
document.documentElement.dataset.presentationReady = '';
</script>
</body></html>
`;
const agentOf = (s) => {
  if (!s.urls) return { use: null, provides: [], kinds: [], presentations: [], sources: [], load: { css: [], js: [] } }; // the Default pseudo-style
  const use = useOf(s);
  return {
    use, provides: [...s.parts.keys()], presentations: Object.keys(use.behavior.presentations), sources: use.sources, load: use.load,
    kinds: [...(s.parent ? ['variant-layer'] : []), 'css', ...(use.behavior.mount ? ['behavior'] : []), ...Object.keys(use.behavior.presentations).map((h) => `presentation:${h}`),
      ...(use.assets.length ? ['assets'] : []), ...(s.palettes.length ? ['palettes'] : []), ...(s.coverage.scene === 'default' ? [] : ['scene'])],
  };
};

function styleJson(s) {
  const { use, provides, kinds } = agentOf(s);
  return {
    slug: s.slug, name: s.name, summary: s.summary, status: s.status, version: s.version, created: s.created, updated: s.updated, dark: s.dark,
    kinds, provides,
    palettes: s.palettes.map((p) => ({ id: p.id, name: p.name, dark: !!p.dark, palette: p.palette ?? [], preview: abs(frameUrl(s.slug, false, p.id)) })),
    forked_from: s.forked_from ?? null, mixed_from: s.mixed_from ?? [], palette: s.palette ?? [], fonts: s.fonts ?? {}, tags: s.tags ?? {},
    good_for: s.good_for ?? [], history: (s.history ?? []).map((h) => ({ ...h, date: day(h.date) })),
    coverage: s.coverage,
    design_tokens: s.design?.tokens ?? null,
    cover_art: abs(coverUrl(s)),
    urls: Object.fromEntries(Object.entries(s.urls).map(([k, v]) => [k, abs(v)])),
    use,
    parts: Object.fromEntries(PART_NAMES.map((n) => { const p = s.partOf(n); return [n, { css: abs(p.css), md: abs(p.md), level: p.level }]; })),
    sections: (s.design?.sections ?? []).map((sec) => ({ title: sec.title, slug: sec.slug, category: sec.category, url: abs(s.sectionUrl(sec)) })),
    files: ownFiles(s).map((f) => ({ path: f, url: abs(`/styles/${s.slug}/${f}`) })),
    sources: (s.sources ?? []).map((ref) => {
      const src = sources.get(ref.id);
      return { id: src.id, role: ref.role ?? null, style_note: ref.note ?? null, title: src.title ?? null, type: src.type, url: src.url, author: src.author ?? null, page: abs(`/sources/#${src.id}`), media: mediaUrls(src) };
    }),
    ...(s.variants?.length && { default_variant: s.default_variant ?? null, variants: s.variants.map(entry) }),
    ...(s.parent && {
      parent: s.parent.slug, variant: s.vslug, coverage_overrides: s.overrides,
      inherits: { from: s.parent.slug, json: abs(s.parent.urls.json), design_md: abs(s.parent.urls.design_md), categories: CATEGORIES.filter((c) => !s.overrides.includes(c)), inherited_sources: (s.parent.sources ?? []).map((r) => r.id) },
      load_order: [abs(s.urls.base_css), abs(s.urls.css)], js_load_order: [abs(s.urls.base_js), abs(s.urls.js)].filter(Boolean),
      notes: ['use.parts.<category>.css lists the parent layer first, then the variant\'s own rules; load them in that order after use.parts.tokens.',
        'coverage is the parent\'s level per category unless listed in coverage_overrides. parts holds only the variant\'s own rules; use.parts has both layers.',
        'If the parent has style.js, run it first, then the variant\'s style.js; call both teardowns on switch.'],
    }),
  };
}

const entry = (s) => {
  const { provides, kinds, presentations, sources: sourceIds, load } = agentOf(s);
  return {
    slug: s.slug, name: s.name, summary: s.summary, status: s.status, version: s.version, dark: s.dark, palettes: s.palettes.map((p) => ({ id: p.id, name: p.name, dark: !!p.dark })),
    palette: s.palette ?? [], fonts: s.fonts ?? {}, tags: s.tags ?? {}, good_for: s.good_for ?? [],
    forked_from: s.forked_from ?? null, mixed_from: s.mixed_from ?? [], coverage: s.coverage,
    provides, kinds, presentations, sources: sourceIds, load,
    json: abs(s.urls?.json), css: abs(s.urls?.css ?? '/styles/default/style.css'), js: abs(s.urls?.js), design_md: abs(s.urls?.design_md),
    page: abs(s.urls?.page), cover: abs(frameUrl(s.slug, true)), cover_art: abs(coverUrl(s)),
    ...(s.parent && { base_css: abs(s.urls.base_css), base_js: abs(s.urls.base_js), coverage_overrides: s.overrides }),
    ...(s.variants?.length && { default_variant: s.default_variant ?? null, variants: s.variants.map(entry) }),
  };
};
const manifest = () => all.map(entry);

// Worked example from real data: a variant (else a style) with its own component-like CSS part.
const EXAMPLE_CATS = ['components', 'widgets', 'layout', 'data', 'reading'];
const exampleStyle = () => {
  const own = (s) => EXAMPLE_CATS.some((c) => s.parts.has(c));
  return every.find((s) => s.parent && own(s)) ?? every.find(own);
};

const llms = () => {
  const ex = exampleStyle();
  const exUse = ex && useOf(ex);
  const exCat = ex && EXAMPLE_CATS.find((c) => ex.parts.has(c));
  const example = !ex ? '' : `
Worked example, resolved from live data: the "${exCat}" of ${ex.slug}${ex.parent ? ` (a variant of ${ex.parent.slug}; its layers stack)` : ''}.
1. GET ${BASE}/styles.json, find slug "${ex.slug}"${ex.parent ? ` (inside variants of "${ex.parent.slug}")` : ''}; its provides lists ${[...ex.parts.keys()].join(', ')}.
2. GET ${abs(ex.urls.json)} and read use.parts.${exCat}: css ${exUse.parts[exCat].css.join(' then ')}${exUse.parts[exCat].md.length ? `; notes ${exUse.parts[exCat].md.join(', ')}` : ''}.
3. Also GET use.parts.tokens.css (${exUse.parts.tokens?.css.join(' then ') ?? 'none'}), every URL in use.parts.${exCat}.needs, and the template markup it styles (${BASE}/template/CONTRACT.md lists the class names).
4. Link the token CSS, then the ${exCat} CSS layers in listed order. Done: nothing else is needed unless behavior.mount or behavior.presentations apply.
`;
  const line = (s) => {
    const u = agentOf(s);
    return `${s.parent ? '  ' : ''}- ${s.slug}: ${s.name}. ${s.summary}${s.status === 'draft' ? ' (draft)' : ''} provides: ${u.provides.join(',') || 'none'}; kinds: ${u.kinds.join(',')}; ${abs(s.urls.json)}`;
  };
  return `# Style catalog

> UI styles for one product, Halcyon Drift (${BASE}/template/), as reusable CSS, assets and optional behavior. Static files over plain HTTP GET; /api is the only live part. No login. This file and /styles.json are linked in the <head> of ${BASE}/ (rel=alternate); nothing requires the visitor UI.

## Start here

1. Find a style: GET ${BASE}/styles.json (JSON array, Default first). Match your words against name, summary, tags, good_for, provides, kinds. A style with variants has them in variants[]; a variant slug is <parent>/<variant> and plain <parent> resolves to default_variant when set.
2. Resolve it: GET the entry's json URL (/styles/<slug>/style.json). Read use: everything to reuse, parent layers already resolved.
3. Take only what you need: use.parts.<category>.css (ordered layers, parent first), .md (the design note for that part), .needs (files its CSS loads), .remote (external, e.g. fonts), .level (evidence) and .implementation (themed, structural or standalone). use.parts.tokens is the custom properties every other part reads. use.assets lists the style's asset files, use.behavior its style.js, imports and presentations. use.components.<host> is one control ready to lift on its own: markup, css (in order), needs, js {module, export, key}, runtime (the mount helper) and a working demo page.
${example}
Rules: JSON and CSS here are canonical; do not scrape the HTML pages. All URLs in the JSON are absolute and fetchable as given. Private capture notes and raw submissions are not published in any reference; sources carry only link, credit, role, evidence counts and limits.

## Concepts

- A style redefines the template's CSS custom properties (--c-bg, --c-accent, --font-display, --r-md, --dur-2) and targets its class names (.btn, .card, .field, .table, .chat, .player). ${BASE}/template/CONTRACT.md lists tokens, class names, section ids and categories; ${BASE}/template/ shows them in use.
- style.css is split into parts by category: ${PART_NAMES.join(', ')}. url() paths in a part resolve against /styles/<slug>/parts/, so use .needs (absolute) rather than mirroring folders.
- coverage.<category> is sourced (seen in the references), derived (extrapolated in their spirit) or default (nothing of its own; no CSS). Categories:
${GROUPS.flatMap(([g, cs]) => cs.map(([c, def]) => `  - ${c} (${g}): ${def}`)).join('\n')}
- Variant: one identity, another look. Its CSS only overrides what differs, so load the parent's style.css, then the variant's; the parent's style.js runs before the variant's. Coverage is the parent's unless overridden (coverage_overrides, inherits.categories). Alternate palettes: set data-palette="<id>" on <html> (palettes[] in style.json; preview ${BASE}/template/?style=<slug>&palette=<id>) and remount style.js when it changes; "dark": true marks a dark look.
- Behavior: style.js may export a default mount({ root, doc, reducedMotion, isStatic, afterReveal }) returning a teardown, and/or presentations, an object keyed by component host (CONTRACT.md §4; today page-switch, the Home / App / Specimen links). use.behavior.presentations maps each host to the module that supplies it (a variant replaces only the hosts it names). Modules import siblings such as ../assets/stage.js: fetch use.behavior.imports too.
- Reusing one control: put the markup in your page, link use.components.<host>.css, then in a module: import { present } from runtime; import { presentations } from js.module; present(hostElement, presentations[key]). Only the named export is imported, so the style's scene and default mount never run. The frame moves the host's own links and buttons, so their hrefs, state and listeners keep working. To mix, load another style's tokens instead (the demo accepts ?tokens=<slug>).

## Reference

- ${BASE}/styles.json: entry = slug, name, summary, status, version, dark, palettes [{id, name, dark}], palette, fonts, tags, good_for, forked_from, mixed_from, coverage, provides (categories with CSS of its own), kinds (variant-layer, css, behavior, presentation:<host>, assets, palettes, scene), presentations (hosts, inherited included), sources (ids, inherited included), load {css, js} (in order), json, css, js, design_md, page, cover, cover_art; a variant adds base_css, base_js, coverage_overrides; a parent adds default_variant and variants[].
- /styles/<slug>/style.json (variant: /styles/<parent>/<variant>/style.json): the entry fields plus use {load, parts, components, assets, behavior, sources}, urls, parts (own rules only), sections [{title, slug, category, url}], files [{path, url}], design_tokens, history, sources [{id, role, style_note, title, type, url, author, page, media}]; a variant adds inherits, load_order, js_load_order.
- /template/components/<host>.html: a component host's markup; /template/present.js: the mount helper (generated from template.js); /styles/<slug>/components/<host>.html: one style's component on its own.
- /styles/<slug>/style.css, style.js, parts/<category>.css, DESIGN.md, sections/<section>.md, assets/...: the files themselves.
- ${BASE}/sources.json: one record per reference: id, type, title, url, archived_from, author, captured_at, page (/sources/#<id>), evidence {kind, screenshots, videos, contact_sheets}, limits, used_by [{slug, role, used_for, json}], media.
- Reference pages (not in the visitor navigation): /s/<slug>/ and /s/<parent>/<variant>/, /s/<slug>/#coverage-<category>, ${BASE}/coverage/, /sources/#<source-id>.
- /template/?style=<slug>: the showcase with a style applied (&style=<parent>/<variant> for a variant, &palette=<id>, &static=1 freezes animations); also ${PAGES.slice(1).map(([, path]) => path).join(', ')}.
- Visitor pages: ${BASE}/ (catalog) and ${BASE}/board/ (submitted ideas and comments).

## Inbox API (live, read-only without a passcode)

People's mix requests, feedback, submissions and comments, newest first.
- ${BASE}/api/items: filters ?kind=mix|feedback|submission|comment and ?slug=<slug>. Item: id, kind, by, created_at, status (new|done), files [{name, size}], plus mix {slugs, notes}; feedback {slug, text}; submission {style_name, text, links, parent} (style_name "Unnamed": the sender left naming to you); comment {slug or parent, text, links}.
- /api/items/<id> one item; /api/files/<id>/<name> its image or video.

## Styles

${styles.flatMap((s) => [s, ...s.variants]).map(line).join('\n') || '- (none yet)'}
`;
};

// Component hosts in the shared markup, with page links made absolute so the snippet works anywhere.
const HOSTS = new Map([...readFileSync(join(TEMPLATE, 'index.html'), 'utf8').matchAll(/<(\w+)\b[^>]*\bdata-component="([\w-]+)"[^>]*>[\s\S]*?<\/\1>/g)]
  .map((m) => [m[2], m[0].replace(/href="(?![a-z]+:|\/|#)([^"]+)"/g, 'href="/template/$1"')]));
const PRESENT = readFileSync(join(TEMPLATE, 'template.js'), 'utf8').match(/^function present\(host, render\) \{[\s\S]*?^\}$/m)?.[0];
if (!PRESENT) throw new Error('template.js: function present(host, render) not found; /template/present.js is generated from it');

// ---------- write ----------
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(TEMPLATE, join(OUT, 'template'), { recursive: true });
write('template/present.js', `// Generated from template.js by scripts/build.mjs. Mounts a style's component presentation outside the template.\nexport ${PRESENT}\n`);
for (const [host, html] of HOSTS) write(`template/components/${host}.html`, `${html}\n`);
// Version the template's own css/js and hand it the style versions, so cached copies never go stale.
{
  const tHash = (f) => createHash('sha256').update(readFileSync(join(TEMPLATE, f))).digest('hex').slice(0, 10);
  const versions = JSON.stringify(Object.fromEntries(every.map((s) => [s.slug, { css: s.v.css, js: s.v.js, ...(s.default_variant && { def: s.default_variant }) }])));
  for (const f of readdirSync(TEMPLATE).filter((f) => f.endsWith('.html'))) {
    const html = readFileSync(join(TEMPLATE, f), 'utf8')
      .replace(/(href|src)="(base\.css|template\.js)"/g, (_, a, file) => `${a}="${file}?v=${tHash(file)}"`)
      .replace('<script src="template.js', `<script>window.__styleVersions=${versions}</script>\n<script src="template.js`);
    writeFileSync(join(OUT, 'template', f), html);
  }
}
cpSync(UI, join(OUT, 'catalog-ui'), { recursive: true });
if (existsSync(join(SITE, 'preview'))) cpSync(join(SITE, 'preview'), join(OUT, 'preview'), { recursive: true });
write('styles/default/style.css', '');
if (DEFAULT.cover) cpSync(join(DEFAULT.dir, DEFAULT.cover), join(OUT, 'styles/default', DEFAULT.cover));
for (const s of every) {
  for (const f of ['style.css', 'style.js', 'DESIGN.md', 'assets', 'versions', s.cover].filter(Boolean)) {
    if (existsSync(join(s.dir, f))) cpSync(join(s.dir, f), join(OUT, 'styles', s.slug, f), { recursive: true });
  }
  for (const [name, css] of s.parts) write(`styles/${s.slug}/parts/${name}.css`, `/* ${s.slug}: ${name} part of style.css */\n${rebase(css)}`);
  for (const sec of s.design?.sections ?? []) write(`styles/${s.slug}/sections/${sec.slug}.md`, `${sec.md.trimEnd()}\n`);
  write(`s/${s.slug}/index.html`, renderDetail(s));
  for (const [host, c] of Object.entries(useOf(s).components)) write(`styles/${s.slug}/components/${host}.html`, componentDemo(s, host, c));
}
for (const src of sources.values()) {
  for (const f of media(src).copy) cpSync(join(SOURCES, src.id, f), join(OUT, 'sources', src.id, f));
}
for (const s of every) json(`styles/${s.slug}/style.json`, styleJson(s));
json('styles.json', manifest());
json('sources.json', [...sources.values()].map(sourceRecord));
write('llms.txt', llms());
write('index.html', renderCatalog());
write('coverage/index.html', renderCoverage());
write('sources/index.html', renderSources());
write('board/index.html', renderBoard());
write('robots.txt', 'User-agent: *\nDisallow: /\n');

console.log(`Built ${styles.length} style(s) (${every.length - styles.length} variant(s)) + default, ${sources.size} source(s) into ${OUT}`);
if (deploy) {
  execFileSync('rsync', ['-a', '--delete', `${OUT}/`, `${SITE}/`], { stdio: 'inherit' });
  console.log(`Synced into ${SITE}`);
}
