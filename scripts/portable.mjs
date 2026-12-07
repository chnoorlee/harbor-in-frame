import { readFile, writeFile } from 'node:fs/promises';

const output = new URL('../dist/', import.meta.url);
const html = await readFile(new URL('index.html', output), 'utf8');
const entry = /<script\s+type="module"[^>]*\bsrc="(?:\.\/|\/)(assets\/[^"]+)"[^>]*><\/script>/;
const stylesheet = /<link\s+rel="stylesheet"[^>]*\bhref="(?:\.\/|\/)(assets\/[^"]+)"[^>]*>/;
const [, entryPath] = html.match(entry) ?? [];
const [, stylesheetPath] = html.match(stylesheet) ?? [];
if (!entryPath || !stylesheetPath || html.includes('rel="modulepreload"')) {
  throw new Error('Portable build expects one bundled module and one stylesheet.');
}

const [script, css] = await Promise.all([
  readFile(new URL(entryPath, output), 'utf8'),
  readFile(new URL(stylesheetPath, output), 'utf8')
]);
const portable = html
  .replace(entry, () => `<script type="module">${script.replaceAll(/<\/script/gi, '<\\/script')}</script>`)
  .replace(stylesheet, () => `<style>${css.replaceAll(/<\/style/gi, '<\\/style')}</style>`);
await writeFile(new URL('香港小星球.html', output), portable);

