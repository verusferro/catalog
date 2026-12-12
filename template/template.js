// Template runtime: ?style= / &static=1, the catalog postMessage protocol, optional style.js behaviour,
// and the few interactive demos. Loaded as a blocking script right after base.css so the skin link exists before first paint.

const root = document.documentElement;
const params = new URLSearchParams(location.search);
const SLUG = /^[a-z0-9][a-z0-9-]*(?:\/[a-z0-9][a-z0-9-]*)?$/; // a style, or <parent>/<variant>
const isStatic = params.get('static') === '1';
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const inFrame = window.parent !== window;

if (isStatic) root.classList.add('is-static');
// ?palette=<id>: a style's alternate palettes live under :root[data-palette="<id>"]; set before first paint.
const PALETTE = /^[a-z0-9][a-z0-9-]*$/;
if (PALETTE.test(params.get('palette') ?? '')) root.dataset.palette = params.get('palette');

// The build injects window.__styleVersions = { slug: { css, js, def? } } (content hashes; def = the parent's default_variant) so cached copies never go stale.
const versions = window.__styleVersions ?? {};
const resolve = (slug) => (versions[slug]?.def ? `${slug}/${versions[slug].def}` : slug);
// A variant's CSS is a layer on top of its parent's, in this order.
const layers = (slug) => (slug.includes('/') ? [slug.split('/')[0], slug] : [slug]);
const styleHref = (slug) => `/styles/${slug}/style.css${versions[slug]?.css ? `?v=${versions[slug].css}` : ''}`;
const initialSlug = SLUG.test(params.get('style') ?? '') ? resolve(params.get('style')) : null;
if (initialSlug) {
  let prev = document.getElementById('base');
  layers(initialSlug).forEach((slug, i) => {
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', id: i ? 'skin-variant' : 'skin', href: styleHref(slug) });
    link.setAttribute('blocking', 'render');
    prev.after(link);
    prev = link;
  });
}

/* ---------------------------------------------------------------- style.js behaviour */
let teardown = null;
let manifest = null;
let mounted = null;

function unmountBehaviour(afterReveal) {
  mounted = null;
  try { teardown?.(afterReveal); } catch (err) { console.error('style.js teardown failed', err); }
  teardown = null;
  // A canvas keeps its first context type forever; give the next style a fresh one.
  for (const c of document.querySelectorAll('canvas.scene')) {
    const fresh = c.cloneNode(false);
    for (const attr of ['width', 'height', 'style']) fresh.removeAttribute(attr);
    c.replaceWith(fresh);
  }
}

// Imports a style's behaviour modules (parent first, then the variant) without running them.
async function loadBehaviour(slug) {
  if (!slug) return [];
  // The built manifest lists which styles ship a style.js, so styles without one cost no request.
  manifest ??= fetch('/styles.json').then((r) => (r.ok ? r.json() : [])).catch(() => []);
  const [base, ...rest] = layers(slug);
  const parent = (await manifest).find?.((s) => s.slug === base);
  const mods = [];
  for (const js of [parent?.js, ...rest.map((v) => parent?.variants?.find((x) => x.slug === v)?.js)].filter(Boolean)) {
    try {
      const url = new URL(js, location.href);
      mods.push(await import(url.pathname + url.search));
    } catch (err) {
      console.error(`style.js for ${slug} failed`, err);
    }
  }
  return mods;
}

// Validate the detached frame before moving any live product controls.
function present(host, render) {
  const controls = [...host.children];
  const slots = controls.map(() => document.createElement('slot'));
  const frame = render(slots.slice());
  if (!(frame instanceof HTMLElement) || frame.isConnected ||
      slots.some(slot => !frame.contains(slot) || !slot.parentElement || slot.parentElement.closest('slot'))) {
    throw new Error(`Incomplete ${host.dataset.component} presentation`);
  }
  const move = (parent, node, before) => {
    if (parent.moveBefore) return parent.moveBefore(node, before);
    const focus = node.contains(document.activeElement) && document.activeElement;
    parent.insertBefore(node, before);
    if (focus) focus.focus({ preventScroll: true });
  };
  host.append(frame);
  host.dataset.presented = '';
  for (const [i, slot] of slots.entries()) {
    move(slot.parentElement, controls[i], slot);
    slot.remove();
  }
  return () => {
    for (const control of controls) move(host, control, frame);
    frame.remove();
    delete host.dataset.presented;
  };
}

// Runs loaded modules in order; teardown runs in reverse.
function runBehaviour(mods, slug, afterReveal) {
  mounted = { mods, slug };
  const stops = [];
  const presentations = Object.assign({}, ...mods.map(mod => mod.presentations));
  for (const host of document.querySelectorAll('[data-component]')) {
    const render = presentations[host.dataset.component];
    if (!render) continue;
    try { stops.push(present(host, render)); }
    catch (err) { console.error(`Presentation failed for ${slug}`, err); }
  }
  for (const mod of mods) {
    try {
      const result = mod.default?.({ root, doc: document, reducedMotion: reduceMotion.matches, isStatic, afterReveal });
      if (typeof result === 'function') stops.push(result);
    } catch (err) {
      console.error(`style.js for ${slug} failed`, err);
    }
  }
  teardown = (afterReveal) => { for (const stop of stops.reverse()) { try { stop(afterReveal); } catch (err) { console.error('style.js teardown failed', err); } } };
}

async function mountBehaviour(slug) {
  const seq = swapSeq;
  const mods = await loadBehaviour(slug);
  if (seq === swapSeq) runBehaviour(mods, slug);
}

/* ---------------------------------------------------------------- links between template pages keep the style */
const PAGE = /\/template\/(?:(?:index|app|specimen)\.html)?$/;
let currentSlug = initialSlug;

function syncPageLinks() {
  for (const a of document.querySelectorAll('a[href]')) {
    if (a.getAttribute('href').startsWith('#')) continue;
    const url = new URL(a.href);
    if (url.origin !== location.origin || !PAGE.test(url.pathname)) continue;
    if (currentSlug) url.searchParams.set('style', currentSlug); else url.searchParams.delete('style');
    if (isStatic) url.searchParams.set('static', '1');
    if (root.dataset.palette) url.searchParams.set('palette', root.dataset.palette); else url.searchParams.delete('palette');
    a.href = url.pathname + url.search + url.hash;
  }
}

/* ---------------------------------------------------------------- live token readouts */
function refreshTokens() {
  const cs = getComputedStyle(root);
  for (const el of document.querySelectorAll('[data-token]')) {
    el.querySelector('.swatch-value').textContent = cs.getPropertyValue(el.dataset.token).trim();
  }
  for (const el of document.querySelectorAll('[data-value]')) {
    el.textContent = cs.getPropertyValue(el.dataset.value).trim();
  }
  for (const el of document.querySelectorAll('[data-font]')) {
    el.textContent = cs.getPropertyValue(el.dataset.font).split(',')[0].trim().replace(/^["']|["']$/g, '');
  }
}

/* ---------------------------------------------------------------- style swap */
let swapSeq = 0;
let activeSwap;
let requestedSwap;

// If a wipe is interrupted, let the winning style unmount the old scene before it can boot.
async function waitForStyleRequests() {
  let pending;
  do {
    pending = requestedSwap;
    await pending.catch(() => {});
  } while (pending !== requestedSwap);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sheetCache = new Map();
const fontLinks = new Set();

function ensureFontSheet(url) {
  if (fontLinks.has(url)) return;
  fontLinks.add(url);
  const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: url });
  document.head.append(link);
}

// Rebase relative url(...) inside a fetched stylesheet so it works inside an inline <style>.
function rebaseCss(css, baseUrl) {
  return css.replace(/url\(\s*(['"]?)([^)'"]+)\1\s*\)/gi, (full, q, raw) => {
    const trimmed = raw.trim();
    if (!trimmed || /^(?:data:|https?:|\/\/|#|\/)/i.test(trimmed)) return full;
    try { return `url("${new URL(trimmed, baseUrl).pathname}")`; } catch { return full; }
  });
}

// Fetch same-origin style CSS and hoist external @import (e.g. Google Fonts) into non-blocking <link>s
// so slow or cold font downloads can never freeze or abort a View Transition.
async function fetchSheet(href) {
  if (sheetCache.has(href)) return sheetCache.get(href);
  const promise = (async () => {
    const res = await fetch(href);
    if (!res.ok) throw new Error(`Could not load ${href}`);
    let css = await res.text();
    const imports = [];
    css = css.replace(/@import\s+(?:url\(\s*)?['"]([^'"]+)['"]\s*\)?[^;]*;/gi, (full, url) => {
      if (/^https?:\/\//i.test(url)) { imports.push(url); return ''; }
      return full;
    });
    const baseUrl = new URL(href, location.href);
    return { css: rebaseCss(css, baseUrl), imports };
  })().catch((err) => {
    sheetCache.delete(href);
    throw err;
  });
  sheetCache.set(href, promise);
  return promise;
}

function loadSheets(hrefs) {
  return Promise.all(hrefs.map(fetchSheet)).then((entries) => {
    for (const entry of entries) for (const url of entry.imports) ensureFontSheet(url);
    return entries.map((entry) => {
      const style = document.createElement('style');
      style.textContent = entry.css;
      return style;
    });
  });
}

function updateSlant() {
  const slant = Math.round(Math.min(innerHeight * 0.36, innerWidth * 0.42));
  const angle = (Math.atan2(slant, Math.max(1, innerHeight)) * 180) / Math.PI;
  root.style.setProperty('--vt-slant', `${slant}px`);
  root.style.setProperty('--vt-angle', `${angle.toFixed(2)}deg`);
}

let activeLine = null;

async function setStyle({ slug, href, direction, palette }) {
  const seq = ++swapSeq;
  // Fetch CSS and behaviour up front; external fonts load asynchronously in <head>.
  const [next, mods] = await Promise.all([href || slug ? loadSheets(href ? [href] : layers(slug).map(styleHref)) : [], loadBehaviour(slug)]);
  if (seq !== swapSeq) return false;

  // Cancel any in-flight transition cleanly without letting a stuck promise deadlock the new swap.
  if (activeSwap) {
    activeSwap.transition?.skipTransition();
    activeLine?.remove();
    activeLine = null;
    await Promise.race([activeSwap.done.catch(() => {}), sleep(80)]);
  }
  if (seq !== swapSeq) return false;

  updateSlant();
  const animate = 'startViewTransition' in document && !reduceMotion.matches && !isStatic && !document.hidden;
  const typed = typeof ViewTransition !== 'undefined' && 'types' in ViewTransition.prototype;
  const dir = direction === 'back' ? 'back' : 'forward';
  let line, transition, afterReveal;

  const swap = async () => {
    if (seq !== swapSeq) return;
    unmountBehaviour(reduceMotion.matches ? undefined : afterReveal);
    for (const id of ['skin', 'skin-variant']) document.getElementById(id)?.remove();
    if (palette) root.dataset.palette = palette;
    else delete root.dataset.palette;
    let prev = document.getElementById('base');
    next.forEach((el, i) => {
      el.id = i ? 'skin-variant' : 'skin';
      prev.after(el);
      prev = el;
    });
    currentSlug = slug;
    syncPageLinks();
    void document.body.offsetHeight;
    // Give already-cached or fast fonts a brief window, but never freeze or time out the transition.
    await Promise.race([document.fonts.ready, sleep(90)]);
    if (seq !== swapSeq) return;
    refreshTokens();
    runBehaviour(mods, slug, reduceMotion.matches ? undefined : afterReveal?.then(waitForStyleRequests));
    if (animate && !reduceMotion.matches) {
      activeLine?.remove();
      line = Object.assign(document.createElement('div'), { id: 'vt-line' });
      line.setAttribute('aria-hidden', 'true');
      document.body.append(line);
      activeLine = line;
    }
  };

  if (animate) {
    if (!typed) root.dataset.vtDir = dir;
    try {
      transition = typed ? document.startViewTransition({ update: swap, types: [dir] }) : document.startViewTransition(swap);
      transition.ready.catch(() => { line?.remove(); if (activeLine === line) activeLine = null; });
      afterReveal = transition.finished.catch(() => {});
    } catch {
      transition = null;
      if (!typed) delete root.dataset.vtDir;
    }
  }
  const done = (async () => {
    try {
      if (transition) await transition.updateCallbackDone;
      else await swap();
    } finally {
      if (transition) {
        await afterReveal;
        line?.remove();
        if (activeLine === line) activeLine = null;
        if (!typed && seq === swapSeq) delete root.dataset.vtDir;
      }
      if (activeSwap?.seq === seq) activeSwap = null;
    }
  })();
  activeSwap = { seq, transition, afterReveal, done };
  await done;
  return seq === swapSeq;
}

function sameOriginHref(href) {
  if (href == null || href === '') return null;
  const url = new URL(href, location.href);
  return url.origin === location.origin ? url.pathname + url.search : undefined;
}

addEventListener('message', (e) => {
  if (!inFrame || e.source !== window.parent) return;
  const d = e.data;
  if (d?.type !== 'catalog:set-style') return;
  const slug = d.slug ? resolve(d.slug) : null;
  const href = sameOriginHref(d.href);
  if ((slug !== null && !SLUG.test(slug)) || href === undefined || (d.palette != null && !PALETTE.test(d.palette))) {
    window.parent.postMessage({ type: 'catalog:style-error', slug, message: 'Invalid slug or href' }, '*');
    return;
  }
  requestedSwap = setStyle({ slug, href, direction: d.direction, palette: d.palette });
  requestedSwap.then(
    (applied) => applied && window.parent.postMessage({ type: 'catalog:style-applied', slug }, '*'),
    (err) => window.parent.postMessage({ type: 'catalog:style-error', slug, message: err.message }, '*'),
  );
});

/* ---------------------------------------------------------------- page wiring */
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.page-nav');
  reduceMotion.addEventListener('change', () => {
    if (reduceMotion.matches) activeSwap?.transition?.skipTransition();
    if (mounted && !isStatic) {
      const { mods, slug } = mounted;
      const afterReveal = reduceMotion.matches ? undefined : activeSwap?.afterReveal;
      unmountBehaviour(afterReveal);
      runBehaviour(mods, slug, afterReveal?.then(waitForStyleRequests));
    }
  });
  syncPageLinks();
  // --nav-h is the space a pinned bar covers; on phones the bar scrolls away, so 0
  new ResizeObserver(() => root.style.setProperty('--nav-h', getComputedStyle(nav).position === 'sticky' ? `${nav.offsetHeight}px` : '0px')).observe(nav);

  // In-page links never navigate the frame; known targets scroll inside it.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    const target = document.getElementById(a.getAttribute('href').slice(1));
    if (target) window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - nav.offsetHeight - 16 });
  });
  document.addEventListener('submit', (e) => {
    if (e.target.method !== 'dialog') e.preventDefault();
  });

  // Tabs: selection follows focus; arrow keys, Home and End move between tabs.
  for (const tabs of document.querySelectorAll('.tabs')) {
    const list = [...tabs.querySelectorAll('[role="tab"]')];
    const panelFor = (tab) => tabs.querySelector(`[role="tabpanel"][aria-labelledby="${tab.id}"]`);
    const select = (tab, focus) => {
      for (const t of list) {
        const on = t === tab;
        const panel = panelFor(t);
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        panel.hidden = on ? false : 'until-found';
        if (on) panel.tabIndex = 0; else panel.removeAttribute('tabindex');
      }
      if (focus) tab.focus();
    };
    tabs.addEventListener('click', (e) => {
      const tab = e.target.closest('[role="tab"]');
      if (tab) select(tab);
    });
    tabs.querySelector('[role="tablist"]').addEventListener('keydown', (e) => {
      const i = list.indexOf(document.activeElement);
      const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: list.length - 1 }[e.key];
      if (i < 0 || n === undefined) return;
      e.preventDefault();
      select(list[(n + list.length) % list.length], true);
    });
    for (const tab of list) panelFor(tab).addEventListener('beforematch', () => select(tab));
  }

  // Button group: one pressed at a time.
  for (const group of document.querySelectorAll('.btn-group')) {
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn');
      if (!btn) return;
      for (const b of group.querySelectorAll('.btn')) b.setAttribute('aria-pressed', b === btn);
    });
  }

  // Range fill and output.
  for (const range of document.querySelectorAll('.range')) {
    const out = range.id && document.querySelector(`output[for="${range.id}"]`);
    const sync = () => {
      range.style.setProperty('--fill', `${((range.value - range.min) / (range.max - range.min)) * 100}%`);
      if (out) out.textContent = range.value + (out.dataset.unit ?? '');
    };
    range.addEventListener('input', sync);
    sync();
  }

  // Dropzone: the file input covers the zone, so drop and click are native; show the chosen file.
  for (const zone of document.querySelectorAll('.dropzone')) {
    const input = zone.querySelector('input[type="file"]');
    const note = zone.querySelector('.dropzone-file');
    input.addEventListener('change', () => { if (input.files[0]) note.textContent = input.files[0].name; });
    for (const t of ['dragenter', 'dragover']) zone.addEventListener(t, () => zone.classList.add('is-dragover'));
    for (const t of ['dragleave', 'drop']) zone.addEventListener(t, () => zone.classList.remove('is-dragover'));
  }

  // Toast: one reusable manual popover in the notifications region.
  const region = document.querySelector('.toast-region');
  let toast, toastTimer, toastTrigger;
  const hideToast = () => {
    if (toast.contains(document.activeElement)) toastTrigger?.focus();
    toast.hidePopover();
  };
  const showToast = (trigger, text) => {
    toastTrigger = trigger;
    if (!toast) {
      toast = Object.assign(document.createElement('div'), { className: 'toast' });
      toast.setAttribute('popover', 'manual');
      if (!region.ariaNotify) toast.setAttribute('role', 'status');
      toast.innerHTML = '<span class="icon" data-icon="check" aria-hidden="true"></span><p></p><button class="icon-btn" data-icon="close" type="button" aria-label="Close"><span class="icon" data-icon="close" aria-hidden="true"></span></button>';
      toast.querySelector('button').addEventListener('click', hideToast);
      region.append(toast);
    }
    toast.querySelector('p').textContent = text;
    if (!toast.matches(':popover-open')) toast.showPopover();
    region.ariaNotify?.(text);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function autoHide() {
      if (toast.contains(document.activeElement)) toastTimer = setTimeout(autoHide, 1000);
      else toast.hidePopover();
    }, 6000);
  };
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-toast]');
    if (trigger) showToast(trigger, trigger.dataset.toast);
  });

  // Menus (.menu popovers): focus the first item on open, arrow keys move, a choice closes the menu.
  document.addEventListener('toggle', ({ target, newState }) => {
    if (newState === 'open' && target.matches('.menu')) target.querySelector('.menu-item')?.focus();
  }, true);
  document.addEventListener('keydown', (e) => {
    const menu = e.target.closest?.('.menu');
    const move = { ArrowDown: 1, ArrowUp: -1, Home: 'first', End: 'last' }[e.key];
    if (!menu || !move) return;
    const items = [...menu.querySelectorAll('.menu-item')];
    const i = items.indexOf(document.activeElement);
    items[move === 'first' ? 0 : move === 'last' ? items.length - 1 : (i + move + items.length) % items.length].focus();
    e.preventDefault();
  });
  document.addEventListener('click', (e) => {
    const item = e.target.closest('.menu-item');
    if (!item) return;
    const menu = item.closest('.menu');
    if (item.matches('[role="menuitemradio"]')) {
      for (const r of menu.querySelectorAll('[role="menuitemradio"]')) r.setAttribute('aria-checked', r === item);
      const value = document.querySelector(`[popovertarget="${menu.id}"] .menu-value`);
      if (value) value.textContent = item.firstChild.textContent;
    }
    menu.hidePopover();
  });

  // Icon toggles: .icon-btn with aria-pressed flips on click.
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.icon-btn[aria-pressed]');
    if (btn) btn.setAttribute('aria-pressed', btn.getAttribute('aria-pressed') !== 'true');
  });

  // Press and hold: fills while held (CSS, --hold-dur), fires the toast when the time is up.
  for (const btn of document.querySelectorAll('[data-hold]')) {
    const HOLD_MS = 1000;
    let timer;
    const start = () => {
      if (timer) return;
      btn.classList.add('is-holding');
      timer = setTimeout(() => { stop(); showToast(btn, btn.dataset.hold); }, HOLD_MS);
    };
    const stop = () => { clearTimeout(timer); timer = 0; btn.classList.remove('is-holding'); };
    btn.addEventListener('pointerdown', start);
    for (const t of ['pointerup', 'pointerleave', 'pointercancel', 'blur']) btn.addEventListener(t, stop);
    btn.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); start(); } });
    btn.addEventListener('keyup', stop);
  }

  // popover="hint" fallback: toggletips opened by click become auto popovers so they light-dismiss.
  const probe = document.createElement('div');
  probe.popover = 'hint';
  if (probe.popover !== 'hint') {
    document.addEventListener('beforetoggle', ({ target, newState }) => {
      if (newState === 'open' && target.getAttribute('popover') === 'hint'
        && document.querySelector(`[popovertarget="${CSS.escape(target.id)}"]`)) target.popover = 'auto';
    }, true);
  }

  // Invoker commands fallback for the dialog button.
  if (!('commandForElement' in HTMLButtonElement.prototype)) {
    for (const btn of document.querySelectorAll('button[command="show-modal"]')) {
      btn.addEventListener('click', () => document.getElementById(btn.getAttribute('commandfor'))?.showModal());
    }
  }

  // Player: play/pause toggles the label and moves the position while playing.
  const play = document.querySelector('.player-play');
  if (play) {
    const seek = document.querySelector('.player-seek');
    const elapsed = document.querySelector('.player-time span');
    const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    let timer = null;
    const render = () => { elapsed.textContent = fmt(+seek.value); seek.dispatchEvent(new Event('input')); };
    seek.addEventListener('input', () => { elapsed.textContent = fmt(+seek.value); });
    play.addEventListener('click', () => {
      const playing = !timer;
      play.setAttribute('aria-label', playing ? 'Pause' : 'Play');
      play.querySelector('.icon').dataset.icon = playing ? 'pause' : 'play';
      if (playing) timer = setInterval(() => { seek.value = (+seek.value + 1) % (+seek.max + 1); render(); }, 1000);
      else { clearInterval(timer); timer = null; }
    });
  }

  // Clock: live, or fixed at 14:20 for static thumbnails.
  const clock = document.querySelector('.clock');
  if (clock) {
    const hand = (cls, deg) => clock.querySelector(cls).setAttribute('transform', `rotate(${deg} 60 60)`);
    const digital = clock.querySelector('.clock-digital');
    const set = (d) => {
      const h = d.getHours(), m = d.getMinutes(), s = d.getSeconds();
      hand('.clock-hour', (h % 12) * 30 + m * 0.5);
      hand('.clock-minute', m * 6 + s * 0.1);
      hand('.clock-second', s * 6);
      digital.textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
      digital.dateTime = digital.textContent;
    };
    if (isStatic) set(new Date(2026, 11, 10, 14, 20, 0));
    else { set(new Date()); setInterval(() => set(new Date()), 1000); }
  }

  // Motion demos (specimen only): replay buttons, and a first play when the section scrolls into view.
  const stagger = document.getElementById('stagger');
  const easing = document.getElementById('easing');
  if (stagger && easing) {
    const playStagger = () => { stagger.classList.remove('is-playing'); void stagger.offsetWidth; stagger.classList.add('is-playing'); };
    const playEasing = () => {
      easing.classList.add('no-transition');
      easing.classList.remove('is-moved');
      void easing.offsetWidth;
      easing.classList.remove('no-transition');
      easing.classList.add('is-moved');
    };
    document.addEventListener('click', (e) => {
      const which = e.target.closest('[data-replay]')?.dataset.replay;
      if (which === 'stagger') playStagger();
      if (which === 'easing') playEasing();
    });
    if (!isStatic) {
      const io = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        playStagger();
        playEasing();
      }, { threshold: 0.25 });
      io.observe(document.querySelector('[data-section="motion"]'));
    }
  }

  // Reading: scroll-spy for the TOC and --read-progress (0..1) while the article is in view.
  const article = document.querySelector('article.reading');
  if (article) {
    const links = new Map([...document.querySelectorAll('.toc a[href^="#"]')].map((a) => [a.getAttribute('href').slice(1), a]));
    const headings = [...article.querySelectorAll('h3[id], h4[id]')].filter((h) => links.has(h.id));
    let current = null;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = article.getBoundingClientRect();
      const span = rect.height - innerHeight;
      const progress = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : (rect.top < 0 ? 1 : 0);
      root.style.setProperty('--read-progress', progress.toFixed(4));
      const line = innerHeight * 0.3;
      const active = headings.findLast((h) => h.getBoundingClientRect().top <= line) ?? headings[0];
      if (active !== current) {
        links.get(current?.id)?.removeAttribute('aria-current');
        links.get(active.id).setAttribute('aria-current', 'true');
        current = active;
      }
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) addEventListener('scroll', onScroll, { passive: true });
      else removeEventListener('scroll', onScroll);
      update();
    }).observe(article);
  }
});

addEventListener('load', async () => {
  refreshTokens();
  await mountBehaviour(initialSlug);
  root.dataset.presentationReady = '';
  if (inFrame) window.parent.postMessage({ type: 'catalog:ready', page: document.body.dataset.page }, '*');
});
