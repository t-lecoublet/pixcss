/*
 * The work of the frame maker (/docs/frame-maker), without any interface:
 * cut a small pixel-art picture into a 9-slice frame and write its CSS.
 *
 * An image here is { w, h, data } with data a Uint8ClampedArray of RGBA bytes,
 * the layout of ImageData.
 */

export const blank = (w, h) => ({ w, h, data: new Uint8ClampedArray(w * h * 4) });

export function crop(im, x0, y0, x1, y1) {
  const out = blank(Math.max(0, x1 - x0), Math.max(0, y1 - y0));
  for (let y = 0; y < out.h; y++) {
    const from = ((y0 + y) * im.w + x0) * 4;
    out.data.set(im.data.subarray(from, from + out.w * 4), y * out.w * 4);
  }
  return out;
}

export function paste(target, im, x0, y0) {
  for (let y = 0; y < im.h; y++) target.data.set(im.data.subarray(y * im.w * 4, (y + 1) * im.w * 4), ((y0 + y) * target.w + x0) * 4);
}

/** A copy with the pixel (x, y) read at source(x, y) = [sx, sy]. */
function remap(im, w, h, source) {
  const out = blank(w, h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const [sx, sy] = source(x, y);
      const from = (sy * im.w + sx) * 4;
      out.data.set(im.data.subarray(from, from + 4), (y * w + x) * 4);
    }
  return out;
}

export const flipH = (im) => remap(im, im.w, im.h, (x, y) => [im.w - 1 - x, y]);
export const flipV = (im) => remap(im, im.w, im.h, (x, y) => [x, im.h - 1 - y]);
const transpose = (im) => remap(im, im.h, im.w, (x, y) => [y, x]);

const alpha = (im, x, y) => im.data[(y * im.w + x) * 4 + 3];

/** The image without its empty margins. */
export function trim(im) {
  let x0 = im.w, y0 = im.h, x1 = -1, y1 = -1;
  for (let y = 0; y < im.h; y++)
    for (let x = 0; x < im.w; x++)
      if (alpha(im, x, y)) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
  return x1 < 0 ? im : crop(im, x0, y0, x1 + 1, y1 + 1);
}

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

/**
 * How many image pixels make one pixel of the drawing: 1 for real pixel art,
 * 4 for pixel art saved four times bigger. It is the greatest common divisor
 * of the lengths of every run of identical pixels, along the rows and columns.
 */
export function pixelSize(im) {
  const view = new Uint32Array(im.data.buffer, im.data.byteOffset, im.w * im.h);
  let size = gcd(im.w, im.h);
  const scan = (count, length, index) => {
    for (let a = 0; a < count && size > 1; a++) {
      let run = 1;
      for (let b = 1; b <= length; b++) {
        if (b < length && view[index(a, b)] === view[index(a, b - 1)]) run++;
        else {
          size = gcd(size, run);
          run = 1;
        }
      }
    }
  };
  scan(im.h, im.w, (y, x) => y * im.w + x);
  scan(im.w, im.h, (x, y) => y * im.w + x);
  return size;
}

/** One pixel out of n in each direction. */
export const shrink = (im, n) => (n > 1 ? remap(im, Math.floor(im.w / n), Math.floor(im.h / n), (x, y) => [x * n, y * n]) : im);

/**
 * Thickness of the frame on each side: the distance from the edge of the image
 * to the empty area found in its middle. null when the middle is not empty.
 */
export function thickness(im) {
  const seen = new Uint8Array(im.w * im.h);
  const stack = [[im.w >> 1, im.h >> 1]];
  let x0 = im.w, y0 = im.h, x1 = -1, y1 = -1;
  while (stack.length) {
    const [x, y] = stack.pop();
    if (x < 0 || y < 0 || x >= im.w || y >= im.h || seen[y * im.w + x] || alpha(im, x, y)) continue;
    seen[y * im.w + x] = 1;
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
    stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  // an empty middle that reaches the edge of the image is not a hole
  if (x1 < 0 || x0 === 0 || y0 === 0 || x1 === im.w - 1 || y1 === im.h - 1) return null;
  return { t: y0, r: im.w - 1 - x1, b: im.h - 1 - y1, l: x0 };
}

/**
 * Where the plain part of a side begins and ends. `patterns` describes each
 * line across the side (which of its pixels are filled); the plain part is the
 * run of lines, around the middle, that share the most common pattern.
 * Returns [lines before the run, lines after it].
 */
function plainRun(patterns) {
  const n = patterns.length;
  const count = new Map();
  for (let i = Math.floor(n / 3); i < Math.ceil((n * 2) / 3); i++) count.set(patterns[i], (count.get(patterns[i]) ?? 0) + 1);
  const usual = [...count].sort((a, b) => b[1] - a[1])[0][0];
  // the line that has the usual pattern, nearest to the middle
  let start = -1;
  for (let d = 0; d < n && start < 0; d++) {
    for (const i of [(n >> 1) - d, (n >> 1) + d]) if (i >= 0 && i < n && patterns[i] === usual) start = i;
  }
  let end = start;
  while (start > 0 && patterns[start - 1] === usual) start--;
  while (end < n - 1 && patterns[end + 1] === usual) end++;
  return [start, n - 1 - end];
}

/**
 * Cut lines to start from. A corner is at least as wide as the frame is thick,
 * and it goes on as long as the outline of the frame keeps changing: a plate
 * or an ornament wider than the bars stays whole. Without a hole in the
 * middle, a third of the image.
 */
export function guessCuts(im) {
  const thick = thickness(im);
  const fit = (value, size) => Math.max(1, Math.min(value, Math.floor((size - 1) / 2)));
  if (!thick) {
    const x = fit(Math.round(im.w / 3), im.w);
    const y = fit(Math.round(im.h / 3), im.h);
    return { t: y, r: x, b: y, l: x };
  }
  // which pixels of a column (or row) are filled, on one half of the image
  const filled = (count, from, to, pixel) => {
    const out = [];
    for (let a = 0; a < count; a++) {
      let pattern = '';
      for (let b = from; b < to; b++) pattern += pixel(a, b) ? '1' : '0';
      out.push(pattern);
    }
    return out;
  };
  const halfH = im.h >> 1, halfW = im.w >> 1;
  const column = (x, y) => alpha(im, x, y), row = (y, x) => alpha(im, x, y);
  const top = plainRun(filled(im.w, 0, halfH, column));
  const bottom = plainRun(filled(im.w, im.h - halfH, im.h, column));
  const left = plainRun(filled(im.h, 0, halfW, row));
  const right = plainRun(filled(im.h, im.w - halfW, im.w, row));
  // an outline that never settles (spikes, straw) says nothing: keep the thickness
  const corner = (a, b, least, size) => {
    const found = Math.max(a, b, least);
    return fit(found > size * 0.45 ? least : found, size);
  };
  return {
    t: corner(left[0], right[0], thick.t, im.h),
    r: corner(top[1], bottom[1], thick.r, im.w),
    b: corner(left[1], right[1], thick.b, im.h),
    l: corner(top[0], bottom[0], thick.l, im.w),
  };
}

/** Keep the cut lines inside the image, with one pixel of edge between them at least. `moved`: the sides just changed. */
export function clampCuts(im, cuts, moved = '') {
  const whole = (value) => Math.max(0, Math.round(Number(value) || 0));
  let { t, r, b, l } = { t: whole(cuts.t), r: whole(cuts.r), b: whole(cuts.b), l: whole(cuts.l) };
  // of two facing lines, the one that was just moved is the one that gives way
  if (moved.includes('l')) {
    r = Math.min(r, im.w - 1);
    l = Math.min(l, im.w - 1 - r);
  } else {
    l = Math.min(l, im.w - 1);
    r = Math.min(r, im.w - 1 - l);
  }
  if (moved.includes('t')) {
    b = Math.min(b, im.h - 1);
    t = Math.min(t, im.h - 1 - b);
  } else {
    t = Math.min(t, im.h - 1);
    b = Math.min(b, im.h - 1 - t);
  }
  return { t, r, b, l };
}

/** A piece of horizontal edge, rewritten: 'keep', 'mirror' or 'line'. */
function edge(piece, mode) {
  if (mode === 'line') {
    // the most common column, alone: a plain edge that stretches
    const count = new Map();
    let best = 0, most = 0;
    for (let x = 0; x < piece.w; x++) {
      let key = '';
      for (let y = 0; y < piece.h; y++) key += piece.data.subarray((y * piece.w + x) * 4, (y * piece.w + x) * 4 + 4).join(',') + ';';
      const n = (count.get(key) ?? 0) + 1;
      count.set(key, n);
      if (n > most) {
        most = n;
        best = x;
      }
    }
    return crop(piece, best, 0, best + 1, piece.h);
  }
  if (mode === 'mirror' && piece.w > 2) {
    // the piece then its mirror, without repeating the two end columns: it tiles without a seam
    const out = blank(piece.w * 2 - 2, piece.h);
    paste(out, piece, 0, 0);
    paste(out, crop(flipH(piece), 1, 0, piece.w - 1, piece.h), piece.w, 0);
    return out;
  }
  return piece;
}

/**
 * Build the frame image from the source and the cut lines.
 *   symmetry  'none'  the four corners as drawn
 *             'lr'    the left half mirrored on the right
 *             'x4'    the top left corner on the four corners
 *   edges     'keep'  the piece between the cut lines, as drawn
 *             'mirror' that piece followed by its mirror
 *             'line'  its most common line only
 * Returns { image, slice } with slice the cut lines of the new image.
 */
export function build(source, cuts, { symmetry = 'none', edges = 'keep' } = {}) {
  const { t, r, b, l } = clampCuts(source, cuts);
  const W = source.w, H = source.h;

  let tl = crop(source, 0, 0, l, t);
  let tr = crop(source, W - r, 0, W, t);
  let bl = crop(source, 0, H - b, l, H);
  let br = crop(source, W - r, H - b, W, H);
  let top = edge(crop(source, l, 0, W - r, t), edges);
  let bottom = edge(crop(source, l, H - b, W - r, H), edges);
  let left = transpose(edge(transpose(crop(source, 0, t, l, H - b)), edges));
  let right = transpose(edge(transpose(crop(source, W - r, t, W, H - b)), edges));
  // 'line' picks the line of each side on its own: the two sides can differ, their length cannot
  const slice = { t, r, b, l };

  if (symmetry === 'lr' || symmetry === 'x4') {
    tr = flipH(tl);
    right = flipH(left);
    slice.r = l;
  }
  if (symmetry === 'x4') {
    bl = flipV(tl);
    br = flipV(tr);
    bottom = flipV(top);
    slice.b = t;
  } else if (symmetry === 'lr') {
    br = flipH(bl);
  }

  const image = blank(slice.l + top.w + slice.r, slice.t + left.h + slice.b);
  paste(image, tl, 0, 0);
  paste(image, tr, image.w - slice.r, 0);
  paste(image, bl, 0, image.h - slice.b);
  paste(image, br, image.w - slice.r, image.h - slice.b);
  paste(image, top, slice.l, 0);
  paste(image, bottom, slice.l, image.h - slice.b);
  paste(image, left, 0, slice.t);
  paste(image, right, image.w - slice.r, slice.t);
  return { image, slice };
}

/** Number of colors, and whether some pixels are half transparent. */
export function colors(im) {
  const seen = new Set();
  let partial = false;
  const view = new Uint32Array(im.data.buffer, im.data.byteOffset, im.w * im.h);
  for (let i = 0; i < view.length; i++) {
    const a = im.data[i * 4 + 3];
    if (!a) continue;
    if (a < 255) partial = true;
    seen.add(view[i]);
  }
  return { count: seen.size, partial };
}

/* ---- SVG: one <path> per color, written the shortest of three ways ----
 *   stroke  every horizontal run is a line 1 px high      M x y h n
 *   fill    rectangles (runs merged downwards)             M x y h w v h h -w z
 *   both    rectangles 2 px high or more as fill, the rest as lines
 * "#" is written %23 so the SVG can sit in a url() as it is.
 */
function colorName(r, g, b, a) {
  const hex = (n) => n.toString(16).padStart(2, '0');
  let name = hex(r) + hex(g) + hex(b);
  if (a < 255) return '%23' + name + hex(a);
  if (name[0] === name[1] && name[2] === name[3] && name[4] === name[5]) name = name[0] + name[2] + name[4];
  return '%23' + name;
}

function path(items, rectangles) {
  let d = '', cx = null, cy = null;
  for (const [x, y, w, h] of items) {
    let move = `M${x} ${y}`;
    if (cx !== null) {
      const relative = `m${x - cx} ${y - cy}`;
      if (relative.length < move.length) move = relative;
    }
    d += move + (rectangles ? `h${w}v${h}h-${w}z` : `h${w}`);
    cx = rectangles ? x : x + w;
    cy = y;
  }
  return d;
}

export function toSvg(im) {
  // runs of each color, in reading order
  const runsOf = new Map();
  const pixels = new Map();
  for (let y = 0; y < im.h; y++) {
    let x = 0;
    while (x < im.w) {
      const i = (y * im.w + x) * 4;
      const [r, g, b, a] = im.data.subarray(i, i + 4);
      if (!a) {
        x++;
        continue;
      }
      const x0 = x;
      while (x < im.w) {
        const j = (y * im.w + x) * 4;
        if (im.data[j] !== r || im.data[j + 1] !== g || im.data[j + 2] !== b || im.data[j + 3] !== a) break;
        x++;
      }
      const key = colorName(r, g, b, a);
      if (!runsOf.has(key)) {
        runsOf.set(key, []);
        pixels.set(key, 0);
      }
      runsOf.get(key).push([x0, y, x - x0]);
      pixels.set(key, pixels.get(key) + x - x0);
    }
  }

  const fills = [], strokes = [];
  // the most used colors first (Array.prototype.sort is stable)
  for (const key of [...runsOf.keys()].sort((a, b) => pixels.get(b) - pixels.get(a))) {
    const runs = runsOf.get(key);
    // merge the runs that have the same start and length on consecutive rows
    const open = new Map(), rects = [];
    for (const [x, y, n] of runs) {
      const rect = open.get(x + ':' + n);
      if (rect && rect[1] + rect[3] === y) rect[3]++;
      else {
        const fresh = [x, y, n, 1];
        open.set(x + ':' + n, fresh);
        rects.push(fresh);
      }
    }
    const tall = rects.filter((rect) => rect[3] > 1);
    const flat = rects.filter((rect) => rect[3] === 1);
    const options = [
      [[], [`<path stroke="${key}" d="${path(runs, false)}"/>`]],
      [[`<path fill="${key}" d="${path(rects, true)}"/>`], []],
    ];
    if (tall.length && flat.length) options.push([[`<path fill="${key}" d="${path(tall, true)}"/>`], [`<path stroke="${key}" d="${path(flat, false)}"/>`]]);
    const length = (option) => option[0].join('').length + option[1].join('').length;
    let best = options[0];
    for (const option of options) if (length(option) < length(best)) best = option;
    fills.push(...best[0]);
    strokes.push(...best[1]);
  }
  let body = fills.join('');
  if (strokes.length) body += `<g transform="translate(0 .5)">${strokes.join('')}</g>`;
  return `<svg width="${im.w}" height="${im.h}" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

/* ---- CSS ---- */

/** Four sides written the short way: 1, 2, 3 or 4 values. */
export function sides({ t, r, b, l }, write = String) {
  let values = [t, r, b, l];
  if (t === r && r === b && b === l) values = [t];
  else if (t === b && r === l) values = [t, r];
  else if (r === l) values = [t, r, b];
  return values.map(write).join(' ');
}

/**
 * The declarations of the frame. The frame is drawn `scale` screen pixels for
 * one pixel of the image; `overlap` is how many image pixels of its inner side
 * cover the element (the rest sticks out).
 *   variable true   sizes follow --pix-frame-scale, as the frames of the library do
 *            false  sizes written in px
 */
export function declarations({ url, slice, thick, repeat, scale, overlap = 2, variable = true, pixelated = false }) {
  const size = (value) => {
    if (!value) return '0';
    return variable ? `calc(${value}px * var(--pix-frame-scale, ${scale}))` : `${value * scale}px`;
  };
  const out = { t: Math.max(0, thick.t - overlap), r: Math.max(0, thick.r - overlap), b: Math.max(0, thick.b - overlap), l: Math.max(0, thick.l - overlap) };
  const list = [
    ['border-image-source', `url('${url}')`],
    ['border-image-slice', sides(slice)],
    ['border-image-width', sides(slice, size)],
    ['border-image-outset', sides(out, size)],
    ['border-image-repeat', repeat],
  ];
  if (pixelated) list.push(['image-rendering', 'pixelated']);
  return list;
}

const block = (list, indent) => list.map(([property, value]) => `${indent}${property}: ${value};`).join('\n');

/** For a project that uses PIX CSS: a utility next to the frames of the library. */
export const utilityCss = (name, list) => `@utility border-custom-${name} {\n  &::before {\n${block(list, '    ')}\n  }\n}`;

/** For any page: the frame and the layer it is drawn on, in one class. */
export const plainCss = (name, list) =>
  `.${name} {\n  position: relative;\n}\n\n.${name}::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n  border: 1px solid transparent;\n  pointer-events: none;\n${block(list, '  ')}\n}`;

/** A name that is safe in a class: lowercase letters, digits and dashes. */
export const className = (text) =>
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'frame';

/** A small wooden frame drawn by this code, so the tool has something to show before a file is loaded. */
export function sample() {
  const W = 40, H = 36;
  const im = blank(W, H);
  const ink = [58, 32, 22], wood = [176, 112, 62], light = [214, 152, 92], dark = [130, 78, 44], iron = [92, 96, 110], shine = [200, 206, 218];
  const set = (x, y, c) => im.data.set([c[0], c[1], c[2], 255], (y * W + x) * 4);
  const box = (x0, y0, x1, y1, c) => {
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) set(x, y, c);
  };
  // the four bars, 7 px thick: outline, light top, dark bottom
  const bar = (x0, y0, x1, y1, horizontal) => {
    box(x0, y0, x1, y1, ink);
    box(x0 + 1, y0 + 1, x1 - 1, y1 - 1, wood);
    if (horizontal) {
      box(x0 + 1, y0 + 1, x1 - 1, y0 + 2, light);
      box(x0 + 1, y1 - 2, x1 - 1, y1 - 1, dark);
    } else {
      box(x0 + 1, y0 + 1, x0 + 2, y1 - 1, light);
      box(x1 - 2, y0 + 1, x1 - 1, y1 - 1, dark);
    }
  };
  bar(4, 2, W - 4, 9, true);
  bar(4, H - 9, W - 4, H - 2, true);
  bar(2, 4, 9, H - 4, false);
  bar(W - 9, 4, W - 2, H - 4, false);
  // a grain mark on each bar, away from the corners
  for (const [x, y] of [[17, 5], [18, 5], [19, 5], [24, 6], [25, 6]]) {
    set(x, y, dark);
    set(x, H - 1 - y, dark);
  }
  for (const [x, y] of [[5, 16], [5, 17], [5, 18], [6, 22]]) {
    set(x, y, dark);
    set(W - 1 - x, y, dark);
  }
  // a square plate with a nail on each corner
  for (const [cx, cy] of [[0, 0], [W - 11, 0], [0, H - 11], [W - 11, H - 11]]) {
    box(cx, cy, cx + 11, cy + 11, ink);
    box(cx + 1, cy + 1, cx + 10, cy + 10, dark);
    box(cx + 1, cy + 1, cx + 10, cy + 2, wood);
    box(cx + 4, cy + 4, cx + 7, cy + 7, ink);
    set(cx + 5, cy + 5, iron);
    set(cx + 4, cy + 4, shine);
  }
  return im;
}
