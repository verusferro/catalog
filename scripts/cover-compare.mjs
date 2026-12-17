#!/usr/bin/env node
// Puts the live cover and a draft side by side in one animated SVG, for the owner to compare.
// Usage: node scripts/cover-compare.mjs <current.svg> <new.svg> <out.svg>
import fs from 'node:fs';

const [curPath, newPath, outPath] = process.argv.slice(2);
if (!curPath || !newPath || !outPath) {
  console.error('Usage: node scripts/cover-compare.mjs <current.svg> <new.svg> <out.svg>');
  process.exit(1);
}

function scopeSvg(svg, prefix) {
  const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  const kfNames = [...inner.matchAll(/@keyframes\s+([a-zA-Z0-9_-]+)/g)].map((m) => m[1]);
  let out = inner;
  for (const k of new Set(kfNames)) {
    out = out.replace(new RegExp(`(@keyframes\\s+)${k}\\b`, 'g'), `$1${prefix}_${k}`);
    out = out.replace(new RegExp(`(animation(?:-name)?\\s*:[^;]*?)\\b${k}\\b`, 'g'), `$1${prefix}_${k}`);
  }
  out = out.replace(/class="([^"]+)"/g, (_, cls) => `class="${cls.split(/\s+/).map((c) => `${prefix}_${c}`).join(' ')}"`);
  out = out.replace(/<style>([\s\S]*?)<\/style>/g, (_, css) => {
    const scoped = css.replace(/\.([a-zA-Z_-][a-zA-Z0-9_-]*)/g, `.${prefix}_$1`);
    return `<style>${scoped}</style>`;
  });
  const ids = [...out.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids)) {
    out = out.replace(new RegExp(`\\bid="${id}"`, 'g'), `id="${prefix}_${id}"`);
    out = out.replace(new RegExp(`url\\(#${id}\\)`, 'g'), `url(#${prefix}_${id})`);
    out = out.replace(new RegExp(`href="#${id}"`, 'g'), `href="#${prefix}_${id}"`);
  }
  return out;
}

const cur = fs.readFileSync(curPath, 'utf8');
const nw = fs.readFileSync(newPath, 'utf8');

const combined = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 564 310" width="564" height="310">
  <defs>
    <clipPath id="clipL"><rect x="16" y="38" width="256" height="256" rx="16"/></clipPath>
    <clipPath id="clipR"><rect x="292" y="38" width="256" height="256" rx="16"/></clipPath>
  </defs>
  <rect width="564" height="310" fill="#16161c"/>
  <text x="16" y="26" fill="#9ca3af" font-family="ui-monospace, monospace" font-size="12" font-weight="700" letter-spacing="0.06em">CURRENT LIVE</text>
  <text x="292" y="26" fill="#ffde29" font-family="ui-monospace, monospace" font-size="12" font-weight="700" letter-spacing="0.06em">NEW PROTOTYPE</text>
  <g clip-path="url(#clipL)">
    <svg x="16" y="38" width="256" height="256" viewBox="0 0 256 256">${scopeSvg(cur, 'cur')}</svg>
  </g>
  <g clip-path="url(#clipR)">
    <svg x="292" y="38" width="256" height="256" viewBox="0 0 256 256">${scopeSvg(nw, 'new')}</svg>
  </g>
</svg>`;

fs.writeFileSync(outPath, combined);
console.log(`wrote ${outPath}`);
