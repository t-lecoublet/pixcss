<script setup>
import { computed } from 'vue';

/*
 * A pixel-art icon drawn from a bitmap: one string per row, any character
 * other than "." or a space is a pixel. Colored with currentColor.
 */
const props = defineProps({
  rows: { type: Array, required: true },
});

const width = computed(() => Math.max(...props.rows.map((row) => row.length)));
const height = computed(() => props.rows.length);

// one rectangle per horizontal run of pixels
const path = computed(() => {
  let d = '';
  props.rows.forEach((row, y) => {
    let start = -1;
    for (let x = 0; x <= row.length; x++) {
      const on = x < row.length && row[x] !== '.' && row[x] !== ' ';
      if (on && start < 0) start = x;
      if (!on && start >= 0) {
        d += `M${start} ${y}h${x - start}v1h-${x - start}z`;
        start = -1;
      }
    }
  });
  return d;
});
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :viewBox="`0 0 ${width} ${height}`"
    shape-rendering="crispEdges"
    fill="currentColor"
    aria-hidden="true"
  >
    <path :d="path" />
  </svg>
</template>
