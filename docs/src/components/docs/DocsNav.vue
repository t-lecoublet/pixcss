<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { groups } from '@/content';
import { search } from '@/content/search';

const router = useRouter();
const query = ref('');
const field = ref(null);
const results = computed(() => search(query.value));

function openFirst() {
  if (!results.value.length) return;
  router.push(results.value[0].to);
  query.value = '';
  field.value?.blur();
}

// "/" jumps to the search, unless something is being typed. The menu exists
// twice (page and mobile panel): only the copy on screen answers.
function onKey(event) {
  if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
  const active = document.activeElement;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(active?.tagName) || active?.isContentEditable) return;
  const input = field.value;
  if (!input || !input.getClientRects().length || getComputedStyle(input).visibility === 'hidden') return;
  event.preventDefault();
  input.focus();
}

onMounted(() => window.addEventListener('keydown', onKey));
onUnmounted(() => window.removeEventListener('keydown', onKey));
</script>

<template>
  <nav class="doc-nav" aria-label="Documentation">
    <div role="search" class="mb-6">
      <label class="input input-sm corner-full corner-[#421220] w-full">
        <span class="sr-only">Search the documentation</span>
        <input
          ref="field"
          v-model="query"
          type="search"
          placeholder="Search"
          autocomplete="off"
          spellcheck="false"
          @keydown.enter.prevent="openFirst"
          @keydown.esc="query = ''"
        />
        <kbd class="kbd kbd-xs corner-full mr-2 hidden lg:inline-flex" aria-hidden="true">/</kbd>
      </label>
    </div>

    <div v-if="query.trim()" class="mb-6" aria-live="polite">
      <p class="doc-nav-title monomaniac-one-regular">Results</p>
      <ul v-if="results.length">
        <li v-for="result in results" :key="result.to">
          <RouterLink :to="result.to" active-class="" exact-active-class="" @click="query = ''">
            {{ result.page }}<span v-if="result.section" class="doc-result-section"> / {{ result.section }}</span>
          </RouterLink>
        </li>
      </ul>
      <p v-else class="px-3 text-sm">Nothing found for "{{ query.trim() }}".</p>
    </div>

    <template v-else>
      <div v-for="group in groups" :key="group.title" class="mb-6">
        <p class="doc-nav-title monomaniac-one-regular">{{ group.title }}</p>
        <ul>
          <li v-for="page in group.pages" :key="page.slug">
            <RouterLink :to="`/docs/${page.slug}`">{{ page.title }}</RouterLink>
          </li>
        </ul>
      </div>
    </template>
  </nav>
</template>
