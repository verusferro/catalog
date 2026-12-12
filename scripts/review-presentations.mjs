// Run against a local build, never the public site. Screenshots stay outside the build.
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from 'playwright';

const [origin, out, ...families] = process.argv.slice(2);
if (!out || !['localhost', '127.0.0.1'].includes(new URL(origin).hostname)) {
  throw Error('Usage: node scripts/review-presentations.mjs http://127.0.0.1:8000 output-dir [family ...]');
}
const manifest = await (await fetch(new URL('/styles.json', origin))).json();
const routes = [];
for (const style of manifest) {
  if (families.length && !families.includes(style.slug)) continue;
  const looks = style.default_variant ? style.variants : [style, ...(style.variants ?? [])];
  for (const look of looks) {
    for (const palette of [null, ...(look.palettes ?? [])]) {
      const params = new URLSearchParams();
      if (look.slug !== 'default') params.set('style', look.slug);
      if (palette) params.set('palette', palette.id);
      for (const page of ['index', 'app', 'specimen']) {
        routes.push(`/template/${page}.html?${params}`);
      }
    }
  }
}
if (!routes.length) throw Error('No matching styles');
await mkdir(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });
const report = { chromium: browser.version(), captures: [], errors: [] };
try {
  const page = await browser.newPage({ reducedMotion: 'reduce', deviceScaleFactor: 1 });
  page.setDefaultTimeout(8000);
  // Use only local resources so remote fonts cannot change between comparisons.
  await page.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  page.on('pageerror', e => report.errors.push([page.url(), e.message]));
  page.on('response', r => { if (!r.ok() && r.status() >= 400) report.errors.push([page.url(), r.url(), r.status()]); });
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    await page.setViewportSize({ width, height });
    for (const route of routes) {
      await page.mouse.move(0, 0);
      await page.goto(origin + route, { waitUntil: 'load' });
      if (await page.locator('[data-component]').count()) await page.waitForSelector('html[data-presentation-ready]');
      await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      });
      const name = `${width}-${route.slice(10).replace(/[^a-z0-9-]+/g, '_')}`;
      const data = await page.evaluate(() => ({
        sections: [...document.querySelectorAll('[data-section]')].map(e => e.dataset.section),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        links: [...document.querySelectorAll('.page-switch a')].map(a => a.getAttribute('href')),
        current: document.querySelector('.page-switch [aria-current="page"]')?.textContent.trim(),
      }));
      await page.screenshot({ path: join(out, `${name}.jpg`), quality: 80, animations: 'disabled', fullPage: true });
      if (decodeURIComponent(route) === '/template/index.html?style=hex-rooms/home') {
        const color = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
        data.rest = await color();
        await page.getByRole('navigation', { name: 'Template pages' }).getByText('Specimen').hover();
        data.hover = await color();
        await page.locator('.page-nav').screenshot({ path: join(out, `${width}-hex-hover.png`) });
      }
      if (route === '/template/app.html?style=y2k-snow') {
        const more = page.getByRole('button', { name: 'Ninth Moon actions' });
        await more.evaluate(button => button.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' }));
        data.menu = await more.evaluate(button => {
          const card = button.closest('.game').getBoundingClientRect();
          const b = button.getBoundingClientRect();
          return { top: Math.round(b.top - card.top), right: Math.round(card.right - b.right), bottom: Math.round(card.bottom - b.bottom) };
        });
        await page.locator('.game').filter({ has: more }).screenshot({ path: join(out, `${width}-snow-menu.png`) });
        await more.click();
        data.menuOpened = await page.getByRole('menu', { name: 'Ninth Moon' }).isVisible();
        await page.keyboard.press('Escape');
      }
      report.captures.push({ route, width, ...data });
    }
    console.log(`${width}px: ${routes.length} routes`);
  }
} finally {
  await writeFile(join(out, 'report.json'), JSON.stringify(report, null, 2));
  await browser.close();
}
console.log(`${report.captures.length} screenshots, ${report.errors.length} page or HTTP errors. See ${out}/report.json`);
if (report.errors.length) process.exitCode = 1;
