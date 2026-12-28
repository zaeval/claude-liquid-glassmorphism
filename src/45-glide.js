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
