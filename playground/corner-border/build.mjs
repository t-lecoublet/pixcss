// Builds index.html, the playground of the "corner as a real border" change.
//
// The page shows every case of cases.mjs twice: with the files of before/ in
// place of the library's ("avant": the library before the change, when
// corner-void was a margin and shadows) and with the library as it is ("après").
// Each side is compiled by Tailwind here, and the page carries both
// stylesheets: it opens from the disk, with nothing to install or serve.
//
// Run it from a folder where tailwindcss and @tailwindcss/node are installed:
//   cd <that folder> && node <this file>
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { STYLES, groups } from './cases.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const library = path.join(root, 'library');
const require = createRequire(path.join(process.cwd(), 'index.js'));
const { compile } = require('@tailwindcss/node');

// ---- the cases, one piece of HTML per column
const data = groups.map((g) => ({
  title: g.title,
  note: g.note ?? '',
  cases: g.cases.map((k) => ({
    t: k.t,
    code: k.h,
    expect: k.expect ?? null,
    same: !!k.same,
    cols: k.s.map((s) => ({ label: s, html: k.h.replaceAll('{c}', STYLES[s] ?? '') })),
  })),
}));
const classes = new Set();
for (const g of data) {
  for (const k of g.cases) {
    for (const col of k.cols) {
      for (const m of col.html.matchAll(/class="([^"]*)"/g)) for (const name of m[1].split(/\s+/)) if (name) classes.add(name);
    }
  }
}

// ---- the two stylesheets
const old = fs.mkdtempSync(path.join(os.tmpdir(), 'pix-corner-border-'));
fs.cpSync(path.join(library, 'index.css'), path.join(old, 'index.css'));
fs.cpSync(path.join(library, 'src'), path.join(old, 'src'), { recursive: true });
const changed = fs.readdirSync(path.join(here, 'before')).filter((f) => f.endsWith('.css'));
for (const f of changed) fs.cpSync(path.join(here, 'before', f), path.join(old, 'src/components', f));

async function sheet(dir) {
  const source = `@import "tailwindcss";\n@import "${path.join(dir, 'index.css').replaceAll('\\', '/')}";\n`;
  const compiler = await compile(source, { base: process.cwd(), onDependency() {} });
  return compiler.build([...classes]);
}
const css = { before: await sheet(old), after: await sheet(library) };
fs.rmSync(old, { recursive: true, force: true });

// @property rules do nothing inside a shadow tree: the page registers them
const properties = (css.after.match(/@property\s+[^{]+\{[^}]*\}/g) ?? []).join('\n');

const count = data.reduce((n, g) => n + g.cases.length, 0);
const cells = data.reduce((n, g) => n + g.cases.reduce((m, k) => m + k.cols.length, 0), 0);
const json = JSON.stringify({ groups: data, css, changed }).replaceAll('<', '\\u003c');
const page = fs
  .readFileSync(path.join(here, 'page.html'), 'utf8')
  .replace('/*PROPERTIES*/', () => properties)
  .replace('"DATA"', () => json)
  .replaceAll('{{CASES}}', String(count))
  .replaceAll('{{CELLS}}', String(cells));
fs.writeFileSync(path.join(here, 'index.html'), page);
console.log(`${count} cases, ${cells} cells a side, ${classes.size} classes`);
console.log(`css: before ${(css.before.length / 1024).toFixed(1)} KB, after ${(css.after.length / 1024).toFixed(1)} KB`);
console.log(`index.html ${(page.length / 1024).toFixed(1)} KB`);
