// Prints the CSS of the pixel-rounded corners (corner-round and corner-round-N).
// Nothing runs in the browser and nothing is built for the user of the library:
// run this once, paste the output in src/components/corner.css.
//
//   node tools/corner-round.mjs
//
// A corner is described by its profile: for each row of pixels, starting from
// the top, how many pixels are cut on the side. It ends with 0, and it must be
// symmetric (the same list read by columns). The profiles below are quarter
// circles: a pixel is kept when its center is inside the circle.
//
//   [2, 1, 0]             [3, 1, 1, 0]          [4, 2, 1, 1, 0]
//     . . # #               . . . # #             . . . . # #
//     . # o o               . # # o o             . . # # o o
//     # o o o               . # o o o             . # o o o o
//                           # o o o o             . # o o o o
//                                                 # o o o o o
//
// To add a size: add its profile to PROFILES, run the script, paste.

const PROFILES = {
  2: [2, 1, 0], // corner-round, the default
  3: [3, 1, 1, 0],
  4: [4, 2, 1, 1, 0],
  5: [5, 3, 2, 1, 1, 0],
};

const B = 'var(--pix-border-size)';
const BASE = 'var(--pix-corner-base)';
/** n pixels, as a term of a calc() */
const term = (n) => (n === 1 ? B : `${n} * ${B}`);
/** n pixels, as CSS */
const px = (n) => (n === 0 ? '0px' : n === 1 ? B : `calc(${term(n)})`);
/** 100% minus n pixels */
const rest = (n) => (n === 0 ? '100%' : `calc(100% - ${term(n)})`);
/** n pixels above the base */
const lift = (n) => (n === 0 ? BASE : `calc(${term(n)} + ${BASE})`);

function check(size, profile) {
  const rows = profile.indexOf(0);
  if (rows < 1 || profile.slice(rows).some((v) => v !== 0)) throw new Error(`${size}: a profile ends with a single 0`);
  for (let c = 0; c < profile.length; c++) {
    const firstRow = profile.findIndex((v) => v <= c);
    if (firstRow !== profile[c]) throw new Error(`${size}: the profile is not symmetric at column ${c}`);
  }
  if (profile[rows - 1] !== 1) throw new Error(`${size}: the last step must be one pixel wide`);
  return rows;
}

/**
 * A corner-round element has a transparent border, `rows` pixels thick above
 * and below and one pixel thick on the sides: that is the room the corner
 * takes, inside the box. Its ::after covers the whole border box and draws
 * everything, the two side lines included: every x below is counted from the
 * border box, like the profile.
 */
function build(profile) {
  const rows = profile.indexOf(0);
  const inset = profile.slice(0, rows);

  // outline of the shape, clockwise from the top left
  // (row `rows` is the first one that is not cut: the side of the box)
  const pts = [];
  for (let r = 0; r <= rows; r++) pts.push([rest(profile[r]), px(r)], [rest(profile[r]), px(r + 1)]); // top right, going down
  for (let r = rows; r >= 0; r--) pts.push([rest(profile[r]), rest(r + 1)], [rest(profile[r]), rest(r)]); // bottom right
  for (let r = 0; r <= rows; r++) pts.push([px(profile[r]), rest(r)], [px(profile[r]), rest(r + 1)]); // bottom left, going up
  for (let r = rows; r >= 0; r--) pts.push([px(profile[r]), px(r + 1)], [px(profile[r]), px(r)]); // top left
  // drop the points that sit on a straight line between their neighbors
  const corners = pts.filter((p, i) => {
    const a = pts[(i + pts.length - 1) % pts.length];
    const b = pts[(i + 1) % pts.length];
    return !(a[0] === p[0] && p[0] === b[0]) && !(a[1] === p[1] && p[1] === b[1]);
  });
  // The four straight sides are not cut by the shape but by the box itself, which the browser snaps to the
  // pixels of the screen: the outline passes one pixel outside of them. On a box that is not a whole number
  // of pixels wide (text rarely is), cutting exactly on the side would blur the last column of the line.
  const out = (v) => (v === '0px' ? '-1px' : v === '100%' ? 'calc(100% + 1px)' : v);
  const clip = `polygon(${corners.map((p) => p.map(out).join(' ')).join(', ')})`;

  // border pixels of one corner, as rectangles { x, y, w, h, line }.
  // Row 0 is the long top (or bottom) line. In the other rows a pixel takes the
  // color of the top line when it is past the diagonal, of the side otherwise:
  // the two colors meet like the mitre of a CSS border.
  const cells = [];
  for (let r = 1; r < rows; r++) {
    const last = Math.max(profile[r], profile[r - 1] - 1);
    for (let c = profile[r]; c <= last; c++) cells.push({ x: c, y: r, w: 1, h: 1, line: c > r });
  }
  const merged = [];
  for (const cell of cells) {
    const left = merged.find((m) => m.line === cell.line && m.y === cell.y && m.h === 1 && m.x + m.w === cell.x);
    if (left) left.w++;
    else merged.push({ ...cell });
  }
  const rects = [];
  for (const m of merged) {
    const above = rects.find((q) => q.line === m.line && q.x === m.x && q.w === m.w && q.y + q.h === m.y);
    if (above) above.h++;
    else rects.push({ ...m });
  }

  // Every layer starts from an edge of the box and runs through the part that
  // the clip-path cuts off, instead of stopping where the shape stops: a
  // button is rarely a whole number of pixels wide, and a layer that ends
  // exactly on the cut can miss it by a fraction of a pixel.
  const layer = (color, pos, w, h) => `linear-gradient(${color}, ${color}) ${pos} / ${w} ${h} no-repeat`;
  const edge = (name) => `var(--pix-edge-${name})`;
  const layers = [];

  // the base of a button with a base (btn-depth): the same shape, lower by
  // --pix-corner-base. First in the list, so painted over the layers below
  // where they run through it. Nothing shows while that height is 0.
  const baseColor = 'var(--pix-corner-base-color)';
  layers.push(layer(baseColor, 'left 0px bottom 0px', '100%', BASE));
  // r = rows is the base of the two side lines
  for (let r = 1; r <= rows; r++) {
    if (profile[r - 1] === profile[r]) continue;
    for (const side of ['left', 'right']) layers.push(layer(baseColor, `${side} 0px bottom 0px`, px(profile[r - 1]), lift(r)));
  }

  layers.push(layer(edge('top'), 'left 0px top 0px', '100%', B));
  layers.push(layer(edge('bottom'), 'left 0px bottom 0px', '100%', lift(1)));
  for (const q of rects) {
    const first = q.x === inset[q.y]; // the outermost pixels of their rows
    const x = first ? 0 : q.x;
    const w = first ? q.x + q.w : q.w;
    for (const side of ['left', 'right']) {
      layers.push(layer(edge(q.line ? 'top' : side), `${side} ${px(x)} top 0px`, px(w), px(q.y + q.h)));
      layers.push(layer(edge(q.line ? 'bottom' : side), `${side} ${px(x)} bottom 0px`, px(w), lift(q.y + q.h)));
    }
  }
  // the two side lines, last: under everything above, and the clip-path cuts
  // them where the corner starts
  for (const side of ['left', 'right']) layers.push(layer(edge(side), `${side} 0px top 0px`, B, '100%'));
  return { rows, clip, layers };
}

const declarations = (size, indent) => {
  const { rows, clip, layers } = build(PROFILES[size]);
  const pad = ' '.repeat(indent);
  return [
    `${pad}--pix-round: ${rows};`,
    `${pad}--pix-round-clip: ${clip};`,
    `${pad}--pix-round-layers:`,
    layers.map((l) => `${pad}  ${l}`).join(',\n') + ';',
  ].join('\n');
};

for (const [size, profile] of Object.entries(PROFILES)) check(size, profile);

console.log('    /* corner-round: profile ' + PROFILES[2].join(' ') + ' (generated by tools/corner-round.mjs) */');
console.log(declarations(2, 4));
console.log('\n/* ---- generated by tools/corner-round.mjs, do not edit by hand ---- */');
for (const size of Object.keys(PROFILES)) {
  console.log(`\n/* profile ${PROFILES[size].join(' ')} */`);
  console.log(`@utility corner-round-${size} {\n${declarations(size, 2)}\n}`);
}
console.log('\n/* ---- end of the generated part ---- */');
