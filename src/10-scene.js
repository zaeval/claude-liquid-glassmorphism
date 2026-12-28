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
