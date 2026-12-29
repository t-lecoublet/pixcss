// The pictures of the Blockhaven example site: the ground the page digs
// through (tiles and the seams between two layers), the heads of the players
// in the chat, and one small scene per world.
//
//   node tools/site-art-blockhaven.mjs
import { grid, put, rect, sky, rng, sprite, write } from './site-art-kit.mjs';

// ------------------------------------------------------------- the ground

const GROUND = {
  dirt: { base: '#8b5a2b', dark: '#6f4520', light: '#9a6835', seam: '#7a4d24' },
  stone: { base: '#6e6e76', dark: '#5b5b63', light: '#7f7f88', seam: '#63636b' },
  deep: { base: '#2e2a36', dark: '#24202b', light: '#3b3645', seam: '#28242f' },
  bedrock: { base: '#1a171f', dark: '#0f0d13', light: '#2b2733', seam: '#141118' },
};

/** a tile of 2 by 2 blocks that repeats without a seam */
function tile(kind, seed, ores = []) {
  const { base, dark, light, seam } = GROUND[kind];
  const g = grid(16, 16, base), rand = rng(seed);
  for (let i = 0; i < 20; i++) put(g, Math.floor(rand() * 16), Math.floor(rand() * 16), dark);
  for (let i = 0; i < 8; i++) put(g, Math.floor(rand() * 16), Math.floor(rand() * 16), light);
  if (kind !== 'bedrock') { rect(g, 7, 0, 1, 16, seam); rect(g, 15, 0, 1, 16, seam); }
  ores.forEach(([x, y, c]) => { put(g, x, y, c); put(g, x + 1, y, c); put(g, x, y + 1, c); });
  return g;
}

/** the seam between two layers: the lower one climbs into the upper one by steps */
function seam(above, below, seed) {
  const W = 64, H = 8, a = GROUND[above], b = GROUND[below];
  const g = grid(W, H, a.base), rand = rng(seed);
  for (let x = 0; x < W; x += 4) {
    const top = 1 + Math.floor(rand() * 3) * 2;
    rect(g, x, top, 4, H - top, b.base);
    put(g, x + 1 + Math.floor(rand() * 2), Math.min(H - 1, top + 1 + Math.floor(rand() * 3)), b.dark);
    if (top > 1) put(g, x + Math.floor(rand() * 4), Math.floor(rand() * top), a.dark);
  }
  return g;
}

/** a strip of deep rock with ore in it: gold, and a few blue gems */
function vein() {
  const { base, dark, light, seam } = GROUND.deep;
  const g = grid(96, 16, base), rand = rng(31);
  for (let i = 0; i < 110; i++) put(g, Math.floor(rand() * 96), Math.floor(rand() * 16), dark);
  for (let i = 0; i < 40; i++) put(g, Math.floor(rand() * 96), Math.floor(rand() * 16), light);
  for (let x = 7; x < 96; x += 8) rect(g, x, 0, 1, 16, seam);
  [[4, 3, 'g'], [12, 9, 'g'], [14, 10, 'g'], [27, 5, 'b'], [41, 10, 'g'], [43, 8, 'g'], [44, 11, 'g'], [58, 3, 'g'], [66, 11, 'b'], [68, 9, 'b'], [81, 6, 'g'], [90, 12, 'g']].forEach(([x, y, k]) => {
    const c = k === 'g' ? '#f2b632' : '#7ee0e0', d = k === 'g' ? '#b98318' : '#3f9aa8';
    put(g, x, y, c); put(g, x + 1, y, c); put(g, x, y + 1, c); put(g, x + 1, y + 1, d); put(g, x + 2, y + 1, d);
  });
  return g;
}

// -------------------------------------------------------------- the heads

const K = '#2b2118';
const head = (rows, palette) => sprite(rows, { k: K, w: '#ffffff', ...palette });

const HEADS = {
  // Mossback: a green hood
  moss: head([
    'hhhhhhhh',
    'hHHHHHHh',
    'hssssssh',
    'hwkssKwh',
    'hssnnssh',
    'hsmmmmsh',
    'hhsssshh',
    'HhhhhhhH',
  ], { h: '#3f8f2f', H: '#2c6b20', s: '#e9b98a', n: '#cf9a6b', m: '#8a4a34', K }),
  // Tamsin: red hair down the sides
  tamsin: head([
    'rrrrrrrr',
    'rRrrrrRr',
    'rssssssr',
    'rwkssKwr',
    'rssnnssr',
    'rsmmmmsr',
    'Rssssssr',
    'RRssssRR',
  ], { r: '#d2552f', R: '#a23c1e', s: '#f4cfa6', n: '#dcae82', m: '#9c3f3f', K }),
  // old_ferryman: a grey beard under a dark cap
  ferry: head([
    'cccccccc',
    'cCCCCCCc',
    'ssssssss',
    'swkssKws',
    'gssnnssg',
    'ggggggggg'.slice(0, 8),
    'gGmmmmGg',
    '.gggggg.',
  ], { c: '#2f4a6b', C: '#22364f', s: '#d9a57a', n: '#bd8658', g: '#d8d8d8', G: '#b0b0b0', m: '#7a3b2e', K }),
  // Petit_Navire: a sailor cap with a band
  navire: head([
    '.bbbbbb.',
    'bbwwwwbb',
    'yyyyyyyy',
    'ysssssssy'.slice(0, 8),
    'swkssKws',
    'sssnnsss',
    'ssmmmmss',
    '.ssssss.',
  ], { b: '#2a5db0', y: '#f2b632', s: '#f1c79b', n: '#d6a676', m: '#a8453a', K }),
};

// -------------------------------------------------------------- the worlds

const W = 96, H = 56, B = 8;

/** a column of blocks, k blocks high, with grass or bare stone on top */
function column(g, rand, i, n, { stoneFrom = 3, grass = true, ground = 'dirt' } = {}) {
  for (let k = 0; k < n; k++) {
    const x = i * B, y = H - (k + 1) * B, top = k === n - 1;
    const kind = k < n - stoneFrom ? 'stone' : ground;
    const c = kind === 'stone' ? { base: '#8d8d8d', dark: '#737373', seam: '#7d7d7d' } : GROUND[kind];
    rect(g, x, y, B, B, c.base);
    for (let s = 0; s < 5; s++) put(g, x + Math.floor(rand() * B), y + Math.floor(rand() * B), c.dark);
    if (top && grass) { rect(g, x, y, B, 2, '#5cb85c'); for (let s = 0; s < B; s++) if (rand() < 0.5) put(g, x + s, y + 2, '#5cb85c'); rect(g, x, y, B, 1, '#7ed67e'); }
    rect(g, x + B - 1, y + (top && grass ? 2 : 0), 1, B - (top && grass ? 2 : 0), c.seam);
  }
}
const tree = (g, rand, x, y) => {
  rect(g, x + 3, y - 10, 2, 10, '#6f4520'); rect(g, x - 2, y - 20, 12, 10, '#2f8f3a'); rect(g, x, y - 23, 8, 3, '#2f8f3a');
  for (let s = 0; s < 12; s++) put(g, x - 2 + Math.floor(rand() * 12), y - 20 + Math.floor(rand() * 10), '#46ad52');
};

/** Survival: hills, a pond, a house with a lit window, the evening coming */
function survival() {
  const g = grid(W, H), rand = rng(21);
  sky(g, ['#4f8fe0', '#6aa6ee', '#8fc0f6', '#c2dcf8', '#f6d9b0'], H);
  rect(g, 46, 5, 8, 8, '#fff3b0'); rect(g, 48, 7, 4, 4, '#ffffff');
  rect(g, 6, 8, 18, 3, '#ffffff'); rect(g, 10, 6, 9, 2, '#ffffff'); rect(g, 30, 17, 14, 3, '#ffffff');
  const hs = [2, 2, 3, 3, 2, 1, 1, 2, 3, 3, 3, 2];
  hs.forEach((n, i) => column(g, rand, i, n));
  [5, 6].forEach((i) => { rect(g, i * B, H - B, B, B, '#3f8fd6'); rect(g, i * B, H - B, B, 1, '#8cc8ff'); put(g, i * B + 3, H - B + 4, '#8cc8ff'); });
  tree(g, rand, 2 * B + 2, H - 3 * B);
  const hx = 8 * B + 4, hy = H - 3 * B;
  rect(g, hx, hy - 11, 15, 11, '#c9a36a'); rect(g, hx - 2, hy - 15, 19, 4, '#8a3b2a'); rect(g, hx + 1, hy - 18, 13, 3, '#8a3b2a');
  rect(g, hx + 2, hy - 7, 4, 7, '#6f4520'); rect(g, hx + 9, hy - 8, 4, 4, '#ffe680');
  return g;
}

/** Plots: flat ground cut into fenced squares, one build on each */
function plots() {
  const g = grid(W, H), rand = rng(8);
  sky(g, ['#9fd8ff', '#b7e3ff', '#cfeeff', '#e4f6ff', '#f3fbff'], H);
  rect(g, 10, 8, 20, 3, '#ffffff'); rect(g, 14, 6, 10, 2, '#ffffff'); rect(g, 62, 14, 16, 3, '#ffffff');
  for (let i = 0; i < W / B; i++) column(g, rand, i, 2, { stoneFrom: 9 });
  const y0 = H - 2 * B;
  // fences every four blocks
  for (let x = 0; x <= W; x += 32) { rect(g, Math.min(W - 2, x), y0 - 5, 2, 5, '#f3ead9'); rect(g, Math.min(W - 2, x), y0 - 5, 2, 1, '#ffffff'); }
  // a tower of stone with a flag
  rect(g, 8, y0 - 26, 12, 26, '#8d8d8d'); for (let y = y0 - 24; y < y0; y += 6) rect(g, 8, y, 12, 1, '#737373');
  rect(g, 6, y0 - 29, 4, 4, '#8d8d8d'); rect(g, 12, y0 - 29, 4, 4, '#8d8d8d'); rect(g, 18, y0 - 29, 4, 4, '#8d8d8d');
  rect(g, 12, y0 - 14, 4, 6, '#2b2118'); rect(g, 13, y0 - 38, 1, 9, '#2b2118'); rect(g, 14, y0 - 38, 6, 4, '#d2552f');
  // a house of colored wool
  ['#d2552f', '#f2b632', '#4c9a2a', '#3f8fd6'].forEach((c, k) => rect(g, 40, y0 - 5 - k * 5, 20, 5, c));
  rect(g, 38, y0 - 24, 24, 4, '#8b5a2b'); rect(g, 42, y0 - 27, 16, 3, '#8b5a2b'); rect(g, 47, y0 - 8, 5, 8, '#2b2118'); rect(g, 54, y0 - 16, 4, 4, '#ffffff');
  // a statue: a big pickaxe
  rect(g, 80, y0 - 22, 2, 22, '#8b5a2b'); rect(g, 73, y0 - 26, 16, 3, '#7ee0e0'); rect(g, 71, y0 - 24, 3, 4, '#7ee0e0'); rect(g, 88, y0 - 24, 3, 4, '#7ee0e0'); rect(g, 73, y0 - 26, 16, 1, '#c9f7f7');
  return g;
}

/** Quarry: a pit dug in terraces, ore in the walls, a ladder, a crane */
function quarry() {
  const g = grid(W, H), rand = rng(14);
  sky(g, ['#f0a35a', '#f5b873', '#f9cf93', '#fbe2b8', '#fdf0d8'], H);
  rect(g, 56, 8, 10, 10, '#fff3b0'); rect(g, 58, 10, 6, 6, '#ffffff');
  const hs = [6, 6, 5, 4, 3, 2, 1, 1, 2, 4, 5, 6];
  hs.forEach((n, i) => column(g, rand, i, n, { stoneFrom: i < 2 || i > 10 ? 2 : 0, grass: i < 2 || i > 10 }));
  // ore in the stone
  [[20, 30, '#f2b632'], [34, 40, '#7ee0e0'], [76, 34, '#f2b632'], [84, 44, '#d2552f'], [44, 50, '#7ee0e0'], [28, 46, '#d2552f'], [68, 50, '#f2b632']].forEach(([x, y, c]) => { put(g, x, y, c); put(g, x + 1, y, c); put(g, x, y + 1, c); put(g, x + 2, y + 1, c); });
  // a ladder down the right wall
  rect(g, 70, H - 4 * B, 1, 3 * B, '#c9a36a'); rect(g, 74, H - 4 * B, 1, 3 * B, '#c9a36a');
  for (let y = H - 4 * B + 2; y < H - B; y += 3) rect(g, 70, y, 5, 1, '#c9a36a');
  // a crane on the left rim, a bucket over the pit
  rect(g, 10, 2, 2, 6, '#2b2118'); rect(g, 10, 2, 34, 2, '#2b2118');
  rect(g, 42, 4, 1, 20, '#2b2118'); rect(g, 39, 24, 7, 5, '#8b5a2b'); rect(g, 39, 24, 7, 1, '#c9a36a');
  return g;
}

write({
  'blockhaven-dirt': tile('dirt', 3),
  'blockhaven-stone': tile('stone', 4),
  'blockhaven-deep': tile('deep', 6),
  'blockhaven-vein': vein(),
  'blockhaven-bedrock': tile('bedrock', 9),
  'blockhaven-seam-stone': seam('dirt', 'stone', 12),
  'blockhaven-seam-deep': seam('stone', 'deep', 13),
  'blockhaven-seam-bedrock': seam('deep', 'bedrock', 15),
  'blockhaven-head-moss': HEADS.moss,
  'blockhaven-head-tamsin': HEADS.tamsin,
  'blockhaven-head-ferry': HEADS.ferry,
  'blockhaven-head-navire': HEADS.navire,
  'blockhaven-world-survival': survival(),
  'blockhaven-world-plots': plots(),
  'blockhaven-world-quarry': quarry(),
});
