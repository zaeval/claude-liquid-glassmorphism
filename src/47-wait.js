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
