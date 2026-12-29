/* @ds-bundle: {"format":4,"namespace":"IndexingDog","components":[{"name":"Glass"},{"name":"Button"},{"name":"ThemeSwitch"},{"name":"TopBar"},{"name":"Tabs"},{"name":"Menu"},{"name":"Picker"},{"name":"Dialog"},{"name":"Toast"},{"name":"Tooltip"},{"name":"Switch"},{"name":"Slider"},{"name":"Composer"},{"name":"SelectionBar"},{"name":"SideNav"},{"name":"Field"},{"name":"Select"},{"name":"Checkbox"},{"name":"Chip"},{"name":"Badge"},{"name":"Notice"},{"name":"Logo"},{"name":"Greeting"},{"name":"Card"},{"name":"Tile"},{"name":"Table"},{"name":"Details"},{"name":"Code"},{"name":"Empty"},{"name":"Skeleton"},{"name":"Loading"},{"name":"Chart"},{"name":"Hero"},{"name":"Ranks"},{"name":"Shares"},{"name":"Funnel"},{"name":"Retention"},{"name":"Calendar"},{"name":"Interval"},{"name":"Meter"}]} */
(() => {
'use strict';
/** The outline of the dog, as in assets/Logos/indexing-dog.svg. */
const DOG = 'M4.53 9.61C4.39 11.16 3.55 14.17 2.82 15.56C2.32 16.51 1.14 18.02 .93 18.99C1.54 18.74 2.11 18.31 2.72 18.03C4.33 17.28 6.61 16.73 7.92 15.56C8.67 14.9 9.13 13.95 9.65 13.11C10.61 11.57 12.1 9.62 14.1 9.77C14.54 9.8 15.09 9.86 15.46 10.08C13.99 10.43 12.23 10.56 11.59 12.23C11.08 13.54 11.68 14.73 10.8 16.17C10.15 17.22 9.03 17.62 8.06 18.28C8.41 18.42 8.83 18.42 9.2 18.49C9.85 18.62 10.49 18.79 11.12 19.01C12.9 19.63 14.56 20.69 15.74 22.18C16.02 22.53 16.24 22.92 16.5 23.28C16.6 22.9 16.48 22.39 16.4 22C16.23 21.1 15.9 20.23 15.44 19.43C14.41 17.63 13.02 16.32 13.04 14.09C13.05 13.35 13.22 12.63 13.57 11.97C14.48 10.28 15.46 10.88 16.97 10.84C17.45 10.83 17.93 10.63 18.41 10.66C19.1 10.69 19.72 10.89 20.41 10.67C21.48 10.32 22.08 9.36 22.33 8.31C22.39 8.09 22.37 7.84 22.44 7.64C22.49 7.49 22.63 7.39 22.7 7.26C22.9 6.87 23.17 6.14 23.06 5.7C22.89 5.03 21.77 5 21.22 4.92C20.33 4.8 17.39 4.7 16.87 4.51C16.32 4.31 15.82 3.82 15.73 3.23C16.21 3.54 16.57 3.95 17.16 4.02C17.1 3.86 17 3.72 16.95 3.56C16.8 3.16 16.81 2.79 16.5 2.46C15.08 .92 10.73 .43 8.78 .93C8.09 1.11 7.63 1.5 7.02 1.82C6.63 2.02 6.23 2.12 5.9 2.42C5.5 2.78 5.2 3.26 4.84 3.67C4.04 4.56 2.07 6.32 2.46 7.67C2.74 8.59 3.82 9.09 4.53 9.61zM10.45 1.69C10.19 2.03 9.9 2.3 9.74 2.7C9.17 4.14 10.12 5.69 10.32 7.12C10.44 7.94 10.36 8.78 10.2 9.59C10.05 10.39 9.79 11.48 9.08 11.98C8.4 12.46 7.47 12.13 6.97 11.55C6.72 11.27 6.57 10.92 6.32 10.64C5.38 9.64 4.17 9.63 3.82 7.9C3.75 7.52 3.73 7.11 3.86 6.75C4.34 7.95 4.32 8.37 5.48 9.19C5.84 9.44 6.23 9.67 6.53 10C6.87 10.37 7.05 10.86 7.47 11.15C8.89 12.14 9.59 9.94 9.76 8.93C10.18 6.59 8.81 5.44 8.83 3.64C8.84 2.79 9.52 1.75 10.45 1.69zM15.39 2.89C13.65 2.72 13.52 3.55 12.12 3.86C12.52 3.02 14.79 1.61 15.39 2.89zM22.54 5.66C21.82 5.78 21.03 5.53 21.22 6.61C20.96 6.61 20.75 6.5 20.61 6.28C19.87 5.11 22.16 5.11 22.54 5.66zM14.25 3.61C14.46 4.08 14.61 4.3 15.11 3.97C15.19 4.08 15.28 4.18 15.36 4.29C14.77 4.61 13.89 4.44 13.51 3.88C13.74 3.75 13.99 3.66 14.25 3.61z';

/** The name in its own letters, as in assets/Logos/indexing-dog-name.svg. The openings lean like the eye of the dog, and the last letter is its tail. */
const NAME = {
  view: '0 -8 168.5 29.5',
  parts: [
    'M0 1.5L4.1 0V14H0Z',
    'M3.33-6.72A2.15 2.6 27 1 0 .97-2.08A2.15 2.6 27 1 0 3.33-6.72Z',
    'M6.5 1.5L10.6 0V14H6.5Z',
    'M10 4.4C11.2 1.2 13.2-.3 15.6-.3C19.1-.3 20.8 2 20.8 5.6V14H16.7V6.2C16.7 4.4 16 3.5 14.6 3.5C12.5 3.5 10.6 5.2 10.6 7.8Z',
    'M30.5-.35A7.4 7.35 0 1 1 30.5 14.35A7.4 7.35 0 1 1 30.5-.35ZM32.53 2.91A3.15 4.7 27 1 0 28.27 11.29A3.15 4.7 27 1 0 32.53 2.91Z',
    'M34.1-5.7L38.2-7.2V14H34.1Z',
    'M47.9-.35C52.5-.35 55.3 2.5 55.3 6.6C55.3 7.2 55.25 7.7 55.15 8.2L44.8 9.5C45.4 10.9 46.9 11.4 48.8 11.4C50.9 11.4 52.7 10.8 54.2 9.9L54.8 12.7C53 13.8 50.7 14.35 48.3 14.35C43.3 14.35 40.4 11.3 40.4 7.1C40.4 2.8 43.5-.35 47.9-.35ZM44.4 7L51.3 6C51.3 3.9 50.1 2.6 48.1 2.6C45.9 2.6 44.4 4.3 44.4 7Z',
    'M56.3 0H61.3L63.7 3.9L66.2 0H70.8L66.1 6.8L71.1 14H66.1L63.5 9.8L60.8 14H56.1L61.1 6.9Z',
    'M73 1.5L77.1 0V14H73Z',
    'M76.33-6.72A2.15 2.6 27 1 0 73.97-2.08A2.15 2.6 27 1 0 76.33-6.72Z',
    'M79.5 1.5L83.6 0V14H79.5Z',
    'M83 4.4C84.2 1.2 86.2-.3 88.6-.3C92.1-.3 93.8 2 93.8 5.6V14H89.7V6.2C89.7 4.4 89 3.5 87.6 3.5C85.5 3.5 83.6 5.2 83.6 7.8Z',
    'M103.5-.35A7.4 7.35 0 1 1 103.5 14.35A7.4 7.35 0 1 1 103.5-.35ZM105.53 2.71A3.15 4.7 27 1 0 101.27 11.09A3.15 4.7 27 1 0 105.53 2.71Z',
    'M107.1 1.5L111.2 0V13.4C111.2 18 108.5 20.3 103.5 20.3C101.1 20.3 98.9 19.8 97.1 18.9L98.1 15.9C99.5 16.6 101.3 17 103.1 17C105.9 17 107.1 15.9 107.1 13.4Z',
    'M126.4-.35A7.4 7.35 0 1 1 126.4 14.35A7.4 7.35 0 1 1 126.4-.35ZM128.43 2.91A3.15 4.7 27 1 0 124.17 11.29A3.15 4.7 27 1 0 128.43 2.91Z',
    'M130-5.7L134.1-7.2V14H130Z',
    'M144-.35A7.7 7.35 0 1 1 144 14.35A7.7 7.35 0 1 1 144-.35ZM146.16 2.77A3.25 4.75 27 1 0 141.84 11.23A3.25 4.75 27 1 0 146.16 2.77Z',
    'M160.5-.35A7.4 7.35 0 1 1 160.5 14.35A7.4 7.35 0 1 1 160.5-.35ZM162.53 2.71A3.15 4.7 27 1 0 158.27 11.09A3.15 4.7 27 1 0 162.53 2.71Z',
    'M164.1 1.5L168.2 0V13.2C168.2 18.6 163.7 21 156.9 21C149.1 21 141.5 19.2 134.6 15.9C143.1 17.9 150.5 18.2 157.1 17.7C161.9 17.3 164.1 16.2 164.1 12.8Z',
  ],
};

/*
 * The scene: what lies behind the glass, as a list that can be painted into a canvas.
 *
 * A page cannot read its own pixels, so WebGL has nothing to bend. This reads the elements instead: boxes, lines, texts
 * and drawings with the place and the style that the browser has given them. The list is made once and again after a
 * change. Scrolling only moves it, so that glass can follow in every frame.
 *
 * Glass never shows other glass. An element with data-glass and everything in it stays out of the list, unless the
 * list belongs to that element.
 *
 * Asking the browser for a style is what takes the time. So the list holds only what lies near the glass, as far as one can
 * scroll before it is made again.
 */
const OUT = 'dialog, [popover], .glass-canvas, .sr, script, style, template, noscript, head, option';
const SHAPES = 'path, rect, circle, ellipse, line, polyline, polygon, text';
const px = v => parseFloat(v) || 0;
/** How far around the glass the list reaches, in pixels. */
const REACH = 400;
/** So many milliseconds a list holds at least, while the page goes on changing. */
const HOLDS = 140;

/**
 * Calls `work` in the next frame after the size of `el` has changed. Work that changes the size again inside the observer
 * makes the browser report an error on the window ("ResizeObserver loop"), and a page that listens for errors takes it for a broken script.
 */
function resized(el, work) {
  let next = 0;
  new ResizeObserver(() => { next ||= requestAnimationFrame(() => { next = 0; work(); }); }).observe(el);
}
const seen = v => v && v !== 'none' && v !== 'transparent' && !/^rgba\(.*, 0\)$/.test(v) && !/\/ 0\)$/.test(v);

/** Pictures of other servers spoil a canvas: nothing can be read from it any more. Those are left as a grey field. */
const readable = new WeakMap();
function mayDraw(picture) {
  const from = picture.currentSrc || picture.src || '';
  const known = readable.get(picture);
  if (known?.from === from) return known.may;
  let may = true;
  try {
    const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    probe.canvas.width = probe.canvas.height = 1;
    probe.drawImage(picture, 0, 0, 1, 1);
    probe.getImageData(0, 0, 1, 1);
  } catch { may = false; }
  readable.set(picture, { from, may });
  return may;
}

/** Whether somebody is in this field, or it is shown as if. */
const awake = el => (el.closest('[data-glass-group]') ?? el).matches(':focus-within, [data-held]');

class Scene {
  constructor(root) {
    this.root = root;
    this.items = [];
    this.stale = true;
    this.turn = 0;
    this.live = false;
    this.frames = [];
    /** The place of each layer that shows this scene, as [left, top, right, bottom] in the window. */
    this.needs = new Map();
    this.bands = [];
    this.at = -Infinity;
  }

  /** Whether the list still holds everything around a place of the window. */
  covers([left, top, right, bottom]) {
    const [page, ...inner] = this.frames;
    if (!page) return false;
    const dx = page.el.scrollLeft - page.x, dy = page.el.scrollTop - page.y;
    return this.bands.some(b => left + dx >= b[0] && top + dy >= b[1] && right + dx <= b[2] && bottom + dy <= b[3])
      && inner.every(f => Math.abs(f.el.scrollLeft - f.x) < REACH / 2 && Math.abs(f.el.scrollTop - f.y) < REACH / 2);
  }

  near(at) { return this.bands.some(b => at.right >= b[0] && at.bottom >= b[1] && at.left <= b[2] && at.top <= b[3]); }

  /** Reads the elements again, if something has changed. Says how many milliseconds later it has to be asked again, or 0. */
  read(host, need, now = performance.now()) {
    this.needs.set(host, need);
    const enough = this.covers(need);
    if (!this.stale && enough) return 0;
    if (enough && now - this.at < HOLDS) return HOLDS - (now - this.at);
    this.stale = false;
    this.at = now;
    this.bands = [...this.needs.values()].map(([left, top, right, bottom]) => [left - REACH, top - REACH, right + REACH, bottom + REACH]);
    this.turn++;
    this.items = [];
    this.live = false;
    this.frames = [];
    const page = document.scrollingElement ?? document.documentElement;
    const base = this.frame(page, null);
    const own = this.root !== document.body;
    // The ground of glass in glass is the body of the outer one, without what shows through it.
    this.ground = own ? getComputedStyle(this.root).getPropertyValue('--glass-solid').trim()
      : [document.body, document.documentElement].map(n => getComputedStyle(n).backgroundColor).find(seen) ?? this.unpainted();
    this.children(this.root, base, null, 1, getComputedStyle(this.root));
    return 0;
  }

  /** The ground of a page without a colour of its own, such as a frame that shows what lies under it: white, or the desk when that is dark. */
  unpainted() {
    const desk = getComputedStyle(document.body).getPropertyValue('--desk').trim();
    const [r, g, b, a] = hues(desk);
    return a && r * .3 + g * .59 + b * .11 < .5 ? desk : '#fff';
  }

  frame(el, up) {
    const made = { el, up, x: el.scrollLeft, y: el.scrollTop, dx: 0, dy: 0 };
    this.frames.push(made);
    return made;
  }

  children(el, frame, clip, alpha, style) {
    for (const node of el.childNodes) {
      if (node.nodeType === 3) this.text(node, el, frame, clip, alpha, style);
      else if (node.nodeType === 1) this.element(node, frame, clip, alpha);
    }
    if (el.shadowRoot) this.children(el.shadowRoot, frame, clip, alpha, style);
  }

  element(el, frame, clip, alpha) {
    if (el.matches(OUT)) return;
    // A field is paper as long as nobody writes in it.
    if (el.hasAttribute('data-glass') && !(el.dataset.glass === 'wakes' && !awake(el))) return;
    if (el.classList.contains('well') && this.owner !== el) {
      const from = this.items.length;
      this.owner = el;
      this.element(el, frame, clip, alpha);
      this.owner = null;
      for (const item of this.items.slice(from)) item.owner = el;
      return;
    }
    const at = el.getBoundingClientRect();
    if (at.width && at.height && !this.near(at)) return;
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return;
    alpha *= Number(style.opacity);
    if (!alpha) return;
    const add = item => this.items.push({ x: at.left, y: at.top, w: at.width, h: at.height, frame, clip, alpha, ...item });
    if (el.dataset.edge) add({ kind: 'edge', fill: style.getPropertyValue('--desk').trim() || '#fff', to: el.dataset.edge });
    else if (style.display !== 'contents' && at.width && at.height) this.box(style, add);
    const tag = el.localName;
    if (tag === 'svg') { this.drawing(el, frame, clip, alpha); return; }
    if (tag === 'canvas' || tag === 'img' || tag === 'video') {
      if (tag === 'video' && !el.paused) this.live = true;
      if (tag === 'canvas' && 'live' in el.dataset) this.live = true;
      add({ kind: 'picture', picture: el, fit: style.objectFit, may: tag === 'canvas' || mayDraw(el) });
      return;
    }
    if (tag === 'input' || tag === 'textarea' || tag === 'select') { this.typed(el, style, at, add); return; }
    if (style.overflowX !== 'visible' || style.overflowY !== 'visible') {
      const mine = { x: at.left, y: at.top, w: at.width, h: at.height, frame, up: clip };
      const moves = el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth;
      this.children(el, moves ? this.frame(el, frame) : frame, mine, alpha, style);
      return;
    }
    this.children(el, frame, clip, alpha, style);
  }

  box(style, add) {
    const fill = seen(style.backgroundColor) ? style.backgroundColor : null;
    if (style.borderWidth === '0px') { if (fill) add({ kind: 'box', fill, lines: null, radius: px(style.borderTopLeftRadius), round: style.borderTopLeftRadius.endsWith('%') }); return; }
    const sides = ['Top', 'Right', 'Bottom', 'Left'].map(side => ({
      width: style[`border${side}Style`] === 'none' ? 0 : px(style[`border${side}Width`]),
      color: style[`border${side}Color`], dashed: style[`border${side}Style`] === 'dashed',
    }));
    const lines = sides.some(s => s.width && seen(s.color)) ? sides : null;
    if (fill || lines) add({ kind: 'box', fill, lines, radius: px(style.borderTopLeftRadius), round: style.borderTopLeftRadius.endsWith('%') });
  }

  text(node, el, frame, clip, alpha, style) {
    const all = node.data;
    if (!/\S/.test(all)) return;
    if (style.visibility === 'hidden' || !seen(style.color)) return;
    const range = document.createRange();
    range.selectNodeContents(node);
    const rects = range.getClientRects();
    const tidy = style.whiteSpace.startsWith('pre') ? t => t.replace(/\n$/, '') : t => t.replace(/\s+/g, ' ').trim();
    const add = (text, at) => text && this.items.push({
      kind: 'text', text, x: at.left, y: at.top, w: at.width, h: at.height, frame, clip, alpha,
      font: `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`, gap: style.letterSpacing, fill: style.color,
      under: style.textDecorationLine.includes('underline') || el.closest('a, button')?.matches?.('.quiet'),
    });
    if (rects.length === 1) { add(tidy(all), rects[0]); return; }
    // Several lines: the words that stand at the same height belong together.
    let line = null;
    for (const word of all.matchAll(/\S+\s*/g)) {
      range.setStart(node, word.index);
      range.setEnd(node, word.index + word[0].length);
      const at = range.getClientRects()[0];
      if (!at) continue;
      if (line && Math.abs(line.top - at.top) < 3) { line.text += word[0]; line.width = at.right - line.left; continue; }
      if (line) add(tidy(line.text), line);
      line = { text: word[0], left: at.left, top: at.top, width: at.width, height: at.height };
    }
    if (line) add(tidy(line.text), line);
  }

  /** What somebody has typed or chosen stands in no text node. */
  typed(el, style, at, add) {
    if (['checkbox', 'radio', 'range', 'color', 'file'].includes(el.type)) return;
    const words = el.localName === 'select' ? el.selectedOptions[0]?.text : el.type === 'password' ? '•'.repeat(el.value.length) : el.value || el.placeholder;
    if (!words) return;
    const size = px(style.fontSize);
    const height = el.localName === 'textarea' ? px(style.paddingTop) + px(style.borderTopWidth) : (at.height - size * 1.2) / 2;
    add({ kind: 'text', text: words, x: at.left + px(style.paddingLeft) + px(style.borderLeftWidth), y: at.top + height, h: size * 1.2,
      font: `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`, gap: style.letterSpacing, fill: el.value ? style.color : style.getPropertyValue('--muted') || style.color });
  }

  drawing(root, frame, clip, alpha) {
    // How strong the groups are in which the shapes stand.
    const strong = new Map([[root, alpha]]);
    const strength = n => { if (!strong.has(n)) strong.set(n, Number(getComputedStyle(n).opacity) * strength(n.parentNode)); return strong.get(n); };
    for (const el of root.querySelectorAll(SHAPES)) {
      const at = el.getBoundingClientRect();
      if (!this.near(at)) continue;
      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const m = el.getScreenCTM();
      if (!m) continue;
      const faint = Number(style.opacity) * strength(el.parentNode);
      const wide = px(style.strokeWidth);
      const item = {
        kind: 'shape', x: at.left - wide, y: at.top - wide, w: at.width + wide * 2, h: at.height + wide * 2, frame, clip, alpha: faint, m,
        fill: seen(style.fill) ? (style.fill.startsWith('url') ? style.color : style.fill) : null, thin: Number(style.fillOpacity),
        stroke: seen(style.stroke) && !style.stroke.startsWith('url') ? style.stroke : null, wide, light: Number(style.strokeOpacity),
        dash: style.strokeDasharray === 'none' ? [] : style.strokeDasharray.split(/[\s,]+/).map(px), cap: style.strokeLinecap, join: style.strokeLinejoin,
      };
      if (el.localName === 'text') {
        const start = el.getNumberOfChars() ? el.getStartPositionOfChar(0) : null;
        if (!start) continue;
        this.items.push({ ...item, kind: 'words', text: el.textContent, sx: start.x, sy: start.y,
          font: `${style.fontWeight} ${style.fontSize} ${style.fontFamily}` });
        continue;
      }
      item.path = outline(el);
      if (item.path && (item.fill || item.stroke)) this.items.push(item);
    }
  }

  /** Paints what lies in a rectangle of the window. The canvas already has the scale of the screen. */
  paint(ctx, x, y, w, h, host) {
    ctx.fillStyle = this.ground;
    ctx.fillRect(x, y, w, h);
    for (const f of this.frames) {
      f.dx = f.x - f.el.scrollLeft + (f.up?.dx ?? 0);
      f.dy = f.y - f.el.scrollTop + (f.up?.dy ?? 0);
    }
    for (const item of this.items) {
      const { dx, dy } = item.frame;
      // A field does not see itself.
      if (item.owner && item.owner === host) continue;
      if (item.x + dx > x + w || item.y + dy > y + h || item.x + dx + (item.w ?? w) < x || item.y + dy + item.h < y) continue;
      ctx.save();
      for (let c = item.clip; c; c = c.up) {
        ctx.beginPath();
        ctx.rect(c.x + c.frame.dx, c.y + c.frame.dy, c.w, c.h);
        ctx.clip();
      }
      ctx.translate(dx, dy);
      ctx.globalAlpha = item.alpha;
      PAINT[item.kind](ctx, item);
      ctx.restore();
    }
  }
}

function outline(el) {
  const n = name => el[name]?.baseVal?.value ?? 0;
  const path = new Path2D();
  switch (el.localName) {
    case 'path': return new Path2D(el.getAttribute('d') ?? '');
    case 'rect': { const r = n('rx'); if (r) path.roundRect(n('x'), n('y'), n('width'), n('height'), r); else path.rect(n('x'), n('y'), n('width'), n('height')); return path; }
    case 'circle': path.arc(n('cx'), n('cy'), n('r'), 0, 7); return path;
    case 'ellipse': path.ellipse(n('cx'), n('cy'), n('rx'), n('ry'), 0, 0, 7); return path;
    case 'line': path.moveTo(n('x1'), n('y1')); path.lineTo(n('x2'), n('y2')); return path;
    default: {
      [...el.points].forEach((p, i) => (i ? path.lineTo(p.x, p.y) : path.moveTo(p.x, p.y)));
      if (el.localName === 'polygon') path.closePath();
      return path;
    }
  }
}

const PAINT = {
  box(ctx, { x, y, w, h, fill, lines, radius, round }) {
    const r = Math.min(round ? w / 2 : radius, w / 2, h / 2);
    if (fill) { ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); }
    if (!lines) return;
    const [top, right, bottom, left] = lines;
    if (r || top.dashed) {
      if (!top.width) return;
      ctx.strokeStyle = top.color; ctx.lineWidth = top.width; ctx.setLineDash(top.dashed ? [3, 3] : []);
      ctx.beginPath(); ctx.roundRect(x + top.width / 2, y + top.width / 2, w - top.width, h - top.width, Math.max(0, r - top.width / 2)); ctx.stroke();
      return;
    }
    const line = (side, ...at) => { if (side.width && seen(side.color)) { ctx.fillStyle = side.color; ctx.fillRect(...at); } };
    line(top, x, y, w, top.width);
    line(bottom, x, y + h - bottom.width, w, bottom.width);
    line(left, x, y, left.width, h);
    line(right, x + w - right.width, y, right.width, h);
  },
  text(ctx, { x, y, h, w, text, font, gap, fill, under }) {
    ctx.font = font;
    if ('letterSpacing' in ctx) ctx.letterSpacing = gap === 'normal' ? '0px' : gap;
    ctx.fillStyle = fill;
    const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = ctx.measureText('가');
    const line = y + (h - up - down) / 2 + up;
    ctx.fillText(text, x, line);
    if (under) ctx.fillRect(x, line + 3, w, 1);
  },
  shape(ctx, { m, path, fill, thin, stroke, wide, light, dash, cap, join }) {
    const alpha = ctx.globalAlpha;
    ctx.transform(m.a, m.b, m.c, m.d, m.e, m.f);
    if (fill) { ctx.globalAlpha = alpha * thin; ctx.fillStyle = fill; ctx.fill(path); }
    if (stroke && wide) {
      ctx.globalAlpha = alpha * light; ctx.strokeStyle = stroke; ctx.lineWidth = wide; ctx.lineCap = cap; ctx.lineJoin = join;
      ctx.setLineDash(dash); ctx.stroke(path);
    }
  },
  words(ctx, { m, text, sx, sy, font, fill }) {
    ctx.transform(m.a, m.b, m.c, m.d, m.e, m.f);
    ctx.font = font; ctx.fillStyle = fill ?? '#888'; ctx.fillText(text, sx, sy);
  },
  picture(ctx, { x, y, w, h, picture, fit, may }) {
    if (!may) { ctx.fillStyle = '#808080'; ctx.fillRect(x, y, w, h); return; }
    const pw = picture.videoWidth || picture.naturalWidth || picture.width;
    const ph = picture.videoHeight || picture.naturalHeight || picture.height;
    if (!pw || !ph) return;
    if (fit !== 'cover' && fit !== 'contain') { ctx.drawImage(picture, x, y, w, h); return; }
    const by = Math[fit === 'cover' ? 'max' : 'min'](w / pw, h / ph);
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.drawImage(picture, x + (w - pw * by) / 2, y + (h - ph * by) / 2, pw * by, ph * by);
  },
  edge(ctx, { x, y, w, h, fill, to }) {
    const fade = ctx.createLinearGradient(0, y, 0, y + h);
    const [solid, none] = to === 'bottom' ? [1, 0] : [0, 1];
    fade.addColorStop(solid, fill);
    // The same colour without any strength. "transparent" is black in some browsers.
    ctx.fillStyle = fill;
    const at = hues(ctx.fillStyle);
    fade.addColorStop(none, `rgba(${at.slice(0, 3).map(v => Math.round(v * 255)).join(',')},0)`);
    ctx.fillStyle = fade; ctx.fillRect(x, y, w, h);
  },
};

/*
 * The glass itself. One pass for a layer of up to eight shapes.
 *
 * What CSS cannot do and this does: bend what lies behind at the rim, split its colours there, let neighbours flow into
 * each other, light the rim along its true direction, and let a touch spread through all shapes of the layer.
 */
const MOST = 8;
const CORNER = `#version 300 es
void main() { vec2 p = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.); gl_Position = vec4(p, 0., 1.); }`;
const GLASS = `#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform vec2 uSize;          // the layer, in CSS pixels
uniform float uRatio;        // pixels of the screen for one of CSS
uniform float uHigh;         // the layer, in pixels of the screen
uniform int uCount;
uniform vec4 uBox[${MOST}];  // middle, half of width and height
uniform vec4 uForm[${MOST}]; // radius, width of the rim, distance to the paper, how far it is there (0 to 1)
uniform vec4 uBody[${MOST}]; // colour
uniform vec4 uGlow[${MOST}]; // place, reach and strength of a touch
uniform vec4 uMore[${MOST}]; // blur, magnification, thickness (0 to 1), strength of the shadow
uniform vec4 uRim, uEdge, uShade, uBehind;
uniform float uMerge, uIor, uSplit, uVeil; // the last: how much the page is blurred already
uniform vec2 uLight;
uniform vec4 uFrom;          // what a drop comes out of: middle, half of width and height
uniform vec4 uNeck;          // its radius, how far the two reach out for each other, how wide the neck is
uniform vec4 uMouth;         // where the neck begins, and which way it goes
out vec4 color;

float box(vec2 p, vec4 b, float r) {
  vec2 q = abs(p - b.xy) - b.zw + r;
  return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r;
}
/* The distance to the edge, below 0 inside. Shapes that come close reach out for each other. */
float field(vec2 p) {
  float d = box(p, uBox[0], uForm[0].x);
  for (int i = 1; i < uCount; i++) {
    float e = box(p, uBox[i], uForm[i].x);
    float h = max(uMerge - abs(d - e), 0.) / max(uMerge, .001);
    d = min(d, e) - h * h * uMerge * .25;
  }
  return d;
}
/* The same with the neck to what the drop comes out of. That is only strong around one place, so the neck is a thread. */
float whole(vec2 p, float d, float from) {
  vec2 q = p - uMouth.xy, way = uMouth.zw;
  float far = (q.x * way.y - q.y * way.x) / uNeck.z;
  float k = uNeck.y * exp(-far * far) * smoothstep(-.3, .8, dot(p - uFrom.xy, way) / dot(abs(way), uFrom.zw));
  if (k < .01) return d;
  float h = max(k - abs(d - from), 0.) / k;
  return min(d, from) - h * h * k * .25;
}
float edgeAt(vec2 p) { return uNeck.z > 0. ? whole(p, field(p), box(p, uFrom, uNeck.x)) : field(p); }
vec3 behind(vec2 p, float blur) {
  float lod = max(log2(max(blur * uRatio, 1.)) - .8, 0.);
  vec3 sum = vec3(0.);
  for (int i = 0; i < 10; i++) {
    float a = float(i) * 2.399963, r = sqrt((float(i) + .5) / 10.) * blur * 1.7;
    sum += textureLod(uScene, clamp((p + vec2(cos(a), sin(a)) * r) / uSize, .001, .999), lod).rgb;
  }
  return sum / 10.;
}
float luma(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }

void main() {
  vec2 p = vec2(gl_FragCoord.x, uHigh - gl_FragCoord.y) / uRatio;
  float d = field(p);
  // The thing itself is drawn by the page. Only what stands out of it is drawn here: the neck and the drop.
  float apart = 1.;
  if (uNeck.z > 0.) {
    float from = box(p, uFrom, uNeck.x), one = whole(p, d, from);
    apart = smoothstep(.2, 2.6, from - one);
    d = one;
  }

  // Where shapes meet, each gives as much as it is near.
  vec4 form = vec4(0.), body = vec4(0.), more = vec4(0.);
  vec2 middle = vec2(0.);
  float sum = 0.;
  for (int i = 0; i < uCount; i++) {
    float w = exp(-clamp(box(p, uBox[i], uForm[i].x), -20., 60.) / 4.);
    form += uForm[i] * w; body += uBody[i] * w; more += uMore[i] * w; middle += uBox[i].xy * w; sum += w;
  }
  form /= sum; body /= sum; more /= sum; middle /= sum;
  float there = form.w, thick = more.z;

  float soft = mix(5., 17., thick);
  float below = field(p - vec2(0., mix(3., 13., thick)));
  float shade = uShade.a * more.w * there / (1. + exp(below / (soft * .5)));
  shade *= uNeck.z > 0. ? smoothstep(-2., 3., box(p, uFrom, uNeck.x)) : 1.;
  float inside = clamp(.5 - d * uRatio, 0., 1.) * apart;
  if (inside <= 0.) { color = vec4(uShade.rgb * shade, shade); return; }

  vec2 e = vec2(.75, 0.);
  vec2 g = vec2(edgeAt(p + e.xy) - edgeAt(p - e.xy), edgeAt(p + e.yx) - edgeAt(p - e.yx));
  // In the neck between two shapes the distance hardly changes. A line drawn by distance would fill it.
  float steep = clamp(length(g) / 1.5, 0., 1.);
  g /= max(length(g), .0001);

  // The upper side is flat in the middle and falls off in a rounded rim, which is where light changes its way.
  float t = clamp(-d / form.y, 0., 1.), u = 1. - t, u4 = u * u * u * u;
  float slope = min(u * u * u / pow(max(1. - u4, .004), .75), 5.);
  vec3 normal = normalize(vec3(g * slope, 1.));
  vec3 ray = refract(vec3(0., 0., -1.), normal, 1. / uIor);
  vec2 shift = ray.xy / max(-ray.z, .25) * (form.z + form.y * pow(max(1. - u4, 0.), .25)) * there;
  vec2 seen = middle + (p - middle) / more.y;

  float blur = max(more.x * mix(.12, 1., smoothstep(0., 1., t)), uVeil);
  vec3 c = behind(seen + shift, blur);
  if (t < 1. && uSplit > 0.) {
    c.r = behind(seen + shift * (1. - uSplit), blur).r;
    c.b = behind(seen + shift * (1. + uSplit), blur).b;
  }
  c = clamp(mix(vec3(luma(c)), c, 1.45), 0., 1.);
  c = mix(c, uBehind.rgb, uBehind.a);
  // White glass is thin at the rim, so that the bending shows. Coloured glass is coloured up to its edge.
  c = mix(c, body.rgb, body.a * mix(mix(.22, .86, smoothstep(.78, .88, body.a)), 1., smoothstep(0., .8, t)));

  // Light runs along the rim: strong where it faces the light, weaker where it leaves on the other side.
  float facing = dot(g, uLight);
  float line = exp(-pow((d + 1.3) / .8, 2.));
  float shine = line * (pow(max(facing, 0.), 1.5) + .55 * pow(max(-facing, 0.), 2.5) + .1);
  float sheen = u * u * u * (.34 * max(facing, 0.) + .14 * max(-facing, 0.));
  c *= 1. - .16 * u * u * (1. - abs(facing)) * min(uEdge.a * 4., 1.);
  c = mix(c, uRim.rgb, clamp((shine + sheen) * uRim.a, 0., 1.));
  float edge = smoothstep(1.1, .2, abs(d + .35));
  c = mix(c, uEdge.rgb, edge * steep * steep * uEdge.a * (1. - .5 * max(facing, 0.)));

  // A touch: light in dark glass, ink in white glass.
  float touch = 0.;
  for (int i = 0; i < uCount; i++) { vec2 q = p - uGlow[i].xy; touch += uGlow[i].w * exp(-dot(q, q) / (2. * uGlow[i].z * uGlow[i].z + 1.)); }
  bool pale = luma(c) > .55;
  c = mix(c, pale ? uShade.rgb : vec3(1.), clamp(touch, 0., 1.) * (pale ? .24 : .34));

  float all = inside * smoothstep(0., .45, there);
  color = vec4(c * all + uShade.rgb * shade * (1. - all), all + shade * (1. - all));
}`;

const NAMES = ['uScene', 'uSize', 'uRatio', 'uHigh', 'uCount', 'uBox', 'uForm', 'uBody', 'uGlow', 'uMore', 'uRim', 'uEdge', 'uShade', 'uBehind', 'uMerge', 'uIor', 'uSplit', 'uVeil', 'uLight', 'uFrom', 'uNeck', 'uMouth'];

/** One context for the whole page. Every layer keeps a copy of its picture, so the context can go when all is still. */
class Renderer {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.canvas.height = 1;
    const gl = this.canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'low-power' });
    if (!gl) throw new Error('no WebGL 2');
    this.gl = gl;
    const part = (kind, source) => { const s = gl.createShader(kind); gl.shaderSource(s, source); gl.compileShader(s); return s; };
    const program = gl.createProgram();
    const parts = [part(gl.VERTEX_SHADER, CORNER), part(gl.FRAGMENT_SHADER, GLASS)];
    for (const s of parts) gl.attachShader(program, s);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(parts.map(s => gl.getShaderInfoLog(s)).join('\n') || 'the shader does not link');
    gl.useProgram(program);
    this.at = Object.fromEntries(NAMES.map(n => [n, gl.getUniformLocation(program, n)]));
    gl.bindVertexArray(gl.createVertexArray());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  }

  get lost() { return this.gl.isContextLost(); }

  upload(texture, picture) {
    const { gl } = this;
    const made = texture ?? gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, made);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, picture);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return made;
  }

  draw(texture, w, h, ratio, values) {
    const { gl, at, canvas } = this;
    const wide = Math.round(w * ratio);
    const high = Math.round(h * ratio);
    if (canvas.width < wide || canvas.height < high) { canvas.width = Math.max(canvas.width, wide); canvas.height = Math.max(canvas.height, high); }
    gl.viewport(0, 0, wide, high);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.uniform1i(at.uScene, 0);
    gl.uniform2f(at.uSize, w, h);
    gl.uniform1f(at.uRatio, ratio);
    gl.uniform1f(at.uHigh, high);
    gl.uniform1i(at.uCount, values.count);
    for (const n of ['uBox', 'uForm', 'uBody', 'uGlow', 'uMore', 'uRim', 'uEdge', 'uShade', 'uBehind', 'uFrom', 'uNeck', 'uMouth']) gl.uniform4fv(at[n], values[n]);
    for (const n of ['uMerge', 'uIor', 'uSplit', 'uVeil']) gl.uniform1f(at[n], values[n]);
    gl.uniform2fv(at.uLight, values.uLight);
    gl.disable(gl.BLEND);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return { wide, high, top: canvas.height - high };
  }

  end() { this.gl.getExtension('WEBGL_lose_context')?.loseContext(); }
}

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
    /** While it is on the way from or to another place: its four edges and its radius. A drop that flies has its middle, half of its width and height, and its radius. */
    this.path = null;
    this.flies = false;
    /** The smaller drop that follows one that flies. */
    this.tail = null;
    /** What it comes out of as a drop: { box, radius, mouth, way, wide }. `neck` is how far the two reach out for each other. */
    this.from = null;
    this.neck = new Spring(0, 150, 1);
    this.level = null;
    this.busy = .5;
  }

  /** It is where it belongs. */
  settle() {
    this.path = this.from = this.tail = this.was = null;
    this.flies = false;
    this.neck.value = this.neck.target = this.neck.speed = 0;
    if (this.inner) this.inner.style.clipPath = '';
  }

  springs() { return [this.touch, this.reach, this.swell, this.there, this.neck, ...(this.path ?? []), ...(this.tail ?? [])]; }

  /** Everything on the way has come to its end. */
  get arrived() { return this.path[this.flies ? 2 : 1].target !== (this.flies ? 0 : this.path[0].target) && this.path.every(s => s.value === s.target && !s.speed); }

  /** Where it is: as the browser says, or on the way from somewhere else. */
  place() {
    const at = this.el.getBoundingClientRect();
    const style = getComputedStyle(this.el);
    let box = [at.left + at.width / 2, at.top + at.height / 2, at.width / 2, at.height / 2, px(style.borderTopLeftRadius)];
    // Where the page moves the element meanwhile, its glass goes along and does not run after it.
    if (this.path && !this.leaving && this.was) {
      const by = [box[0] - this.was[0], box[1] - this.was[1]];
      this.path.slice(0, this.flies ? 2 : 4).forEach((s, i) => { s.value += by[this.flies ? i : i >> 1]; });
      this.tail?.forEach((s, i) => { s.value += by[i]; });
    }
    this.was = [box[0], box[1]];
    if (this.path) {
      const goal = this.leaving ?? (this.flies ? box : [at.left, at.right, at.top, at.bottom, box[4]]);
      this.path.forEach((s, i) => { s.target = goal[i]; });
      const [a, b, c, d, radius] = this.path.map(s => s.value);
      box = this.flies ? [a, b, Math.max(1, c), Math.max(1, d), radius] : [(a + b) / 2, (c + d) / 2, Math.max(1, (b - a) / 2), Math.max(1, (d - c) / 2), radius];
      const [left, right, top, bottom] = [box[0] - box[2], box[0] + box[2], box[1] - box[3], box[1] + box[3]];
      this.tail?.forEach((s, i) => { s.target = box[i]; });
      // What stands on the glass is only seen as far as the glass has come.
      if (this.inner) this.inner.style.clipPath = `inset(${[top - at.top, at.right - right, at.bottom - bottom, left - at.left].map(v => `${v.toFixed(1)}px`).join(' ')} round ${Math.max(0, Math.min(radius, box[2], box[3])).toFixed(1)}px)`;
    }
    const more = this.swell.value * Math.min(5, Math.min(box[2], box[3]) * .14) + (this.wakes ? this.there.value * 1.5 : 0);
    box[2] = Math.max(1, box[2] + more);
    box[3] = Math.max(1, box[3] + more);
    box[4] = Math.min(box[4] + more, box[2], box[3]);
    return { box, style, at };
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

  gone(scenes) { for (const s of scenes) s.needs.delete(this.host); this.canvas.remove(); this.host.classList.remove('lit'); for (const p of this.panes) p.el.classList.remove('lit'); }
}

const glass = (() => {
  const layers = new Map();
  const panes = new WeakMap();
  const scenes = new Map();
  const values = { ...Object.fromEntries(['uBox', 'uForm', 'uBody', 'uGlow', 'uMore'].map(n => [n, new Float32Array(MOST * 4)])) };
  const sheet = size => Object.assign(document.createElement('canvas'), size).getContext('2d', { willReadFrequently: true });
  const pad = sheet({});
  const probe = sheet({ width: 16, height: 8 });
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
  let rereads = 0;
  let warming = 0;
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
    for (const [host, layer] of layers) if (!hosts.has(host) || !host.isConnected) { layer.gone(scenes.values()); layers.delete(host); }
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
      if (p.path && !p.leaving && p.arrived) p.settle();
    }
    const visible = layer.panes.filter(p => p.there.value > .001 && p.el.getClientRects().length);
    if (!visible.length) { if (layer.last) { layer.canvas.style.display = 'none'; layer.last = ''; } return moves; }
    const parts = visible.map(p => ({ p, ...p.place() }));
    const large = parts.some(({ p }) => p.el.dataset.glassSize === 'lg');
    const room = large ? 72 : 26;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    const reach = (left, top, right, bottom) => { x0 = Math.min(x0, left); y0 = Math.min(y0, top); x1 = Math.max(x1, right); y1 = Math.max(y1, bottom); };
    // What is on the way has the room for all of it from the start. Otherwise the picture of the page would be new in every frame.
    for (const { p, at, box: [x, y, w, h] } of parts) if (p.path && at.width) reach(at.left, at.top, at.right, at.bottom); else reach(x - w, y - h, x + w, y + h);
    const drop = visible.find(p => p.from)?.from;
    if (drop) { const [x, y, w, h] = drop.box; reach(x - w, y - h, x + w, y + h); }
    // Its tail is one more shape, which flows together with it. The nearer it comes, the smaller it is: none is left when both are there.
    for (const { p, style, box } of [...parts]) {
      if (!p.tail || parts.length >= MOST) continue;
      const r = Math.min(box[2], box[3], 40) * .72, behind = Math.min(1, Math.hypot(p.tail[0].value - box[0], p.tail[1].value - box[1]) / r);
      if (behind > .02) parts.push({ p, style, box: [p.tail[0].value, p.tail[1].value, ...Array(3).fill(Math.max(1, r * behind))], tail: behind });
    }
    if (!(x1 > x0 && y1 > y0) || y1 < -80 || y0 > innerHeight + 80) return moves;
    // On whole pixels, or the copy is blurred.
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const snap = v => Math.round(v * ratio) / ratio;
    x0 = snap(x0 - room); y0 = snap(y0 - room);
    // Not past the window: what hangs over the end of the page would make the page longer.
    const w = snap(Math.min(x1 + room, Math.max(x1, innerWidth)) - x0), h = snap(Math.min(y1 + room, Math.max(y1, innerHeight)) - y0);

    const root = getComputedStyle(layer.host);
    const world = scene(layer.host);
    const wait = world.read(layer.host, [Math.max(0, x0), Math.max(0, y0), Math.min(innerWidth, x0 + w), Math.min(innerHeight, y0 + h)], now);
    if (wait) { clearTimeout(rereads); rereads = setTimeout(() => wake(), wait + 4); }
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
    all.uMerge = parts.length > 1 ? token(root, '--glass-merge', 12) + Math.max(...parts.map(({ p, tail }) => (tail ? tail * 2 : p.swell.value))) * 14 : 0;
    all.uIor = dense.matches ? 1.02 : token(root, '--glass-ior', 1.5);
    all.uSplit = dense.matches ? 0 : token(root, '--glass-dispersion', .05);
    all.uFrom = drop ? [drop.box[0] - x0, drop.box[1] - y0, drop.box[2], drop.box[3]] : NONE;
    all.uNeck = drop ? [drop.radius, Math.max(0, visible.find(p => p.from).neck.value), drop.wide, 0] : NONE;
    all.uMouth = drop ? [drop.mouth[0] - x0, drop.mouth[1] - y0, ...drop.way] : NONE;
    const turn = (token(root, '--glass-light', -115) + light.value) * Math.PI / 180;
    all.uLight = [Math.cos(turn), Math.sin(turn)];

    const key = [base, ...['uBox', 'uForm', 'uBody', 'uGlow', 'uMore'].map(n => all[n].subarray(0, parts.length * 4).join()), all.uRim, all.uEdge, all.uShade, all.uBehind, all.uVeil, all.uLight, all.uFrom, all.uNeck, all.uMouth].join('|');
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
    Object.assign(layer.canvas.style, { display: 'block', width: `${w}px`, height: `${h}px`,
      left: `${x0 - at.left - layer.host.clientLeft + layer.host.scrollLeft}px`, top: `${y0 - at.top - layer.host.clientTop + layer.host.scrollTop}px` });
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
    for (const { p, box: [x, y, w, h], tail } of parts) {
      if (tail) continue;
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
  /** Somebody has come back to the page. What draws is made ready now, and not in the first frame of what opens next. */
  function warm() {
    if (!on || renderer || warming) return;
    warming = setTimeout(() => {
      warming = 0;
      try { if (on) renderer ??= new Renderer(); } catch { /* The next frame says so. */ }
      wake();
    }, 0);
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
    [globalThis, 'resize', () => changed()],
    [globalThis, 'scroll', () => wake(), { capture: true, passive: true }],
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
    [document, 'keydown', () => warm(), { passive: true }],
    [document, 'pointermove', e => {
      warm();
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
    ...['pointerup', 'pointercancel', 'dragend'].map(name => [globalThis, name, () => {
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
    // What changes in a pane is no part of what others show, and neither is the way of a lens.
    for (const m of real) {
      if (m.attributeName === 'style' && m.target.dataset?.glass === 'lens') continue;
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
    for (const layer of layers.values()) layer.gone(scenes.values());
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
  const around = (from, radius) => ({ box: middle(from, 0).slice(0, 4), radius: Math.min(radius, from.height / 2) });
  const source = (from, radius, drop) => {
    const [left, right] = bead(from, drop);
    return { ...around(from, radius), mouth: [(left + right) / 2, from.top + from.height / 2], way: [0, drop.above ? -1 : 1], wide: Math.max(26, (right - left) * .9) };
  };
  const NECK = 46;
  /** The drop in what one comes out of that flies: its middle, half of its width and height, its radius. */
  function pearl(from, { x = from.left + from.width / 2, y = from.top + from.height / 2 }, small = 1) {
    const r = Math.min(from.height / 2, from.width / 2, 17);
    const within = (v, low, high) => Math.max(low + r, Math.min(v, high - r));
    return [within(x, from.left, from.right), within(y, from.top, from.bottom), r * small, r * small, r * small];
  }
  /** `to` is the middle of the place that it flies to. */
  const spring = (from, radius, drop, to) => {
    const [x, y, r] = pearl(from, drop);
    const far = Math.hypot(to[0] - x, to[1] - y);
    return { ...around(from, radius), mouth: [x, y], way: far > 1 ? [(to[0] - x) / far, (to[1] - y) / far] : [0, 1], wide: Math.max(26, r * 1.8) };
  };
  const THREAD = 78;
  const middle = (at, radius) => [at.left + at.width / 2, at.top + at.height / 2, at.width / 2, at.height / 2, radius];

  return {
    start: begin,
    stop,
    wake,
    /** After a change that the page cannot see by itself, such as a drawing in a canvas. */
    refresh: () => changed(),
    get running() { return on; },
    /**
     * Lets a pane grow out of a place: a window out of its button. With `drop` it comes like water: a drop swells out
     * where somebody has pressed, hangs on a neck, lets go and spreads. `drop` is { x, above } for what opens beside it.
     * What opens somewhere else is a drop that flies there first, with { x, y }, and begins to spread after `pause` seconds.
     * Without `from` it spreads in its own middle.
     */
    grow(el, from, { radius = from ? from.height / 2 : 0, drop, pause = .1 } = {}) {
      const p = pane(el);
      p.settle();
      p.leaving = null;
      if (calm.matches || !on) return;
      p.inner = el.querySelector(':scope > .inner, :scope > .dialog');
      sought = true;
      if (drop && drop.above === undefined) {
        const at = el.getBoundingClientRect();
        const to = middle(at, 0);
        const start = from ? pearl(from, drop) : [to[0], to[1], 8, 8, 8];
        p.flies = true;
        p.path = start.map(v => new Spring(v));
        for (const i of [0, 1]) p.path[i].tune(215, .88, .03);
        p.path[2].tune(215, swing(at.width / 2), from ? pause : 0); p.path[3].tune(215, swing(at.height / 2), from ? pause : 0);
        // It is round as long as it is small.
        p.path[4].tune(190, 1, from ? pause + .1 : .06).value = 400;
        p.there.value = p.there.target = 1;
        if (from) {
          p.from = spring(from, radius, drop, to);
          p.neck.value = THREAD; p.neck.tune(150, 1, .12).target = 0;
          p.tail = start.slice(0, 2).map(v => new Spring(v).tune(250, 1, .055));
        }
      } else if (drop) {
        const at = el.getBoundingClientRect();
        const [wide, high] = [swing(at.width / 2), swing(at.height)];
        const near = [480, .62, .1], far = [250, high];
        p.from = source(from, radius, drop);
        p.path = bead(from, drop).map(v => new Spring(v));
        p.path[0].tune(280, wide, .025); p.path[1].tune(280, wide, .025);
        p.path[2].tune(...(drop.above ? far : near)); p.path[3].tune(...(drop.above ? near : far));
        // It is round as long as it is small.
        p.path[4].tune(210, 1, .08).value = 90;
        p.neck.value = NECK; p.neck.tune(130, 1, .12).target = 0;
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
    shrink(el, to, { radius = to ? to.height / 2 : 0, drop } = {}) {
      const p = pane(el);
      if (calm.matches || !on || !p.el.isConnected) return Promise.resolve();
      p.inner = el.querySelector(':scope > .inner, :scope > .dialog');
      const flies = drop && drop.above === undefined;
      const at = el.getBoundingClientRect();
      if (!p.path || p.flies !== flies) p.path = (flies ? middle : edges)(at, px(getComputedStyle(el).borderTopLeftRadius)).map(v => new Spring(v, 300, .78));
      p.flies = flies;
      if (flies) {
        const own = middle(at, 0);
        p.leaving = to ? pearl(to, drop, .6) : [own[0], own[1], 5, 5, 5];
        for (const i of [0, 1]) p.path[i].tune(340, 1, .06);
        for (const i of [2, 3]) p.path[i].tune(520, 1);
        p.path[4].value = Math.max(p.path[4].value, 90);
        p.path[4].tune(260, 1, .1);
        if (to) {
          p.from = spring(to, radius, drop, own);
          p.neck.tune(260, 1, .1).target = THREAD;
          p.tail = [p.path[0], p.path[1]].map(s => new Spring(s.value, 620, 1));
          // It is there, and sinks in.
          setTimeout(() => { if (p.leaving) { p.leaving = pearl(to, drop, .1); p.neck.tune(620, 1).target = 0; } }, 290);
        } else p.there.tune(420, 1, .1).target = 0;
      } else if (drop) {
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
      return new Promise(done => { setTimeout(done, flies && to ? 440 : drop ? 290 : 170); });
    },
    /** What a drop leaves or falls into trembles. Above 0 it becomes larger first. */
    ripple(el, by) {
      if (calm.matches || !on) return;
      const own = el.matches('[data-glass]') ? [el] : [...el.querySelectorAll('[data-glass]')];
      for (const one of own) pane(one).swell.speed += by;
      // A button of paper does it by a style.
      if (!own.length && el.matches('button, .button')) el.animate(by < 0 ? { scale: [1, .95, 1.02, 1] } : { scale: [1, 1.07, .985, 1] }, { duration: 340, easing: 'ease-out' });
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

// The mark of what is open in a row of tabs. At rest it is flat. When a tab is pressed the mark becomes a drop of glass over
// the words, runs to that tab, and lies down flat again. One listener does it for every row of the page, also for a row
// that is drawn anew by the press.

const glide = (() => {
  const ROWS = '.tabs:not(.floats), .inside, .top nav, nav.side';
  const TABS = 'a[href], [role=tab]';
  const OPEN = '[aria-current]:not([aria-current=false]), [aria-selected=true]';
  /** How far the glass stands out over the flat mark. */
  const OVER = [3, 5];
  /** The one that is on its way. */
  let now = null;

  const words = row => [...row.querySelectorAll(TABS)].map(tab => tab.textContent).join('|');
  const edges = ({ left, right, top, bottom }, over = 0) => [left - OVER[0] * over, right + OVER[0] * over, top - OVER[1] * over, bottom + OVER[1] * over];

  class Glide {
    constructor(row, tab) {
      this.row = row;
      this.words = words(row);
      this.place = row.getBoundingClientRect();
      this.tab = tab;
      this.host = row.closest('[data-glass]') ?? document.body;
      const from = (row.querySelector(OPEN) ?? tab).getBoundingClientRect();
      this.springs = edges(from).map(v => new Spring(v));
      this.last = tab.getBoundingClientRect();
      this.lens = document.createElement('i');
      this.lens.className = 'glide';
      this.lens.setAttribute('aria-hidden', 'true');
      this.lens.dataset.glass = 'lens';
      this.lens.dataset.held = '';
      this.lens.style.borderRadius = getComputedStyle(tab).borderTopLeftRadius;
      this.host.append(this.lens);
      const zero = this.lens.getBoundingClientRect();
      this.zero = [zero.left, zero.top];
      // A row that is filled anew takes the glass out with the old tabs.
      this.watch = new MutationObserver(() => { if (!this.lens.isConnected && this.host.isConnected) this.host.append(this.lens); });
      this.watch.observe(this.host, { childList: true });
      row.dataset.glides = '';
      this.down = true;
      this.free = Infinity;
      this.before = performance.now();
      this.draw();
      this.step = this.step.bind(this);
      requestAnimationFrame(this.step);
    }

    /** The row, or the one that has taken its place. */
    stand() {
      if (this.row.isConnected) return this.row;
      const next = [...document.querySelectorAll(ROWS)].find(row => row.getClientRects().length && words(row) === this.words && Math.abs(row.getBoundingClientRect().top - this.place.top) < 80);
      if (next) { this.row = next; if (!this.done) next.dataset.glides = ''; }
      return next;
    }

    /** Where it has to go: to the tab that is pressed, and later to what is open. */
    goal(t) {
      const row = this.stand();
      if (!row) return this.last;
      const open = row.querySelector(OPEN);
      const to = (this.down || t < this.free + 260) && this.tab.isConnected ? this.tab : open;
      if (to?.getClientRects().length) this.last = to.getBoundingClientRect();
      return this.last;
    }

    step(t) {
      if (now !== this && !this.done) { this.end(); return; }
      const dt = Math.min(.034, Math.max(.001, (t - this.before) / 1000));
      this.before = t;
      const to = edges(this.goal(t), this.done ? 0 : 1);
      // The edge that goes first is the faster one, so that the drop becomes long on its way.
      const right = to[0] + to[1] > this.springs[0].value + this.springs[1].value;
      [right ? 190 : 420, right ? 420 : 190, 420, 420].forEach((stiff, i) => { this.springs[i].tune(stiff, .82).target = to[i]; });
      for (const s of this.springs) s.step(dt);
      this.draw();
      const there = this.springs.every(s => Math.abs(s.value - s.target) < .6 && Math.abs(s.speed) < 12);
      if (!this.done && !this.down && there && t > this.free + 120) this.lie(t);
      if (this.done && t > this.done + 340) { this.end(); return; }
      requestAnimationFrame(this.step);
    }

    draw() {
      const [left, right, top, bottom] = this.springs.map(s => s.value);
      Object.assign(this.lens.style, { left: `${left - this.zero[0]}px`, top: `${top - this.zero[1]}px`, width: `${Math.max(1, right - left)}px`, height: `${Math.max(1, bottom - top)}px` });
    }

    /** It is flat again: the row shows its own mark. */
    lie(t) {
      this.done = t;
      delete this.lens.dataset.held;
      delete this.row.dataset.glides;
    }

    end() {
      this.watch.disconnect();
      this.lens.remove();
      delete this.row.dataset.glides;
      if (now === this) now = null;
    }

    go() { this.down = false; this.free = performance.now(); }
  }

  const tabOf = e => {
    const tab = e.target instanceof Element && e.target.closest(TABS);
    const row = tab && tab.closest(ROWS);
    return row && !tab.matches(':disabled, [aria-disabled=true]') && tab.getClientRects().length ? { tab, row } : null;
  };

  function start() {
    document.addEventListener('pointerdown', e => {
      const at = !e.button && !calm.matches && tabOf(e);
      if (!at) return;
      now?.end();
      now = new Glide(at.row, at.tab);
    }, true);
    document.addEventListener('pointerup', e => {
      if (!now?.down) return;
      now.go();
      // Let go beside it, nothing has been chosen.
      if (!now.tab.contains(document.elementFromPoint(e.clientX, e.clientY))) now.free = -Infinity;
    }, true);
    document.addEventListener('pointercancel', () => { if (now?.down) { now.go(); now.free = -Infinity; } }, true);
    // A key presses without a pointer.
    document.addEventListener('click', e => {
      const at = !e.detail && !now && !calm.matches && tabOf(e);
      if (at) { now = new Glide(at.row, at.tab); now.go(); }
    }, true);
  }
  return { start };
})();

// What stands where something is still on its way

const blank = (width, height) => h('i.blank', { style: { width: typeof width === 'number' ? `${width}px` : width, ...(height && { height: `${height}px` }) } });
/** A chart that nobody knows yet: the shape of a hill, without a number. */
const hill = () => svg('svg', { class: 'blank hill', viewBox: '0 0 100 40', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, svg('path', { d: 'M0 31C9 27 13 29 21 22S36 9 45 14S60 30 70 21S88 5 100 8V40H0Z' }));
const SHAPES_OF = {
  lines: () => ['94%', '100%', '62%'].map(w => blank(w)),
  rows: () => [38, 27, 44, 31].map(w => h('div.blank-row', blank(`${w}%`), blank('12%'), blank('8%'))),
  chart: () => [hill(), h('div.blank-row', blank(54, 9), blank(70, 9))],
  page: () => [h('div.blank-row', blank(210, 26), blank(96, 30)),
    h('div.blank-cards', ['chart', 'chart'].map(kind => h('div.card', blank(120, 14), SHAPES_OF[kind]()))), h('div.card', SHAPES_OF.rows())],
};

/** The place of something that is on its way: blanks of paper in its shape, which blur and come into focus in turn. */
const Skeleton = (kind = 'rows', { words = '불러오는 중…' } = {}) => h(`div.skeleton.${kind}`, h('span.sr', words), SHAPES_OF[kind]());

/** For a short wait without a shape: the reason, which blurs and comes into focus in turn. */
const Loading = (words = '불러오는 중…') => h('p.loading', { role: 'status' }, h('span', words));

/*
 * Charts are print on paper, never glass. The shapes, distances and words follow the web client of indexing dog.
 * Only the box beside the pointer floats, so that one is glass.
 */
const hue = i => (i < 8 ? `var(--s${i + 1})` : 'var(--s-rest)');
const round = v => Math.round(v * 10) / 10;
const most = list => list.reduce((m, v) => (v > m ? v : m), 0);
const ruler = document.createElement('canvas').getContext('2d');
const textWidth = text => { ruler.font = '11px Pretendard, -apple-system, sans-serif'; return ruler.measureText(text).width; };

function hinted(node, title, rows) {
  node.addEventListener('pointermove', e => Tooltip(e.clientX, e.clientY, title, rows));
  node.addEventListener('pointerleave', () => Tooltip.hide());
  node.addEventListener('focus', () => { if (!node.matches(':focus-visible')) return; const at = node.getBoundingClientRect(); Tooltip(at.right, at.top + at.height / 2, title, rows); });
  node.addEventListener('blur', () => Tooltip.hide());
  return node;
}
const Legend = (series, kind = 'line') => (series.length < 2 ? null : h(`div.legend.${kind}`, series.map(s => h(`span${s.faint ? '.faint' : ''}`, h('i', { style: { background: s.color } }), s.name))));

/** A bar that stands on the line below: only its upper corners are round. */
const stem = (x, top, wide, foot) => { const r = Math.min(4, wide / 2, foot - top); return `M${round(x)} ${round(foot)}V${round(top + r)}q0 ${-r} ${r} ${-r}h${round(wide - 2 * r)}q${r} 0 ${r} ${r}V${round(foot)}z`; };

function marksOf(high, count) {
  const raw = (high || 1) / count;
  const ten = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map(v => v * ten).find(v => v >= raw);
  return Array.from({ length: Math.ceil((high || 1) / step) + 1 }, (_, i) => i * step);
}

/**
 * Values along an axis. `series` are { name, color, data, faint }, `shape` is lines or bars. With `open` the last value still
 * grows: its piece of the line is dotted, its bar is hatched.
 */
function Chart({ labels, series, shape = 'lines', open = false, height, format = num }) {
  series = series.map((s, i) => ({ color: hue(i), ...s }));
  const box = h('div.plot', { style: height ? { height: `${height}px` } : {} });
  const chart = h('div.chart', box, Legend(series, shape === 'bars' ? 'box' : 'line'));
  const n = labels.length;
  let here = -1;
  const draw = () => {
    const { width, height: tall } = box.getBoundingClientRect();
    if (width < 60 || tall < 60) return;
    const bars = shape === 'bars';
    const marks = marksOf(most(series.flatMap(s => s.data)), Math.max(2, Math.floor(tall / 60)));
    const [top, bottom] = [bars ? 18 : 12, 26];
    const y = v => top + (tall - top - bottom) * (1 - v / marks.at(-1));
    const last = s => s.data.findLast(v => v !== null) ?? 0;
    const solid = series.filter(s => !s.faint);
    let ends = !bars && solid.length > 1 && solid.length < 5 && width >= 400 ? solid.map(s => ({ name: s.name, at: y(last(s)) })).sort((a, b) => a.at - b.at) : [];
    if (!ends.every((e, i) => !i || e.at - ends[i - 1].at >= 16)) ends = [];
    chart.classList.toggle('named', ends.length > 0);
    const left = most(marks.map(m => textWidth(format(m)))) + 14;
    const right = ends.length ? most(ends.map(e => textWidth(e.name))) * 1.1 + 14 : 18;
    const room = width - left - right;
    const band = room / (bars ? n : Math.max(1, n - 1));
    const x = i => (bars ? left + band * (i + .5) : left + band * i);
    const every = Math.max(1, Math.ceil((most(labels.map(textWidth)) + 16) / band));
    const over = svg('g');
    const place = Math.min(26, band * .8 / series.length);
    // Numbers stand on the bars only where none of them reaches the bar beside it.
    const capped = bars && n * series.length <= 14 && most(series.flatMap(s => s.data.map(v => textWidth(format(v ?? 0))))) <= (series.length > 1 ? place + 2 : band);
    const through = points => points.map(([a, b], i) => `${i ? 'L' : 'M'}${round(a)} ${round(b)}`).join('');
    const drawn = bars ? series.flatMap((s, k) => s.data.map((v, i) => {
      if (!v) return null;
      const at = x(i) + (k - (series.length - 1) / 2) * place - (place - 2) / 2;
      const grows = open && i === n - 1;
      return [svg('path', { d: stem(at, y(v), Math.max(1, place - 2), y(0)), fill: s.color, class: `bar${s.faint ? ' faint' : ''}`, mask: grows ? 'url(#growing)' : null }),
        capped && svg('text', { x: round(at + (place - 2) / 2), y: round(y(v)) - 5, 'text-anchor': 'middle', class: 'cap' }, format(v))];
    })) : series.flatMap(s => {
      const points = s.data.map((v, i) => [x(i), y(v)]);
      const cut = open && !s.faint ? n - 1 : n;
      return [solid.length === 1 && !s.faint && svg('path', { d: `${through(points)}L${round(points.at(-1)[0])} ${round(y(0))}L${round(points[0][0])} ${round(y(0))}z`, fill: s.color, opacity: .09 }),
        svg('path', { d: through(points.slice(0, cut)), class: `line${s.faint ? ' faint' : ''}`, stroke: s.color }),
        cut < n && svg('path', { d: through(points.slice(cut - 1)), class: 'line open', stroke: s.color })];
    });
    const node = svg('svg', { width, height: tall, role: 'slider', tabindex: 0, 'aria-roledescription': '차트', 'aria-valuemin': 1, 'aria-valuemax': n, 'aria-valuenow': n,
      'aria-label': `${series.map(s => s.name).join(', ')}. ${labels[0]}부터 ${labels.at(-1)}까지. 좌우 화살표로 값을 읽습니다.` },
    open && bars && svg('defs', {}, svg('pattern', { id: 'growing-lines', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' },
      svg('rect', { width: 6, height: 6, fill: '#fff', 'fill-opacity': .25 }), svg('rect', { width: 2.5, height: 6, fill: '#fff' })),
    svg('mask', { id: 'growing', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width, height: tall }, svg('rect', { width: '100%', height: '100%', fill: 'url(#growing-lines)' }))),
    marks.flatMap(m => [svg('line', { x1: left, x2: width - right, y1: round(y(m)), y2: round(y(m)), class: m ? 'grid' : 'base' }), svg('text', { x: left - 8, y: round(y(m)) + 4, 'text-anchor': 'end' }, format(m))]),
    labels.map((l, i) => i % every === 0 && svg('text', { x: round(x(i)), y: tall - 6, 'text-anchor': 'middle' }, l)),
    bars && over, drawn, !bars && over, ends.map(e => svg('text', { x: width - right + 8, y: round(e.at) + 4, class: 'name' }, e.name)));
    const title = i => `${labels[i]}${open && i === n - 1 ? ' (진행 중)' : ''}`;
    const rows = i => series.map(s => ({ name: s.name, color: s.color, faint: s.faint, value: format(s.data[i]) }));
    const mark = i => {
      here = i;
      if (i < 0) { over.replaceChildren(); return; }
      if (bars) over.replaceChildren(svg('rect', { x: round(x(i) - band / 2), y: top, width: round(band), height: round(tall - bottom - top), class: 'here' }));
      else over.replaceChildren(svg('line', { x1: round(x(i)), x2: round(x(i)), y1: top, y2: tall - bottom, class: 'cross' }), ...series.map(s => svg('circle', { cx: round(x(i)), cy: round(y(s.data[i])), r: 4.5, fill: s.color, class: 'dot' })));
      node.setAttribute('aria-valuenow', i + 1);
      node.setAttribute('aria-valuetext', `${title(i)}: ${rows(i).map(r => `${r.name} ${r.value}`).join(', ')}`);
    };
    const away = () => { Tooltip.hide(); mark(-1); };
    node.addEventListener('pointermove', e => {
      const at = (e.clientX - node.getBoundingClientRect().left - left) / band;
      const i = Math.max(0, Math.min(n - 1, bars ? Math.floor(at) : Math.round(at)));
      if (i !== here) mark(i);
      Tooltip(e.clientX, e.clientY, title(i), rows(i));
    });
    node.addEventListener('pointerleave', away);
    node.addEventListener('blur', away);
    node.addEventListener('keydown', e => {
      const i = { ArrowLeft: here < 0 ? n - 1 : Math.max(0, here - 1), ArrowRight: here < 0 ? n - 1 : Math.min(n - 1, here + 1), Home: 0, End: n - 1 }[e.key];
      if (e.key === 'Escape') away();
      if (i === undefined) return;
      e.preventDefault();
      mark(i);
      const spot = node.getBoundingClientRect();
      Tooltip(spot.left + x(i), spot.top + tall / 2, title(i), rows(i));
    });
    box.replaceChildren(node);
  };
  resized(box, draw);
  document.fonts?.ready.then(draw);
  return chart;
}

/** Numbers that stand for themselves: { name, value, note: [] }. */
const breadth = value => Array.from(String(value)).reduce((sum, sign) => sum + (sign > '\u2e80' ? 1 : .55), 0);
const Hero = items => h('div.heroes', { style: { '--breadth': round(most(items.map(i => breadth(i.value)))) } }, items.map(({ name, value, note }) => h('div.hero', h('div', value), h('small', name),
  note && h('p', [note].flat().flatMap((part, i) => [i > 0 && h('i', ' · '), h('span', part)])))));

/** Rows with a bar each. `before` is the value of the period before. */
function Ranks(rows, { format = num, onpick } = {}) {
  const top = most(rows.flatMap(r => [r.value, r.before ?? 0])) || 1;
  const bar = (value, color, faint) => h('span.track', h(`i${faint ? '.faint' : ''}`, { style: { width: `${value / top * 100}%`, background: color } }));
  return h('div.ranks', { style: { '--rows': rows.length } }, rows.flatMap(r => {
    const color = r.color ?? 'var(--s1)';
    const line = h(`${onpick ? 'button' : 'div'}.rank`, { onclick: onpick && (() => onpick(r)), tabIndex: 0 }, h('span.name', r.name), bar(r.value, color), h('span.amount', format(r.value)));
    return [hinted(line, r.name, [{ name: '이 기간', value: format(r.value), color }, r.before !== undefined && { name: '이전 기간', value: format(r.before), color, faint: true }].filter(Boolean)),
      r.before !== undefined && h('div.rank.below', { 'aria-label': `이전 기간 ${format(r.before)}` }, h('span.name', '이전 기간'), bar(r.before, color, true), h('span.amount', format(r.before)))];
  }));
}

/** Shares of a whole: a ring or one bar, with every name, number and percent beside it. */
function Shares(rows, { shape = 'ring', format = num } = {}) {
  const sum = rows.reduce((a, r) => a + r.value, 0);
  const all = rows.map((r, i) => ({ color: hue(i), ...r, share: r.value / sum }));
  const at = (share, r) => `${round(100 + r * Math.sin(share * 2 * Math.PI))} ${round(100 - r * Math.cos(share * 2 * Math.PI))}`;
  let from = 0;
  const hint = r => [{ name: percent(r.share * 100), value: format(r.value), color: r.color }];
  const drawing = shape === 'bar' ? h('div.whole', { 'aria-hidden': 'true' }, all.map(r => hinted(h('i', { style: { 'flex-grow': r.share, background: r.color } }), r.name, hint(r))))
    : svg('svg', { viewBox: '0 0 200 200', 'aria-hidden': 'true' }, all.map(r => {
      const to = Math.min(1, from + r.share), far = r.share > .5 ? 1 : 0;
      const d = `M${at(from, 96)}A96 96 0 ${far} 1 ${at(to, 96)}L${at(to, 58)}A58 58 0 ${far} 0 ${at(from, 58)}z`;
      from = to;
      return hinted(svg('path', { d, fill: r.color }), r.name, hint(r));
    }), svg('text', { x: 100, y: 103, 'text-anchor': 'middle', class: 'whole-number', 'font-size': 26 }, format(sum)), svg('text', { x: 100, y: 120, 'text-anchor': 'middle' }, '합계'));
  return h(`div.shares.${shape}`, drawing, h('div', all.map(r => h('div.portion', h('i', { style: { background: r.color } }), h('span.name', r.name), h('span.amount', format(r.value)), h('span.amount', percent(r.share * 100))))));
}

/** Steps are { name, count }, and `lost` opens those who went no further. */
const Funnel = (steps, { onlost } = {}) => h('div.funnel', steps.map((s, i) => {
  const share = s.count / steps[0].count * 100;
  const before = i ? steps[i - 1].count : null;
  return h('div.step', h('div.step-head', h('b', `${i + 1}. ${s.name}`), h('span.note', i ? `앞 단계의 ${percent(s.count / before * 100)}` : '')),
    h('div.step-row', h('span.meter', h('i', { style: { width: `${share}%`, background: 'var(--s1)' } })), h('span.amount', `${num(s.count)}명`),
      i ? h('button.quiet.small', { type: 'button', onclick: () => onlost?.(i) }, `${num(before - s.count)}명 이탈`) : h('span')));
}));

function heat(level, content, { open, title, rows }) {
  const node = h(`td.heat${level > 74 ? '.deep' : ''}${open ? '.open' : ''}`, { style: { '--level': `${round(level)}%` } }, content);
  return hinted(node, title, rows);
}
/** Cohorts are { name, size, shares: [percent] }. The last share of each still grows. */
const Retention = (cohorts, { unit = '주' } = {}) => {
  const columns = most(cohorts.map(c => c.shares.length));
  return h('div.scroll', h('table.retention', { style: { '--columns': columns } },
    h('thead', h('tr', h('th', '시작'), h('th', '인원'), Array.from({ length: columns }, (_, i) => h('th', `${i}${unit}`)))),
    h('tbody', cohorts.map(c => h('tr', h('td', c.name), h('td.right', num(c.size)), Array.from({ length: columns }, (_, i) => (c.shares[i] === undefined ? h('td')
      : heat(c.shares[i], percent(c.shares[i]), { open: i > 0 && i === c.shares.length - 1, title: `${c.name} · ${i}${unit}`, rows: [{ name: '돌아온 사람', value: `${num(c.size * c.shares[i] / 100)}명`, color: 'var(--heat)' }] }))))))));
};

/** A field for each day, by weeks. `days` are { name, value }, beginning with a Sunday. The last one still grows. */
function Calendar(days, { format = num } = {}) {
  const top = most(days.map(d => d.value)) || 1;
  const weeks = Math.ceil(days.length / 7);
  const levels = [0, 25, 50, 75, 100];
  return h('div', h('table.calendar', { style: { '--weeks': weeks } }, h('tbody', ['일', '월', '화', '수', '목', '금', '토'].map((word, row) => h('tr', h('th', { scope: 'row' }, row % 2 ? word : ''),
    Array.from({ length: weeks }, (_, w) => { const d = days[w * 7 + row]; return h('td', d && hinted(h(`span.day${w * 7 + row === days.length - 1 ? '.open' : ''}`, { style: { '--level': `${round(d.value / top * 100)}%` } }), d.name, [{ name: '횟수', value: format(d.value), color: 'var(--heat)' }])); }))))),
  h('div.shades', h('span', '0'), levels.map(l => h('i', { style: { '--level': `${l}%` } })), h('span', format(top))));
}

/** A difference with its doubt, on a scale whose middle is 0. */
function Interval([from, to], far, { at = null, sure = true, thick = false } = {}) {
  const x = v => round(100 + 94 * v / (far || 1));
  return svg('svg', { class: `span${thick ? ' thick' : ''}${sure ? '' : ' unsure'}`, viewBox: '0 0 200 24', 'aria-hidden': 'true' }, svg('line', { x1: x(from), x2: x(to), y1: 12, y2: 12 }),
    svg('line', { x1: 100, x2: 100, y1: 0, y2: 24, class: 'base' }), at !== null && svg('circle', { cx: x(at), cy: 12, r: 4 }));
}
const Meter = (share, { name } = {}) => h('div.share', { role: 'meter', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(share), 'aria-label': name }, h('span', { style: { width: `${share}%` } }));

/** Light, dark, or as the device says. */
const theme = {
  get now() { return document.documentElement.dataset.theme ?? 'light'; },
  choose(value) {
    const dark = value === 'dark' || (value === 'device' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    for (const el of document.querySelectorAll('.daylight')) el.setAttribute('aria-checked', String(dark));
  },
};

window.IndexingDog = {
  glass, glide, theme, h, svg, num, percent, popover, hue,
  Button, ThemeSwitch, Toolbar, TopBar, Tabs, Menu, Picker, Dialog, Confirm, Toast, Tooltip, Switch, Slider, Composer, SelectionBar, SideNav,
  Well, Input, Field, Select, Checkbox, Chip, Badge, Notice, Mark, Logo, Greeting, Card, Tile, Table, Details, Code, Empty, Skeleton, Loading,
  Chart, Legend, Hero, Ranks, Shares, Funnel, Retention, Calendar, Interval, Meter,
};
if (!('glassOff' in document.documentElement.dataset)) {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', glass.start); else glass.start();
  glide.start();
}

})();
