<script setup>
import { computed, ref, shallowRef } from 'vue';
import DocCode from './DocCode.vue';

/*
 * The frames of the library. The preview is on top and stays in view while
 * you pick: the frames are sorted in three kinds and the list scrolls in its
 * own box. The scale and the background of the preview are yours to choose,
 * and the markup under it follows.
 */
const props = defineProps({
  frames: { type: Array, required: true },
});

const kinds = [
  { id: 'simple', label: 'Simple', about: 'lines and plain bars' },
  { id: 'soft', label: 'Soft', about: 'flat shapes, a few colors' },
  { id: 'detailed', label: 'Detailed', about: 'illustrated' },
];

// 'auto' is the background suggested for the frame, 'none' leaves the box empty
const backgrounds = [
  { id: 'auto', label: 'Suggested' },
  { id: 'none', label: 'None' },
  { id: '#ffffff', label: 'White' },
  { id: '#f4e3c1', label: 'Cream' },
  { id: '#7cc4ff', label: 'Sky' },
  { id: '#1f2937', label: 'Dark' },
];

const kind = ref(kinds[0].id);
// shallow: the picked entry is compared with the entries of the list as it is
const selected = shallowRef(props.frames.find((frame) => frame.kind === kind.value) ?? props.frames[0]);
const scale = ref(1);
const background = ref('auto');
const custom = ref('#e15f40');

const shown = computed(() => props.frames.filter((frame) => frame.kind === kind.value));
const count = (id) => props.frames.filter((frame) => frame.kind === id).length;

const color = computed(() => {
  if (background.value === 'custom') return custom.value;
  return background.value.startsWith('#') ? background.value : null;
});

// dark enough for white text: relative luminance of the color
function isDark(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.3;
}

const panelStyle = computed(() => ({
  ...(selected.value.fixed ? {} : { '--pix-frame-scale': scale.value }),
  ...(color.value ? { backgroundColor: color.value, color: isDark(color.value) ? '#ffffff' : '#1f1f1f' } : {}),
}));

const code = computed(() => {
  const frame = selected.value;
  const classes = ['border-custom', frame.frame];
  if (background.value === 'auto') classes.push(frame.fill);
  else if (color.value) classes.push(`bg-[${color.value}]`, isDark(color.value) ? 'text-white' : null);
  if (!frame.fixed && scale.value !== 2) classes.push(`[--pix-frame-scale:${scale.value}]`);
  return `<div class="${classes.filter(Boolean).join(' ')} p-8">\n  ...\n</div>`;
});
</script>

<template>
  <div class="doc-example">
    <div class="doc-stage frame-stage">
      <div
        class="frame-panel border-custom"
        :class="[selected.frame, background === 'auto' ? selected.fill : null]"
        :style="panelStyle"
      >
        <strong class="font-cube-bold text-xl">{{ selected.name }}</strong>
      </div>
    </div>

    <p class="frame-about font-cube" aria-live="polite">{{ selected.about }}, {{ selected.kb }} KB</p>

    <div class="frame-bar">
      <div class="frame-option" role="radiogroup" aria-label="Background of the box">
        <span class="font-cube">Background</span>
        <div class="flex flex-wrap">
          <label
            v-for="choice in backgrounds"
            :key="choice.id"
            class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full"
            :title="choice.label"
          >
            <input v-model="background" type="radio" name="frame-background" class="sr-only" :value="choice.id" />
            <!-- a color is shown as a swatch, its name is kept for screen readers -->
            <template v-if="choice.id.startsWith('#')">
              <span class="frame-swatch" :style="{ backgroundColor: choice.id }"></span>
              <span class="sr-only">{{ choice.label }}</span>
            </template>
            <template v-else>{{ choice.label }}</template>
          </label>
          <label class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full" title="Your own color">
            <input v-model="background" type="radio" name="frame-background" class="sr-only" value="custom" />
            <input
              v-model="custom"
              type="color"
              class="frame-color"
              aria-label="Your own background color"
              @input="background = 'custom'"
              @click="background = 'custom'"
            />
            Yours
          </label>
        </div>
      </div>
      <!-- kept for a frame that has one size, hidden: the list under it stays where it is -->
      <div class="frame-option" role="radiogroup" aria-label="Screen pixels for one pixel of the frame">
        <span v-if="selected.fixed" class="font-cube opacity-70">One size only</span>
        <!-- the short word on a phone: label and buttons stay on one line -->
        <span v-else class="font-cube">
          <span class="max-sm:hidden">Screen pixels for one pixel of the frame</span>
          <span class="sm:hidden">Scale</span>
        </span>
        <div class="flex" :class="{ invisible: selected.fixed }">
          <label v-for="n in [1, 2, 3]" :key="n" class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
            <input v-model="scale" type="radio" name="frame-scale" class="sr-only" :value="n" :disabled="selected.fixed" /> {{ n }}
          </label>
        </div>
      </div>
    </div>

    <div class="frame-kinds" role="radiogroup" aria-label="Kind of frame">
      <label v-for="item in kinds" :key="item.id" class="frame-kind">
        <input v-model="kind" type="radio" name="frame-kind" class="sr-only" :value="item.id" />
        <strong class="font-cube-bold">{{ item.label }} <span class="frame-count">{{ count(item.id) }}</span></strong>
        <span class="frame-kind-about">{{ item.about }}</span>
      </label>
    </div>

    <div class="frame-grid" role="group" aria-label="Frames" tabindex="0">
      <button
        v-for="frame in shown"
        :key="frame.name"
        type="button"
        class="frame-pick"
        :aria-pressed="frame === selected"
        @click="selected = frame"
      >
        <span class="frame-square border-custom" :class="[frame.frame, frame.fill, frame.small]"></span>
        <span class="font-cube">{{ frame.name }}</span>
      </button>
    </div>

    <DocCode :code="code" />
  </div>
</template>

<style scoped>
/* one size for every frame and every scale: nothing under the preview moves when you pick */
.frame-stage {
  height: 18.5rem;
  padding: 0 2rem;
  overflow: hidden;
}

.frame-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 17rem;
  max-width: 100%;
  height: 11.5rem;
  padding: 2rem;
  text-align: center;
}

/* room for two lines, the longest description on a wide screen */
.frame-about {
  display: flex;
  align-items: center;
  min-height: 3.3em;
  margin: 0;
  padding: 0.3rem 0.75rem;
  font-size: 0.875rem;
  line-height: 1.3;
  color: #1f1f1f;
  background-color: #fff8ea;
  border-top: 3px solid #421220;
}

.frame-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
  padding: 0.5rem 0.75rem;
  color: #1f1f1f;
  background-color: #fff8ea;
  border-top: 1px solid #42122033;
}

.frame-option {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem 0.75rem;
}

.frame-swatch {
  display: inline-block;
  width: 0.9rem;
  height: 0.9rem;
  border: 1px solid #1f1f1f;
}

/* the native color button, cut down to a swatch */
.frame-color {
  width: 0.9rem;
  height: 0.9rem;
  padding: 0;
  border: 1px solid #1f1f1f;
  background: none;
  cursor: pointer;
  appearance: none;
}

.frame-color::-webkit-color-swatch-wrapper {
  padding: 0;
}

/* one rule each: a browser drops the whole rule when it does not know one of the two */
.frame-color::-webkit-color-swatch {
  border: 0;
}

.frame-color::-moz-color-swatch {
  border: 0;
}

.frame-kinds {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  color: #fbeace;
  background-color: #421220;
  border-top: 3px solid #421220;
}

.frame-kind {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding: 0.45rem 0.75rem 0.5rem;
  cursor: pointer;
  border-bottom: 4px solid transparent;
}

.frame-kind:hover {
  background-color: #ffffff14;
}

.frame-kind:has(:checked) {
  color: #421220;
  background-color: #fff8ea;
  border-bottom-color: #e15f40;
}

.frame-kind:has(:focus-visible) {
  outline: 3px solid #e15f40;
  outline-offset: -3px;
}

.frame-count {
  font-family: ui-monospace, monospace;
  font-size: 0.75rem;
  font-weight: 400;
  opacity: 0.7;
}

.frame-kind-about {
  font-size: 0.75rem;
  line-height: 1.2;
  opacity: 0.8;
}

/*
 * The list scrolls in its own box, so the preview above never leaves the
 * screen. Its height follows the window: preview, options and list fit in it
 * together: one row of frames on a low window, two at 900 pixels, three at most.
 */
.frame-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(6.5rem, 1fr));
  gap: 0.25rem;
  max-height: clamp(9.5rem, 100dvh - 35.5rem, 27rem);
  padding: 0.5rem;
  overflow: hidden auto;
  color: #1f1f1f;
  background-color: #fff8ea;
  border-bottom: 3px solid #421220;
}

.frame-grid:focus-visible {
  outline: 3px solid #e15f40;
  outline-offset: -3px;
}

.frame-pick {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.1rem;
  /* room for the part of the frame that sticks out of the square */
  padding: 1.4rem 0.25rem 0.3rem;
  cursor: pointer;
  border: 2px solid transparent;
}

.frame-pick:hover {
  background-color: #4212200f;
}

.frame-pick[aria-pressed='true'] {
  border-color: #421220;
  background-color: #e15f4026;
}

.frame-pick:focus-visible {
  outline: 3px solid #e15f40;
  outline-offset: 1px;
}

.frame-square {
  display: block;
  width: 4rem;
  height: 4rem;
}

@media (max-width: 40rem) {
  .frame-stage {
    height: 14rem;
  }

  /* narrower than the stage: room for what sticks out of the frame */
  .frame-panel {
    max-width: calc(100% - 2rem);
    height: 9rem;
  }

  /* three lines on a phone */
  .frame-about {
    min-height: 4.6em;
  }

  .frame-kind-about {
    display: none;
  }

  /* the count goes under the name, where the description was */
  .frame-count {
    display: block;
  }

  .frame-count::after {
    content: ' frames';
  }

  .frame-grid {
    max-height: clamp(9.5rem, 100dvh - 36.75rem, 27rem);
  }
}
</style>
