// Shows the previews on this computer as the page of the design system does: node tools/look.mjs [port]
// /  all of them · /p/<Component>?theme=dark  one of them
import { createServer } from 'node:http';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, normalize, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const wrap = (name, theme) => readFileSync(join(root, 'components', name, 'preview.html'), 'utf8')
  .replace('<html', `<html data-theme="${theme === 'dark' ? 'dark' : 'light'}"`)
  // The page of the design system puts scripts of its own first in the body.
  .replace('<body>', '<body><script>/* the page */</script>')
  .replace('<head>', '<head><style>html, body { background: none !important; }</style><link rel="stylesheet" href="/tokens.css"><link rel="stylesheet" href="/components/bundle.css"><script src="/components/bundle.js"></script>');
const all = theme => { const names = [...JSON.parse(readFileSync(join(root, 'tools/order.json'))), 'Cover'].filter(n => existsSync(join(root, 'components', n, 'preview.html')));
  return `<!doctype html><meta charset=utf-8><title>previews</title><style>body{margin:20px;font:13px sans-serif;background:${theme === 'dark' ? '#222;color:#eee' : '#ddd'}}iframe{display:block;border:0;width:960px;margin:4px 0 20px}</style>${names.map(n => { const high = readFileSync(join(root, 'components', n, 'preview.html'), 'utf8').match(/height=(\d+)/)?.[1] ?? 120; return `${n}<iframe loading=lazy src="/p/${n}?theme=${theme}" height=${high}></iframe>`; }).join('')}`; };
createServer((q, a) => {
  const url = new URL(q.url, 'http://x');
  const theme = url.searchParams.get('theme') ?? 'light';
  try {
    if (url.pathname === '/') { a.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); a.end(all(theme)); return; }
    const one = url.pathname.match(/^\/p\/(\w+)$/);
    if (one) { a.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }); a.end(wrap(one[1], theme)); return; }
    const path = normalize(join(root, decodeURIComponent(url.pathname)));
    if (!path.startsWith(root)) throw new Error('outside');
    const body = readFileSync(path);
    a.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); a.end(body);
  } catch { a.writeHead(404); a.end('not here'); }
}).listen(Number(process.argv[2] ?? 4173), '127.0.0.1', () => console.log('http://127.0.0.1:' + (process.argv[2] ?? 4173)));
