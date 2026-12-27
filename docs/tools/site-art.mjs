// Draws the pixel-art pictures of the example sites (/docs/sites) and writes
// them as SVG files in public/sites/. Nothing runs in the browser: run this
// once after changing a drawing, and commit the files.
//
//   node tools/site-art.mjs
//
// A sprite is a list of rows, one character per pixel, and a palette that
// gives a color to each character ("." is transparent). sym() mirrors rows
// that are written by their left half. The scenes (the wide pictures of the
// heroes) are computed: a grid of pixels filled by small functions, with a
// seeded random generator so that a run always gives the same picture.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/sites');
fs.mkdirSync(out, { recursive: true });

// ---------------------------------------------------------------- the grid

const grid = (w, h, fill = null) => Array.from({ length: h }, () => Array(w).fill(fill));
const put = (g, x, y, c) => {
  if (y >= 0 && y < g.length && x >= 0 && x < g[0].length && c) g[y][x] = c;
};
const rect = (g, x, y, w, h, c) => {
  for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) put(g, i, j, c);
};
const disc = (g, cx, cy, r, c) => {
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + r * 0.6) put(g, cx + i, cy + j, typeof c === 'function' ? c(i, j) : c);
};
const line = (g, x0, y0, x1, y1, c) => {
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
const sky = (g, bands, bottom = g.length) => {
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
const ridge = (rand, w, base, { step = 2, up = 3, min = 4, max = 40, flat = 0.3 } = {}) => {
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
const rng = (seed) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ------------------------------------------------------------- the sprites

const sym = (rows) => rows.map((r) => r + [...r].reverse().join(''));

function sprite(rows, palette) {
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
const paste = (g, s, x, y, k = 1) => s.forEach((row, j) => row.forEach((c, i) => c && rect(g, x + i * k, y + j * k, k, k, c)));

const K = '#1b1524';
const SPRITES = {
  flame: [[
    '......r.........',
    '.....rr.........',
    '.....ror........',
    '....rooor..r....',
    '....roooor.rr...',
    '...roooyoorror..',
    '...rooyyoooor...',
    '..rooyyyyooor...',
    '..rooywwyyoor...',
    '.rooywwwwyooor..',
    '.rooywwwwyyoor..',
    '.rooyywwwyyoor..',
    '..rooyywyyoor...',
    '..rrooyyyoorr...',
    '...rrooooorr....',
    '.....rrrrr......',
  ], { r: '#9c2f1b', o: '#e2572b', y: '#f2b84b', w: '#fff3c4' }],
  sword: [[
    '.............kk.',
    '............ksk.',
    '...........kssk.',
    '..........kssdk.',
    '.........kssdk..',
    '........kssdk...',
    '.......kssdk....',
    '..k...kssdk.....',
    '.kgk.kssdk......',
    '..kgkssdk.......',
    '...kgsdk........',
    '..kbkgk.........',
    '.kbk.kgk........',
    'kbk...k.........',
    'kk..............',
    '................',
  ], { k: K, s: '#e6edf5', d: '#8a97a8', g: '#f2b84b', b: '#8a5a34' }],
  potion: [sym([
    '........',
    '......kk',
    '......kc',
    '......kc',
    '.....kkg',
    '......kg',
    '......kg',
    '.....kgg',
    '....kggg',
    '...kglll',
    '..kgllll',
    '..kglhll',
    '..kglhll',
    '..kgllll',
    '...kglll',
    '....kkkk',
  ]), { k: K, c: '#b07a45', g: '#d7eef5', l: '#5fb0a0', h: '#c5f3e6' }],
  scroll: [[
    '................',
    '..kkkkkkkkkkkk..',
    '.kppppppppppppk.',
    '.kpsppppppppspk.',
    '.kppiippppppppk.',
    '.kpppiippprprpk.',
    '.kpppppiippprpk.',
    '.kppppppiprprpk.',
    '.kpppiipppppppk.',
    '.kppiippppiippk.',
    '.kppppppppppppk.',
    '.kpsppppppppspk.',
    '.kppppppppppppk.',
    '..kkkkkkkkkkkk..',
    '................',
    '................',
  ], { k: K, p: '#ecd9a8', s: '#c9a96b', r: '#c8402a', i: '#7a5a34' }],
  knight: [sym([
    '......rr',
    '.....rrr',
    '....kkkk',
    '...kssss',
    '..ksssss',
    '..ksssss',
    '..ksdddd',
    '..kskkkk',
    '..ksdddd',
    '..kssssd',
    '..kssssd',
    '...ksssd',
    '....kkkk',
    '...kbbbb',
    '..kbbbbb',
    '..kbbbbb',
  ]), { k: K, r: '#e2572b', s: '#dfe6ee', d: '#8a97a8', b: '#5d6f8a' }],
  mage: [sym([
    '.......k',
    '......kp',
    '......kp',
    '.....kpp',
    '.....kpy',
    '....kppp',
    '...kkppp',
    '..kppppp',
    '..kkkkkk',
    '...kffff',
    '...kfkff',
    '...kffff',
    '...kwwww',
    '....kwww',
    '.....kww',
    '......kk',
  ]), { k: K, p: '#7b5cd6', y: '#f2b84b', f: '#f0c9a0', w: '#f4f1ea' }],
  rogue: [sym([
    '........',
    '.....kkk',
    '....kggg',
    '...kgggg',
    '..kggggg',
    '..kggkkk',
    '..kgkddd',
    '..kgkdwd',
    '..kgkddd',
    '..kggkdd',
    '..kgggkk',
    '...krrrr',
    '..kgrrrr',
    '..kggggg',
    '..kggggg',
    '..kkkkkk',
  ]), { k: K, g: '#3f8f6b', d: '#3a2a33', w: '#f4f1ea', r: '#c8402a' }],
  croissant: [[
    '................',
    '................',
    '................',
    '.....kkkkkk.....',
    '...kklllllckk...',
    '..kllclllcldck..',
    '.klclllcllcldck.',
    '.kllcllclllcddk.',
    'kllckkkkkkklcddk',
    'klck.......kcddk',
    'kck.........kcdk',
    '.k...........kk.',
    '................',
    '................',
    '................',
    '................',
  ], { k: '#5a3418', c: '#d9953f', l: '#f4c873', d: '#b87428' }],
  loaf: [sym([
    '........',
    '........',
    '........',
    '....kkkk',
    '..kkllll',
    '.klllsll',
    '.kllslll',
    '.klllllc',
    '.kcccccc',
    '.kcccccc',
    '.kdccccc',
    '..kkkkkk',
    '........',
    '........',
    '........',
    '........',
  ]), { k: '#5a3418', l: '#f0c27a', s: '#fff1cf', c: '#d9953f', d: '#b87428' }],
  roll: [[
    '................',
    '.....kkkkkk.....',
    '...kkbbbbbbkk...',
    '..kbbbssssbbbk..',
    '.kbbssbbbbssbbk.',
    '.kbsbbbssbbbsbk.',
    '.kbsbbsbbsbbsbk.',
    '.kbsbsbbsbsbsbk.',
    '.kbsbsbbbbsbsbk.',
    '.kbsbbsssbbbsbk.',
    '.kbbsbbbbbbsbbk.',
    '..kbbsssssbbbk..',
    '...kkbbbbbbkk...',
    '.....kkkkkk.....',
    '................',
    '................',
  ], { k: '#5a3418', b: '#e7b574', s: '#8a4b22' }],
  tart: [[
    '................',
    '................',
    '................',
    '................',
    '...kkkkkkkkkk...',
    '.kkyryygyyrygkk.',
    'kcygyryyrygyrygk',
    'kcyryygyyryyyryk',
    'kccccccccccccccc',
    'kclclclclclclclk',
    '.kclclclclclclk.',
    '..kkkkkkkkkkkk..',
    '................',
    '................',
    '................',
    '................',
  ].map((r, i) => (i === 8 ? 'kcccccccccccccck' : r)), { k: '#5a3418', c: '#d9953f', l: '#f0c27a', r: '#d9364f', g: '#7aa874', y: '#f6dc7c' }],
  cookie: [[
    '................',
    '.....kkkkkk.....',
    '...kkcccccckk...',
    '..kcccdcccccck..',
    '.kcccccccdcccck.',
    '.kcdccccccccdck.',
    '.kccccdccccccck.',
    '.kccccccccdccck.',
    '.kcdcccccccccck.',
    '.kccccdcccdccck.',
    '.kccccccccccdck.',
    '..kccdccccccck..',
    '...kkcccccckk...',
    '.....kkkkkk.....',
    '................',
    '................',
  ], { k: '#5a3418', c: '#e0a85c', d: '#5a3418' }],
  cup: [[
    '....s...s.......',
    '.....s...s......',
    '....s...s.......',
    '................',
    '.kkkkkkkkkkk....',
    '.kbbbbbbbbbkkk..',
    '.kwwwwwwwwwk.kk.',
    '.kwwwwwwwwwk..k.',
    '.kwwwwwwwwwk..k.',
    '.kwwwwwwwwwk.kk.',
    '.kwwwwwwwwwkkk..',
    '..kwwwwwwwk.....',
    '...kkkkkkk......',
    '.kkkkkkkkkkk....',
    '................',
    '................',
  ], { k: '#5a3418', b: '#7a4a2a', w: '#fffaf0', s: '#c9b8a6' }],
  trophy: [sym([
    '........',
    '..kkkkkk',
    '.kkggggg',
    'kg.kgggg',
    'kg.kglgg',
    'kg.kglgg',
    '.kkkgggg',
    '...kgggg',
    '....kggg',
    '.....kgg',
    '......kg',
    '......kg',
    '....kkkg',
    '...kdddd',
    '...kkkkk',
    '........',
  ]), { k: K, g: '#f2b84b', l: '#fff3c4', d: '#b87428' }],
  gamepad: [[
    '................',
    '................',
    '................',
    '..kkkkkkkkkkkk..',
    '.kbbbbbbbbbbbbk.',
    'kbbwbbbbbbbbpbbk',
    'kbwwwbbbbbbybcbk',
    'kbbwbbbbbbbbpbbk',
    'kbbbbbbbbbbbbbbk',
    'kbbbkkkkkkkkbbbk',
    'kbbk........kbbk',
    '.kk..........kk.',
    '................',
    '................',
    '................',
    '................',
  ], { k: K, b: '#3a2a6e', w: '#f6e9ff', p: '#ff3d9a', y: '#ffd23f', c: '#22e0ff' }],
  star: [sym([
    '.......k',
    '.......k',
    '......ky',
    '......ky',
    '.....kyy',
    'kkkkkkyy',
    '.kyyyyyy',
    '..kyyyyy',
    '...kyyyy',
    '...kyyyy',
    '..kyyyyy',
    '..kyyykk',
    '.kyykk..',
    '.kkk....',
    '........',
    '........',
  ]), { k: '#8a5a12', y: '#ffd23f' }],
  pickaxe: [[
    '................',
    '...kkkkkkk......',
    '..kssssssskk....',
    '.kkkkkksssssk...',
    '......kkksssk...',
    '........kbssk...',
    '.......kbkksk...',
    '......kbk.ksk...',
    '.....kbk..ksk...',
    '....kbk...kkk...',
    '...kbk..........',
    '..kbk...........',
    '.kbk............',
    '.kk.............',
    '................',
    '................',
  ], { k: K, s: '#bfe9f2', b: '#8a5a34' }],
  heart: [sym([
    '........',
    '........',
    '..kkkk..',
    '.krrrrk.',
    'krwrrrrk',
    'krwrrrrr',
    'krrrrrrr',
    'krrrrrrr',
    '.krrrrrr',
    '..krrrrr',
    '...krrrr',
    '....krrr',
    '.....krr',
    '......kr',
    '.......k',
    '........',
  ]), { k: K, r: '#e23d57', w: '#ffc2cc' }],
  cat: [[
    '................',
    '..k.....k.......',
    '.kok...kok......',
    '.koookkook......',
    '.kooooooook.....',
    '.kogoooogok.....',
    '.kooopoooook....',
    '..kowwwooook....',
    '..koooooooook...',
    '..kooooooooook..',
    '..koowoooowook.k',
    '..koowoooowookok',
    '..kowwoooowwokok',
    '..kkkkkkkkkkkkk.',
    '................',
    '................',
  ], { k: K, o: '#f29f4b', g: '#3c8527', p: '#f25c54', w: '#fff4e0' }],
  artist: [sym([
    '........',
    '....kkkk',
    '..kkbbbb',
    '.kbbbbbb',
    '.kbbbbbb',
    '..kkkkkk',
    '..khhhhh',
    '..khffff',
    '..khfkff',
    '..khffff',
    '...kffpp',
    '....kkkk',
    '...kcccc',
    '..kccccc',
    '.kcccccc',
    '.kcccccc',
  ]), { k: K, b: '#f25c54', h: '#3a2a33', f: '#f0c9a0', p: '#d98a7a', c: '#2b59c3' }],
};

const sprites = Object.fromEntries(Object.entries(SPRITES).map(([name, [rows, palette]]) => [name, sprite(rows, palette)]));
/** the picture seen in a mirror */
const flip = (g) => g.map((row) => [...row].reverse());
const recolor = (s, map) => s.map((row) => row.map((c) => map[c] ?? c));
sprites['trophy-silver'] = recolor(sprites.trophy, { '#f2b84b': '#c9d3df', '#fff3c4': '#ffffff', '#b87428': '#7d8a9b' });
sprites['trophy-bronze'] = recolor(sprites.trophy, { '#f2b84b': '#d08a4e', '#fff3c4': '#f6c9a0', '#b87428': '#8a4b22' });

// -------------------------------------------------------------- the scenes

/** Emberfall: a castle on a ridge at dusk, embers in the air */
function dusk() {
  const W = 192, H = 96, g = grid(W, H), rand = rng(7);
  sky(g, ['#17131f', '#221a33', '#33214a', '#56295a', '#8a3558', '#c2503f', '#e2793a'], 78);
  for (let i = 0; i < 70; i++) { const y = Math.floor(rand() * 40); put(g, Math.floor(rand() * W), y, y < 20 ? '#f3e9d2' : '#b9a6c9'); }
  disc(g, 150, 22, 9, '#f6e7b5'); disc(g, 154, 19, 8, '#33214a');
  const far = ridge(rand, W, 26, { max: 40, min: 14, up: 2 });
  for (let x = 0; x < W; x++) rect(g, x, 78 - far[x], 1, far[x] + 18, '#3a2247');
  const near = ridge(rng(21), W, 16, { max: 26, min: 8, up: 3, step: 3 });
  for (let x = 0; x < W; x++) rect(g, x, 84 - near[x], 1, near[x] + 12, '#231628');
  // the castle
  const c = '#120c18', lit = '#f2b84b';
  const tower = (x, y, w, h) => { rect(g, x, y, w, h, c); for (let i = 0; i < w; i += 2) put(g, x + i, y - 1, c); };
  rect(g, 44, 60, 40, 14, c); tower(40, 50, 8, 26); tower(80, 46, 8, 30); tower(58, 40, 10, 34);
  rect(g, 61, 34, 4, 6, c); line(g, 60, 34, 63, 30, c); line(g, 66, 34, 63, 30, c); rect(g, 61, 32, 5, 3, c);
  rect(g, 63, 22, 1, 9, c); rect(g, 64, 23, 5, 3, '#e2572b');
  [[43, 55], [83, 52], [62, 46], [62, 54], [50, 64], [72, 64], [84, 62]].forEach(([x, y]) => rect(g, x, y, 2, 3, lit));
  rect(g, 61, 66, 6, 8, '#2a1a22'); rect(g, 62, 67, 4, 7, '#e2793a');
  // the ground, a path, embers
  rect(g, 0, 84, W, 12, '#150e19');
  for (let y = 74; y < H; y++) { const half = 2 + Math.floor((y - 74) * 0.9); rect(g, 64 - half, y, half * 2, 1, (y % 2 ? '#3a2a33' : '#33242c')); }
  for (let i = 0; i < 46; i++) put(g, Math.floor(rand() * W), 30 + Math.floor(rand() * 60), ['#e2572b', '#f2b84b', '#ff8a4a'][i % 3]);
  for (let i = 0; i < 14; i++) { const x = Math.floor(rand() * W); const h = 3 + Math.floor(rand() * 5); rect(g, x, 84 - h, 1, h, '#0c0810'); rect(g, x - 1, 84 - h, 3, 2, '#0c0810'); }
  return g;
}

/** Blockhaven: blocks of grass and dirt, trees, clouds */
function blocks() {
  const W = 192, H = 96, g = grid(W, H), rand = rng(5), B = 8;
  sky(g, ['#6ab7ff', '#7cc2ff', '#93cfff', '#aedcff', '#c9e8ff'], H);
  rect(g, 150, 10, 14, 14, '#ffe680'); rect(g, 152, 12, 10, 10, '#fff3b0');
  const cloud = (x, y) => { rect(g, x, y, 22, 4, '#ffffff'); rect(g, x + 4, y - 3, 12, 3, '#ffffff'); rect(g, x + 2, y + 4, 16, 2, '#e6f3ff'); };
  cloud(14, 14); cloud(70, 24); cloud(112, 8);
  const cols = W / B, hs = [];
  let h = 4;
  for (let i = 0; i < cols; i++) { if (rand() < 0.45) h += rand() < 0.5 ? 1 : -1; h = Math.max(2, Math.min(6, h)); hs.push(h); }
  const water = [9, 10, 11];
  water.forEach((i) => (hs[i] = 2));
  hs.forEach((n, i) => {
    for (let k = 0; k < n; k++) {
      const x = i * B, y = H - (k + 1) * B, top = k === n - 1;
      rect(g, x, y, B, B, k < n - 3 ? '#8d8d8d' : '#8b5a2b');
      for (let s = 0; s < 5; s++) put(g, x + Math.floor(rand() * B), y + Math.floor(rand() * B), k < n - 3 ? '#737373' : '#6f4520');
      if (top) { rect(g, x, y, B, 2, '#5cb85c'); for (let s = 0; s < B; s++) if (rand() < 0.5) put(g, x + s, y + 2, '#5cb85c'); rect(g, x, y, B, 1, '#7ed67e'); }
      rect(g, x + B - 1, y + (top ? 2 : 0), 1, B - (top ? 2 : 0), k < n - 3 ? '#7d7d7d' : '#7a4d24');
    }
  });
  water.forEach((i) => { rect(g, i * B, H - 3 * B, B, B, '#3f8fd6'); rect(g, i * B, H - 3 * B, B, 1, '#8cc8ff'); put(g, i * B + 3, H - 3 * B + 3, '#8cc8ff'); put(g, i * B + 4, H - 3 * B + 3, '#8cc8ff'); });
  const tree = (i) => { const x = i * B, y = H - hs[i] * B; rect(g, x + 3, y - 12, 2, 12, '#6f4520'); rect(g, x - 2, y - 24, 12, 12, '#2f8f3a'); rect(g, x, y - 28, 8, 4, '#2f8f3a'); for (let s = 0; s < 14; s++) put(g, x - 2 + Math.floor(rand() * 12), y - 24 + Math.floor(rand() * 12), '#46ad52'); };
  [2, 6, 15, 21].forEach(tree);
  // a small house
  const hx = 17 * B, hy = H - hs[17] * B;
  hs[18] = hs[17]; rect(g, hx, hy - 14, 18, 14, '#c9a36a'); rect(g, hx - 2, hy - 18, 22, 4, '#8a3b2a'); rect(g, hx + 1, hy - 21, 16, 3, '#8a3b2a'); rect(g, hx + 3, hy - 8, 4, 8, '#6f4520'); rect(g, hx + 11, hy - 10, 4, 4, '#aee1ff');
  return g;
}

/** Neon Jam: a striped sun over a grid */
function neon() {
  const W = 192, H = 96, g = grid(W, H), rand = rng(11), horizon = 60;
  sky(g, ['#0d0620', '#150a2e', '#24104a', '#3b1463', '#5c1a78', '#8a1f86'], horizon);
  for (let i = 0; i < 80; i++) put(g, Math.floor(rand() * W), Math.floor(rand() * 44), i % 5 ? '#f6e9ff' : '#22e0ff');
  const sun = ['#ffd23f', '#ffb347', '#ff8a5c', '#ff5f7e', '#ff3d9a'];
  disc(g, 96, 50, 26, (i, j) => (j > 2 && (j + 26) % 6 > 3 ? null : sun[Math.min(4, Math.floor((j + 26) / 10.5))]));
  const m = ridge(rng(3), W, 8, { max: 20, min: 2, up: 3, step: 2 });
  for (let x = 0; x < W; x++) { if (x > 58 && x < 134) continue; rect(g, x, horizon - m[x], 1, m[x], '#150a2e'); put(g, x, horizon - m[x], '#22e0ff'); }
  rect(g, 0, horizon, W, H - horizon, '#12072a');
  rect(g, 0, horizon, W, 1, '#22e0ff');
  for (let k = 3, y = horizon; y < H; k += 2) { y += k; rect(g, 0, y, W, 1, '#ff3d9a'); }
  for (let i = -12; i <= 12; i++) line(g, 96 + i * 8, horizon + 1, 96 + i * 46, H - 1, '#ff3d9a');
  return g;
}

/** Pixel & Crumb: the shop front */
function shop() {
  const W = 128, H = 96, g = grid(W, H);
  rect(g, 0, 0, W, H, '#f6dcc0');
  for (let y = 0; y < 86; y += 6) for (let x = (y / 6) % 2 ? -6 : 0; x < W; x += 12) { rect(g, x, y, 11, 5, '#e9c4a0'); rect(g, x, y + 4, 11, 1, '#d9ad85'); }
  rect(g, 0, 86, W, 10, '#b9a48f'); for (let x = 0; x < W; x += 16) rect(g, x, 86, 1, 10, '#a08b76'); rect(g, 0, 86, W, 1, '#8f7a66');
  // sign, awning
  rect(g, 30, 6, 68, 12, '#4a2c1a'); rect(g, 32, 8, 64, 8, '#fff6e9');
  [36, 44, 52, 60, 68, 76, 84].forEach((x, i) => rect(g, x, 10, 5, 4, i === 3 ? '#c8553d' : '#4a2c1a'));
  for (let x = 12; x < 116; x += 8) { const c = ((x - 12) / 8) % 2 ? '#fff6e9' : '#c8553d'; rect(g, x, 22, 8, 10, c); rect(g, x + 1, 32, 6, 2, c); rect(g, x + 2, 34, 4, 1, c); }
  rect(g, 12, 21, 104, 1, '#4a2c1a');
  // window with shelves
  rect(g, 16, 40, 58, 40, '#4a2c1a'); rect(g, 18, 42, 54, 36, '#cfeaf5'); rect(g, 18, 42, 54, 3, '#e8f6fb');
  rect(g, 18, 58, 54, 2, '#8a5a34'); rect(g, 18, 76, 54, 2, '#8a5a34');
  paste(g, sprites.croissant, 20, 43); paste(g, sprites.roll, 38, 44); paste(g, sprites.cookie, 55, 44);
  paste(g, sprites.loaf, 21, 60); paste(g, sprites.tart, 38, 62); paste(g, sprites.cup, 56, 61);
  // door
  rect(g, 84, 40, 28, 46, '#4a2c1a'); rect(g, 86, 42, 24, 44, '#7aa874'); rect(g, 89, 45, 18, 20, '#cfeaf5'); rect(g, 89, 45, 18, 2, '#e8f6fb'); rect(g, 105, 68, 2, 4, '#f4c95d');
  rect(g, 91, 50, 14, 8, '#fff6e9'); rect(g, 93, 52, 10, 1, '#4a2c1a'); rect(g, 93, 54, 7, 1, '#4a2c1a');
  // plants
  [[4, 70], [118, 70]].forEach(([x, y]) => { rect(g, x, y + 8, 8, 8, '#c8553d'); rect(g, x - 1, y + 8, 10, 2, '#a8432f'); rect(g, x + 1, y, 6, 8, '#5d9c57'); rect(g, x - 1, y + 3, 3, 4, '#7aa874'); rect(g, x + 6, y + 2, 3, 4, '#7aa874'); rect(g, x + 3, y - 3, 2, 4, '#7aa874'); });
  return g;
}

/** a sheet: sprites side by side on a checked ground, as an artist would show them */
function sheet(names, { cols = 3, k = 2, a = '#ece7dc', b = '#e2dccf', gap = 6 } = {}) {
  const cell = 16 * k + gap * 2, rows = Math.ceil(names.length / cols);
  const g = grid(cols * cell, rows * cell, a);
  for (let y = 0; y < g.length; y += 4) for (let x = 0; x < g[0].length; x += 4) if (((x + y) / 4) % 2) rect(g, x, y, 4, 4, b);
  names.forEach((n, i) => paste(g, sprites[n], (i % cols) * cell + gap, Math.floor(i / cols) * cell + gap, k));
  return g;
}

/** a night sea with a lighthouse: a picture for the portfolio */
function lighthouse() {
  const W = 96, H = 96, g = grid(W, H), rand = rng(9);
  sky(g, ['#0b1030', '#111a45', '#1a2a63', '#27407f', '#3a5c9c'], 66);
  for (let i = 0; i < 50; i++) put(g, Math.floor(rand() * W), Math.floor(rand() * 50), '#f4f1ea');
  disc(g, 20, 16, 6, '#f4f1ea');
  // the beam
  for (let x = 0; x < 44; x++) { const half = Math.floor(x / 5); for (let j = -half; j <= half; j++) if ((x + j) % 2 === 0) put(g, 58 - x, 30 + j, '#f7e9a0'); }
  rect(g, 0, 66, W, 30, '#0f2a5c');
  for (let i = 0; i < 60; i++) { const y = 67 + Math.floor(rand() * 28); rect(g, Math.floor(rand() * W), y, 2 + Math.floor(rand() * 4), 1, y % 3 ? '#27407f' : '#6f9bd6'); }
  // rock and tower
  for (let x = 50; x < 92; x++) { const h = Math.max(0, 10 - Math.abs(71 - x) * 0.45 + (rand() < 0.3 ? 1 : 0)); rect(g, x, 70 - Math.floor(h), 1, Math.floor(h) + 8, '#2a2530'); }
  for (let y = 34; y < 62; y++) { const half = 4 + Math.floor((y - 34) / 9); rect(g, 71 - half, y, half * 2, 1, Math.floor((y - 34) / 7) % 2 ? '#f25c54' : '#f4f1ea'); }
  rect(g, 65, 26, 12, 8, '#1e1e24'); rect(g, 67, 28, 8, 5, '#f7e9a0'); rect(g, 64, 33, 14, 1, '#1e1e24'); rect(g, 67, 22, 8, 4, '#f25c54'); rect(g, 70, 19, 2, 3, '#f25c54');
  rect(g, 70, 54, 3, 8, '#1e1e24');
  return g;
}

// --------------------------------------------------------------- the files

/** rectangles of one color merged, written as one path per color */
function svg(g) {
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

const files = {
  // mirrored: the castle on the right leaves the left of the page to the title
  'emberfall-hero': flip(dusk()),
  'blockhaven-hero': blocks(),
  'neonjam-hero': neon(),
  'crumb-shop': shop(),
  lighthouse: lighthouse(),
  'sheet-heroes': sheet(['knight', 'mage', 'rogue'], { a: '#2a2236', b: '#33294a' }),
  'sheet-items': sheet(['sword', 'potion', 'scroll', 'pickaxe', 'heart', 'star'], { a: '#dfe8f7', b: '#d2dcee' }),
  'sheet-bakery': sheet(['croissant', 'loaf', 'roll', 'tart', 'cookie', 'cup'], { a: '#fff6e9', b: '#f6e6cf' }),
  ...sprites,
};

let total = 0;
for (const [name, g] of Object.entries(files)) {
  const text = svg(g);
  fs.writeFileSync(path.join(out, `${name}.svg`), text);
  total += text.length;
  console.log(`${name}.svg`.padEnd(24), `${g[0].length}x${g.length}`.padEnd(8), `${(text.length / 1024).toFixed(1)} KB`);
}
console.log(`${Object.keys(files).length} files, ${(total / 1024).toFixed(1)} KB`);
