// Run against the local review build, not production. No screenshot baselines required.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const origin = process.argv[2] ?? 'http://127.0.0.1:8000';
assert(['localhost', '127.0.0.1'].includes(new URL(origin).hostname));
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ baseURL: origin, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(6000);
  await page.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const widths = [320, 390, 768, 1024, 1440, 1920];
  const pages = ['index', 'app', 'specimen'];
  const rooms = (await (await page.request.get('/styles.json')).json()).find(s => s.slug === 'hex-rooms').variants;
  for (const room of rooms) {
    for (const key of pages) {
      await page.goto(`/template/${key}.html?style=${room.slug}`);
      const links = page.locator('.page-switch a');
      await page.locator('.page-switch[data-presented]').waitFor();
      assert.deepEqual(await links.allTextContents(), ['Home', 'App', 'Specimen']);
      assert.equal(await links.nth(pages.indexOf(key)).getAttribute('aria-current'), 'page');
      const ground = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      const color = await ground();
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        const usable = await links.evaluateAll(items => items.every(a => {
          const b = a.getBoundingClientRect();
          return b.right <= innerWidth && b.left >= 0 && b.height >= 24 &&
            a.contains(document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2));
        }));
        assert(usable, `${room.slug} ${key} at ${width}px: clipped or covered navigation`);
      }
      for (const a of await links.all()) {
        await a.hover();
        assert.equal(await ground(), color, 'page hover changed the room');
        await a.focus();
        assert.equal(await ground(), color, 'page focus changed the room');
        assert.equal(new URL(await a.getAttribute('href'), origin).searchParams.get('style'), room.slug);
      }
    }
  }
  console.log(`${rooms.length} rooms × ${pages.length} pages × ${widths.length} widths: links reachable; room identity preserved`);

  await page.goto('/template/app.html?style=y2k-snow');
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const button of await page.locator('.library .card-menu').all()) {
      await button.evaluate(e => e.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' }));
      await button.hover();
      assert(await button.evaluate(e => {
        const b = e.getBoundingClientRect();
        const image = e.closest('.game').querySelector('.card-media').getBoundingClientRect();
        return b.top >= image.top && b.right <= image.right && b.bottom <= image.bottom && b.left >= image.left;
      }), `${width}px: ${await button.getAttribute('aria-label')} outside artwork`);
      await button.click();
      assert(await page.locator(`#${await button.getAttribute('popovertarget')}`).isVisible());
      await page.keyboard.press('Escape');
    }
  }
  console.log('Snow library: every card menu fits and opens at all widths');

  await page.goto('/?page=app&style=hex-rooms');
  const frame = page.frameLocator('#frame');
  const rail = frame.locator('.page-switch[data-presented]');
  await rail.waitFor();
  const search = frame.getByRole('searchbox');
  await search.fill('Ninth Moon');
  const pick = slug => page.locator(`.row[data-slug="${slug}"] .pick`).click();
  await pick('default');
  await frame.locator('.page-switch > a[aria-current="page"]').waitFor();
  assert.equal(await search.inputValue(), 'Ninth Moon');
  await pick('hex-rooms');
  await rail.waitFor();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await pick('blue-dither');
  await pick('hex-rooms');
  await page.locator('.variant[data-slug="hex-rooms/blog"] .vpick').click();
  await frame.locator('.page-switch[data-presented] a[href*="hex-rooms%2Fblog"]').first().waitFor();
  await frame.locator('#vt-line').waitFor({ state: 'detached' });
  assert.equal(await frame.locator('.page-switch a').count(), 3);
  assert.equal(await search.inputValue(), 'Ninth Moon');
  await frame.getByRole('link', { name: 'Specimen', exact: true }).first().click();
  await frame.locator('body[data-page="specimen"] .page-switch[data-presented]').waitFor();

  // A desktop ::-webkit-scrollbar forces a permanent gutter in Android Chrome.
  const phone = await browser.newPage({ baseURL: origin, isMobile: true, hasTouch: true,
    viewport: { width: 362, height: 740 }, reducedMotion: 'reduce' });
  await phone.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  for (const room of rooms) {
    await phone.goto(`/?style=${room.slug}`);
    const root = phone.frameLocator('#frame').locator('html[data-presentation-ready]');
    await root.waitFor({ timeout: 6000 });
    const native = await root.evaluate(el => {
      const style = getComputedStyle(el);
      return style.scrollbarGutter === 'auto' && style.scrollbarWidth === 'auto' &&
        style.scrollbarColor === 'auto' && getComputedStyle(el, '::-webkit-scrollbar').width !== '16px';
    });
    assert(native, `Desktop scrollbar on touch: ${room.slug}`);
  }
  await phone.close();
  console.log('Native phone scrolling across all rooms');

  // Snow's camera trip holds an in-page link for ~0.75s, then hands it to the page; after a swap away
  // nothing of it may linger, and without three.js the hero falls back to the key art.
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/?style=y2k-snow');
  const snow = page.frameLocator('#frame');
  await snow.locator('html[data-presentation-ready]').waitFor();
  await page.waitForTimeout(1500); // the scene mounts after the reveal settles
  assert.equal(await snow.locator('html.y2k-no-scene').count(), 0, 'Snow: the scene threw while starting and fell back to the key art');
  const top = id => snow.locator(`#${id}`).evaluate(el => Math.round(el.getBoundingClientRect().top));
  const arrives = async id => { for (let i = 0; i < 40; i++, await page.waitForTimeout(100)) if (Math.abs(await top(id)) < 120) return true; return false; };
  const toTop = () => snow.locator('html').evaluate(el => el.ownerDocument.defaultView.scrollTo({ top: 0, behavior: 'instant' }));
  await snow.locator('.page-nav-links a[href="#news"]').click();
  assert(await top('news') > 200, 'Snow: the link should wait for the camera trip');
  assert(await arrives('news'), 'Snow: the link must reach its section after the trip');
  // The pile's CRTs are links too: pointing at one shows a pointer, clicking it follows that CRT's section link.
  await toTop();
  await page.waitForTimeout(300);
  const box = await page.locator('#frame').boundingBox();
  const cursor = () => snow.locator('[data-section="hero"]').evaluate(el => el.style.cursor);
  let spot = null;
  for (let x = box.x + box.width * 0.55; !spot && x < box.x + box.width * 0.9; x += 30)
    for (let y = box.y + 300; !spot && y < box.y + Math.min(box.height, 700); y += 30) {
      await page.mouse.move(x, y);
      if (await cursor() === 'pointer') spot = { x, y };
    }
  assert(spot, 'Snow: no CRT in the pile responds to the pointer');
  await page.mouse.click(spot.x, spot.y);
  let landed = null;
  for (let i = 0; i < 40 && !landed; i++, await page.waitForTimeout(100))
    for (const id of ['game', 'news', 'roadmap', 'editions', 'faq']) if (Math.abs(await top(id)) < 120) landed = id;
  assert(landed, 'Snow: clicking a CRT must reach its section');
  // On phones the tower stands between the intro and the buttons; tapping a set follows its section link too.
  const towerPage = await browser.newPage({ baseURL: origin, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await towerPage.goto('/template/index.html?style=y2k-snow');
  await towerPage.waitForTimeout(2500);
  assert.equal(await towerPage.locator('html.y2k-no-scene').count(), 0, 'Snow phone: the scene threw while starting');
  const band = await towerPage.evaluate(() => ({ top: document.querySelector('.hero-lede').getBoundingClientRect().bottom, bottom: document.querySelector('.hero-actions').getBoundingClientRect().top }));
  await towerPage.touchscreen.tap(195, Math.round(band.top + (band.bottom - band.top) * 0.3));
  let tapped = false;
  for (let i = 0; i < 30 && !tapped; i++, await towerPage.waitForTimeout(100))
    tapped = await towerPage.evaluate(() => ['game', 'news', 'roadmap', 'editions', 'faq'].some((id) => Math.abs(document.getElementById(id).getBoundingClientRect().top) < 200));
  assert(tapped, 'Snow phone: tapping a tower CRT must reach its section');
  await towerPage.close();
  // Snow's capture handler stops a section click before it reaches the link; after teardown it must reach it.
  const reaches = () => snow.locator('.page-nav-links a[href="#faq"]').evaluate(a => {
    let hit = false;
    a.addEventListener('click', () => { hit = true; }, { once: true });
    a.click();
    return hit;
  });
  await pick('default');
  await pick('y2k-snow');
  await page.waitForTimeout(2000);
  await toTop();
  await page.waitForTimeout(300);
  assert.equal(await reaches(), false, 'Snow: the camera trip should hold the click');
  await page.waitForTimeout(1000);
  await pick('hex-rooms');
  await snow.locator('.page-switch[data-presented]').waitFor();
  await toTop();
  assert(await reaches(), 'Snow left a click handler behind after the swap');
  assert(await arrives('faq'), 'After the swap the FAQ link must reach its section');
  assert.equal(await snow.locator('html.y2k-no-scene').count(), 0);
  const noScene = await browser.newPage({ baseURL: origin, viewport: { width: 1440, height: 900 } });
  await noScene.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await noScene.route('**/three.module.min.js', route => route.abort());
  await noScene.goto('/template/index.html?style=y2k-snow');
  await noScene.locator('html.y2k-no-scene').waitFor();
  assert(await noScene.locator('[data-section="hero"] .hero-art').isVisible(), 'Snow: no key-art fallback');
  await noScene.close();
  console.log('Snow camera trip, swap cleanup and no-WebGL fallback');

  // A pilot control on its own, mixed with another style's tokens: the frame mounts, the product links survive.
  const demo = await browser.newPage({ baseURL: origin });
  const demoErrors = [];
  demo.on('pageerror', (e) => demoErrors.push(String(e)));
  await demo.goto('/styles/hex-rooms/blog/components/page-switch.html?tokens=y2k-snow');
  await demo.locator('html[data-presentation-ready]').waitFor();
  assert.equal(await demo.locator('[data-component="page-switch"][data-presented] .hx-rail a').count(), 3, 'Mixed component: the rail must carry all three links');
  assert.deepEqual(await demo.locator('.hx-rail a').evaluateAll((a) => a.map((x) => x.getAttribute('href'))), ['/template/index.html', '/template/app.html', '/template/specimen.html']);
  assert.equal(await demo.locator('link[href*="/y2k-snow/parts/tokens.css"]').count(), 1, 'Mixed component: tokens not swapped');
  assert.equal(await demo.locator('canvas').count(), 0);
  assert.deepEqual(demoErrors, []);
  await demo.close();
  console.log('Pilot component reused on its own and mixed with other tokens');

  // Pilots and palettes share one document: a chosen palette survives a trip through both pilots,
  // and each swap leaves exactly one scene canvas and no foreign presentation behind.
  await page.goto('/?style=blue-dither&palette=dark');
  const doc = page.frameLocator('#frame').locator('html');
  await doc.and(page.frameLocator('#frame').locator('html[data-palette="dark"]')).waitFor();
  for (const slug of ['y2k-snow', 'hex-rooms', 'blue-dither']) {
    await pick(slug);
    await page.waitForTimeout(700);
    const state = await doc.evaluate(el => ({
      palette: el.dataset.palette ?? null,
      canvases: el.ownerDocument.querySelectorAll('canvas.scene').length,
      presented: el.ownerDocument.querySelectorAll('[data-presented]').length,
      noScene: el.classList.contains('y2k-no-scene'),
    }));
    assert.equal(state.canvases, 1, `${slug}: scene canvases`);
    assert.equal(state.noScene, false, `${slug}: stale Snow fallback class`);
    assert.equal(state.presented, slug === 'hex-rooms' ? 1 : 0, `${slug}: presentations`);
    assert.equal(state.palette, slug === 'blue-dither' ? 'dark' : null, `${slug}: palette`);
  }
  console.log('Palette survives a trip through both pilots; one canvas, no stale presentation');

  // A failed optional import must not strand people in this room.
  await page.route('**/styles/hex-rooms/style.js*', route => route.abort());
  await page.goto('/template/app.html?style=hex-rooms');
  await page.locator('html[data-presentation-ready]').waitFor();
  assert.equal(await page.locator('.page-switch > a').count(), 3);
  await page.locator('.page-switch').getByText('Specimen').click();
  await page.locator('body[data-page=\"specimen\"]').waitFor();
  assert.equal(new URL(page.url()).searchParams.get('style'), 'hex-rooms/home');
  assert.deepEqual(errors, []);
  console.log('Default restoration, form state, rapid switching, page navigation and failed-import fallback passed');
} finally {
  await browser.close();
}
