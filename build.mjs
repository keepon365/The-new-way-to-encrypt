import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const read = name => readFileSync('src/' + name, 'utf8').replace(/\r\n?/g, '\n').trim();
const hash = text => "'sha256-" + createHash('sha256').update(text).digest('base64') + "'";
const css = read('style.css'), core = read('crypto.js'), app = read('app.js');
// Connections and embedded resources inherit default-src 'none'. End the last
// directive explicitly so any directives appended by local software stay separate.
const csp = [
  "default-src 'none'", "script-src " + hash(core) + ' ' + hash(app), "style-src " + hash(css),
  "img-src data:", "base-uri 'none'", "form-action 'none'", "object-src 'none'"
].join('; ') + ';';
const parts = {
  CSS: css, HERO: read('hero.svg'), LOGO: read('logo.svg'), ICON: encodeURIComponent(read('logo.svg')),
  CORE: core, APP: app, CSP: csp
};
const html = read('index.html').replace(/@@([A-Z]+)@@/g, (_, key) => parts[key] ?? (() => { throw Error('Unknown part ' + key); })());
writeFileSync('index.html', html + '\n');
const redirects = {
  '超级加密-网页版.html': 'index.html',
  '超级加密工具-手机适配网页.html': 'index.html',
  '字符核查工具_看看是否满足要求.html': 'index.html#charset'
};
for (const [name, target] of Object.entries(redirects)) {
  writeFileSync(name, '<!doctype html>\n<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:image/svg+xml,' + parts.ICON + '"><title>密笺</title><meta http-equiv="refresh" content="0;url=' + target + '"></head><body><a href="' + target + '">打开密笺</a></body></html>\n');
}
if (process.argv.includes('--site')) {
  mkdirSync('dist', {recursive:true});
  const publish = ['index.html', ...Object.keys(redirects)];
  if (readdirSync('dist').some(name => !publish.includes(name))) throw Error('Unexpected files in dist/');
  for (const file of publish) copyFileSync(file, 'dist/' + file);
}
