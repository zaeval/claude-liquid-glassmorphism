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

/** Light or dark. It shows the sun or the moon, whichever is up, and one goes down as the other rises. */
function ThemeSwitch({ onpick, name = '어두운 화면', ...props } = {}) {
  const rays = Array.from({ length: 8 }, (_, i) => { const [x, y] = [Math.sin(i * Math.PI / 4), Math.cos(i * Math.PI / 4)]; return `M${(12 + 7.4 * x).toFixed(2)} ${(12 + 7.4 * y).toFixed(2)}L${(12 + 9.7 * x).toFixed(2)} ${(12 + 9.7 * y).toFixed(2)}`; }).join('');
  return h('button.icon.daylight', { type: 'button', role: 'switch', 'aria-label': name, 'aria-checked': String(theme.now === 'dark'), 'data-glass': true, ...props,
    onclick: () => { theme.choose(theme.now === 'dark' ? 'light' : 'dark'); onpick?.(theme.now); } },
  svg('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, svg('g', { class: 'sun' }, svg('circle', { cx: 12, cy: 12, r: 4.3 }), svg('path', { d: rays })), svg('path', { class: 'moon', d: 'M20 14.3A8.3 8.3 0 1 1 9.7 4A6.7 6.7 0 0 0 20 14.3Z' })));
}

/** Glass that belongs together. It is drawn at once, and flows into each other when it comes close. */
const Toolbar = (...buttons) => h('div.row.toolbar', { 'data-glass-group': true, role: 'toolbar' }, buttons);

/** The bar at the top: a pane for the name, one for the menu, one for what belongs to the person. */
function TopBar({ mark, name, items, current, tools = [], onpick }) {
  const links = items.map(([value, label]) => h('a', { href: `#${value}`, 'aria-current': value === current ? 'page' : null, onclick: onpick && (e => { e.preventDefault(); links.forEach(link => link.toggleAttribute('aria-current', false)); e.currentTarget.setAttribute('aria-current', 'page'); onpick(value); }) }, label));
  return h('div.frame', h('div.edge', { 'data-edge': 'top' }), h('header.top',
    h('a.logo', { href: '#', 'data-glass': true }, name ? [mark, h('span', name)] : Logo()),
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
/** Where somebody has pressed last. A drop comes from there. */
const pressed = { x: 0, y: 0, at: -1e9 };
document.addEventListener('pointerdown', e => Object.assign(pressed, { x: e.clientX, y: e.clientY, at: performance.now() }), true);
const GAP = 8;
const MOST_HIGH = 440;
/** Below the anchor if it fits there, or else on the side with more room. What is longer than the room scrolls. */
function beside(box, from) {
  const inner = box.firstElementChild.matches('.inner') ? box.firstElementChild : box.querySelector('.inner');
  inner.style.maxHeight = '';
  const tall = Math.min(inner.offsetHeight, MOST_HIGH);
  const [above, below] = [from.top, innerHeight - from.bottom].map(room => room - GAP * 2);
  const down = tall <= below || below >= above;
  inner.style.maxHeight = `${Math.min(MOST_HIGH, Math.max(96, down ? below : above))}px`;
  box.dataset.side = down ? 'below' : 'above';
  // It hangs on the edge beside the anchor, so that a list that becomes shorter stays there.
  Object.assign(box.style, down ? { top: `${from.bottom + GAP}px`, bottom: 'auto' } : { top: 'auto', bottom: `${innerHeight - from.top + GAP}px` },
    { left: `${Math.max(GAP, Math.min(from.left, innerWidth - box.offsetWidth - GAP))}px` });
}

/**
 * A pane beside the element that has opened it: below or above it, where there is room. It comes out of it like a drop
 * that spreads, and runs back into it. Without `width` it is as wide as its content, and not narrower than the anchor. `back` gets the focus after Escape.
 */
function popover(anchor, content, { width, back = anchor, held = false, onclose } = {}) {
  // One is open at a time. Only what the anchor itself stands in stays.
  for (const { box, close } of [...opened]) if (!box.contains(anchor)) close();
  const from = anchor.getBoundingClientRect();
  const box = h('div.popover', { popover: 'manual', 'data-glass': true, 'data-glass-size': 'lg', style: width ? { width: `${width}px` } : { 'min-width': `${from.width}px`, 'max-width': 'min(420px, calc(100vw - 16px))' } }, h('div.inner', content));
  (anchor.closest('.popover, dialog') ?? document.body).append(box);
  box.showPopover();
  beside(box, from);
  // One after the other, beginning beside the anchor.
  const rows = [...box.querySelectorAll('.menu > *, .options > *')];
  if (box.dataset.side === 'above') rows.reverse();
  rows.forEach((row, i) => { row.classList.add('comes'); row.style.setProperty('--turn', Math.min(i, 12)); });
  const fresh = performance.now() - pressed.at < 700 && pressed.x >= from.left && pressed.x <= from.right && pressed.y >= from.top && pressed.y <= from.bottom;
  const drop = { x: fresh ? pressed.x : from.left + from.width / 2, above: box.dataset.side === 'above' };
  const radius = px(getComputedStyle(anchor.matches('.well') ? anchor.firstElementChild : anchor).borderTopLeftRadius);
  const flows = glass.running && !calm.matches;
  if (flows) { glass.grow(box, from, { radius, drop }); glass.ripple(anchor, -26); }
  // Without WebGL a style does it.
  else { box.style.setProperty('--at', `${drop.x - box.getBoundingClientRect().left}px`); box.classList.add('spreads'); }
  requestAnimationFrame(() => box.classList.add('open'));
  anchor.setAttribute('aria-expanded', 'true');
  const outside = e => { if (!box.contains(e.target) && !anchor.contains(e.target)) close(); };
  const key = e => { if (e.key === 'Escape' && opened.at(-1)?.box === box) { e.preventDefault(); e.stopPropagation(); close(); } };
  // The page has moved away below it.
  const moved = e => { if (!(e.target instanceof Node && box.contains(e.target))) close(); };
  // Pressed again, the anchor closes it. Its own click would open it anew. The list of a field does this itself.
  const again = e => { if (!held && anchor.contains(e.target)) { e.preventDefault(); e.stopImmediatePropagation(); close(); } };
  const heard = [[document, 'click', again], [document, 'pointerdown', outside], [document, 'keydown', key], [document, 'scroll', moved], [window, 'resize', moved]];
  for (const [target, name, work] of heard) target.addEventListener(name, work, true);
  let done = false;
  async function close() {
    if (done) return;
    done = true;
    opened.splice(opened.findIndex(o => o.close === close), 1);
    for (const [target, name, work] of heard) target.removeEventListener(name, work, true);
    anchor.removeAttribute('aria-expanded');
    if (box.contains(document.activeElement)) back.focus({ preventScroll: true });
    const to = anchor.isConnected ? anchor.getBoundingClientRect() : from;
    box.classList.remove('open');
    onclose?.();
    if (flows) {
      await glass.shrink(box, to, { radius, drop });
      if (anchor.isConnected) glass.ripple(anchor, 44);
    } else if (!calm.matches) await new Promise(ready => { setTimeout(ready, 160); });
    box.remove();
  }
  opened.push({ box, close });
  return close;
}

/** The options of a <select> as rows, for its list. */
function optionsOf(select) {
  const list = h('div.menu.choices', { role: 'listbox', 'aria-label': select.getAttribute('aria-label') ?? select.labels?.[0]?.firstElementChild?.textContent });
  for (const option of select.options) {
    if (option.hidden) continue;
    const group = option.parentElement.localName === 'optgroup' ? option.parentElement : null;
    if (group && group.firstElementChild === option) list.append(h('div.group', group.label));
    const row = h('button', { type: 'button', role: 'option', tabIndex: -1, 'aria-selected': String(option.selected), disabled: option.disabled || group?.disabled }, h('span', option.text), option.selected && h('span.tick', { 'aria-hidden': 'true' }, '✓'));
    row.at = option.index;
    list.append(row);
  }
  return list;
}
/**
 * The list of a <select>, as glass. The element stays what it is: its value, its events, its name, the form it belongs to.
 * Only the list that the browser would draw is replaced.
 */
function unfold(select) {
  const anchor = select.closest('.well') ?? select;
  const stays = 'held' in anchor.dataset;
  if (unfolded.has(select)) { unfolded.get(select)(); return; }
  const list = optionsOf(select);
  const open = [...list.querySelectorAll('[role=option]')].filter(row => !row.disabled);
  const stand = row => row?.focus();
  const choose = row => {
    if (!row || row.disabled || !unfolded.has(select)) return;
    close();
    if (row.at === select.selectedIndex) return;
    select.selectedIndex = row.at;
    for (const name of ['input', 'change']) select.dispatchEvent(new Event(name, { bubbles: true }));
  };
  let word = '';
  let timer;
  list.addEventListener('keydown', e => {
    const now = open.indexOf(document.activeElement);
    const to = { ArrowDown: now + 1, ArrowUp: now - 1, PageDown: now + 8, PageUp: now - 8, Home: 0, End: open.length - 1 }[e.key];
    if (to !== undefined) { e.preventDefault(); stand(open[Math.max(0, Math.min(to, open.length - 1))]); return; }
    if (e.key === 'Enter' || (e.key === ' ' && !word)) { e.preventDefault(); choose(document.activeElement); return; }
    // The next element comes after the field, not after the list.
    if (e.key === 'Tab') { close(); return; }
    if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    clearTimeout(timer);
    timer = setTimeout(() => { word = ''; }, 700);
    word += e.key.toLowerCase();
    // The same letter again goes to the next one that begins with it.
    const same = [...word].every(c => c === word[0]);
    const turned = [...open.slice(now + (same ? 1 : 0)), ...open.slice(0, now + (same ? 1 : 0))];
    stand(turned.find(row => row.textContent.toLowerCase().startsWith(same ? word[0] : word)));
  });
  list.addEventListener('pointermove', e => { const row = e.target.closest('[role=option]'); if (row && row !== document.activeElement && !row.disabled) row.focus({ preventScroll: true }); });
  // Also for a pointer that was pressed on the field and let go here.
  list.addEventListener('pointerup', e => { if (!e.button) choose(e.target.closest('[role=option]')); });
  // Assistive technology presses without a pointer.
  list.addEventListener('click', e => choose(e.target.closest('[role=option]')));
  const close = popover(anchor, list, { back: select, held: true, onclose: () => { unfolded.delete(select); if (!stays) delete anchor.dataset.held; } });
  unfolded.set(select, close);
  // The field stays glass while its list is open, although the focus is in the list.
  if (anchor !== select) anchor.dataset.held = '';
  (open.find(row => row.at === select.selectedIndex) ?? open[0])?.focus({ preventScroll: true });
  document.activeElement.closest('.choices')?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' });
}
const unfolded = new Map();
const folded = e => (e.target instanceof Element && e.target.closest('select:not([multiple], [size], :disabled)')) || null;
document.addEventListener('mousedown', e => { const select = !e.button && folded(e); if (select) { e.preventDefault(); unfold(select); } });
document.addEventListener('keydown', e => {
  const select = !(e.ctrlKey || e.metaKey) && [' ', 'ArrowDown', 'ArrowUp'].includes(e.key) && folded(e);
  if (select) { e.preventDefault(); unfold(select); }
});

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
    if (!flows) { if (!calm.matches) await new Promise(ready => { setTimeout(ready, 160); }); }
    else if (from?.isConnected) {
      const work = glass.shrink(node, from.getBoundingClientRect(), { radius, drop });
      setTimeout(() => { if (from.isConnected) glass.ripple(from, 44); }, 330);
      await work;
    } else await glass.shrink(node, null, { drop: {} });
    node.close(); node.remove(); onclose?.(); back?.focus?.();
  };
  const node = sheet(title, content, close, wide);
  node.addEventListener('cancel', e => { e.preventDefault(); if (!keep) close(); });
  node.addEventListener('pointerdown', e => {
    const at = node.getBoundingClientRect();
    if (!keep && e.target === node && (e.clientX < at.left || e.clientX > at.right || e.clientY < at.top || e.clientY > at.bottom)) close();
  });
  const start = (from ?? node).getBoundingClientRect();
  document.body.append(node);
  node.showModal();
  // Somebody who opens a form wants to write, not to close it.
  [...node.querySelectorAll(WRITES)].find(el => !el.disabled && el.offsetParent)?.focus({ preventScroll: true });
  // It comes out of the button like a drop, flies to its place and spreads there.
  const flows = glass.running && !calm.matches;
  const fresh = from && performance.now() - pressed.at < 700 && pressed.x >= start.left && pressed.x <= start.right && pressed.y >= start.top && pressed.y <= start.bottom;
  const drop = fresh ? { x: pressed.x, y: pressed.y } : {};
  const radius = from && px(getComputedStyle(from).borderTopLeftRadius);
  if (flows) { glass.grow(node, from ? start : null, { radius, drop }); if (from) glass.ripple(from, -26); }
  else {
    const at = node.getBoundingClientRect();
    node.style.setProperty('--at-x', `${(from ? start.left + start.width / 2 : at.left + at.width / 2) - at.left}px`);
    node.style.setProperty('--at-y', `${(from ? start.top + start.height / 2 : at.top + at.height / 2) - at.top}px`);
    node.classList.add('spreads');
  }
  requestAnimationFrame(() => node.classList.add('open'));
  return close;
}
Dialog.sheet = sheet;
/** Asks before something that cannot be undone, or that others notice. */
const Confirm = (title, text, action, work, { from } = {}) => Dialog(title, close => h('div.stack', h('p', text), h('div.row.end',
  h('button', { type: 'button', onclick: close, autofocus: true }, '취소'), h('button.danger', { type: 'button', onclick: async () => { await work?.(); close(); } }, action))), { from });

/**
 * Where a message comes from and goes back to: the message below it, the field at the bottom of the page, or else the
 * lower edge of the window, as if water stood there.
 */
function shore(node) {
  const at = node.getBoundingClientRect();
  const x = at.left + at.width / 2;
  let below = node.nextElementSibling;
  while (below?.matches('.going')) below = below.nextElementSibling;
  const field = below || node.closest('dialog') ? null : document.querySelector('.composer .well');
  const from = (below ?? field)?.getBoundingClientRect();
  if (from?.width && from.top >= at.bottom && from.top < innerHeight) return { from, below, radius: 22, drop: { x, y: from.top } };
  return { from: new DOMRect(x - 60, innerHeight + 5, 120, 28), radius: 14, drop: { x, y: innerHeight + 5 } };
}
/** Changes what is in the tray. The messages that stay glide to their new places. `heir` takes the place of `twin`. */
function shift(tray, change, twin, heir) {
  const were = [...tray.children].map(el => [el === twin ? heir : el, el.getBoundingClientRect().top]);
  change();
  if (calm.matches) return;
  for (const [el, was] of were) {
    if (!el.isConnected) continue;
    for (const old of el.getAnimations()) if (old.id === 'shift') old.cancel();
    const by = was - el.getBoundingClientRect().top;
    if (Math.abs(by) > .5) el.animate({ translate: [`0 ${by}px`, '0 0'] }, { id: 'shift', duration: 420, easing: 'cubic-bezier(.3, 1.3, .5, 1)' });
  }
  glass.wake(500);
}
/** A message at the lower edge. It rises there as a drop and spreads. With an offer { label, run } it has a button and stays longer. */
function Toast(text, { bad = false, offer, stays = false } = {}) {
  let tray = document.querySelector('.toasts');
  if (!tray) { tray = h('div.toasts', { role: 'status', 'aria-live': 'polite' }); document.body.append(tray); }
  let gone = false;
  const go = async () => {
    if (gone || !node.isConnected) return;
    gone = true;
    node.inert = true;
    const { from, below, ...way } = shore(node);
    node.classList.add('going');
    if (glass.running) {
      if (below) setTimeout(() => glass.ripple(below, 30), 330);
      await glass.shrink(node, from, way);
    } else if (!calm.matches) await new Promise(done => { setTimeout(done, 170); });
    shift(tray, () => node.remove());
  };
  const node = h(`div.toast${bad ? '.bad' : ''}`, { 'data-glass': true, 'data-glass-size': 'md', 'data-glass-stays': true },
    h('div.inner', h('span', text), offer && h('button.quiet', { type: 'button', onclick: () => { offer.run?.(); go(); } }, offer.label)));
  // The same once more is no second message. The one that is there trembles, and stays as long as a new one.
  const twin = [...tray.children].find(old => old.textContent === node.textContent && !old.matches('.going'));
  shift(tray, () => { twin?.remove(); tray.append(node); }, twin, node);
  if (twin) glass.ripple(node, 40);
  else {
    if (glass.running) { const { from, below, ...way } = shore(node); glass.grow(node, from, { ...way, pause: .16 }); }
    else node.classList.add('spreads');
    node.classList.add('fresh');
    setTimeout(() => node.classList.remove('fresh', 'spreads'), 700);
  }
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
const Select = (value, options, onchange, props = {}) => Well(h('select', { ...props, onchange: e => onchange?.(options[e.target.selectedIndex][0]) }, options.map(([v, label, only]) => h('option', { selected: v === value, disabled: only }, label))));
Select.list = optionsOf;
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
/** The dog and its name in its own letters. `alone` leaves the dog out. */
const Logo = ({ alone = false } = {}) => h('span.wordmark', { role: 'img', 'aria-label': 'indexing dog' }, !alone && Mark(),
  svg('svg', { class: 'name', viewBox: NAME.view, 'aria-hidden': 'true' }, svg('g', { 'fill-rule': 'evenodd' }, NAME.parts.map(d => svg('path', { d })))));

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
