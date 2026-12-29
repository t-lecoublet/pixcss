// The pictures of the Tilewright example site (/docs/sites/tilewright): the
// sprite on the canvas as separate layers and as four animation frames, a
// tileset and a test map painted with it, the tool icons and the desktop icons.
//
//   node tools/site-art-tilewright.mjs
//
// Everything is written in public/sites/ with the prefix "tilewright-".
import { grid, put, rect, disc, rng, sprite, paste, write } from './site-art-kit.mjs';

const K = '#2a1a33';

// ------------------------------------------------------------- the sprite
// A lantern bearer, 16 x 16, on a canvas of 22 x 18. The body, the legs and
// the lantern are separate so that the walk cycle is computed.

const BODY = [
  '................',
  '.....kkkkkk.....',
  '....khhhhhhk....',
  '...khhhhhhhhk...',
  '...khHssssHhk...',
  '...khskssksHk...',
  '...kHssssssHk...',
  '....kksssskk....',
  '...kcccccccck...',
  '..kccccccccccsk.',
  '..kcCccccccCk...',
  '..kcCccccccCk...',
  '..kCCccccCCCk...',
  '...kkkkkkkkk....',
];
const LEGS = {
  stand: ['....kbk..kbk....', '....kkk..kkk....'],
  stride: ['...kbk....kbk...', '...kkk....kkk...'],
  pass: ['......kbbk......', '......kkkk......'],
};
const LANTERN = ['.k.', 'lll', 'lgl', 'lll'];
const INK = { k: K, h: '#2f9c8f', H: '#1f6f6a', s: '#f2c79a', c: '#e9573f', C: '#b03a2e', b: '#8a5a34', l: '#f5b83d', g: '#fff3a8' };

const W = 22, H = 18, OX = 3, OY = 1;

const character = (legs = 'stand', sway = 0) => {
  const g = grid(W, H);
  paste(g, sprite([...BODY, ...LEGS[legs]], INK), OX, OY);
  put(g, OX + 14, OY + 10, K);
  paste(g, sprite(LANTERN, INK), OX + 13, OY + 10 + sway);
  return g;
};
const glow = (sway = 0) => {
  const g = grid(W, H);
  disc(g, OX + 14, OY + 12 + sway, 3, '#fff3a855');
  disc(g, OX + 14, OY + 12 + sway, 2, '#fff3a899');
  return g;
};
const shadow = () => {
  const g = grid(W, H);
  rect(g, OX + 3, OY + 15, 11, 1, '#2a1a3355');
  rect(g, OX + 2, OY + 16, 13, 1, '#2a1a3355');
  return g;
};
const over = (...layers) => {
  const g = grid(W, H);
  for (const l of layers) l.forEach((row, y) => row.forEach((c, x) => c && (g[y][x] = c)));
  return g;
};

// ---------------------------------------------------------------- the tiles
// 16 x 16 each, drawn by small functions with a seeded random generator.

const T = 16;
const speck = (g, rand, n, colors) => {
  for (let i = 0; i < n; i++) put(g, Math.floor(rand() * T), Math.floor(rand() * T), colors[Math.floor(rand() * colors.length)]);
};
const GRASS = ['#4f9a4a', '#3f7f3f', '#6fb85a'];
const tiles = {
  grass: (r) => { const g = grid(T, T, GRASS[0]); speck(g, r, 9, [GRASS[1]]); speck(g, r, 5, [GRASS[2]]); return g; },
  flowers: (r) => {
    const g = tiles.grass(r);
    for (const [x, y, c] of [[3, 4, '#fff3d6'], [11, 3, '#f5b83d'], [7, 10, '#e9573f'], [13, 12, '#fff3d6']]) { put(g, x, y, c); put(g, x + 1, y, c); put(g, x, y + 1, c); put(g, x + 1, y + 1, '#f5b83d'); }
    return g;
  },
  bush: (r) => { const g = tiles.grass(r); disc(g, 8, 9, 5, (i, j) => (i + j < -3 ? '#6fb85a' : i + j > 4 ? '#245c38' : '#2f7a45')); put(g, 6, 7, '#e9573f'); put(g, 10, 10, '#e9573f'); return g; },
  tree: (r) => {
    const g = tiles.grass(r);
    rect(g, 7, 11, 2, 4, '#8a5a34'); rect(g, 6, 15, 4, 1, '#3f7f3f');
    disc(g, 8, 6, 6, (i, j) => (i + j < -4 ? '#6fb85a' : i + j > 5 ? '#1f4f33' : '#2f7a45'));
    return g;
  },
  rock: (r) => { const g = tiles.grass(r); disc(g, 8, 9, 4, (i, j) => (j < -2 || i < -2 ? '#c9c4b8' : j > 2 ? '#6d6875' : '#9a95a0')); return g; },
  dirt: (r) => { const g = grid(T, T, '#c98a4b'); speck(g, r, 12, ['#a86e38']); speck(g, r, 6, ['#dfa868']); return g; },
  sand: (r) => { const g = grid(T, T, '#f0d79a'); speck(g, r, 10, ['#d9b972']); speck(g, r, 4, ['#fff3d6']); return g; },
  water: () => {
    const g = grid(T, T, '#3b8fd8');
    for (const [x, y] of [[1, 3], [9, 2], [5, 7], [12, 9], [2, 12], [9, 14]]) { rect(g, x, y, 4, 1, '#8fd0f5'); rect(g, x + 1, y + 1, 3, 1, '#2f6fb8'); }
    return g;
  },
  shore: (r) => { const g = tiles.water(); const s = tiles.sand(r); for (let x = 0; x < T; x++) for (let y = 0; y < 5 + ((x >> 1) % 2); y++) g[y][x] = s[y][x]; for (let x = 0; x < T; x++) put(g, x, 5 + ((x >> 1) % 2), '#fff3d6'); return g; },
  cobble: () => {
    const g = grid(T, T, '#6d6875');
    for (let j = 0; j < 4; j++) for (let i = -1; i < 4; i++) { const x = i * 5 + (j % 2) * 2 + 1, y = j * 4; rect(g, x, y, 4, 3, '#9a95a0'); rect(g, x, y, 4, 1, '#c9c4b8'); }
    return g;
  },
  brick: () => {
    const g = grid(T, T, '#7a2e2a');
    for (let j = 0; j < 4; j++) for (let i = -1; i < 3; i++) { const x = i * 8 + (j % 2) * 4, y = j * 4; rect(g, x, y, 7, 3, '#b8483a'); rect(g, x, y, 7, 1, '#d9694f'); }
    return g;
  },
  window: () => { const g = tiles.brick(); rect(g, 4, 3, 8, 10, K); rect(g, 5, 4, 6, 8, '#8fd0f5'); rect(g, 7, 4, 1, 8, K); rect(g, 5, 7, 6, 1, K); rect(g, 5, 4, 2, 1, '#fff3d6'); rect(g, 3, 13, 10, 1, '#f0d79a'); return g; },
  door: () => { const g = tiles.brick(); rect(g, 3, 2, 10, 14, K); rect(g, 4, 3, 8, 13, '#8a5a34'); rect(g, 4, 3, 8, 1, '#c98a4b'); rect(g, 7, 3, 1, 13, '#5a3a2a'); put(g, 10, 9, '#f5b83d'); return g; },
  roof: () => {
    const g = grid(T, T, '#3d1642');
    for (let j = 0; j < 4; j++) for (let i = -1; i < 4; i++) { const x = i * 6 + (j % 2) * 3, y = j * 4; rect(g, x, y, 5, 3, '#6a2c70'); rect(g, x + 1, y + 3, 3, 1, '#6a2c70'); rect(g, x, y, 5, 1, '#a065a6'); }
    return g;
  },
  plank: () => { const g = grid(T, T, '#c98a4b'); for (let j = 0; j < 4; j++) { rect(g, 0, j * 4 + 3, T, 1, '#8a5a34'); rect(g, 0, j * 4, T, 1, '#dfa868'); put(g, (j * 7 + 3) % T, j * 4 + 1, '#8a5a34'); put(g, (j * 7 + 3) % T, j * 4 + 2, '#8a5a34'); } return g; },
  post: (r) => { const g = tiles.grass(r); rect(g, 7, 5, 2, 10, K); rect(g, 5, 1, 6, 5, K); rect(g, 6, 2, 4, 3, '#f5b83d'); rect(g, 7, 3, 2, 1, '#fff3a8'); rect(g, 6, 15, 4, 1, '#3f7f3f'); return g; },
};
const SHEET = ['grass', 'flowers', 'bush', 'tree', 'rock', 'dirt', 'sand', 'shore', 'water', 'cobble', 'brick', 'window', 'door', 'roof', 'plank', 'post'];
const rand = rng(418);
const made = Object.fromEntries(SHEET.map((name) => [name, tiles[name](rand)]));

const tileset = grid(8 * T, 2 * T);
SHEET.forEach((name, i) => paste(tileset, made[name], (i % 8) * T, Math.floor(i / 8) * T));

// a test map, one character per tile
const MAP = [
  'TTgggfgTTgTT',
  'TgRRRRggfgbT',
  'ggRRRRgPggwg',
  'fgBWDBgccsww',
  'ggggcggcgsww',
  'gbgfcccccggT',
  'TTggggfgrgTT',
];
const KEY = { g: 'grass', f: 'flowers', b: 'bush', T: 'tree', r: 'rock', s: 'shore', w: 'water', c: 'cobble', B: 'brick', W: 'window', D: 'door', R: 'roof', P: 'post' };
const map = grid(MAP[0].length * T, MAP.length * T);
MAP.forEach((row, y) => [...row].forEach((ch, x) => paste(map, made[KEY[ch]], x * T, y * T)));
// the shore tile has its sand at the top: the pond needs sand all along its left side
for (const [x, y] of [[9, 3], [9, 4]]) paste(map, made.sand, x * T, y * T);
// the lantern bearer walks on the path
paste(map, character('stride'), 3 * T + 8, 4 * T - 4);

// backdrop of the canvas: the grass, as wide as the canvas
const back = grid(W, H);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) back[y][x] = made.grass[y % T][x % T];

// ---------------------------------------------------------------- the icons

const TOOL = { k: K, y: '#f5b83d', p: '#e9573f', w: '#f2c79a', s: '#d9d4c7', b: '#3b7dd8', t: '#1f6f6a', g: '#d7eef5', c: '#e9573f' };
const tool = (rows) => sprite(rows, TOOL);
const pencil = tool([
  '.........kk.',
  '........kppk',
  '.......kyppk',
  '......kyyyk.',
  '.....kyyyk..',
  '....kyyyk...',
  '...kyyyk....',
  '..kwyyk.....',
  '.kwwyk......',
  '.kkwk.......',
  '.kkk........',
  '............',
]);
const bucket = tool([
  '............',
  '...kkkkkk...',
  '..k......k..',
  '.kkkkkkkkkk.',
  '.kbbbbbbbbk.',
  '.kssbsssssk.',
  '..ksbssssk..',
  '..kssssssk..',
  '..kssssssk..',
  '...kkkkkk...',
  '............',
  '............',
]);
const eraser = sprite([
  '............',
  '............',
  '.....kkkkkk.',
  '....kppppkk.',
  '...kppppkpk.',
  '..kppppkppk.',
  '.kwwwwkppk..',
  '.kwwwwkpk...',
  '.kwwwwkk....',
  '.kkkkkk.....',
  '............',
  '............',
], { k: K, p: '#f29a8a', w: '#fff3d6' });
const picker = tool([
  '.........kk.',
  '........kttk',
  '.......kkttk',
  '......kgkkk.',
  '.....kgggk..',
  '....kgggk...',
  '...kgggk....',
  '..kgggk.....',
  '.kkggk......',
  '.kckk.......',
  '.kk.........',
  '............',
]);
const select = tool([
  '............',
  '.kk.kk.kk.k.',
  '.k........k.',
  '..........k.',
  '.k..........',
  '.k........k.',
  '..........k.',
  '.k..........',
  '.k........k.',
  '..........k.',
  '.k.kk.kk.kk.',
  '............',
]);

const folder = sprite([
  '................',
  '................',
  '..kkkkk.........',
  '.kyyyyykkkkkkk..',
  '.kyyyyyyyyyyyyk.',
  '.kYYYYYYYYYYYYk.',
  '.kyyyyyyyyyyyyk.',
  '.kyyyyyyyyyyyyk.',
  '.kyyyyyyyyyyyyk.',
  '.kyyyyyyyyyyyyk.',
  '.kyyyyyyyyyyyyk.',
  '.kYYYYYYYYYYYYk.',
  '.kkkkkkkkkkkkkk.',
  '................',
  '................',
  '................',
], { k: K, y: '#f5b83d', Y: '#c98a2b' });
const picture = sprite([
  '................',
  '..kkkkkkkkk.....',
  '..kwwwwwwwkk....',
  '..kwwwwwwwkwk...',
  '..kwwwwwwwkkkk..',
  '..kwbbbbbbbbwk..',
  '..kwbbbbbsbbwk..',
  '..kwbbbbbbbbwk..',
  '..kwbgbbbbgbwk..',
  '..kwgggbbgggwk..',
  '..kwggggggggwk..',
  '..kwwwwwwwwwwk..',
  '..kwwwwwwwwwwk..',
  '..kkkkkkkkkkkk..',
  '................',
  '................',
], { k: K, w: '#fff3d6', b: '#8fd0f5', g: '#4f9a4a', s: '#f5b83d' });
const crate = sprite([
  '................',
  '......kkkk......',
  '......kaak......',
  '......kaak......',
  '....kkkaakkk....',
  '.....kaaaak.....',
  '......kaak......',
  '.......kk.......',
  '.kkkkkkkkkkkkkk.',
  '.kcCccccccccCck.',
  '.kcCccccccccCck.',
  '.kcCccccccccCck.',
  '.kcCccccccccCck.',
  '.kkkkkkkkkkkkkk.',
  '................',
  '................',
], { k: K, a: '#f5b83d', c: '#c98a4b', C: '#8a5a34' });
const book = sprite([
  '................',
  '..kkkkkkkkkkk...',
  '..kpppppppppkk..',
  '..kppwwwwpppkwk.',
  '..kppwppwpppkwk.',
  '..kpppppwpppkwk.',
  '..kppppwppppkwk.',
  '..kppppwppppkwk.',
  '..kpppppppppkwk.',
  '..kppppwppppkwk.',
  '..kpppppppppkwk.',
  '..kpppppppppkwk.',
  '..kkkkkkkkkkkwk.',
  '...kwwwwwwwwwwk.',
  '....kkkkkkkkkkk.',
  '................',
], { k: K, p: '#6a2c70', w: '#fff3d6' });

write({
  'tilewright-layer-char': character(),
  'tilewright-layer-glow': glow(),
  'tilewright-layer-shadow': shadow(),
  'tilewright-layer-back': back,
  'tilewright-frame-1': over(shadow(), glow(), character('stand')),
  'tilewright-frame-2': over(shadow(), glow(1), character('stride', 1)),
  'tilewright-frame-3': over(shadow(), glow(), character('pass')),
  'tilewright-frame-4': over(shadow(), glow(1), character('stride', 1)),
  'tilewright-tileset': tileset,
  'tilewright-map': map,
  'tilewright-tool-pencil': pencil,
  'tilewright-tool-bucket': bucket,
  'tilewright-tool-eraser': eraser,
  'tilewright-tool-picker': picker,
  'tilewright-tool-select': select,
  'tilewright-icon-folder': folder,
  'tilewright-icon-picture': picture,
  'tilewright-icon-crate': crate,
  'tilewright-icon-book': book,
});
