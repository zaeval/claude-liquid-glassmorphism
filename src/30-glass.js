/*
 * Glass on the page. An element with data-glass is made of it:
 *
 *   data-glass            regular glass
 *   data-glass="clear"    for pictures and films only
 *   data-glass="lens"     glass only while the attribute data-held is there: the knob of a slider
 *   data-glass="wakes"    glass only while somebody is in it: a field and the buttons in it
 *   data-glass-size="lg"  a thick pane: menus, dialogs
 *   data-glass-group      on a parent: its glass is drawn together and flows into each other
 *
 * The style sheet draws all of it without this file, only without the bending. When a layer has its first picture it
 * gets the class "lit", and the style sheet steps back.
 *
 * Nothing runs while nothing changes. After three quiet seconds even the WebGL context is given back; the pictures stay.
 */
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const dense = matchMedia('(prefers-reduced-transparency: reduce)');
const stark = matchMedia('(prefers-contrast: more), (forced-colors: active)');

/** Numbers from 0 to 1 for a colour that the browser has computed. */
const kept = new Map();
function hues(text) {
  text = text.trim();
  if (kept.has(text)) return kept.get(text);
  let found = [0, 0, 0, 0];
  if (/^#[0-9a-f]{6}/i.test(text)) found = [1, 3, 5, 7].map(i => (i < text.length ? parseInt(text.slice(i, i + 2), 16) / 255 : 1));
  else {
    const [, kind, inner] = text.match(/^(\w+)\((.*)\)$/) ?? [];
    const parts = inner?.match(/-?[\d.]+(e-?\d+)?%?/g)?.map(v => (v.endsWith('%') ? parseFloat(v) / 100 : Number(v)));
    if (kind?.startsWith('rgb') && parts) found = [parts[0] / 255, parts[1] / 255, parts[2] / 255, parts[3] ?? 1];
    // color(srgb r g b / a): the name of the space holds no digits.
    else if (kind === 'color' && parts) found = [parts[0], parts[1], parts[2], parts[3] ?? 1];
    else if (text) {
      const ctx = document.createElement('canvas').getContext('2d');
      ctx.fillStyle = text;
      if (ctx.fillStyle !== text) found = hues(ctx.fillStyle);
    }
  }
  if (kept.size > 200) kept.clear();
  kept.set(text, found);
  return found;
}

/** A value on a spring. `give` is how far it swings: 1 stops without swinging. */
class Spring {
  constructor(value, stiff = 320, give = .72) { this.value = this.target = value; this.speed = 0; this.tune(stiff, give); }
  /** `later` is how long it waits before it follows, in seconds. */
  tune(stiff, give, later = 0) { this.stiff = stiff; this.damp = 2 * Math.sqrt(stiff) * give; this.later = later; return this; }
  step(dt) {
    if (this.value === this.target && !this.speed) return false;
    if (this.later > 0) { this.later -= dt; return true; }
    if (calm.matches) { this.value = this.target; this.speed = 0; return true; }
    for (let left = dt; left > 0; left -= 1 / 240) {
      const by = Math.min(left, 1 / 240);
      this.speed += (this.stiff * (this.target - this.value) - this.damp * this.speed) * by;
      this.value += this.speed * by;
    }
    if (Math.abs(this.target - this.value) < .002 && Math.abs(this.speed) < .02) { this.value = this.target; this.speed = 0; }
    return true;
  }
}

/** One element of glass and all that moves in it. */
class Pane {
  constructor(el) {
    this.el = el;
    this.lens = el.dataset.glass === 'lens';
    this.wakes = el.dataset.glass === 'wakes';
    this.touch = new Spring(0, 260, 1);
    this.reach = new Spring(12, 90, 1);
    this.swell = new Spring(0, 420, .5);
    this.there = new Spring(this.lens || this.wakes ? 0 : 1, 230, .85);
    this.x = this.y = 0;
    /** Its four edges and its radius, while it is on the way from or to another place. */
    this.path = null;
    /** What it comes out of as a drop: { box, radius, x }. `neck` is how far the two reach out for each other. */
    this.from = null;
    this.neck = new Spring(0, 150, 1);
    this.level = null;
    this.busy = .5;
  }

  /** It is where it belongs. */
  settle() {
    this.path = this.from = null;
    this.neck.value = this.neck.target = this.neck.speed = 0;
    if (this.inner) this.inner.style.clipPath = '';
  }

  springs() { return [this.touch, this.reach, this.swell, this.there, this.neck, ...(this.path ?? [])]; }

  /** Where it is: as the browser says, or on the way from somewhere else. */
  place() {
    const at = this.el.getBoundingClientRect();
    const style = getComputedStyle(this.el);
    let box = [at.left + at.width / 2, at.top + at.height / 2, at.width / 2, at.height / 2, px(style.borderTopLeftRadius)];
    if (this.path) {
      const goal = this.leaving ?? [at.left, at.right, at.top, at.bottom, box[4]];
      this.path.forEach((s, i) => { s.target = goal[i]; });
      const [left, right, top, bottom, radius] = this.path.map(s => s.value);
      box = [(left + right) / 2, (top + bottom) / 2, Math.max(1, (right - left) / 2), Math.max(1, (bottom - top) / 2), radius];
      // What stands on the glass is only seen as far as the glass has come.
      if (this.inner) this.inner.style.clipPath = `inset(${[top - at.top, at.right - right, at.bottom - bottom, left - at.left].map(v => `${v.toFixed(1)}px`).join(' ')} round ${Math.max(0, Math.min(radius, box[2], box[3])).toFixed(1)}px)`;
    }
    const more = this.swell.value * Math.min(5, Math.min(box[2], box[3]) * .14) + (this.wakes ? this.there.value * 1.5 : 0);
    box[2] = Math.max(1, box[2] + more);
    box[3] = Math.max(1, box[3] + more);
    box[4] = Math.min(box[4] + more, box[2], box[3]);
    return { box, style };
  }
}

class Layer {
  constructor(host) {
    this.host = host;
    this.panes = [];
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'glass-canvas';
    this.canvas.setAttribute('aria-hidden', 'true');
    this.picture = this.canvas.getContext('2d');
    this.texture = null;
    this.base = '';
    this.last = '';
  }

  gone() { this.canvas.remove(); this.host.classList.remove('lit'); for (const p of this.panes) p.el.classList.remove('lit'); }
}

const glass = (() => {
  const layers = new Map();
  const panes = new WeakMap();
  const scenes = new Map();
  const values = { ...Object.fromEntries(['uBox', 'uForm', 'uBody', 'uGlow', 'uMore'].map(n => [n, new Float32Array(MOST * 4)])) };
  const pad = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  probe.canvas.width = 16; probe.canvas.height = 8;
  const light = new Spring(0, 60, 1);
  const NONE = [0, 0, 0, 0];
  let renderer = null;
  let refused = false;
  let on = false;
  let queued = 0;
  let before = 0;
  let until = 0;
  let sought = true;
  let resting = null;
  let pointer = null;

  const pane = el => { if (!panes.has(el)) panes.set(el, new Pane(el)); return panes.get(el); };
  const scene = host => {
    const root = host.parentElement?.closest('[data-glass]') ?? document.body;
    if (!scenes.has(root)) scenes.set(root, new Scene(root));
    return scenes.get(root);
  };

  /** Finds the glass of the page. */
  function seek() {
    sought = false;
    const hosts = new Map();
    for (const el of document.querySelectorAll('[data-glass]')) {
      const host = el.closest('[data-glass-group]') ?? el;
      // A group that lies around another pane of glass does not reach into it.
      const mine = el.parentElement?.closest('[data-glass]');
      const at = mine && (mine === host || !mine.contains(host)) ? el : host;
      if (!hosts.has(at)) hosts.set(at, []);
      hosts.get(at).push(el);
    }
    for (const [host, layer] of layers) if (!hosts.has(host) || !host.isConnected) { layer.gone(); layers.delete(host); }
    for (const [host, els] of hosts) {
      if (!layers.has(host)) layers.set(host, new Layer(host));
      const layer = layers.get(host);
      layer.panes = els.slice(0, MOST).map(pane);
      if (layer.canvas.parentNode !== host) { host.prepend(layer.canvas); layer.last = ''; }
    }
    for (const [root] of scenes) if (!root.isConnected) scenes.delete(root);
  }

  const token = (style, name, or) => { const v = parseFloat(style.getPropertyValue(name)); return Number.isFinite(v) ? v : or; };

  /** Draws one layer. Says whether something in it still moves. */
  function show(layer, dt, now) {
    let moves = false;
    for (const p of layer.panes) {
      if (p.lens) p.there.target = 'held' in p.el.dataset ? 1 : 0;
      if (p.wakes) p.there.target = awake(p.el) ? 1 : 0;
      for (const s of p.springs()) moves = s.step(dt) || moves;
      if (p.path && !p.leaving && p.path[0].target !== p.path[1].target && p.path.every(s => s.value === s.target && !s.speed)) p.settle();
    }
    const visible = layer.panes.filter(p => p.there.value > .001 && p.el.getClientRects().length);
    if (!visible.length) { if (layer.last) { layer.canvas.style.display = 'none'; layer.last = ''; } return moves; }
    const parts = visible.map(p => ({ p, ...p.place() }));
    const large = parts.some(({ p }) => p.el.dataset.glassSize === 'lg');
    const room = large ? 72 : 26;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const { box: [x, y, w, h] } of parts) { x0 = Math.min(x0, x - w); y0 = Math.min(y0, y - h); x1 = Math.max(x1, x + w); y1 = Math.max(y1, y + h); }
    const drop = visible.find(p => p.from)?.from;
    if (drop) { const [x, y, w, h] = drop.box; x0 = Math.min(x0, x - w); y0 = Math.min(y0, y - h); x1 = Math.max(x1, x + w); y1 = Math.max(y1, y + h); }
    if (!(x1 > x0 && y1 > y0) || y1 < -80 || y0 > innerHeight + 80) return moves;
    // On whole pixels, or the copy is blurred.
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const snap = v => Math.round(v * ratio) / ratio;
    x0 = snap(x0 - room); y0 = snap(y0 - room);
    // Not past the window: what hangs over the end of the page would make the page longer.
    const w = snap(Math.min(x1 + room, Math.max(x1, innerWidth)) - x0), h = snap(Math.min(y1 + room, Math.max(y1, innerHeight)) - y0);

    const root = getComputedStyle(layer.host);
    const world = scene(layer.host);
    world.read();
    const place = world.frames.map(f => `${f.el.scrollLeft},${f.el.scrollTop}`).join();
    const base = [world.turn, place, x0, y0, w, h, ratio, world.live ? now : ''].join();
    const fresh = base !== layer.base || !layer.texture;

    const all = values;
    all.count = parts.length;
    const thickRim = token(root, '--glass-bezel-lg', 24), rim = token(root, '--glass-bezel', 13), depth = token(root, '--glass-depth', 26);
    parts.forEach(({ p, box, style }, i) => {
      const [x, y, hw, hh, r] = box;
      const half = Math.min(hw, hh);
      const lg = p.el.dataset.glassSize === 'lg';
      const kind = p.el.dataset.glass;
      const body = hues(style.getPropertyValue('--glass-body') || 'rgba(255,255,255,.6)');
      const clear = kind === 'clear' || kind === 'lens';
      all.uBox.set([x - x0, y - y0, hw, hh], i * 4);
      all.uForm.set([r, Math.min(lg ? thickRim : rim, half * .92), Math.min(depth * (lg ? 1.5 : 1), half * (clear ? .8 : 1.4)), p.there.value], i * 4);
      all.uBody.set(body, i * 4);
      all.uGlow.set([p.x - x0, p.y - y0, p.reach.value, p.touch.value], i * 4);
      all.uMore.set([dense.matches && !p.lens ? 24 : p.lens ? .3 : clear ? token(root, '--glass-blur-clear', 1) : token(root, '--glass-blur', 7) * (lg ? 1.25 : 1),
        1 + token(style, '--glass-zoom', 0) * p.there.value, lg ? 1 : 0, .55 + p.busy * .9], i * 4);
    });
    const own = getComputedStyle(parts[0].p.el);
    all.uRim = hues(own.getPropertyValue('--glass-rim'));
    all.uEdge = hues(own.getPropertyValue('--glass-edge'));
    all.uShade = hues(own.getPropertyValue('--glass-shade'));
    all.uBehind = hues(own.getPropertyValue('--glass-behind') || 'rgba(0,0,0,0)');
    all.uVeil = token(own, '--glass-behind-blur', 0);
    all.uMerge = parts.length > 1 ? token(root, '--glass-merge', 12) + most(parts.map(({ p }) => p.swell.value)) * 14 : 0;
    all.uIor = dense.matches ? 1.02 : token(root, '--glass-ior', 1.5);
    all.uSplit = dense.matches ? 0 : token(root, '--glass-dispersion', .05);
    all.uFrom = drop ? [drop.box[0] - x0, drop.box[1] - y0, drop.box[2], drop.box[3]] : NONE;
    all.uNeck = drop ? [drop.radius, Math.max(0, visible.find(p => p.from).neck.value), drop.x - x0, drop.wide] : NONE;
    all.uSide = drop?.above ? -1 : 1;
    const turn = (token(root, '--glass-light', -115) + light.value) * Math.PI / 180;
    all.uLight = [Math.cos(turn), Math.sin(turn)];

    const key = [base, ...['uBox', 'uForm', 'uBody', 'uGlow', 'uMore'].map(n => all[n].subarray(0, parts.length * 4).join()), all.uRim, all.uEdge, all.uShade, all.uBehind, all.uVeil, all.uLight, all.uFrom, all.uNeck].join('|');
    if (!fresh && key === layer.last) return moves;
    if (!renderer) renderer = new Renderer();
    if (fresh) {
      const wide = Math.max(1, Math.round(w * ratio)), high = Math.max(1, Math.round(h * ratio));
      if (pad.canvas.width !== wide || pad.canvas.height !== high) { pad.canvas.width = wide; pad.canvas.height = high; }
      pad.setTransform(ratio, 0, 0, ratio, -x0 * ratio, -y0 * ratio);
      world.paint(pad, x0, y0, w, h, layer.host);
      layer.texture = renderer.upload(layer.texture, pad.canvas);
      layer.base = base;
      if (!(layer.judged > now - 180)) { layer.judged = now; judge(parts, x0, y0, ratio); }
      // The last look comes after everything has stopped.
      else { clearTimeout(layer.later); layer.later = setTimeout(() => { layer.base = ''; wake(); }, 200); }
    }
    const { wide, high, top } = renderer.draw(layer.texture, w, h, ratio, all);
    if (layer.canvas.width !== wide || layer.canvas.height !== high) { layer.canvas.width = wide; layer.canvas.height = high; }
    else layer.picture.clearRect(0, 0, wide, high);
    layer.picture.drawImage(renderer.canvas, 0, top, wide, high, 0, 0, wide, high);
    const at = layer.host.getBoundingClientRect();
    layer.canvas.style.cssText = `display:block;left:${x0 - at.left - layer.host.clientLeft + layer.host.scrollLeft}px;top:${y0 - at.top - layer.host.clientTop + layer.host.scrollTop}px;width:${w}px;height:${h}px`;
    layer.last = key;
    layer.host.classList.add('lit');
    for (const { p } of parts) p.el.classList.add('lit');
    return moves || world.live;
  }

  /**
   * How light it is behind each pane, and how much goes on there. Small glass turns dark over dark things and light over
   * light ones. Large glass stays as it is: a menu that changes its colour is a distraction.
   */
  function judge(parts, x0, y0, ratio) {
    for (const { p, box: [x, y, w, h] } of parts) {
      probe.drawImage(pad.canvas, (x - w - x0) * ratio, (y - h - y0) * ratio, w * 2 * ratio, h * 2 * ratio, 0, 0, 16, 8);
      const { data } = probe.getImageData(0, 0, 16, 8);
      let sum = 0, square = 0;
      for (let i = 0; i < data.length; i += 4) { const l = (data[i] * .3 + data[i + 1] * .59 + data[i + 2] * .11) / 255; sum += l; square += l * l; }
      const n = data.length / 4, mean = sum / n;
      p.busy = Math.min(1, Math.sqrt(Math.max(0, square / n - mean * mean)) * 3.2);
      const { el } = p;
      if (el.dataset.glassSize === 'lg' || p.lens || p.wakes || el.dataset.glass === 'clear' || 'glassStays' in el.dataset) continue;
      const around = el.parentElement?.closest('[data-theme]')?.dataset.theme === 'dark' ? 'dark' : 'light';
      const now = el.dataset.theme ?? around;
      const next = now === 'light' ? (mean < .36 ? 'dark' : 'light') : (mean > .64 ? 'light' : 'dark');
      if (next === now) continue;
      if (next === around) delete el.dataset.theme; else el.dataset.theme = next;
      wake(400);
    }
  }

  function draw(now) {
    queued = 0;
    if (!on) return;
    const dt = Math.min((now - before) / 1000, .05);
    before = now;
    let moves = light.step(dt);
    try {
      if (renderer?.lost) forget();
      if (sought) seek();
      for (const layer of [...layers.values()]) moves = show(layer, dt, now) || moves;
    } catch (e) {
      // Without WebGL the style sheet goes on alone. That is no error for whoever looks at the page.
      stop();
      refused = true;
      console.info(`glass: drawn by the style sheet (${e.message})`);
      return;
    }
    if (moves || now < until) { next(); return; }
    clearTimeout(resting);
    resting = setTimeout(() => { renderer?.end(); forget(); }, 3000);
  }
  function forget() { renderer = null; for (const layer of layers.values()) { layer.texture = null; layer.base = ''; } }
  function next() { if (!queued) { queued = requestAnimationFrame(draw); } }

  /** Draws the next frame, and goes on for so many milliseconds: as long as something moves by a style. */
  function wake(more = 0) {
    if (!on) return;
    if (!queued) { clearTimeout(resting); if (performance.now() - before > 100) before = performance.now() - 16; }
    until = Math.max(until, performance.now() + more);
    next();
  }
  const changed = (more = 0) => { for (const s of scenes.values()) s.stale = true; wake(more); };

  const under = target => (target instanceof Element ? target.closest('[data-glass]') : null);
  const listeners = [
    [window, 'resize', () => changed()],
    [window, 'scroll', () => wake(), { capture: true, passive: true }],
    [document, 'scrollend', () => changed(), { capture: true }],
    [document, 'load', () => changed(), { capture: true }],
    [document, 'input', () => changed()],
    [document, 'focusin', () => changed(500)],
    [document, 'focusout', () => changed(500)],
    [document, 'change', () => changed()],
    [document, 'toggle', () => changed(80), { capture: true }],
    [document, 'transitionrun', e => { if (!e.target.closest?.('.glass-canvas')) wake(500); }],
    [document, 'transitionend', () => changed()],
    [document, 'animationstart', () => changed(600)],
    [document, 'animationend', () => changed()],
    [document, 'pointermove', e => {
      if (e.pointerType === 'touch' && !e.buttons) return;
      if (!calm.matches) light.target = (e.clientX / innerWidth - .5) * 80;
      const el = under(e.target);
      const p = el && panes.get(el);
      if (pointer && pointer !== p) { pointer.touch.target = 0; pointer.swell.target = 0; }
      pointer = p || null;
      if (p && !p.lens) { p.x = e.clientX; p.y = e.clientY; if (!e.buttons) { p.touch.target = .32; p.reach.target = 26; } }
      wake();
    }, { passive: true }],
    [document, 'pointerdown', e => {
      const p = panes.get(under(e.target));
      if (!p) return;
      p.x = e.clientX; p.y = e.clientY;
      p.reach.value = 6; p.reach.target = Math.min(180, 12 + Math.max(p.el.offsetWidth, p.el.offsetHeight) * .22);
      p.touch.target = 1;
      if (p.el.matches('button, a, [data-glass-gives]')) p.swell.target = 1;
      wake();
    }, { passive: true }],
    ...['pointerup', 'pointercancel', 'dragend'].map(name => [window, name, () => {
      for (const layer of layers.values()) for (const p of layer.panes) { p.touch.target = 0; p.swell.target = 0; }
      wake();
    }]),
    [document.documentElement, 'pointerleave', () => { if (pointer) pointer.touch.target = 0; pointer = null; light.target = 0; wake(); }],
    [document, 'visibilitychange', () => changed()],
  ];
  const own = m => m.target.classList?.contains('glass-canvas') || (m.type === 'childList' && [...m.addedNodes, ...m.removedNodes].every(n => n.classList?.contains('glass-canvas')))
    || (m.attributeName === 'class' && m.target.hasAttribute('data-glass'));
  const watcher = new MutationObserver(list => {
    const real = list.filter(m => !own(m));
    if (!real.length) return;
    if (real.some(m => m.type === 'childList' || m.attributeName?.startsWith('data-glass'))) sought = true;
    // What changes in a pane is no part of what others show.
    for (const m of real) {
      const at = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      const mine = scenes.get(at?.closest('[data-glass]') ?? document.body);
      if (mine) mine.stale = true;
    }
    wake(60);
  });
  const sizes = new ResizeObserver(() => changed());

  function begin() {
    if (on || refused || stark.matches || !document.body) return;
    on = true;
    for (const [target, name, work, options] of listeners) target.addEventListener(name, work, options);
    watcher.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true });
    sizes.observe(document.body);
    document.fonts?.ready.then(() => changed());
    changed(200);
  }
  function stop() {
    if (!on) return;
    on = false;
    cancelAnimationFrame(queued);
    queued = 0;
    for (const [target, name, work, options] of listeners) target.removeEventListener(name, work, options);
    watcher.disconnect();
    sizes.disconnect();
    for (const layer of layers.values()) layer.gone();
    layers.clear();
    renderer?.end();
    renderer = null;
    sought = true;
  }
  stark.addEventListener('change', () => (stark.matches ? stop() : begin()));
  for (const wish of [dense, calm]) wish.addEventListener('change', () => { for (const l of layers.values()) l.last = ''; changed(); });

  /** How a spring that goes so far has to be, to swing past its end by a tenth of the way, and by 12 pixels at most. */
  const swing = far => { const by = Math.log(Math.min(.12, 12 / Math.max(far, 1))); return -by / Math.hypot(Math.PI, by); };
  const edges = (at, radius) => [at.left, at.right, at.top, at.bottom, radius];
  /** The drop in the edge of what it comes out of, where it was pressed. */
  function bead(from, { x = from.left + from.width / 2, above = false }, small = 1) {
    const r = Math.min(from.height / 2, from.width / 2, 17) * small;
    const middle = Math.max(from.left + r, Math.min(x, from.right - r));
    const near = above ? from.top + r / small : from.bottom - r / small;
    return [middle - r, middle + r, near - r, near + r, r];
  }
  const source = (from, radius, drop) => {
    const [left, right] = bead(from, drop);
    return { box: [from.left + from.width / 2, from.top + from.height / 2, from.width / 2, from.height / 2], radius: Math.min(radius, from.height / 2), above: drop.above, x: (left + right) / 2, wide: Math.max(26, (right - left) * .9) };
  };
  const NECK = 46;

  return {
    start: begin,
    stop,
    wake,
    /** After a change that the page cannot see by itself, such as a drawing in a canvas. */
    refresh: () => changed(),
    get running() { return on; },
    /**
     * Lets a pane grow out of a place: a window out of its button. With `drop` it comes like water: a drop swells out
     * where somebody has pressed, hangs on a neck, lets go and spreads. `drop` is { x, above }.
     */
    grow(el, from, { radius = from.height / 2, drop } = {}) {
      const p = pane(el);
      p.leaving = null;
      if (calm.matches || !on) return;
      p.inner = el.querySelector(':scope > .inner, :scope > .dialog');
      sought = true;
      if (drop) {
        const at = el.getBoundingClientRect();
        const [wide, high] = [swing(at.width / 2), swing(at.height)];
        const near = [480, .62, .1], far = [250, high];
        p.from = source(from, radius, drop);
        p.path = bead(from, drop).map(v => new Spring(v));
        p.path[0].tune(280, wide, .025); p.path[1].tune(280, wide, .025);
        p.path[2].tune(...(drop.above ? far : near)); p.path[3].tune(...(drop.above ? near : far));
        // It is round as long as it is small.
        p.path[4].tune(210, 1, .08).value = 90;
        p.neck.value = NECK; p.neck.speed = 0; p.neck.tune(130, 1, .12).target = 0;
        p.there.value = p.there.target = 1;
      } else {
        p.path = edges(from, radius).map(v => new Spring(v, 300, .78));
        p.there.value = .5;
        p.there.target = 1;
      }
      p.place();
      wake(60);
    },
    /** The way back. As a drop it reaches out, runs together and sinks in. The promise is kept when it is there. */
    shrink(el, to, { radius = to.height / 2, drop } = {}) {
      const p = pane(el);
      if (calm.matches || !on || !p.el.isConnected) return Promise.resolve();
      p.inner = el.querySelector(':scope > .inner, :scope > .dialog');
      p.path ??= edges(el.getBoundingClientRect(), px(getComputedStyle(el).borderTopLeftRadius)).map(v => new Spring(v, 300, .78));
      if (drop) {
        p.from = source(to, radius, drop);
        p.leaving = bead(to, drop, .55);
        const near = [620, 1], far = [400, 1, .03];
        p.path[0].tune(430, 1); p.path[1].tune(430, 1);
        p.path[2].tune(...(drop.above ? far : near)); p.path[3].tune(...(drop.above ? near : far));
        p.path[4].tune(500, 1);
        p.neck.tune(900, 1).target = NECK;
      } else {
        p.leaving = edges(to, radius);
        p.there.target = 0;
      }
      wake(60);
      return new Promise(done => { setTimeout(done, drop ? 290 : 170); });
    },
    /** What a drop leaves or falls into trembles. Above 0 it becomes larger first. */
    ripple(el, by) {
      if (calm.matches || !on) return;
      for (const one of el.matches('[data-glass]') ? [el] : el.querySelectorAll('[data-glass]')) if (panes.has(one)) panes.get(one).swell.speed += by;
      wake(60);
    },
    /** Glass does not fade in: the light begins to bend. */
    appear(el) {
      const p = pane(el);
      if (calm.matches || !on) return;
      p.there.value = 0;
      p.there.target = 1;
      wake(60);
    },
    vanish(el) {
      const p = pane(el);
      if (calm.matches || !on) return Promise.resolve();
      p.there.target = 0;
      wake(60);
      return new Promise(done => { setTimeout(done, 200); });
    },
  };
})();
