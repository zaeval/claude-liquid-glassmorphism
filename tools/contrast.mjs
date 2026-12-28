// Reads tokens.json and says which pairs of text and ground miss their contrast, in every theme.
// Text on glass is measured with pure black and pure white behind the glass, the worst that can lie there.
import { readFileSync } from 'node:fs';
const { color } = JSON.parse(readFileSync(new URL('../tokens.json', import.meta.url)));
const themes = color.themes.map(t => t.id);
const raw = (name, theme) => {
  const v = color.tokens.find(t => t.name === name).value;
  const one = typeof v === 'string' ? v : v[theme] ?? v[themes[0]];
  return one.startsWith('{') ? raw(one.slice(1, -1), theme) : one;
};
const rgba = text => {
  if (text[0] === '#') return [1, 3, 5].map(i => parseInt(text.slice(i, i + 2), 16)).concat(1);
  return text.match(/[\d.]+/g).map(Number);
};
const over = (top, ground) => top.slice(0, 3).map((c, i) => c * top[3] + ground[i] * (1 - top[3]));
const light = c => { const l = c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * l[0] + .7152 * l[1] + .0722 * l[2]; };
const ratio = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const PAPER = [...['desk', 'paper', 'wash', 'inert'].flatMap(g => [['ink', g, 4.5], ['muted', g, 4.5]]), ...['desk', 'paper'].flatMap(g => [['bad', g, 4.5], ['good', g, 4.5], ['accent-ink', g, 4.5], ['line', g, 3], ['accent', g, 3]]),
  ['on-accent', 'accent', 4.5], ['on-bad', 'bad', 4.5], ['accent-ink', 'accent-soft', 4.5], ['ink', 'accent-soft', 4.5], ...['sand', 'clay', 'sage', 'sky'].flatMap(f => [['ink', `field-${f}`, 4.5], ['muted', `field-${f}`, 4.5]]),
  ...[1, 2, 3, 4, 5, 6, 7, 8].map(i => [`s${i}`, 'paper', 3]), ['s-rest', 'paper', 3]];
let missed = 0;
for (const theme of themes) {
  const say = (name, ground, r, least) => { const ok = r >= least; missed += !ok; console.log(`${ok ? ' ok ' : 'MISS'} ${theme} ${name} on ${ground}: ${r.toFixed(2)} (${least})`); };
  for (const [a, b, least] of PAPER) say(a, b, ratio(rgba(raw(a, theme)).slice(0, 3), rgba(raw(b, theme)).slice(0, 3)), least);
  for (const body of ['glass-tint', 'glass-solid']) for (const [word, behind] of [['black', [0, 0, 0]], ['white', [255, 255, 255]]]) {
    const ground = over(rgba(raw(body, theme)), behind);
    for (const text of ['glass-ink', 'glass-muted']) {
      say(text, `${body} over ${word}`, ratio(rgba(raw(text, theme)).slice(0, 3), ground), 4.5);
      say(text, `glass-fill on ${body} over ${word}`, ratio(rgba(raw(text, theme)).slice(0, 3), over(rgba(raw('glass-fill', theme)), ground)), 4.5);
    }
  }
}
console.log(`${missed} below`);
