/*
 * The pieces of the page. Each is a function that gives back an element, with the classes that the web client of
 * indexing dog already has. No framework: put the element where it belongs.
 */

/** h('button.primary', { onclick }, 'Text'). Text never becomes HTML. */
function h(tag, props, ...children) {
  const [name, ...classes] = tag.split('.');
  const node = document.createElement(name || 'div');
  if (classes.length) node.className = classes.join(' ');
  if (props === null || typeof props !== 'object' || props instanceof Node || Array.isArray(props)) { children.unshift(props); props = {}; }
  give(node, props);
  node.append(...children.flat(3).filter(c => c !== null && c !== undefined && c !== false));
  return node;
}
function svg(tag, props = {}, ...children) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  give(node, props);
  node.append(...children.flat(3).filter(c => c !== null && c !== undefined && c !== false));
  return node;
}
function give(node, props) {
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null || value === false) continue;
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'style' && typeof value === 'object') for (const [k, v] of Object.entries(value)) node.style.setProperty(k, v);
    else if (key in node && typeof value !== 'string' && !(node instanceof SVGElement)) node[key] = value;
    else if (key === 'value') node.value = value;
    else node.setAttribute(key, value === true ? '' : value);
  }
}
const num = v => (v === null || v === undefined ? '–' : Math.round(v).toLocaleString('ko-KR'));
const percent = v => (v === null || v === undefined ? '–' : `${(Math.round(v * 10) / 10).toLocaleString('ko-KR')}%`);

/** What clings to a move of the hand while something is held: a knob, or the choice of a row of tabs. */
function held(el, lens, move, done) {
  el.addEventListener('pointerdown', e => {
    if (e.button) return;
    lens.dataset.held = '';
    const go = m => move?.(m);
    const end = m => {
      delete lens.dataset.held;
      for (const [name, work] of [['pointermove', go], ['pointerup', end], ['pointercancel', end]]) removeEventListener(name, work);
      done?.(m);
    };
    for (const [name, work] of [['pointermove', go], ['pointerup', end], ['pointercancel', end]]) addEventListener(name, work);
  });
}

// Actions

/** kind: primary, danger, quiet. Glass is for buttons that float above the page, never for those in a card or a dialog. */
function Button(label, { kind, floats = false, small = false, icon = false, name, ...props } = {}) {
  return h(`button${kind ? `.${kind}` : ''}${small ? '.small' : ''}${icon ? '.icon' : ''}`, { type: 'button', 'aria-label': name, 'data-glass': floats, ...props }, label);
}

/** Glass that belongs together. It is drawn at once, and flows into each other when it comes close. */
const Toolbar = (...buttons) => h('div.row.toolbar', { 'data-glass-group': true, role: 'toolbar' }, buttons);

/** The bar at the top: a pane for the name, one for the menu, one for what belongs to the person. */
function TopBar({ mark, name, items, current, tools = [], onpick }) {
  mark ??= Mark();
  const links = items.map(([value, label]) => h('a', { href: `#${value}`, 'aria-current': value === current ? 'page' : null, onclick: onpick && (e => { e.preventDefault(); onpick(value); }) }, label));
  return h('div.frame', h('div.edge', { 'data-edge': 'top' }), h('header.top',
    h('a.logo', { href: '#', 'data-glass': true }, mark, h('span', name)),
    h('nav', { 'data-glass': true, 'aria-label': '메뉴' }, links),
    h('div.row.toolbar', { 'data-glass-group': true }, tools)));
}

/**
 * One of several views. On paper it is a line below the words. With `floats` it is a pane of glass, and what is chosen
 * can be pulled along: while it is held, it is a lens over the words.
 */
function Tabs(value, options, onchange, { floats = false, name } = {}) {
  const node = h(`div.tabs${floats ? '.floats' : ''}`, { role: 'tablist', 'data-glass': floats, 'data-glass-stays': floats, 'aria-label': name });
  const buttons = options.map(([v, label]) => h('button', { role: 'tab', type: 'button', 'aria-selected': String(v === value), tabIndex: v === value ? 0 : -1, onclick: () => pick(v) }, label));
  node.append(...buttons);
  const thumb = floats && h('i.thumb', { 'data-glass': 'lens', 'aria-hidden': 'true' });
  const settle = () => {
    const at = buttons[options.findIndex(([v]) => v === value)];
    if (at && thumb) Object.assign(thumb.style, { left: `${at.offsetLeft}px`, width: `${at.offsetWidth}px` });
  };
  function pick(v, focus) {
    if (v !== value) { value = v; onchange?.(v); }
    buttons.forEach((b, i) => { const mine = options[i][0] === v; b.setAttribute('aria-selected', String(mine)); b.tabIndex = mine ? 0 : -1; if (mine && focus) b.focus(); });
    settle();
  }
  node.addEventListener('keydown', e => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    pick(options[(options.findIndex(([v]) => v === value) + by + options.length) % options.length][0], true);
  });
  if (thumb) {
    node.append(thumb);
    held(node, thumb, e => {
      const at = node.getBoundingClientRect();
      const half = thumb.offsetWidth / 2;
      thumb.classList.add('free');
      thumb.style.left = `${Math.max(4, Math.min(e.clientX - at.left - half, at.width - half * 2 - 4))}px`;
    }, () => {
      if (!thumb.classList.contains('free')) return;
      thumb.classList.remove('free');
      const mid = thumb.offsetLeft + thumb.offsetWidth / 2;
      const near = buttons.reduce((best, b, i) => (Math.abs(b.offsetLeft + b.offsetWidth / 2 - mid) < Math.abs(buttons[best].offsetLeft + buttons[best].offsetWidth / 2 - mid) ? i : best), 0);
      pick(options[near][0]);
    });
    resized(node, settle);
  }
  return node;
}

// What opens above the page

const opened = [];
/** A pane beside the element that has opened it. It grows out of it, and goes back into it. */
function popover(anchor, content, { width = 240, onclose } = {}) {
  opened.at(-1)?.();
  const box = h('div.popover', { popover: 'manual', 'data-glass': true, 'data-glass-size': 'lg', style: { width: `${width}px` } }, h('div.inner', content));
  (anchor.closest('dialog') ?? document.body).append(box);
  const from = anchor.getBoundingClientRect();
  box.showPopover();
  const tall = box.offsetHeight;
  const down = from.bottom + 8 + tall <= innerHeight || from.top < tall + 8;
  Object.assign(box.style, {
    left: `${Math.max(8, Math.min(from.left, innerWidth - width - 8))}px`,
    top: `${Math.max(8, down ? Math.min(from.bottom + 8, innerHeight - tall - 8) : from.top - tall - 8)}px`,
  });
  glass.grow(box, from);
  requestAnimationFrame(() => box.classList.add('open'));
  anchor.setAttribute('aria-expanded', 'true');
  const outside = e => { if (!box.contains(e.target) && !anchor.contains(e.target)) close(); };
  const key = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); anchor.focus(); } };
  document.addEventListener('pointerdown', outside, true);
  document.addEventListener('keydown', key, true);
  let done = false;
  async function close() {
    if (done) return;
    done = true;
    opened.splice(opened.indexOf(close), 1);
    document.removeEventListener('pointerdown', outside, true);
    document.removeEventListener('keydown', key, true);
    anchor.setAttribute('aria-expanded', 'false');
    box.classList.remove('open');
    await glass.shrink(box, anchor.getBoundingClientRect());
    box.remove();
    onclose?.();
  }
  opened.push(close);
  return close;
}

/** The entries of a menu alone, for a place that has a pane already. */
const entries = (items, chose) => h('div.menu', { role: 'menu' }, items.map(item => ('group' in item ? h('div.group', item.group)
  : h(`button${item.danger ? '.danger-text' : ''}`, { type: 'button', role: 'menuitem', onclick: () => { chose?.(); item.run?.(); } }, item.label, item.chosen && h('span.tick', '✓')))));

/** Items are { label, run, danger, chosen }, or { group } for a heading. */
function Menu(anchor, items, { width = 200 } = {}) {
  const list = entries(items, () => { close(); anchor.focus(); });
  const buttons = () => [...list.querySelectorAll('button')];
  list.addEventListener('keydown', e => {
    const by = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const all = buttons();
    all[(all.indexOf(document.activeElement) + by + all.length) % all.length].focus();
  });
  const close = popover(anchor, list, { width });
  buttons()[0]?.focus({ preventScroll: true });
  return close;
}
Menu.entries = entries;

/** A list with a search box. `options` are { value, label, note, group }. */
function choices({ options, hint = '검색' }, choose) {
  const list = h('div.options', { role: 'listbox' });
  const well = Input({ type: 'search', placeholder: hint, 'aria-label': hint, clear: true });
  const input = well.querySelector('input');
  let found = [];
  let at = 0;
  const mark = i => { at = Math.max(0, Math.min(i, found.length - 1)); list.querySelectorAll('[role=option]').forEach((n, k) => { n.setAttribute('aria-selected', String(k === at)); if (k === at) n.scrollIntoView({ block: 'nearest' }); }); };
  const fill = () => {
    const word = input.value.trim().toLowerCase();
    found = options.filter(o => `${o.label} ${o.note ?? ''}`.toLowerCase().includes(word));
    let group;
    list.replaceChildren(...found.flatMap((o, i) => {
      const head = o.group && o.group !== group ? [h('div.group', o.group)] : [];
      group = o.group;
      return [...head, h('button', { type: 'button', role: 'option', tabIndex: -1, onclick: () => choose(o), onpointermove: () => at !== i && mark(i) }, h('span', o.label), o.note && h('small', o.note))];
    }));
    if (!found.length) list.append(h('div.empty', '결과 없음'));
    mark(0);
  };
  input.addEventListener('input', fill);
  input.addEventListener('keydown', e => {
    if (e.isComposing) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); mark(at + (e.key === 'ArrowDown' ? 1 : -1)); }
    if (e.key === 'Enter' && found[at]) { e.preventDefault(); choose(found[at]); }
  });
  fill();
  return h('div.pick', well, list);
}
function Picker(anchor, { options, onpick, hint, width = 320 }) {
  const inner = choices({ options, hint }, o => { close(); anchor.focus(); onpick?.(o.value, o); });
  const close = popover(anchor, inner, { width });
  inner.querySelector('input').focus({ preventScroll: true });
  return close;
}
Picker.choices = choices;

/** The pane of a dialog with its head, not yet open. */
function sheet(title, content, close, wide) {
  return h(`dialog${wide ? '.wide' : ''}`, { 'aria-label': title, 'data-glass': true, 'data-glass-size': 'lg' }, h('div.dialog',
    h('header', h('h2', title), h('button.icon.quiet', { type: 'button', onclick: close, 'aria-label': '닫기' }, '✕')), typeof content === 'function' ? content(close) : content));
}

/** A window above the page. `content` is an element, or a function that gets `close`. */
function Dialog(title, content, { wide = false, keep = false, from, onclose } = {}) {
  const back = document.activeElement;
  let done = false;
  const close = async () => {
    if (done) return;
    done = true;
    node.classList.remove('open');
    await (from?.isConnected ? glass.shrink(node, from.getBoundingClientRect()) : glass.vanish(node));
    node.close(); node.remove(); onclose?.(); back?.focus?.();
  };
  const node = sheet(title, content, close, wide);
  node.addEventListener('cancel', e => { e.preventDefault(); if (!keep) close(); });
  node.addEventListener('pointerdown', e => {
    const at = node.getBoundingClientRect();
    if (!keep && e.target === node && (e.clientX < at.left || e.clientX > at.right || e.clientY < at.top || e.clientY > at.bottom)) close();
  });
  document.body.append(node);
  node.showModal();
  // Somebody who opens a form wants to write, not to close it.
  [...node.querySelectorAll(WRITES)].find(el => !el.disabled && el.offsetParent)?.focus({ preventScroll: true });
  if (from) glass.grow(node, from.getBoundingClientRect()); else glass.appear(node);
  requestAnimationFrame(() => node.classList.add('open'));
  return close;
}
Dialog.sheet = sheet;
/** Asks before something that cannot be undone, or that others notice. */
const Confirm = (title, text, action, work, { from } = {}) => Dialog(title, close => h('div.stack', h('p', text), h('div.row.end',
  h('button', { type: 'button', onclick: close, autofocus: true }, '취소'), h('button.danger', { type: 'button', onclick: async () => { await work?.(); close(); } }, action))), { from });

/** A message at the lower edge. With an offer { label, run } it has a button and stays longer. */
function Toast(text, { bad = false, offer, stays = false } = {}) {
  let tray = document.querySelector('.toasts');
  if (!tray) { tray = h('div.toasts', { role: 'status', 'aria-live': 'polite' }); document.body.append(tray); }
  for (const old of [...tray.children]) if (old.firstChild.nextSibling?.textContent === text || old.textContent.startsWith(text)) old.remove();
  const node = h(`div.toast${bad ? '.bad' : ''}`, { 'data-glass': true, 'data-glass-stays': true }, h('span', text), offer && h('button.quiet', { type: 'button', onclick: () => { offer.run?.(); go(); } }, offer.label));
  tray.append(node);
  glass.appear(node);
  const go = async () => { node.classList.add('going'); await glass.vanish(node); node.remove(); };
  if (!stays) setTimeout(go, offer ? 9000 : 4500);
  return node;
}

/** The box beside the pointer. Rows are { color, name, value, faint }. */
const tip = { node: null };
function Tooltip(x, y, title, rows) {
  tip.node ??= h('div', { id: 'tip', 'data-glass': true, 'data-glass-size': 'md', 'data-glass-stays': true, role: 'presentation' });
  const { node } = tip;
  if (!node.isConnected) document.body.append(node);
  node.replaceChildren(...[...node.querySelectorAll('.glass-canvas')], h('b', title), ...rows.map(r => h('div', h(`i${r.faint ? '.faint' : ''}`, { style: { background: r.color } }), h('span', r.name), h('strong', r.value))));
  node.hidden = false;
  const { offsetWidth: w, offsetHeight: t } = node;
  node.style.left = `${x + 16 + w > innerWidth - 8 ? Math.max(8, x - w - 16) : x + 16}px`;
  node.style.top = `${Math.max(8, Math.min(y - t / 2, innerHeight - t - 8))}px`;
  return node;
}
Tooltip.hide = () => { if (tip.node) tip.node.hidden = true; };

// Fields

/**
 * A field with what belongs to it. It is paper at rest. While somebody is in it, it is glass, and the pieces beside the
 * control come off it like drops; afterwards they flow back.
 */
function Well(control, ...pieces) {
  const loose = p => (p.matches('.well') ? p.querySelector('.hold').firstElementChild : p);
  const piece = p => {
    if (!p.matches('button')) return h('span.hold.fit', { 'data-glass': 'wakes' }, loose(p));
    p.dataset.glass = 'wakes';
    // The field keeps the cursor when a button in it is pressed with the pointer.
    p.addEventListener('mousedown', e => e.preventDefault());
    return p;
  };
  return h('span.well', { 'data-glass-group': true }, h('span.hold', { 'data-glass': 'wakes' }, control), pieces.flat().filter(Boolean).map(piece));
}
/** One line of text. `clear` gives it a button that empties it, `pieces` are other buttons. The rest goes to the input. */
function Input({ clear = false, pieces = [], ...props } = {}) {
  const input = h('input', props);
  const empty = clear && h('button.icon', { type: 'button', 'aria-label': '비우기', hidden: !input.value, onclick: () => { input.value = ''; input.dispatchEvent(new Event('input', { bubbles: true })); input.focus(); } }, '✕');
  if (empty) input.addEventListener('input', () => { empty.hidden = !input.value; });
  return Well(input, empty, pieces);
}
/** What takes text or a choice, as a selector. */
const WRITES = 'input:not([type=checkbox], [type=radio], [type=range]), select, textarea';

function Field(label, control, note) {
  if (control.matches?.(WRITES)) control = Well(control);
  const parts = [h('span', label), control, note && h('small', note)];
  const several = !control.matches?.('.well') && control.querySelectorAll?.('button, input, select, textarea').length > 1;
  return several ? h('div.field', { role: 'group', 'aria-label': label }, parts) : h('label.field', parts);
}
const Select = (value, options, onchange, props = {}) => Well(h('select', { ...props, onchange: e => onchange?.(options[e.target.selectedIndex][0]) }, options.map(([v, label]) => h('option', { selected: v === value }, label))));
const Checkbox = (value, label, onchange, props = {}) => h('label.check', h('input', { type: 'checkbox', checked: Boolean(value), onchange: e => onchange?.(e.target.checked), ...props }), label);

/** On or off, at once. The knob is glass as long as it is held. */
function Switch(value, label, onchange, props = {}) {
  const knob = h('i.knob', { 'data-glass': 'lens', 'aria-hidden': 'true' });
  const input = h('input', { type: 'checkbox', role: 'switch', checked: Boolean(value), onchange: () => onchange?.(input.checked), ...props });
  const node = h('label.check', h('span.switch', input, h('i.track', { 'aria-hidden': 'true' }), knob), label);
  held(node, knob);
  return node;
}

/** A value between two ends. The knob is glass as long as it is held. */
function Slider(value, { min = 0, max = 100, step = 1, name, onchange, ...props } = {}) {
  const knob = h('i.knob', { 'data-glass': 'lens', 'aria-hidden': 'true' });
  const input = h('input', { type: 'range', min, max, step, value: String(value), 'aria-label': name, ...props });
  const node = h('span.slider', h('i.track', { 'aria-hidden': 'true' }, h('i')), input, knob);
  const show = () => node.style.setProperty('--at', (input.value - min) / (max - min));
  input.addEventListener('input', () => { show(); onchange?.(Number(input.value)); });
  held(node, knob);
  show();
  return node;
}

/** The field at the bottom, for questions. */
function Composer({ hint, action = '보내기', tools = [], onsend }) {
  const input = h('textarea', { rows: 1, placeholder: hint, 'aria-label': hint });
  const send = () => { const text = input.value.trim(); if (text) { onsend?.(text); input.value = ''; } };
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(); } });
  return h('div.composer', h('div.edge', { 'data-edge': 'bottom' }), h('form', { onsubmit: e => { e.preventDefault(); send(); } }, Well(input, tools, h('button.primary', action))));
}

/** What somebody has chosen in a list, with what can be done with it. */
const SelectionBar = (text, ...buttons) => h('div.chosen', { 'data-glass': true, 'data-glass-stays': true, role: 'toolbar' }, h('b', text), h('div.row', buttons));

/** The parts of something large. Groups are { name, items: [[value, label]] }. */
const SideNav = (groups, current, { name = '메뉴' } = {}) => h('nav.side', { 'data-glass': true, 'data-glass-size': 'lg', 'aria-label': name }, groups.map(g => h('div', g.name && h('p', g.name), g.items.map(([v, label]) => h('a', { href: `#${v}`, 'aria-current': v === current ? 'page' : null }, label)))));

/** A word that can be pressed or taken away. */
function Chip(label, { chosen, onclick, onremove, adds = false } = {}) {
  if (onremove) return h('span.chip', label, h('button.quiet.icon', { type: 'button', onclick: onremove, 'aria-label': `${label} 빼기` }, '✕'));
  return h(`button.chip${adds ? '.add' : ''}`, { type: 'button', 'aria-pressed': chosen === undefined ? null : String(chosen), onclick }, label);
}

// Paper

/** The dog. */
const Mark = () => svg('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, svg('path', { d: DOG, 'fill-rule': 'evenodd' }));

const Badge = (text, kind) => h(`span.badge${kind ? `.${kind}` : ''}`, text);
const Notice = (text, { calm: quiet = false, action } = {}) => h(`div.notice${quiet ? '.calm' : ''}`, { role: 'status' }, h('span', text), action && h('a', { href: '#', onclick: e => { e.preventDefault(); action.run?.(); } }, action.label));
const Card = (title, ...content) => h('section.card', title && h('h2', title), content);
/** A card on a field of colour: sand, clay, sage or sky. */
Card.on = (tone, title, ...content) => { const card = Card(title, ...content); card.dataset.tone = tone; return card; };
/** The first words of a page, on a field of colour. `tools` are buttons of glass, which float above it. */
const Greeting = (title, text, { tone = 'sand', tools, art = Mark() } = {}) => {
  art?.classList.add('art');
  return h('section.greeting', { 'data-tone': tone }, art, h('h1', title), text && h('p', text), tools && Toolbar(...tools));
};
const Tile = (title, about, body, { onmore, wide = 6, high = 4, more } = {}) => h('article.tile', { style: { 'grid-column': `span ${wide}`, 'grid-row': `span ${high}` } },
  h('header', h('a', { href: '#', onclick: e => e.preventDefault() }, title), onmore && h('button.quiet.icon', { type: 'button', 'aria-label': `${title} 더 보기`, onclick: e => onmore(e.currentTarget) }, '···')),
  about && h('p.about', about), h('div.body', body), more && h('p.more', more));
const Empty = (text, action) => h('div.empty', h('p', text), action);
const Code = (text, { oncopy } = {}) => h('div.code', h('pre', text), h('button.quiet', { type: 'button', onclick: async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(text); } catch { /* Not allowed here. The text can still be marked. */ } b.textContent = '복사됨'; setTimeout(() => { b.textContent = '복사'; }, 1500); oncopy?.(); } }, '복사'));
const Details = (summary, content, { open = false, badge } = {}) => h('details.option', { open }, h('summary', h('span', summary), badge), h('div.inset', content));

/** Columns are { label, right, cell }. */
function Table(columns, rows, { onrow, empty = '아직 없습니다.' } = {}) {
  if (!rows.length) return h('p.empty', empty);
  return h('div.scroll', h('table', h('thead', h('tr', columns.map(c => h(`th${c.right ? '.right' : ''}`, { scope: 'col' }, c.label)))),
    h('tbody', rows.map(row => h(`tr${onrow ? '.link' : ''}`, { tabIndex: onrow ? 0 : undefined, onclick: onrow && (e => { if (!e.target.closest('button, a, input')) onrow(row); }), onkeydown: onrow && (e => { if (e.key === 'Enter') onrow(row); }) },
      columns.map(c => h(`td${c.right ? '.right' : ''}`, c.cell(row))))))));
}
