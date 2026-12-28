/*
 * What happens to the page behind a window. Nothing is laid over it. Every single thing on it loses its sharpness, one
 * after another from the place where the window comes from, and gets it back in the same order.
 */
const SHARP = `${OUT}, .toasts`;
const PIECES = 90;
const paints = own => own.backgroundImage !== 'none' || own.boxShadow !== 'none' || parseFloat(own.borderTopWidth) > 0 && own.borderTopStyle !== 'none' || !/^(transparent|rgba\(.*, 0\))$/.test(own.backgroundColor);

/** The single things below `roots`: cards, headings, buttons, pictures. What is large is taken apart first. */
function piecesOf(roots, known = new Map()) {
  const all = innerWidth * innerHeight, found = [], open = [];
  const add = el => {
    if (known.has(el) || el.matches(SHARP) && !(el.open && roots.length === 1)) return;
    const own = getComputedStyle(el), at = el.getBoundingClientRect();
    if (own.display === 'none' || own.visibility === 'hidden') return;
    open.push({ el, own, at, area: at.width * at.height });
  };
  const fixed = roots.flatMap(r => [...r.querySelectorAll('*')]).filter(el => !el.matches(SHARP) && getComputedStyle(el).position === 'fixed');
  roots.forEach(add);
  while (open.length) {
    let most = 0;
    for (let i = 1; i < open.length; i++) if (open[i].area > open[most].area) most = i;
    const [one] = open.splice(most, 1), { el, own, at, area } = one;
    const words = [...el.childNodes].some(n => n.nodeType === 3 && n.data.trim());
    // A filter would tie what is fixed to the window to this element instead.
    const ties = fixed.some(f => f !== el && el.contains(f));
    const whole = words || !el.children.length || el instanceof SVGElement || /^(TABLE|SELECT|CANVAS|VIDEO|IFRAME)$/.test(el.tagName) || el.matches('[data-glass], .well');
    const splits = own.display === 'contents' || ties || !whole && (area > all * (paints(own) ? .5 : .02) || !area) && found.length + open.length + el.children.length <= PIECES;
    if (splits) [...el.children].forEach(add);
    else if (area) found.push({ el, at });
  }
  return found;
}

/** Softens everything below `roots`. `from` is a place { x, y }. Gives back a function that lets it all become sharp again. */
function soften(roots, { x = innerWidth / 2, y = innerHeight / 2 } = {}) {
  if (matchMedia('(prefers-reduced-transparency: reduce), (prefers-contrast: more)').matches) return () => {};
  const soft = `blur(${getComputedStyle(document.documentElement).getPropertyValue('--glass-blur-veil').trim() || '14px'})`;
  const known = new Map();
  const seen = at => at.bottom > 0 && at.top < innerHeight && at.right > 0 && at.left < innerWidth;
  const take = later => {
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    for (const { el, at } of piecesOf(roots(), known)) {
      const off = Math.hypot(Math.max(at.left - x, 0, x - at.right), Math.max(at.top - y, 0, y - at.bottom)) / far;
      const run = el.animate([{ filter: 'blur(0px)' }, { filter: soft }], { duration: 300, delay: off * 190, easing: 'cubic-bezier(.3, .1, .3, 1)', fill: 'both' });
      if (!later || calm.matches || !seen(at)) run.finish();
      known.set(el, { run, off });
    }
  };
  take(true);
  // What comes to the page in the meantime is soft from the start.
  let turn = 0;
  const watch = new MutationObserver(() => { turn ||= requestAnimationFrame(() => { turn = 0; for (const el of known.keys()) if (!el.isConnected) known.delete(el); take(false); }); });
  for (const root of roots()) watch.observe(root, { childList: true, subtree: true });
  return () => {
    watch.disconnect();
    cancelAnimationFrame(turn);
    for (const [el, { run, off }] of known) {
      if (calm.matches || !seen(el.getBoundingClientRect())) { run.cancel(); continue; }
      const now = getComputedStyle(el).filter;
      run.cancel();
      el.animate([{ filter: now === 'none' ? soft : now }, { filter: 'blur(0px)' }], { duration: 340, delay: off * 190, easing: 'cubic-bezier(.3, 0, .2, 1)', fill: 'backwards' });
    }
    known.clear();
  };
}
