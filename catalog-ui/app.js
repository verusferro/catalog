// Catalog shell: switcher/grid app (body#catalog) and style detail page (body#detail).
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const timers = new WeakMap();
function say(status, message) {
  clearTimeout(timers.get(status));
  status.textContent = message;
  timers.set(status, setTimeout(() => { status.textContent = ''; }, 2500));
}
async function copy(text, status, message = 'Copied') {
  try {
    await navigator.clipboard.writeText(text);
    say(status, message);
  } catch {
    say(status, 'Copy failed');
  }
}

const h = (tag, props, ...kids) => {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...kids.flat().filter((k) => k instanceof Node || (typeof k === 'string' && k)));
  return el;
};

// Keep the enlarged art outside the horizontally scrolling dock's clip.
function setupCoverPreview(dock, variants) {
  const preview = document.createElement('div');
  preview.className = 'cover-preview';
  preview.setAttribute('aria-hidden', 'true');
  dock.after(preview);
  let active;

  function close() {
    active = null;
    preview.classList.remove('open', 'glide');
  }
  function place() {
    if (!active) return;
    const button = active.getBoundingClientRect();
    const bounds = dock.getBoundingClientRect();
    if (!button.width || button.right <= bounds.left || button.left >= bounds.right) return close();
    const width = preview.offsetWidth;
    const left = Math.max(10, Math.min(button.left + button.width / 2 - width / 2, innerWidth - width - 10));
    preview.style.left = `${left}px`;
    preview.style.bottom = `${innerHeight - button.top}px`;
    preview.style.setProperty('--origin', `${$('.art', active).getBoundingClientRect().left + 12 - left}px`);
  }
  function show(button) {
    if (active === button) return;
    // Glide across the gap between buttons if the previous cover is still fading.
    preview.classList.toggle('glide', getComputedStyle(preview).visibility === 'visible');
    active = button;
    preview.replaceChildren($('.art', button).cloneNode());
    place();
    if (active) preview.classList.add('open');
  }
  for (const variant of variants) {
    const button = $('.vpick', variant);
    button.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') show(button); });
    button.addEventListener('pointerleave', () => { if (active === button) close(); });
    button.addEventListener('focus', () => { if (button.matches(':focus-visible')) show(button); });
    button.addEventListener('blur', () => { if (active === button) close(); });
  }
  dock.addEventListener('scroll', place);
  window.addEventListener('resize', place);
  return close;
}

function catalog() {
  const params = new URLSearchParams(location.search);
  const drafts = params.get('drafts') === '1';
  const rows = $$('.row');
  const cards = $$('.card');
  const frame = $('#frame');
  const filter = $('#filter');
  const bar = $('#catbar');
  const barHide = $('#bar-hide');
  const barShow = $('#bar-show');

  const listed = (el) => !el.hidden;
  const rowOf = (slug) => rows.find((r) => r.dataset.slug === slug?.split('/')[0]);
  const variants = $$('.variant');
  const closePreview = setupCoverPreview($('#dock'), variants);
  // every look in strip order: each style, then its variants
  const looks = rows.flatMap((r) => [r, ...variants.filter((v) => v.dataset.slug.startsWith(`${r.dataset.slug}/`))]);
  const lookOf = (slug) => looks.find((l) => l.dataset.slug === slug);
  // plain <parent> means its default variant when it names one
  const resolve = (slug) => (rowOf(slug)?.dataset.default && !slug.includes('/') ? `${slug}/${rowOf(slug).dataset.default}` : slug);
  const wanted = resolve(params.get('style') ?? '');
  let current = lookOf(wanted) && rowOf(wanted).hidden === false ? wanted : rows[0].dataset.slug;
  // The chosen palette id sticks across styles: a style that has a palette with that id (e.g. "dark") shows it.
  let palette = /^[a-z0-9][a-z0-9-]*$/.test(params.get('palette') ?? '') ? params.get('palette') : null;
  const palettesOf = (slug) => JSON.parse(lookOf(slug)?.dataset.palettes || '[]'); // [[id, name, swatches]], base first (id null)
  const shownPalette = (slug) => (palette && palettesOf(slug).some(([id]) => id === palette) ? palette : null);
  const picker = $('#palettes');
  function renderPicker() {
    const list = palettesOf(current);
    picker.hidden = !list.length;
    const on = shownPalette(current);
    picker.replaceChildren(...list.map(([id, name, sw]) => h('button', {
      type: 'button', ariaPressed: String(id === on), onclick: (event) => {
        palette = id;
        picker.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
        event.currentTarget.setAttribute('aria-pressed', 'true');
        sync();
        if (loaded) post(current, 'forward');
      },
    }, sw.length === 3 ? h('span', { className: 'pv', style: `--p:${sw[0]};--t:${sw[1]};--a:${sw[2]}` }) : '', name)));
  }
  const pageList = JSON.parse(frame.dataset.pages); // [[key, path]]
  const pages = pageList.map(([key]) => key);
  let page = pages.includes(params.get('page')) ? params.get('page') : pages[0];
  let shown = current; // what the frame shows, or will show once loaded
  let loaded = false;
  const stage = $('.stage');
  const mobile = $('#mobile');
  const narrow = matchMedia('(width < 600px)'); // same query as the CSS that hides #mobile
  if (params.get('w') === 'mobile' && !narrow.matches) stage.dataset.w = 'mobile';
  mobile.setAttribute('aria-pressed', String(stage.dataset.w === 'mobile'));
  mobile.addEventListener('click', () => {
    const on = stage.dataset.w !== 'mobile';
    if (on) stage.dataset.w = 'mobile';
    else delete stage.dataset.w;
    mobile.setAttribute('aria-pressed', String(on));
    sync();
  });

  function sync() {
    const p = new URLSearchParams({ view: document.body.dataset.view, style: current });
    if (page !== pages[0]) p.set('page', page);
    if (palette) p.set('palette', palette);
    if (stage.dataset.w) p.set('w', stage.dataset.w);
    if (drafts) p.set('drafts', '1');
    history.replaceState(null, '', `?${p}`);
  }

  function openPage(key) {
    page = key;
    sync();
    loaded = false;
    shown = current;
    frame.src = `${pageList.find(([k]) => k === key)[1]}?style=${encodeURIComponent(current).replace(/%2F/g, '/')}${shownPalette(current) ? `&palette=${shownPalette(current)}` : ''}`;
  }

  function post(slug, direction) {
    shown = slug;
    frame.contentWindow.postMessage({ type: 'catalog:set-style', slug, direction, palette: shownPalette(slug) }, location.origin);
  }

  function mark() {
    const parent = current.split('/')[0];
    for (const r of rows) {
      const pick = $('.pick', r);
      if (r.dataset.slug === parent) pick.setAttribute('aria-current', 'true');
      else pick.removeAttribute('aria-current');
    }
    for (const ul of $$('#vbar .variants')) ul.hidden = ul.dataset.parent !== parent;
    for (const v of variants) {
      const b = $('.vpick', v);
      if (v.dataset.slug === current) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    }
    renderPicker();
    const name = lookOf(current).dataset.name;
    document.title = `${name} - Style catalog`;
    centerRow(ready ? 'smooth' : 'instant');
  }

  function centerRow(behavior) {
    const list = $('#list');
    const li = rowOf(current);
    list.scrollTo({ left: li.offsetLeft - (list.clientWidth - li.offsetWidth) / 2, behavior });
  }

  function select(slug) {
    slug = resolve(slug);
    if (slug === current || !lookOf(slug)) return;
    const forward = looks.indexOf(lookOf(slug)) > looks.indexOf(lookOf(current));
    closePreview();
    current = slug;
    mark();
    sync();
    if (loaded) post(slug, forward ? 'forward' : 'back');
  }

  function setView(view) {
    closePreview();
    const changed = document.body.dataset.view !== view;
    document.body.dataset.view = view;
    for (const b of $$('.views button')) b.setAttribute('aria-pressed', String(b.dataset.view === view));
    $('#grid').hidden = view !== 'grid';
    frame.hidden = mobile.hidden = view !== 'switch';
    if (changed && view === 'switch') centerRow('instant'); // the strip loses its scroll position while the grid hides it
    sync();
  }

  // Bar: hidden state is remembered; transitions start only after the first paint.
  let ready = false;
  function setBar(open, remember = true) {
    document.body.dataset.bar = open ? 'open' : 'hidden';
    bar.inert = !open;
    barShow.hidden = open;
    if (remember) localStorage.setItem('catalog-bar', open ? 'open' : 'hidden');
  }
  setBar(localStorage.getItem('catalog-bar') !== 'hidden', false);
  barHide.addEventListener('click', () => { setBar(false); barShow.focus(); });
  barShow.addEventListener('click', () => { setBar(true); $('.pick[aria-current]', bar).focus(); });

  frame.addEventListener('load', () => {
    loaded = true;
    if (shown !== current) post(current, 'forward');
  });
  // The template reports its page on every load, including navigation inside the frame.
  addEventListener('message', (e) => {
    if (e.source !== frame.contentWindow || e.data?.type !== 'catalog:ready') return;
    loaded = true;
    if (shown !== current) post(current, 'forward');
    if (!pages.includes(e.data.page) || e.data.page === page) return;
    page = e.data.page;
    sync();
  });
  openPage(page);
  mark();
  setView(params.get('view') === 'grid' ? 'grid' : 'switch');
  requestAnimationFrame(() => requestAnimationFrame(() => { ready = true; document.body.dataset.ready = ''; }));

  for (const b of $$('.views button')) b.addEventListener('click', () => setView(b.dataset.view));
  // phones: the tools are a Menu popover; close it once an action is picked
  const tools = $('#tools');
  tools.addEventListener('click', (e) => {
    if (e.target.closest('.views button, .mixgroup button, #suggest, #bar-hide') && tools.matches(':popover-open')) tools.hidePopover();
  });
  for (const r of rows) {
    $('.pick', r).addEventListener('click', () => {
      select(r.dataset.slug);
      setView('switch');
    });
  }
  for (const v of variants) $('.vpick', v).addEventListener('click', () => select(v.dataset.slug));
  function openLook(slug) {
    select(slug);
    setView('switch');
    $('.pick, .vpick', lookOf(current)).focus();
  }
  for (const c of cards) {
    $('.card-open', c).addEventListener('click', () => openLook(c.dataset.slug));
    for (const b of $$('.card-variant', c)) b.addEventListener('click', () => openLook(b.dataset.slug));
  }

  const hasBoxes = $$('#has-filter input');
  function applyFilter() {
    const q = filter.value.trim().toLowerCase();
    const need = hasBoxes.filter((b) => b.checked).map((b) => b.value);
    $('#has-count').textContent = need.length ? `(${need.length})` : '';
    const show = (slug) => {
      const r = rowOf(slug);
      const has = r.dataset.sourced.split(' ');
      return (drafts || !r.hasAttribute('data-draft')) && (!q || r.dataset.search.includes(q)) && need.every((c) => has.includes(c));
    };
    for (const el of [...rows, ...cards]) el.hidden = !show(el.dataset.slug);
    $('#list-empty').hidden = rows.some(listed);
  }
  filter.addEventListener('input', applyFilter);
  $('#has-filter').addEventListener('change', applyFilter);
  document.addEventListener('click', (e) => { if (!e.target.closest('#has-filter')) $('#has-filter').open = false; });

  // Left/right moves between listed styles from the strip.
  $('#list').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const visible = rows.filter(listed);
    if (!visible.length) return;
    e.preventDefault();
    const at = visible.indexOf(rowOf(current));
    const next = visible[Math.max(0, Math.min(visible.length - 1, at < 0 ? 0 : at + (e.key === 'ArrowRight' ? 1 : -1)))];
    select(next.dataset.slug);
    if (document.body.dataset.view !== 'switch') setView('switch');
    $('.pick', next).focus();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || document.querySelector('dialog[open]')) return;
    closePreview();
    if (mixing) exitMix();
  });

  // Mix
  const dialog = $('#mix-dialog');
  const notes = $('#mix-notes');
  const promptEl = $('#mix-prompt');
  const status = $('#mix-status');
  const mixBtn = $('#mix');
  let mode = 'mix';
  const picked = () => $$('.mixbox:checked').map((b) => b.closest('.row, .variant'));
  const mixText = () => {
    if (mode === 'suggest') return 'Use the style-mix skill. Pick 2 styles from the catalog that would make an interesting mix and explain why first.';
    const n = notes.value.trim();
    return `Use the style-mix skill. Mix: ${picked().map((r) => r.dataset.slug).join(', ')}.${n ? ` Notes: ${n}` : ''}`;
  };
  const render = () => { promptEl.textContent = mixText(); };

  // Mix mode: checkboxes appear on the covers; the Mix button opens the prompt once 2-3 are picked.
  let mixing = false;
  const cancelMix = $('#mix-cancel');
  function updateMix() {
    const n = picked().length;
    mixBtn.disabled = mixing && (n < 2 || n > 3);
    $('#mix-label').textContent = mixing ? `Mix (${n})` : 'Mix';
  }
  function exitMix() {
    mixing = false;
    for (const b of $$('.mixbox')) b.checked = false;
    delete document.body.dataset.mixing;
    cancelMix.hidden = true;
    mixBtn.setAttribute('aria-pressed', 'false');
    updateMix();
  }
  $('#list').addEventListener('change', updateMix);
  $('#vbar').addEventListener('change', updateMix);
  cancelMix.addEventListener('click', exitMix);
  function openMix(m) {
    mode = m;
    $('#mix-title').textContent = m === 'mix' ? 'Mix styles' : 'Suggest a mix';
    $('#mix-list').textContent = m === 'mix' ? picked().map((r) => r.dataset.name).join(' + ') : '';
    $('#mix-list').hidden = m !== 'mix';
    $('#mix-notes-field').hidden = m !== 'mix';
    status.textContent = '';
    render();
    dialog.showModal();
  }
  mixBtn.addEventListener('click', () => {
    if (mixing) return openMix('mix');
    mixing = true;
    document.body.dataset.mixing = '';
    cancelMix.hidden = false;
    mixBtn.setAttribute('aria-pressed', 'true');
    if (document.body.dataset.bar === 'hidden') setBar(true);
    updateMix();
  });
  $('#suggest').addEventListener('click', () => openMix('suggest'));
  notes.addEventListener('input', render);
  $('#mix-copy').addEventListener('click', () => copy(mixText(), status));
}

function detail() {
  const hexStatus = $('#hex-status');
  for (const b of $$('.swatch')) b.addEventListener('click', () => copy(b.dataset.hex, hexStatus, `Copied ${b.dataset.hex}`));
}

if (new URLSearchParams(location.search).get('drafts') === '1') for (const el of $$('[data-draft]')) el.hidden = false;
if (document.body.id === 'catalog') catalog();
if (document.body.id === 'detail') detail();
