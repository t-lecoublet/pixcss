<script setup>
import { onMounted } from 'vue';
import DocCode from './DocCode.vue';

const props = defineProps({
  code: { type: String, required: true },
  // HTML for the preview when it must differ from the printed code
  preview: { type: String, default: null },
  // extra classes for the preview area (layout, height, background)
  stage: { type: String, default: '' },
  // optional script of the example: printed below the HTML and run on the preview
  js: { type: String, default: null },
});

// examples are real markup: keep their "#" links from moving the page
function onClick(event) {
  const link = event.target.closest('a');
  if (link && link.getAttribute('href') === '#') event.preventDefault();
}

// The script is the one the reader copies: it finds its elements by id, so it
// runs as it is once the preview is in the page.
onMounted(() => {
  if (!props.js) return;
  try {
    new Function(props.js)();
  } catch (error) {
    console.error('The script of an example failed:', error);
  }
});
</script>

<template>
  <div class="doc-example">
    <div class="doc-stage" :class="stage" @click="onClick" v-html="preview ?? code"></div>
    <DocCode :code="code" />
    <DocCode v-if="js" :code="js" lang="js" label="JavaScript" />
  </div>
</template>
