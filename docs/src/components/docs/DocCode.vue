<script setup>
import { ref } from 'vue';

const props = defineProps({
  code: { type: String, required: true },
  lang: { type: String, default: 'xml' },
  label: { type: String, default: 'HTML' },
});

const copied = ref(false);

async function copy() {
  try {
    await navigator.clipboard.writeText(props.code);
    copied.value = true;
    setTimeout(() => (copied.value = false), 1200);
  } catch {
    // clipboard unavailable (http, permissions): the code stays selectable
  }
}
</script>

<template>
  <div class="doc-code">
    <div class="doc-code-bar">
      <span class="cube-font">{{ label }}</span>
      <button type="button" class="doc-copy cube-font" @click="copy">
        {{ copied ? 'copied !' : 'copy' }}
      </button>
    </div>
    <highlightjs :language="lang" :code="code" />
  </div>
</template>
