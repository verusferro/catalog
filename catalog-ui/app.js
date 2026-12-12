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

// ---------- inbox API (/api, same origin): reads are public, posts need the passcode ----------
const KEY = 'catalog-passcode';
let keyDialog;
// Ask for the passcode; resolves to it, or null when the dialog is dismissed.
function askKey(wrong) {
  if (!keyDialog) {
    document.body.insertAdjacentHTML('beforeend', `<dialog id="key-dialog" closedby="any" aria-labelledby="key-title">
  <form method="dialog">
    <div class="dialog-head"><h1 id="key-title">Passcode</h1></div>
    <p class="error" id="key-wrong" hidden>Wrong passcode</p>
    <div class="field"><label for="key-input" class="visually-hidden">Passcode</label><input type="password" id="key-input" required autocomplete="current-password" aria-describedby="key-wrong"></div>
    <div class="actions"><button value="ok">Continue</button><button value="cancel" formnovalidate>Cancel</button></div>
  </form>
</dialog>`);
    keyDialog = $('#key-dialog');
  }
  const input = $('#key-input', keyDialog);
  input.value = '';
  $('#key-wrong', keyDialog).hidden = !wrong;
  input.setAttribute('aria-invalid', String(wrong));
  keyDialog.returnValue = '';
  keyDialog.showModal();
  return new Promise((done) => keyDialog.addEventListener('close', () => done(keyDialog.returnValue === 'ok' && input.value.trim() || null), { once: true }));
}

// POST an item; asks for the passcode first time and again after a 401. Resolves to the item, or null if the user cancelled.
async function postItem(body) {
  let key = localStorage.getItem(KEY);
  for (let wrong = false; ; wrong = true) {
    key ??= await askKey(wrong);
    if (!key) return null;
    const res = await fetch('/api/items', { method: 'POST', headers: { 'content-type': 'application/json', 'x-catalog-key': key }, body: JSON.stringify(body) });
    if (res.status === 401) { localStorage.removeItem(KEY); key = null; continue; }
    if (!res.ok) throw new Error((await res.json().catch(() => null))?.error ?? `error ${res.status}`);
    localStorage.setItem(KEY, key);
    return res.json();
  }
}
async function getJson(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`error ${res.status}`);
  return res.json();
}

async function sendFrom(button, status, body) {
  button.disabled = true;
  try {
    const item = await postItem(body);
    if (item) say(status, 'Sent');
    return item;
  } catch (e) {
    say(status, `Send failed: ${e.message}`);
  } finally {
    button.disabled = false;
  }
}

// ---------- posts (comments, submissions) ----------
const h = (tag, props, ...kids) => {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...kids.flat().filter((k) => k instanceof Node || (typeof k === 'string' && k)));
  return el;
};
const VIDEO = /\.(mp4|webm|mov)$/i;
const fileUrl = (item, f) => `/api/files/${encodeURIComponent(item.id)}/${encodeURIComponent(f.name)}`;
const when = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });
const time = (iso) => h('time', { dateTime: iso, textContent: when.format(new Date(iso)) });
const doneChip = (item) => item.status === 'done' && h('span', { className: 'chip done', textContent: 'Done' });
const media = (item) => (item.files?.length ? h('ul', { className: 'thumbs' }, item.files.map((f) => h('li', {},
  VIDEO.test(f.name)
    ? h('video', { src: fileUrl(item, f), controls: true, preload: 'metadata' })
    : h('a', { href: fileUrl(item, f) }, h('img', { src: fileUrl(item, f), alt: f.name, loading: 'lazy' }))))) : null);

// One item as a post: by · date, text, links, thumbnails.
function post(item) {
  return h('article', { className: 'post' },
    h('p', { className: 'byline' }, h('span', { textContent: item.by }), ' · ', time(item.created_at), doneChip(item) && [' ', doneChip(item)]),
    item.text && h('p', { className: 'text', textContent: item.text }),
    item.links?.length && h('ul', { className: 'links' }, item.links.map((l) => h('li', {}, h('a', { href: l, textContent: l, rel: 'noopener noreferrer nofollow ugc' })))),
    media(item));
}
function fill(list, items, empty) {
  list.replaceChildren(...items.map((i) => h('li', {}, post(i))));
  if (!items.length) list.append(h('li', { className: 'muted', textContent: empty }));
}

// A build.mjs composer form: text, links, files -> payload. onPosted(item) after a successful post.
const MAX_FILE = 15 * 1024 * 1024;
const MAX_FILES = 12;
const FILE_EXT = /\.(png|jpe?g|webp|gif|avif|mp4|webm|mov)$/i;
const dataUrl = (file) => new Promise((ok, fail) => {
  const r = new FileReader();
  r.onload = () => ok(r.result);
  r.onerror = () => fail(r.error);
  r.readAsDataURL(file);
});
function composer(form, extra, onPosted) {
  const input = form.elements.files;
  const previews = $('.previews', form);
  const status = $('[role=status]', form);
  const button = $('[type=submit]', form);
  let files = [];
  const show = () => {
    for (const img of $$('img, video', previews)) URL.revokeObjectURL(img.src);
    previews.replaceChildren(...files.map((f, i) => h('li', {},
      h(f.type.startsWith('video/') ? 'video' : 'img', { src: URL.createObjectURL(f), alt: f.name }),
      h('button', { type: 'button', className: 'remove', textContent: 'Remove', ariaLabel: `Remove ${f.name}`, onclick: () => { files.splice(i, 1); show(); } }))));
    previews.hidden = !files.length;
  };
  input.addEventListener('change', () => {
    const skipped = [];
    for (const f of input.files) {
      if (!FILE_EXT.test(f.name)) skipped.push(`${f.name} (type)`);
      else if (f.size > MAX_FILE) skipped.push(`${f.name} (over 15 MB)`);
      else if (files.length >= MAX_FILES) skipped.push(`${f.name} (${MAX_FILES} files max)`);
      else files.push(f);
    }
    input.value = '';
    status.textContent = skipped.length ? `Skipped: ${skipped.join(', ')}` : '';
    show();
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.elements.style_name;
    const text = form.elements.text.value.trim();
    const lines = form.elements.links.value.split('\n').map((l) => l.trim()).filter(Boolean);
    const bad = lines.find((l) => !/^https?:\/\/\S+$/.test(l));
    const problem = bad ? [form.elements.links, `Not a link: ${bad}`]
      : !text && !lines.length && !files.length ? [form.elements.text, 'Nothing to post'] : null;
    if (problem) {
      problem[0].setAttribute('aria-invalid', 'true');
      problem[0].focus();
      status.textContent = problem[1];
      return;
    }
    for (const el of $$('[aria-invalid]', form)) el.removeAttribute('aria-invalid');
    button.disabled = true;
    status.textContent = files.length ? 'Uploading' : 'Posting';
    try {
      // empty name = the style session picks one; the inbox needs a name or a parent, so send a marker
      const item = await postItem({ ...extra(), ...(name && { style_name: name.value.trim() || 'Unnamed' }), text, links: lines,
        files: await Promise.all(files.map(async (f) => ({ name: f.name, data: await dataUrl(f) }))) });
      if (!item) { status.textContent = ''; return; }
      form.reset();
      files = [];
      show();
      status.textContent = 'Posted';
      onPosted(item);
    } catch (err) {
      status.textContent = `Post failed: ${err.message}`;
    } finally {
      button.disabled = false;
    }
  });
}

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
    const feedback = $('#style-feedback');
    feedback.hidden = current === 'default';
    feedback.href = `/board/?style=${encodeURIComponent(current)}`;
    const name = lookOf(current).dataset.name;
    document.title = `${name} - Style catalog`;
    const list = $('#list');
    const li = rowOf(current);
    list.scrollTo({ left: li.offsetLeft - (list.clientWidth - li.offsetWidth) / 2, behavior: ready ? 'smooth' : 'instant' });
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
    document.body.dataset.view = view;
    for (const b of $$('.views button')) b.setAttribute('aria-pressed', String(b.dataset.view === view));
    $('#grid').hidden = view !== 'grid';
    frame.hidden = mobile.hidden = view !== 'switch';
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

  // Mix mode: checkboxes appear on the covers; the Mix button sends once 2-3 are picked.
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
    $('#mix-notes-field').hidden = sendBtn.hidden = m !== 'mix';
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
  const sendBtn = $('#mix-send');
  sendBtn.addEventListener('click', () => sendFrom(sendBtn, status, { kind: 'mix', slugs: picked().map((r) => r.dataset.slug), notes: notes.value.trim() }));
}

function detail() {
  const hexStatus = $('#hex-status');
  for (const b of $$('.swatch')) b.addEventListener('click', () => copy(b.dataset.hex, hexStatus, `Copied ${b.dataset.hex}`));
}

function discussion(slug) {
  const fb = $('#feedback');
  const out = $('#fb-prompt');
  const copyBtn = $('#fb-copy');
  const sendBtn = $('#fb-send');
  const status = $('#fb-status');
  const text = () => `Use the style-extract skill to refine ${slug}: ${fb.value.trim()}`;
  const render = () => {
    out.textContent = text();
    copyBtn.disabled = sendBtn.disabled = !fb.value.trim();
  };
  fb.addEventListener('input', render);
  render();
  copyBtn.addEventListener('click', () => copy(text(), status));
  sendBtn.addEventListener('click', async () => {
    if (await sendFrom(sendBtn, status, { kind: 'feedback', slug, text: fb.value.trim() })) {
      fb.value = '';
      render();
    }
  });

  const list = $('#comments');
  const load = () => getJson(`/api/items?kind=comment&slug=${encodeURIComponent(slug)}`)
    .then((items) => fill(list, items.reverse(), 'No comments'), () => fill(list, [], 'Comments could not be loaded'));
  load();
  composer($('#comment-form'), () => ({ kind: 'comment', slug }), load);
}

async function board() {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const slug = params.get('style');
  const status = $('#board-status');
  if (slug && !id) {
    $('#board-list').hidden = true;
    $('.crumb').hidden = false;
    const styles = await getJson('/styles.json').catch(() => null);
    if (!styles) { status.textContent = 'Styles could not be loaded'; return; }
    const style = styles.flatMap(s => [s, ...(s.variants ?? [])]).find(s => s.slug === slug);
    if (!style || slug === 'default') { status.textContent = 'Style not found'; return; }
    $('#board-title').textContent = style.name;
    document.title = `${style.name} feedback - Board`;
    $('#style-thread').hidden = false;
    discussion(slug);
    return;
  }
  let items;
  try {
    items = await getJson('/api/items');
  } catch {
    status.textContent = 'The board could not be loaded';
    return;
  }
  const subs = items.filter((i) => i.kind === 'submission');
  const childrenOf = (pid) => ({
    additions: subs.filter((i) => i.parent === pid).reverse(),
    comments: items.filter((i) => i.kind === 'comment' && i.parent === pid).reverse(),
  });
  const reload = () => location.reload();

  if (!id) {
    const threads = subs.filter((i) => !i.parent);
    $('#threads').replaceChildren(...threads.map((t) => {
      const { additions, comments } = childrenOf(t.id);
      const owner = [t, ...additions].find((i) => i.files?.some((f) => !VIDEO.test(f.name)));
      const img = owner?.files.find((f) => !VIDEO.test(f.name));
      return h('li', { className: 'thread' },
        h('a', { href: `?id=${encodeURIComponent(t.id)}`, className: 'thread-thumb', tabIndex: -1, ariaHidden: 'true' }, img && h('img', { src: fileUrl(owner, img), alt: '', loading: 'lazy' })),
        h('div', {},
          h('h2', {}, h('a', { href: `?id=${encodeURIComponent(t.id)}`, textContent: t.style_name }), ' ', doneChip(t)),
          h('p', { className: 'byline' }, t.by, ' · ', time(t.created_at)),
          h('p', { className: 'muted', textContent: `${additions.length} ${additions.length === 1 ? 'addition' : 'additions'} · ${comments.length} ${comments.length === 1 ? 'comment' : 'comments'}` })));
    }));
    if (!threads.length) status.textContent = 'No submissions';
    composer($('#submission-form'), () => ({ kind: 'submission' }), (item) => { location.search = `?id=${encodeURIComponent(item.id)}`; });
    return;
  }

  const t = subs.find((i) => i.id === id && !i.parent);
  $('#board-list').hidden = true;
  $('.crumb').hidden = false;
  if (!t) {
    status.textContent = 'Submission not found';
    return;
  }
  document.title = `${t.style_name} - Board - Style catalog`;
  $('#board-title').textContent = t.style_name;
  $('#thread').hidden = false;
  $('#thread-post').replaceChildren(post(t));
  const { additions, comments } = childrenOf(id);
  fill($('#additions'), additions, 'No additions');
  fill($('#thread-comments'), comments, 'No comments');
  composer($('#addition-form'), () => ({ kind: 'submission', parent: id }), reload);
  composer($('#thread-comment-form'), () => ({ kind: 'comment', parent: id }), reload);
}

if (new URLSearchParams(location.search).get('drafts') === '1') for (const el of $$('[data-draft]')) el.hidden = false;
if (document.body.id === 'catalog') catalog();
if (document.body.id === 'detail') detail();
if (document.body.id === 'board') board();
