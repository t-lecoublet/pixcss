<script setup>
import DocCode from './DocCode.vue';

defineProps({
  code: { type: String, required: true },
  // HTML for the preview when it must differ from the printed code
  preview: { type: String, default: null },
  // extra classes for the preview area (layout, height, background)
  stage: { type: String, default: '' },
});

// examples are real markup: keep their "#" links from moving the page
function onClick(event) {
  const link = event.target.closest('a');
  if (link && link.getAttribute('href') === '#') event.preventDefault();
}
</script>

<template>
  <div class="doc-example">
    <div class="doc-stage" :class="stage" @click="onClick" v-html="preview ?? code"></div>
    <DocCode :code="code" />
  </div>
</template>
