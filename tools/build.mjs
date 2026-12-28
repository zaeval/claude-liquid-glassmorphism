// Puts the sources together: tokens.css from tokens.json, components/bundle.js and components/bundle.css from src/.
// No dependencies. Run: node tools/build.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const at = name => new URL(`../${name}`, import.meta.url);
const read = name => readFileSync(at(name), 'utf8');
const tokens = JSON.parse(read('tokens.json'));
const [first, ...others] = tokens.color.themes.map(t => t.id);
const css = v => String(v).replace(/^\{(.+)\}$/, 'var(--$1)');
const of = (t, theme) => (typeof t.value === 'string' ? t.value : t.value[theme]);
const line = (name, value) => `  --${name.replace('.', '\\.')}: ${css(value)};`;
const themed = [...tokens.color.tokens, ...tokens.shadow.tokens];
const block = (select, lines) => `${select} {\n${lines.join('\n')}\n}`;
const plain = Object.entries(tokens).filter(([k, v]) => v?.tokens && !['color', 'shadow'].includes(k)).flatMap(([, v]) => v.tokens);
const sheet = [
  `/* ${tokens.name} — generated from tokens.json */`,
  ...tokens.type.fonts.map(f => block('@font-face', [`  font-family: "${f.family}";`, `  src: url("${f.file}") format("woff2");`, `  font-weight: ${f.weight};`, `  font-style: ${f.style};`, '  font-display: swap;'])),
  block(`:root, [data-theme="${first}"]`, themed.map(t => line(t.name, of(t, first)))),
  ...others.map(o => block(`[data-theme="${o}"]`, themed.filter(t => of(t, o) !== undefined).map(t => line(t.name, of(t, o))))),
  block(':root', [...plain.map(t => line(t.name, t.value)), ...Object.entries(tokens.type.families).map(([k, v]) => line(`font-${k}`, v))]),
  ...tokens.type.groups.flatMap(g => g.styles.map(s => block(`.${s.name}`, [`  font-family: var(--font-${s.family ?? g.family});`, `  font-size: ${s.fontSize};`, `  line-height: ${s.lineHeight};`, `  font-weight: ${s.fontWeight};`, ...(s.letterSpacing ? [`  letter-spacing: ${s.letterSpacing};`] : [])]))),
].join('\n\n');
writeFileSync(at('tokens.css'), `${sheet}\n`);
const code = readdirSync(at('src')).filter(f => f.endsWith('.js')).sort().map(f => read(`src/${f}`)).join('\n');
const names = JSON.parse(read('tools/order.json'));
const bundle = `/* @ds-bundle: ${JSON.stringify({ format: 4, namespace: 'IndexingDog', components: names.map(name => ({ name })) })} */\n(() => {\n'use strict';\n${code}\n})();\n`;
if (/<\/script|<!--/i.test(bundle)) throw new Error('the bundle would end the script around it');
writeFileSync(at('components/bundle.js'), bundle);
writeFileSync(at('components/bundle.css'), read('src/glass.css') + read('src/base.css'));
console.log(`tokens.css ${sheet.length}, bundle.js ${bundle.length}`);
