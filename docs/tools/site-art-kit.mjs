// The drawing kit of the pictures of the example sites: a grid of pixels,
// sprites written as rows of characters, and the SVG writer. Used by
// site-art.mjs and by the site-art-<site>.mjs files next to it.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/sites');

// ---------------------------------------------------------------- the grid

export const grid = (w, h, fill = null) => Array.from({ length: h }, () => Array(w).fill(fill));
export const put = (g, x, y, c) => {
  if (y >= 0 && y < g.length && x >= 0 && x < g[0].length && c) g[y][x] = c;
};
export const rect = (g, x, y, w, h, c) => {
  for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) put(g, i, j, c);
};
export const disc = (g, cx, cy, r, c) => {
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + r * 0.6) put(g, cx + i, cy + j, typeof c === 'function' ? c(i, j) : c);
};
export const line = (g, x0, y0, x1, y1, c) => {
  const dx = Math.abs(x1 - x0);
  const dy = -Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let e = dx + dy;
  for (;;) {
    put(g, x0, y0, c);
    if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * e;
    if (e2 >= dy) { e += dy; x0 += sx; }
    if (e2 <= dx) { e += dx; y0 += sy; }
  }
};
/** bands of color from top to bottom, with a dithered row between two bands */
export const sky = (g, bands, bottom = g.length) => {
  const w = g[0].length;
  const each = bottom / bands.length;
  for (let y = 0; y < bottom; y++) {
    const k = Math.min(bands.length - 1, Math.floor(y / each));
    const into = y - k * each;
    for (let x = 0; x < w; x++) {
      let c = bands[k];
      if (k > 0 && into < 2 && (x + y) % 2 === 0) c = bands[k - 1];
      if (k > 0 && into < 1 && (x + y) % 2 === 1 && x % 4 === 1) c = bands[k - 1];
      g[y][x] = c;
    }
  }
};
/** a skyline: heights that walk up and down by steps */
export const ridge = (rand, w, base, { step = 2, up = 3, min = 4, max = 40, flat = 0.3 } = {}) => {
  const hs = [];
  let h = base;
  let dir = 1;
  for (let x = 0; x < w; x += step) {
    if (rand() < 0.22) dir = -dir;
    if (rand() > flat) h += dir * Math.ceil(rand() * up);
    if (h < min) { h = min; dir = 1; }
    if (h > max) { h = max; dir = -1; }
    for (let i = 0; i < step; i++) hs.push(h);
  }
  return hs.slice(0, w);
};
export const rng = (seed) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ------------------------------------------------------------- the sprites

export const sym = (rows) => rows.map((r) => r + [...r].reverse().join(''));

export function sprite(rows, palette) {
  const w = rows[0].length;
  rows.forEach((r, i) => { if (r.length !== w) throw new Error(`row ${i} is ${r.length} wide, not ${w}: "${r}"`); });
  const g = grid(w, rows.length);
  rows.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch === '.') return;
    if (!palette[ch]) throw new Error(`no color for "${ch}"`);
    g[y][x] = palette[ch];
  }));
  return g;
}
/** a sprite pasted in a grid, s screen pixels for one pixel of the sprite */
export const paste = (g, s, x, y, k = 1) => s.forEach((row, j) => row.forEach((c, i) => c && rect(g, x + i * k, y + j * k, k, k, c)));

/** the picture seen in a mirror */
export const flip = (g) => g.map((row) => [...row].reverse());
/** the same sprite in other colors: { old: new } */
export const recolor = (s, map) => s.map((row) => row.map((c) => map[c] ?? c));

/** rectangles of one color merged, written as one path per color */
export function svg(g) {
  const h = g.length, w = g[0].length, done = grid(w, h, false), paths = new Map();
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const c = g[y][x];
      if (!c || done[y][x]) continue;
      let rw = 1;
      while (x + rw < w && g[y][x + rw] === c && !done[y][x + rw]) rw++;
      let rh = 1;
      for (; y + rh < h; rh++) {
        let same = true;
        for (let i = 0; i < rw; i++) if (g[y + rh][x + i] !== c || done[y + rh][x + i]) { same = false; break; }
        if (!same) break;
      }
      for (let j = 0; j < rh; j++) for (let i = 0; i < rw; i++) done[y + j][x + i] = true;
      paths.set(c, (paths.get(c) ?? '') + `M${x} ${y}h${rw}v${rh}h-${rw}z`);
    }
  }
  const body = [...paths].map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" shape-rendering="crispEdges">${body}</svg>\n`;
}

/** Writes { name: grid } as public/sites/<name>.svg and prints their sizes. */
export function write(files) {
  fs.mkdirSync(out, { recursive: true });
  let total = 0;
  for (const [name, g] of Object.entries(files)) {
    const text = svg(g);
    fs.writeFileSync(path.join(out, `${name}.svg`), text);
    total += text.length;
    console.log(`${name}.svg`.padEnd(24), `${g[0].length}x${g.length}`.padEnd(8), `${(text.length / 1024).toFixed(1)} KB`);
  }
  console.log(`${Object.keys(files).length} files, ${(total / 1024).toFixed(1)} KB`);
}
