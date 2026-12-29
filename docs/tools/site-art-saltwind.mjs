// The pictures of the Saltwind example site: the harbor of the first screen,
// the three boats of the school, a few sprites, the flags of the pier and two
// tiles (deck planks, sea) that repeat behind the sections.
//
//   node tools/site-art-saltwind.mjs
import { grid, put, rect, disc, line, sky, rng, sym, sprite, paste, flip, recolor, write } from './site-art-kit.mjs';

const K = '#2e1d12'; // tar
const CREAM = '#fff7e6';
const RED = '#d2452f';
const BRASS = '#e0a526';

// ------------------------------------------------------------- the sprites

const SPRITES = {
  sailboat: [[
    '........k.......',
    '........krr.....',
    '.......kkr......',
    '......kwkw......',
    '.....kwwkww.....',
    '....kwwwkwww....',
    '....kwwwkwwww...',
    '...kwwwwkwwwww..',
    '...kwwwwkwwwwww.',
    '..kwwwwwkwwwwwwk',
    '..kkkkkkkkkkkkk.',
    'kkkkkkkkkkkkkkkk',
    'khhhhhhhhhhhhhhk',
    '.kssssssssssssk.',
    '..khhhhhhhhhhk..',
    '...kkkkkkkkkk...',
  ], { k: K, w: CREAM, r: RED, h: '#1f6fa8', s: CREAM }],
  anchor: [sym([
    '......kk',
    '.....kss',
    '.....ks.',
    '.....kss',
    '......ks',
    '...kkkks',
    '...kslls',
    '...kkkks',
    '......ks',
    '.k....ks',
    'ksk...ks',
    'kslk..ks',
    '.kssk.ks',
    '..ksskks',
    '...kssss',
    '....kkkk',
  ]), { k: K, s: '#4a5b73', l: '#8fa3bd' }],
  buoy: [sym([
    '.......y',
    '......ky',
    '......kk',
    '.....krr',
    '....krrr',
    '....krlr',
    '....kwww',
    '....kwww',
    '....krrr',
    '...krrrr',
    '...krrrr',
    '..kkkkkk',
    'bb.kdddd',
    'bbbbkddd',
    '.bbbbbbb',
    '........',
  ]), { k: K, r: RED, l: '#f08a6e', w: CREAM, d: '#8f2a1c', y: '#ffd84a', b: '#3f9fd8' }],
  lifebuoy: [sym([
    '........',
    '.....kkk',
    '...kkwww',
    '..krrwww',
    '.krrrkkk',
    '.krrk...',
    'kwwk....',
    'kwwk....',
    'kwwk....',
    'kwwk....',
    '.krrk...',
    '.krrrkkk',
    '..krrwww',
    '...kkwww',
    '.....kkk',
    '........',
  ]), { k: K, r: RED, w: CREAM }],
  lighthouse: [sym([
    '.......k',
    '......kr',
    '.....krr',
    '.....kkk',
    '.....kyy',
    '.....kyy',
    '....kkkk',
    '.....kww',
    '.....krr',
    '.....krr',
    '....kwww',
    '....kwww',
    '....krrr',
    '....krrr',
    '...kwwww',
    '...kkkkk',
  ]), { k: K, r: RED, w: CREAM, y: '#ffd84a' }],
  gull: [[
    '................',
    '................',
    '................',
    '..kk.......kk...',
    '.kwwk.....kwwk..',
    '..kwwk...kwwk...',
    '...kwgkkkgwk....',
    '....kwwwwwwk....',
    '.....kwwwwdkyy..',
    '......kwwwkky...',
    '.......kkk......',
    '................',
    '................',
    '................',
    '................',
    '................',
  ], { k: K, w: '#ffffff', g: '#c9d3df', d: K, y: BRASS }],
  compass: [sym([
    '.....kkk',
    '...kkggg',
    '..kggccc',
    '.kgccccr',
    '.kgccccr',
    'kgcccccr',
    'kgcccccr',
    'kgcccckk',
    'kgcccckk',
    'kgccccct',
    'kgccccct',
    '.kgcccct',
    '.kgcccct',
    '..kggccc',
    '...kkggg',
    '.....kkk',
  ]), { k: K, g: BRASS, c: CREAM, r: RED, t: '#3b2616' }],
};

const sprites = Object.fromEntries(Object.entries(SPRITES).map(([name, [rows, palette]]) => [name, sprite(rows, palette)]));

// --------------------------------------------------------------- the flags

/** a flag of the pier, 16 x 12: a field and a drawing on it */
function flag(field, draw) {
  const g = grid(16, 12);
  rect(g, 0, 0, 16, 12, K);
  rect(g, 1, 1, 14, 10, field);
  draw(g);
  return g;
}
const flags = {
  'flag-out': flag('#3f8f5a', (g) => rect(g, 5, 3, 6, 6, CREAM)),
  'flag-reef': flag('#ffd84a', (g) => rect(g, 1, 4, 14, 4, '#1f6fa8')),
  'flag-bay': flag(CREAM, (g) => rect(g, 1, 1, 7, 10, '#1f6fa8')),
  'flag-closed': flag(RED, (g) => { rect(g, 7, 1, 2, 10, CREAM); rect(g, 1, 5, 14, 2, CREAM); }),
  'flag-kettle': flag(CREAM, (g) => { for (let y = 1; y < 11; y += 5) for (let x = 1; x < 15; x += 7) if (((x - 1) / 7 + (y - 1) / 5) % 2 === 0) rect(g, x, y, 7, 5, '#3b2616'); }),
};

// --------------------------------------------------------------- the boats

/** a boat seen from the side, 40 x 34, on a strip of water */
function boat({ hull, stripe = CREAM, sail = CREAM, shade = '#e6d6b4', jib = true, tall = 22, pennant = RED }) {
  const g = grid(40, 34);
  // the hull: bow on the right
  for (let j = 0; j < 5; j++) {
    const x0 = 5 + j, x1 = 35 - Math.floor(j * 1.6);
    rect(g, x0, 24 + j, x1 - x0, 1, j === 1 ? stripe : hull);
    put(g, x0 - 1, 24 + j, K); put(g, x1, 24 + j, K);
  }
  rect(g, 4, 23, 33, 1, K); rect(g, 10, 29, 20, 1, K);
  // mast, boom, sails
  const mx = 18, top = 23 - tall;
  rect(g, mx, top, 1, tall, K);
  rect(g, mx, 22, 16, 1, K);
  for (let y = top + 2; y < 22; y++) {
    const w = Math.round((y - top) * 0.72);
    rect(g, mx + 1, y, w, 1, sail);
    if (y % 5 === 0) rect(g, mx + 1, y, w, 1, shade);
    put(g, mx + 1 + w, y, K);
  }
  if (jib) {
    for (let y = top + 5; y < 22; y++) {
      const w = Math.round((y - top - 4) * 0.5);
      rect(g, mx - 1 - w, y, w, 1, sail);
      put(g, mx - 2 - w, y, K);
    }
    rect(g, mx - 11, 22, 10, 1, K);
  }
  rect(g, mx + 1, top, 4, 2, pennant); put(g, mx + 5, top, pennant);
  // water
  rect(g, 0, 30, 40, 4, '#3f9fd8');
  for (let x = 1; x < 40; x += 7) rect(g, x, 31 + (x % 2), 4, 1, '#bfe6fb');
  rect(g, 6, 30, 26, 1, '#2478b5');
  return g;
}
const boats = {
  'boat-petrel': boat({ hull: RED, jib: false, tall: 18 }),
  'boat-marigold': boat({ hull: '#3b2616', stripe: BRASS, sail: '#c8553d', shade: '#a8402c', pennant: BRASS }),
  'boat-tern': boat({ hull: '#1f6fa8', tall: 22, pennant: RED }),
};

// --------------------------------------------------------------- the tiles

/** deck planks, 32 x 16: two rows of boards with their joints out of step.
    Quiet on purpose: panels and text stand on it. */
function deck() {
  const g = grid(32, 16), rand = rng(4);
  [0, 8].forEach((y, row) => {
    rect(g, 0, y, 32, 8, '#a9713f');
    rect(g, 0, y, 32, 1, '#b47b47');
    rect(g, 0, y + 7, 32, 1, '#8a5c34');
    for (let i = 0; i < 5; i++) rect(g, Math.floor(rand() * 28), y + 2 + Math.floor(rand() * 4), 2 + Math.floor(rand() * 3), 1, '#a26b3a');
    const joint = row ? 22 : 7;
    rect(g, joint, y, 1, 7, '#8a5c34');
    put(g, joint - 2, y + 3, '#7a4e2a'); put(g, joint + 2, y + 3, '#7a4e2a');
  });
  return g;
}
/** open water, 32 x 16: a few short waves, close to the color of the sea */
function water() {
  const g = grid(32, 16, '#2478b5');
  [[2, 2, 5], [18, 4, 4], [9, 8, 6], [25, 10, 4], [3, 13, 4], [15, 14, 3]].forEach(([x, y, w], i) => {
    rect(g, x, y, w, 1, i % 3 ? '#2d84c1' : '#3a90cb');
    rect(g, x + 1, y + 1, w, 1, '#1f6fa8');
  });
  return g;
}

// --------------------------------------------------------------- the scene

/** the harbor on a clear morning: town, lighthouse, boats, the quay in front */
function harbor() {
  const W = 192, H = 108, g = grid(W, H), rand = rng(12), horizon = 58;
  sky(g, ['#7cc4f0', '#93d0f5', '#aedcf8', '#c9e8fb', '#e2f3fd', '#fdf1d0'], horizon);
  // sun and clouds
  disc(g, 152, 28, 8, '#ffe680'); disc(g, 152, 28, 6, '#fff3b0');
  const cloud = (x, y, w) => { rect(g, x, y, w, 4, '#ffffff'); rect(g, x + 4, y - 3, w - 10, 3, '#ffffff'); rect(g, x + 2, y + 4, w - 5, 1, '#e2f3fd'); };
  cloud(8, 12, 26); cloud(100, 8, 22); cloud(166, 12, 24); cloud(52, 34, 18);
  // far shore on the left: the town
  for (let x = 0; x < 78; x++) { const h = Math.round(5 + 3 * Math.sin(x / 9) + (x < 40 ? 3 : 0)); rect(g, x, horizon - h, 1, h, '#8fbf8a'); }
  [[4, 6, '#fff7e6', RED], [13, 7, '#f6e3b0', '#1f6fa8'], [23, 5, '#fff7e6', '#c8553d'], [31, 8, '#f6e3b0', RED], [42, 5, '#fff7e6', '#1f6fa8'], [52, 6, '#f6e3b0', '#c8553d'], [62, 4, '#fff7e6', RED]].forEach(([x, h, wall, roof]) => {
    const y = horizon - 4 - h;
    rect(g, x, y, 7, h + 2, wall); rect(g, x - 1, y - 2, 9, 2, roof); rect(g, x + 1, y - 3, 5, 1, roof);
    put(g, x + 2, y + 2, '#5a7fa6'); put(g, x + 5, y + 2, '#5a7fa6');
  });
  rect(g, 36, horizon - 20, 3, 8, '#fff7e6'); rect(g, 35, horizon - 22, 5, 2, '#5a7fa6'); put(g, 37, horizon - 24, K); // a steeple
  // headland on the right with the lighthouse
  for (let x = 104; x < W; x++) { const h = Math.round(4 + (x - 104) * 0.16 + 2 * Math.sin(x / 6)); rect(g, x, horizon - h, 1, h, '#7fae7a'); put(g, x, horizon - h, '#9cc890'); }
  const lx = 134;
  for (let y = 22; y < horizon - 6; y++) { const half = 3 + Math.floor((y - 22) / 10); rect(g, lx - half, y, half * 2, 1, Math.floor((y - 22) / 6) % 2 ? RED : CREAM); put(g, lx + half - 1, y, Math.floor((y - 22) / 6) % 2 ? '#a8331f' : '#e6d6b4'); }
  rect(g, lx - 4, 16, 8, 6, K); rect(g, lx - 3, 17, 6, 4, '#ffe680'); rect(g, lx - 5, 21, 10, 1, K); rect(g, lx - 3, 13, 6, 3, RED); rect(g, lx - 1, 11, 2, 2, RED);
  rect(g, lx + 8, horizon - 12, 8, 6, CREAM); rect(g, lx + 7, horizon - 14, 10, 2, RED); // the keeper's house
  // the sea
  const seas = ['#4aa8de', '#3f9fd8', '#3393cf', '#2a86c2', '#2478b5', '#1f6fa8'];
  for (let y = horizon; y < H; y++) rect(g, 0, y, W, 1, seas[Math.min(seas.length - 1, Math.floor((y - horizon) / 8))]);
  for (let i = 0; i < 90; i++) { const y = horizon + 1 + Math.floor(rand() * (H - horizon - 14)); const w = 2 + Math.floor(rand() * 4); rect(g, Math.floor(rand() * W), y, w, 1, i % 4 ? '#8fd0f5' : '#ffffff'); }
  rect(g, 0, horizon, W, 1, '#bfe6fb');
  // the sun on the water
  for (let y = horizon + 2; y < horizon + 22; y += 2) rect(g, 148 - (y % 3), y, 8 + (y % 4), 1, '#fff3b0');
  // boats: two far, one near
  const small = sprites.sailboat;
  paste(g, recolor(small, { '#1f6fa8': RED }), 26, 75);
  paste(g, flip(recolor(small, { [CREAM]: '#ffd84a', '#1f6fa8': '#3b2616' })), 164, horizon - 6);
  paste(g, small, 86, 56, 2);
  rect(g, 84, 88, 36, 1, '#bfe6fb'); rect(g, 90, 90, 26, 1, '#8fd0f5');
  // buoys
  const dot = (x, y, c) => { rect(g, x, y, 3, 4, c); put(g, x + 1, y - 1, K); rect(g, x - 1, y + 4, 5, 1, '#bfe6fb'); };
  dot(72, 80, RED); dot(140, 84, '#3f8f5a'); dot(6, 80, RED);
  // gulls
  const bird = (x, y) => { put(g, x, y, K); put(g, x + 1, y + 1, K); put(g, x + 2, y, K); put(g, x + 3, y + 1, K); put(g, x + 4, y, K); };
  bird(70, 20); bird(80, 26); bird(112, 44); bird(24, 28); bird(118, 30); bird(104, 36);
  // the quay in front: planks, posts, a rope between them
  rect(g, 0, 97, W, 11, '#a9713f'); rect(g, 0, 97, W, 1, '#d9a86a'); rect(g, 0, 98, W, 1, '#c08a52'); rect(g, 0, 103, W, 1, '#6b4423');
  for (let x = 6; x < W; x += 16) { rect(g, x, 98, 1, 5, '#6b4423'); rect(g, x + 8, 104, 1, 4, '#6b4423'); }
  [10, 58, 106, 154].forEach((x) => { rect(g, x, 88, 5, 10, '#6b4423'); rect(g, x, 88, 1, 10, '#8a5c34'); rect(g, x - 1, 87, 7, 2, '#3b2616'); rect(g, x - 1, 87, 7, 1, '#8a5c34'); });
  [[15, 58], [63, 106], [111, 154]].forEach(([a, b]) => { for (let x = a; x < b; x++) { const t = (x - a) / (b - a); put(g, x, Math.round(91 + 4 * Math.sin(Math.PI * t)), '#e6d6b4'); } });
  paste(g, sprites.gull, 52, 77);
  return g;
}

write({
  'saltwind-harbor': harbor(),
  'saltwind-deck': deck(),
  'saltwind-sea': water(),
  ...Object.fromEntries(Object.entries(sprites).map(([name, g]) => [`saltwind-${name}`, g])),
  ...Object.fromEntries(Object.entries(flags).map(([name, g]) => [`saltwind-${name}`, g])),
  ...Object.fromEntries(Object.entries(boats).map(([name, g]) => [`saltwind-${name}`, g])),
});
