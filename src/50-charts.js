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
