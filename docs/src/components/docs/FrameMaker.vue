<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, shallowRef, watch, watchEffect } from 'vue';
import DocCode from './DocCode.vue';
import * as maker from '@/lib/frame-maker';

/*
 * The frame maker: load a small pixel-art frame, place the four cut lines,
 * choose how corners and edges are built, try the result on a panel and copy
 * the CSS. Everything happens in the browser, the image is not sent anywhere.
 */
const MAX_SIDE = 256;

const raw = shallowRef(maker.sample()); // the picture as loaded, without its empty margins
const pixel = ref(1); // image pixels for one pixel of the drawing
const cuts = reactive({ t: 11, r: 11, b: 11, l: 11 });
const symmetry = ref('none');
const edges = ref('keep');
const repeat = ref('round');
const scale = ref(1);
const overlap = ref(2);
const name = ref('mine');
const format = ref('svg');
const flavour = ref('tailwind');
const fill = ref('#f4e3c1');
const filled = ref(true);
const message = ref('This is a sample frame. Load your own picture to replace it.');
const failed = ref(false);
const dropping = ref(false);

const source = computed(() => maker.shrink(raw.value, Math.max(1, Math.round(pixel.value) || 1)));
const built = computed(() => maker.build(source.value, cuts, { symmetry: symmetry.value, edges: edges.value }));
const hole = computed(() => maker.thickness(built.value.image));
const thick = computed(() => hole.value ?? built.value.slice);
const palette = computed(() => maker.colors(built.value.image));
const safeName = computed(() => maker.className(name.value));

function resetCuts() {
  Object.assign(cuts, maker.guessCuts(source.value));
}

// typed values stay inside the picture
watch(
  () => [cuts.t, cuts.r, cuts.b, cuts.l, source.value],
  (now, before = []) => {
    const moved = ['t', 'r', 'b', 'l'].filter((side, index) => now[index] !== before[index]).join('');
    const fixed = maker.clampCuts(source.value, cuts, moved);
    if (fixed.t !== cuts.t || fixed.r !== cuts.r || fixed.b !== cuts.b || fixed.l !== cuts.l) Object.assign(cuts, fixed);
  },
);

/* ---- loading a picture ---- */

async function read(file) {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.drawImage(bitmap, 0, 0);
  const data = context.getImageData(0, 0, canvas.width, canvas.height);
  return { w: data.width, h: data.height, data: data.data };
}

async function load(file) {
  if (!file) return;
  failed.value = true;
  if (!file.type.startsWith('image/')) {
    message.value = 'This file is not a picture. Use a PNG with a transparent background.';
    return;
  }
  let picture;
  try {
    picture = maker.trim(await read(file));
  } catch {
    message.value = 'This picture could not be read. Use a PNG with a transparent background.';
    return;
  }
  const size = maker.pixelSize(picture);
  const small = maker.shrink(picture, size);
  if (small.w > MAX_SIDE || small.h > MAX_SIDE) {
    message.value = `This picture is ${small.w} x ${small.h} pixels. The tool is made for small pixel-art frames, ${MAX_SIDE} pixels a side at most.`;
    return;
  }
  if (small.w < 3 || small.h < 3) {
    message.value = 'This picture is empty or too small to be cut into a frame.';
    return;
  }
  failed.value = false;
  raw.value = picture;
  pixel.value = size;
  name.value = maker.className(file.name.replace(/\.[^.]+$/, ''));
  resetCuts();
  message.value =
    `${file.name}: ${small.w} x ${small.h} pixels.` +
    (size > 1 ? ` The drawing was saved ${size} times bigger: it is brought back to one pixel per pixel.` : '') +
    (maker.thickness(small) ? '' : ' Its middle is not transparent: the cut lines start at a third of the picture.');
}

function onDrop(event) {
  dropping.value = false;
  load(event.dataTransfer?.files?.[0]);
}

function onPaste(event) {
  const file = [...(event.clipboardData?.files ?? [])].find((entry) => entry.type.startsWith('image/'));
  if (file) load(file);
}

function useSample() {
  failed.value = false;
  raw.value = maker.sample();
  pixel.value = 1;
  name.value = 'mine';
  Object.assign(cuts, { t: 11, r: 11, b: 11, l: 11 });
  message.value = 'This is a sample frame. Load your own picture to replace it.';
}

/* ---- the two pictures: the source with its cut lines, the result ---- */

const editor = ref(null);
const result = ref(null);
const zoom = computed(() => Math.max(1, Math.min(12, Math.floor(400 / Math.max(source.value.w, source.value.h)))));
const resultZoom = computed(() => Math.max(1, Math.min(6, Math.floor(160 / Math.max(built.value.image.w, built.value.image.h)))));

function paint(canvas, image) {
  if (!canvas) return;
  canvas.width = image.w;
  canvas.height = image.h;
  canvas.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(image.data), image.w, image.h), 0, 0);
}

watchEffect(() => paint(editor.value, source.value));
watchEffect(() => paint(result.value, built.value.image));

// the lines are dragged; the number fields do the same from the keyboard
const lines = computed(() => {
  const z = zoom.value;
  return [
    { side: 't', style: { top: `${cuts.t * z}px` }, flat: true },
    { side: 'b', style: { top: `${(source.value.h - cuts.b) * z}px` }, flat: true },
    { side: 'l', style: { left: `${cuts.l * z}px` }, flat: false },
    { side: 'r', style: { left: `${(source.value.w - cuts.r) * z}px` }, flat: false },
  ];
});

const middle = computed(() => {
  const z = zoom.value;
  return {
    left: `${cuts.l * z}px`,
    top: `${cuts.t * z}px`,
    width: `${(source.value.w - cuts.l - cuts.r) * z}px`,
    height: `${(source.value.h - cuts.t - cuts.b) * z}px`,
  };
});

function drag(side, event) {
  const board = event.currentTarget.parentElement;
  event.currentTarget.setPointerCapture(event.pointerId);
  const move = (at) => {
    const box = board.getBoundingClientRect();
    const x = Math.round((at.clientX - box.left) / zoom.value);
    const y = Math.round((at.clientY - box.top) / zoom.value);
    const next = { ...cuts };
    if (side === 't') next.t = Math.min(y, source.value.h - 1 - cuts.b);
    if (side === 'b') next.b = Math.min(source.value.h - y, source.value.h - 1 - cuts.t);
    if (side === 'l') next.l = Math.min(x, source.value.w - 1 - cuts.r);
    if (side === 'r') next.r = Math.min(source.value.w - x, source.value.w - 1 - cuts.l);
    for (const key of 'trbl') next[key] = Math.max(0, next[key]);
    Object.assign(cuts, next);
  };
  const target = event.currentTarget;
  const stop = () => {
    target.removeEventListener('pointermove', move);
    target.removeEventListener('pointerup', stop);
    target.removeEventListener('pointercancel', stop);
  };
  target.addEventListener('pointermove', move);
  target.addEventListener('pointerup', stop);
  target.addEventListener('pointercancel', stop);
}

/* ---- the CSS ---- */

const svg = computed(() => maker.toSvg(built.value.image));

function pngUrl(image) {
  const canvas = document.createElement('canvas');
  paint(canvas, image);
  return canvas.toDataURL('image/png');
}

const url = computed(() => (format.value === 'svg' ? `data:image/svg+xml;utf8,${svg.value}` : pngUrl(built.value.image)));

const settings = computed(() => ({
  url: url.value,
  slice: built.value.slice,
  thick: thick.value,
  repeat: repeat.value,
  scale: scale.value,
  overlap: Math.max(0, Math.round(overlap.value) || 0),
  pixelated: format.value === 'png',
}));

const css = computed(() =>
  flavour.value === 'tailwind'
    ? maker.utilityCss(safeName.value, maker.declarations(settings.value))
    : maker.plainCss(safeName.value, maker.declarations({ ...settings.value, variable: false })),
);

const html = computed(() =>
  flavour.value === 'tailwind'
    ? `<div class="border-custom border-custom-${safeName.value} p-8">\n  ...\n</div>`
    : `<div class="${safeName.value}">\n  ...\n</div>`,
);

const weight = computed(() => (new Blob([css.value]).size / 1024).toFixed(1));

// the preview uses the same declarations as the copied CSS, on the ::before of border-custom
let sheet;
onMounted(() => {
  sheet = document.createElement('style');
  document.head.appendChild(sheet);
  watchEffect(() => {
    const body = maker
      .declarations(settings.value)
      .map(([property, value]) => `${property}:${value};`)
      .join('');
    sheet.textContent = `.frame-maker-preview::before{${body}}`;
  });
  window.addEventListener('paste', onPaste);
});
onBeforeUnmount(() => {
  sheet?.remove();
  window.removeEventListener('paste', onPaste);
});

// room around the panels for the part of the frame that sticks out
const room = computed(() => {
  const most = Math.max(thick.value.t, thick.value.r, thick.value.b, thick.value.l);
  return Math.max(0, most - settings.value.overlap) * scale.value + 12;
});

function download() {
  const canvas = document.createElement('canvas');
  paint(canvas, built.value.image);
  canvas.toBlob((blob) => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${safeName.value}.png`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }, 'image/png');
}

const choices = {
  symmetry: [
    ['none', 'as drawn'],
    ['lr', 'left half mirrored'],
    ['x4', 'one corner, four times'],
  ],
  edges: [
    ['keep', 'as drawn'],
    ['mirror', 'mirrored'],
    ['line', 'one line'],
  ],
  repeat: [
    ['round', 'round'],
    ['repeat', 'repeat'],
    ['stretch', 'stretch'],
  ],
};
</script>

<template>
  <div
    class="doc-example frame-maker"
    :class="{ dropping }"
    @dragover.prevent="dropping = true"
    @dragleave="dropping = false"
    @drop.prevent="onDrop"
  >
    <div class="fm-bar">
      <label class="btn btn-sm btn-[#E15F40] corner-full cursor-pointer">
        <input type="file" accept="image/*" class="sr-only" @change="load($event.target.files[0]); $event.target.value = ''" />
        Choose a picture
      </label>
      <button type="button" class="btn btn-sm btn-stone-400 corner-full" @click="useSample">Sample</button>
      <span class="font-cube">or drop a file here, or paste a picture</span>
    </div>
    <p class="fm-message font-cube" :class="{ failed }" role="status">{{ message }}</p>

    <div class="fm-work">
      <section class="fm-pane" aria-label="Cut lines">
        <h3 class="fm-title font-cube-bold">1. Cut lines</h3>
        <p class="fm-help">Drag the four lines so that each corner holds a whole ornament. What is between two lines becomes an edge. The hatched middle is not drawn.</p>
        <div class="fm-scroll">
          <div class="fm-board" :style="{ width: `${source.w * zoom}px`, height: `${source.h * zoom}px` }">
            <canvas ref="editor" class="fm-picture" aria-hidden="true"></canvas>
            <div class="fm-middle" :style="middle" aria-hidden="true"></div>
            <div
              v-for="line in lines"
              :key="line.side"
              class="fm-line"
              :class="line.flat ? 'flat' : 'upright'"
              :style="line.style"
              aria-hidden="true"
              @pointerdown.prevent="drag(line.side, $event)"
            ></div>
          </div>
        </div>
        <div class="fm-fields">
          <label v-for="[side, label, most] in [['t', 'Top', source.h], ['r', 'Right', source.w], ['b', 'Bottom', source.h], ['l', 'Left', source.w]]" :key="side" class="fm-field">
            <span class="font-cube">{{ label }}</span>
            <input v-model.number="cuts[side]" type="number" min="0" :max="most - 1" class="input input-xs corner-full w-20" />
          </label>
          <button type="button" class="btn btn-xs btn-stone-400 corner-full" @click="resetCuts">Guess</button>
        </div>
        <label class="fm-field fm-wide">
          <span class="font-cube">Picture pixels for one pixel of the drawing</span>
          <input v-model.number="pixel" type="number" min="1" max="32" class="input input-xs corner-full w-20" />
        </label>
      </section>

      <section class="fm-pane" aria-label="Options">
        <h3 class="fm-title font-cube-bold">2. Corners and edges</h3>
        <fieldset class="fm-choice">
          <legend class="font-cube">Corners</legend>
          <div class="flex flex-wrap">
            <label v-for="[value, label] in choices.symmetry" :key="value" class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
              <input v-model="symmetry" type="radio" name="fm-symmetry" class="sr-only" :value="value" /> {{ label }}
            </label>
          </div>
        </fieldset>
        <fieldset class="fm-choice">
          <legend class="font-cube">Edges</legend>
          <div class="flex flex-wrap">
            <label v-for="[value, label] in choices.edges" :key="value" class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
              <input v-model="edges" type="radio" name="fm-edges" class="sr-only" :value="value" /> {{ label }}
            </label>
          </div>
        </fieldset>
        <fieldset class="fm-choice">
          <legend class="font-cube">When the panel grows, the edges</legend>
          <div class="flex flex-wrap">
            <label v-for="[value, label] in choices.repeat" :key="value" class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
              <input v-model="repeat" type="radio" name="fm-repeat" class="sr-only" :value="value" /> {{ label }}
            </label>
          </div>
        </fieldset>
        <fieldset class="fm-choice">
          <legend class="font-cube">Screen pixels for one pixel of the frame</legend>
          <div class="flex flex-wrap">
            <label v-for="n in [1, 2, 3, 4]" :key="n" class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
              <input v-model="scale" type="radio" name="fm-scale" class="sr-only" :value="n" /> {{ n }}
            </label>
          </div>
        </fieldset>
        <label class="fm-field fm-wide">
          <span class="font-cube">Pixels of the frame that cover the panel</span>
          <input v-model.number="overlap" type="number" min="0" max="64" class="input input-xs corner-full w-20" />
        </label>

        <h3 class="fm-title fm-next font-cube-bold">The picture of the frame</h3>
        <div class="fm-result">
          <canvas
            ref="result"
            class="fm-picture fm-checker"
            :style="{ width: `${built.image.w * resultZoom}px`, height: `${built.image.h * resultZoom}px` }"
            aria-hidden="true"
          ></canvas>
          <ul class="font-cube">
            <li>{{ built.image.w }} x {{ built.image.h }} pixels, {{ palette.count }} colors</li>
            <li>frame {{ thick.t }}, {{ thick.r }}, {{ thick.b }}, {{ thick.l }} pixels thick<span v-if="!hole"> (no hole found: the cut lines are used)</span></li>
            <li v-if="palette.partial">some pixels are half transparent: they are kept as they are</li>
            <li><button type="button" class="btn btn-xs btn-stone-400 corner-full mt-1" @click="download">Download the PNG</button></li>
          </ul>
        </div>
      </section>
    </div>

    <div class="fm-bar fm-top">
      <h3 class="fm-title fm-inline font-cube-bold">3. Try it</h3>
      <label class="fm-field">
        <input v-model="filled" type="checkbox" class="checkbox checkbox-sm corner-full" />
        <span class="font-cube">panel background</span>
      </label>
      <label class="fm-field">
        <span class="sr-only">Color of the panel</span>
        <input v-model="fill" type="color" :disabled="!filled" class="fm-color" />
      </label>
      <span class="font-cube">Drag the corner of the big panel to resize it.</span>
    </div>
    <div class="doc-stage fm-stage">
      <div :style="{ padding: `${Math.ceil(room / scale)}px` }">
        <div
          class="border-custom frame-maker-preview fm-small"
          :style="{ '--pix-frame-scale': 1, backgroundColor: filled ? fill : 'transparent' }"
        >
          <span class="font-cube">x1</span>
        </div>
      </div>
      <div class="fm-resize" :style="{ padding: `${room}px` }">
        <div
          class="border-custom frame-maker-preview fm-panel"
          :style="{ '--pix-frame-scale': scale, backgroundColor: filled ? fill : 'transparent' }"
        >
          <span class="font-cube">x{{ scale }}</span>
        </div>
      </div>
    </div>

    <div class="fm-bar fm-top">
      <h3 class="fm-title fm-inline font-cube-bold">4. Copy the CSS</h3>
      <label class="fm-field">
        <span class="font-cube">Name</span>
        <input v-model="name" type="text" spellcheck="false" autocomplete="off" class="input input-xs corner-full w-36" />
      </label>
      <div class="flex">
        <label class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
          <input v-model="flavour" type="radio" name="fm-flavour" class="sr-only" value="tailwind" /> for PIX CSS
        </label>
        <label class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
          <input v-model="flavour" type="radio" name="fm-flavour" class="sr-only" value="plain" /> plain CSS
        </label>
      </div>
      <div class="flex">
        <label class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
          <input v-model="format" type="radio" name="fm-format" class="sr-only" value="svg" /> SVG
        </label>
        <label class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
          <input v-model="format" type="radio" name="fm-format" class="sr-only" value="png" /> PNG
        </label>
      </div>
      <span class="font-cube">{{ weight }} KB</span>
    </div>
    <DocCode :code="css" lang="css" label="CSS" class="fm-css" />
    <DocCode :code="html" />
  </div>
</template>

<style scoped>
.frame-maker {
  color: #1f1f1f;
  background-color: #fff8ea;
}

.frame-maker.dropping {
  outline: 4px dashed #e15f40;
  outline-offset: 4px;
}

.fm-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
  padding: 0.75rem 1rem;
}

.fm-top {
  border-top: 3px solid #421220;
}

.fm-message {
  margin: 0;
  padding: 0 1rem 0.75rem;
}

.fm-message.failed {
  color: #a3150a;
}

.fm-work {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(19rem, 100%), 1fr));
  border-top: 3px solid #421220;
}

.fm-pane {
  min-width: 0;
  padding: 1rem;
}

.fm-pane + .fm-pane {
  box-shadow: -3px -3px 0 #421220;
}

.fm-title {
  margin: 0 0 0.5rem;
  font-size: 1.15rem;
}

.fm-title.fm-inline {
  margin: 0;
}

.fm-title.fm-next {
  margin-top: 1.5rem;
}

.fm-help {
  margin: 0 0 0.75rem;
  font-size: 0.9rem;
  line-height: 1.45;
}

.fm-scroll {
  overflow-x: auto;
  padding: 6px;
}

.fm-board {
  position: relative;
  touch-action: none;
  background: repeating-conic-gradient(#0000001a 0 25%, #0000 0 50%) 0 0 / 16px 16px;
}

.fm-picture {
  display: block;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
}

.fm-checker {
  flex: none;
  background: repeating-conic-gradient(#0000001a 0 25%, #0000 0 50%) 0 0 / 16px 16px;
}

.fm-middle {
  position: absolute;
  pointer-events: none;
  background: repeating-linear-gradient(45deg, #42122033 0 2px, #0000 2px 8px);
}

/* a wide grip around a thin line */
.fm-line {
  position: absolute;
  z-index: 1;
}

.fm-line::after {
  content: '';
  position: absolute;
  background-color: #ff2d75;
  box-shadow: 0 0 0 1px #ffffffb3;
}

.fm-line.flat {
  left: -6px;
  right: -6px;
  height: 13px;
  margin-top: -6px;
  cursor: row-resize;
}

.fm-line.flat::after {
  left: 0;
  right: 0;
  top: 5px;
  height: 2px;
}

.fm-line.upright {
  top: -6px;
  bottom: -6px;
  width: 13px;
  margin-left: -6px;
  cursor: col-resize;
}

.fm-line.upright::after {
  top: 0;
  bottom: 0;
  left: 5px;
  width: 2px;
}

.fm-fields {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 0.5rem 0.75rem;
  margin-top: 0.75rem;
}

.fm-field {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.fm-fields .fm-field {
  flex-direction: column;
  align-items: flex-start;
  gap: 0.1rem;
}

.fm-wide {
  flex-wrap: wrap;
  justify-content: space-between;
  margin-top: 0.75rem;
}

.fm-choice {
  min-width: 0;
  margin: 0 0 0.75rem;
  padding: 0;
  border: 0;
}

.fm-choice legend {
  padding: 0;
  margin-bottom: 0.2rem;
}

.fm-result {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 1rem;
}

.fm-result ul {
  margin: 0;
  padding: 0;
  list-style: none;
  line-height: 1.5;
}

.fm-color {
  width: 2.25rem;
  height: 1.75rem;
  padding: 0;
  border: 2px solid #421220;
  background: none;
  cursor: pointer;
}

.fm-color:disabled {
  opacity: 0.35;
  cursor: default;
}

.fm-stage {
  align-items: flex-start;
  gap: 1.5rem;
  border-top: 3px solid #421220;
}

.fm-small {
  display: grid;
  place-items: center;
  width: 96px;
  height: 96px;
}

/* the resizable box is around the panel: the frame sticks out of the panel and must not be clipped */
.fm-resize {
  width: 24rem;
  height: 17rem;
  min-width: 8rem;
  min-height: 8rem;
  max-width: 100%;
  overflow: hidden;
  resize: both;
  outline: 1px dashed #42122066;
}

.fm-panel {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
}

.fm-css :deep(pre) {
  max-height: 16rem;
  overflow: auto;
}

.fm-css :deep(code) {
  white-space: pre-wrap;
  word-break: break-all;
}
</style>
