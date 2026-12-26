<script setup>
import { computed, ref, shallowRef } from 'vue';
import DocCode from './DocCode.vue';

/*
 * The frames of the library as a grid of small squares: pick one to see it on
 * a panel, at the scale you choose, with the markup to copy.
 */
const props = defineProps({
  frames: { type: Array, required: true },
});

// shallow: the picked entry is compared with the entries of the list as it is
const selected = shallowRef(props.frames[0]);
const scale = ref(1);

const code = computed(() => {
  const frame = selected.value;
  const classes = ['border-custom', frame.frame, frame.fill];
  if (!frame.fixed && scale.value !== 2) classes.push(`[--pix-frame-scale:${scale.value}]`);
  return `<div class="${classes.filter(Boolean).join(' ')} p-8">\n  ...\n</div>`;
});
</script>

<template>
  <div class="doc-example">
    <div class="frame-grid" role="group" aria-label="Frames">
      <button
        v-for="frame in frames"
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

    <div class="doc-stage frame-stage">
      <div
        class="frame-panel border-custom"
        :class="[selected.frame, selected.fill]"
        :style="selected.fixed ? null : { '--pix-frame-scale': scale }"
      >
        <strong class="font-cube-bold text-xl">{{ selected.name }}</strong>
        <span class="font-cube">{{ selected.about }}, {{ selected.kb }} KB</span>
      </div>
    </div>

    <div v-if="!selected.fixed" class="frame-bar">
      <span class="font-cube">Screen pixels for one pixel of the frame</span>
      <div class="flex">
        <label v-for="n in [1, 2, 3]" :key="n" class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
          <input v-model="scale" type="radio" name="frame-scale" class="sr-only" :value="n" /> {{ n }}
        </label>
      </div>
    </div>

    <DocCode :code="code" />
  </div>
</template>

<style scoped>
.frame-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(8.75rem, 1fr));
  gap: 0.25rem;
  padding: 0.75rem;
  color: #1f1f1f;
  background-color: #fff8ea;
  border-bottom: 3px solid #421220;
}

.frame-pick {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.35rem;
  /* room for the part of the frame that sticks out of the square */
  padding: 1.6rem 0.25rem 0.35rem;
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
  width: 5rem;
  height: 5rem;
}

.frame-stage {
  min-height: 19rem;
  padding: 4.5rem 2rem;
}

.frame-panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  width: 17rem;
  max-width: 100%;
  min-height: 9rem;
  padding: 2rem;
  text-align: center;
}

.frame-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 0.5rem 1rem;
  color: #1f1f1f;
  background-color: #fff8ea;
  border-top: 3px solid #421220;
  border-bottom: 3px solid #421220;
}
</style>
