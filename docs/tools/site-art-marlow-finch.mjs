// Three more pieces for the wall of the Marlow Finch portfolio (/docs/sites):
// a night train on a viaduct, two koi seen from above, a cat at a window in
// the rain. Computed scenes, with a seeded random generator: a run always
// gives the same pictures.
//
//   node tools/site-art-marlow-finch.mjs
import { grid, put, rect, disc, line, sky, ridge, rng, sprite, paste, flip, write } from './site-art-kit.mjs';

const INK = '#1b1524';

/** "Last train": a lit train on a stone viaduct, under a big moon */
function train() {
  const W = 128, H = 60, g = grid(W, H), rand = rng(31);
  sky(g, ['#0b1030', '#111a45', '#1a2a63', '#27407f', '#3a5c9c', '#5c8dff'], 46);
  for (let i = 0; i < 60; i++) put(g, Math.floor(rand() * W), Math.floor(rand() * 26), i % 5 ? '#f4f1ea' : '#f7e9a0');
  disc(g, 30, 13, 8, '#f7e9a0'); disc(g, 27, 10, 2, '#f2dc8a'); disc(g, 33, 16, 1, '#f2dc8a');
  // hills, far and near
  const far = ridge(rand, W, 10, { max: 16, min: 5, up: 2 });
  for (let x = 0; x < W; x++) rect(g, x, 46 - far[x], 1, far[x], '#1a2a63');
  const near = ridge(rng(5), W, 5, { max: 9, min: 2, up: 2, step: 3 });
  for (let x = 0; x < W; x++) rect(g, x, 46 - near[x], 1, near[x], '#111a45');
  // the river
  rect(g, 0, 46, W, 14, '#0f2a5c');
  for (let i = 0; i < 46; i++) { const y = 47 + Math.floor(rand() * 13); rect(g, Math.floor(rand() * W), y, 2 + Math.floor(rand() * 5), 1, y % 2 ? '#27407f' : '#3a5c9c'); }
  for (let y = 47; y < 60; y += 2) rect(g, 27 + Math.floor(rand() * 3), y, 5 + Math.floor(rand() * 4), 1, '#f7e9a0');
  // the viaduct: a deck and round arches
  const stone = '#2a2530', shade = '#1e1a24';
  rect(g, 0, 30, W, 3, stone); rect(g, 0, 33, W, 1, shade);
  for (let x = 6; x < W; x += 20) {
    rect(g, x, 34, 6, 22, stone); rect(g, x + 5, 34, 1, 22, shade);
    rect(g, x - 1, 55, 8, 2, stone);
  }
  for (let x = 12; x < W; x += 20) {
    // the spandrels: the stone between the top of an arch and the deck
    for (let i = 0; i < 14; i++) {
      const dx = Math.abs(i - 6.5), rise = Math.round(Math.sqrt(Math.max(0, 49 - dx * dx)));
      rect(g, x + i, 34, 1, 8 - rise, stone);
    }
  }
  // the train: an engine and four cars, their windows lit
  const body = '#f25c54', dark = '#9c2f2b', lit = '#f7e9a0';
  for (let c = 0; c < 4; c++) {
    const x = 14 + c * 19;
    rect(g, x, 23, 17, 6, body); rect(g, x, 22, 17, 1, dark); rect(g, x, 28, 17, 1, dark);
    for (let i = 0; i < 4; i++) rect(g, x + 2 + i * 4, 24, 2, 2, lit);
    rect(g, x + 2, 29, 3, 1, INK); rect(g, x + 12, 29, 3, 1, INK); rect(g, x + 17, 26, 2, 1, INK);
  }
  const iron = '#3d3550', rim = '#5b5272';
  rect(g, 90, 19, 7, 10, iron); rect(g, 89, 18, 9, 1, rim); rect(g, 91, 21, 4, 3, lit);
  rect(g, 97, 23, 13, 6, iron); rect(g, 97, 23, 13, 1, rim); rect(g, 100, 25, 1, 3, rim); rect(g, 104, 25, 1, 3, rim);
  rect(g, 105, 19, 3, 4, iron); rect(g, 104, 18, 5, 1, rim);
  rect(g, 110, 26, 2, 3, iron); rect(g, 112, 28, 2, 1, iron); rect(g, 110, 24, 1, 2, '#f2c14e');
  for (let i = 0; i < 12; i++) if (i % 2 === 0) rect(g, 112 + i, 25 + Math.floor(i / 4), 1, 1 + Math.floor(i / 3), '#f7e9a0');
  rect(g, 92, 29, 3, 1, INK); rect(g, 99, 29, 3, 1, INK); rect(g, 105, 29, 3, 1, INK);
  // the steam, blown back over the cars
  [[106, 15, 1], [103, 13, 2], [98, 11, 2], [92, 10, 3], [85, 9, 3], [77, 9, 2], [70, 10, 2], [64, 11, 1]].forEach(([x, y, r]) => disc(g, x, y, r, '#aab9d6'));
  [[102, 12, 1], [96, 10, 1], [90, 9, 2], [83, 8, 2], [76, 8, 1]].forEach(([x, y, r]) => disc(g, x, y, r, '#dfe6f4'));
  return g;
}

const KOI = sprite([
  '....oo......',
  '...owwo.....',
  '..owwwro....',
  '..owrrwo....',
  '.owwrwwo..o.',
  '.owwwwwwooo.',
  '.owwrrwwwo..',
  '..owwrwwooo.',
  '..owwwwo..o.',
  '...owwo.....',
  '....oo......',
], { o: '#c9482f', w: '#f4f1ea', r: '#f25c54' });

/** "Two koi": a pond from above, lily pads and two fish */
function koi() {
  const W = 64, H = 64, g = grid(W, H, '#1f5d7a'), rand = rng(12);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if ((x + y * 3) % 11 === 0 && rand() < 0.5) put(g, x, y, '#2f7d96');
  // rings on the water
  const ring = (cx, cy, r, c) => { for (let a = 0; a < 64; a++) { const t = (a / 64) * Math.PI * 2; if (a % 4 !== 3) put(g, Math.round(cx + Math.cos(t) * r), Math.round(cy + Math.sin(t) * r * 0.8), c); } };
  ring(22, 40, 9, '#3f97ad'); ring(22, 40, 14, '#2f7d96'); ring(47, 20, 7, '#3f97ad');
  // the fish, one turned the other way
  paste(g, KOI, 12, 30, 2);
  const second = flip(KOI).map((row) => row.map((c) => (c === '#f25c54' ? '#f2c14e' : c === '#c9482f' ? '#b8741f' : c)));
  paste(g, second, 33, 9, 2);
  // lily pads: a disc with a notch, and one flower
  const pad = (cx, cy, r, notch) => {
    disc(g, cx, cy, r, (i, j) => (i * i + j * j > (r - 1) * (r - 1) ? '#2f6b3f' : '#4f9a57'));
    for (let i = 0; i <= r; i++) { put(g, cx + i * notch[0], cy + i * notch[1], '#1f5d7a'); if (i > 1) put(g, cx + i * notch[0] + notch[1], cy + i * notch[1] + notch[0], '#1f5d7a'); }
    put(g, cx - 1, cy - 1, '#7fc27a');
  };
  pad(50, 48, 8, [1, 0]); pad(38, 56, 5, [0, -1]); pad(9, 12, 6, [1, 1]); pad(57, 33, 4, [-1, 0]); pad(18, 59, 4, [0, -1]);
  disc(g, 48, 46, 3, '#f6b7c9'); disc(g, 48, 46, 1, '#f7e9a0'); put(g, 45, 46, '#f4f1ea'); put(g, 51, 46, '#f4f1ea'); put(g, 48, 43, '#f4f1ea'); put(g, 48, 49, '#f4f1ea');
  return g;
}

/** "Tuesday, rain": a cat on a sill, seen from the room */
function rain() {
  const W = 48, H = 64, g = grid(W, H, '#e9dcc3'), rand = rng(44);
  // wallpaper: a small repeated dot
  for (let y = 2; y < H; y += 6) for (let x = (y % 12 ? 2 : 5); x < W; x += 6) put(g, x, y, '#d9c8a8');
  // the window: a view of roofs under a grey sky
  const x0 = 7, y0 = 6, w = 34, h = 40;
  rect(g, x0 - 2, y0 - 2, w + 4, h + 4, '#6b4a34');
  const view = grid(w, h);
  sky(view, ['#5d6f8c', '#7286a3', '#8fa2bb', '#aab9cc'], 30);
  const roofs = ridge(rng(8), w, 9, { max: 14, min: 5, up: 3, step: 4, flat: 0.1 });
  for (let x = 0; x < w; x++) rect(view, x, h - roofs[x], 1, roofs[x], '#3a4660');
  [[4, 31], [5, 35], [14, 33], [22, 36], [29, 32], [30, 36]].forEach(([x, y]) => rect(view, x, y, 2, 2, '#f2c14e'));
  rect(view, 18, h - roofs[18] - 4, 2, 4, '#3a4660');
  for (let i = 0; i < 46; i++) { const x = Math.floor(rand() * w), y = Math.floor(rand() * (h - 3)); put(view, x, y, '#d7e2ef'); put(view, x - 1, y + 1, '#d7e2ef'); if (i % 3 === 0) put(view, x - 2, y + 2, '#d7e2ef'); }
  paste(g, view, x0, y0);
  rect(g, x0 + w / 2 - 1, y0, 2, h, '#6b4a34'); rect(g, x0, y0 + 17, w, 2, '#6b4a34');
  rect(g, x0 - 2, y0 - 2, w + 4, 1, '#8a6446'); rect(g, x0 - 2, y0 - 2, 1, h + 4, '#8a6446');
  // the sill
  rect(g, 2, y0 + h + 2, W - 4, 3, '#8a6446'); rect(g, 2, y0 + h + 5, W - 4, 1, '#6b4a34'); rect(g, 4, y0 + h + 6, W - 8, 1, '#cdbb9a');
  // the cat, from behind: a body, a head, two ears, a tail along the sill
  const fur = '#e08a3c', stripe = '#b8642a';
  for (let y = 0; y < 13; y++) { const half = [3, 4, 5, 5, 6, 6, 6, 7, 7, 7, 7, 7, 6][y]; rect(g, 19 - half, 35 + y, half * 2, 1, fur); }
  disc(g, 19, 31, 4, fur); rect(g, 15, 25, 2, 3, fur); rect(g, 21, 25, 2, 3, fur); put(g, 15, 25, stripe); put(g, 22, 25, stripe);
  [[36, 6], [39, 8], [42, 9]].forEach(([y, n]) => rect(g, 19 - n / 2, y, n, 1, stripe));
  rect(g, 25, 46, 9, 2, fur); rect(g, 33, 44, 2, 3, fur); put(g, 34, 44, stripe); rect(g, 28, 46, 2, 2, stripe);
  // a plant in a pot
  rect(g, 34, 41, 7, 7, '#c9482f'); rect(g, 33, 40, 9, 2, '#f25c54'); rect(g, 35, 47, 5, 1, '#9c2f2b');
  const leaf = '#3f8a4d', light = '#6fb86a';
  line(g, 37, 40, 37, 31, leaf); line(g, 37, 36, 33, 31, leaf); line(g, 37, 35, 42, 29, leaf); line(g, 37, 38, 41, 35, leaf);
  [[33, 30], [42, 28], [37, 30], [41, 34]].forEach(([x, y]) => { rect(g, x - 1, y, 3, 2, leaf); put(g, x, y, light); });
  // the floor line and a rug
  rect(g, 0, 58, W, 6, '#b9966b'); rect(g, 0, 58, W, 1, '#8a6446');
  rect(g, 8, 60, 32, 3, '#2f4bd8'); for (let x = 9; x < 40; x += 4) put(g, x, 61, '#f4f1ea');
  return g;
}

write({
  'marlow-finch-train': train(),
  'marlow-finch-koi': koi(),
  'marlow-finch-rain': rain(),
});
