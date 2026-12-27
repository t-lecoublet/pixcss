<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { RouterLink, useRoute, useRouter } from 'vue-router';
import DocCode from './DocCode.vue';
import { findPage } from '@/content';
import { siteCss, sitePalette } from '@/content/sites';

/*
 * The example sites as a grid of live thumbnails: pick one to try it at the
 * width of a desktop, a tablet or a phone, open it in full page, and read its
 * theme and its HTML. Thumbnails and preview are the real page of the site
 * (/docs/sites/<slug>) in a frame, drawn at its true width and scaled down.
 */
const props = defineProps({
  sites: { type: Array, required: true },
});

const route = useRoute();
const router = useRouter();

// the picked site is in the address (?site=), so a link can point at it
const selected = computed(() => props.sites.find((site) => site.slug === route.query.site) || props.sites[0]);

function pick(site) {
  router.replace({ query: { ...route.query, site: site.slug } });
}

const widths = [
  { name: 'Desktop', width: 1280, height: 760 },
  { name: 'Tablet', width: 768, height: 900 },
  { name: 'Phone', width: 390, height: 760 },
];
const view = ref(widths[0]);

// the frame keeps its true width and is scaled to the room there is
const stage = ref(null);
const room = ref(0);
let observer;
onMounted(() => {
  observer = new ResizeObserver(([entry]) => (room.value = entry.contentRect.width));
  observer.observe(stage.value);
});
onBeforeUnmount(() => observer?.disconnect());

const scale = computed(() => (room.value ? Math.min(1, room.value / view.value.width) : 1));

const thumb = { width: 1280, height: 800 };

const css = computed(() => siteCss(selected.value));
const used = computed(() => selected.value.uses.map(findPage).filter(Boolean));

// a new site starts at the top of its code
const codes = ref(null);
watch(selected, () => codes.value?.querySelectorAll('pre').forEach((pre) => pre.scrollTo(0, 0)));
</script>

<template>
  <div class="doc-example">
    <div class="site-grid" role="group" aria-label="Example sites">
      <button
        v-for="site in sites"
        :key="site.slug"
        type="button"
        class="site-pick"
        :aria-pressed="site === selected"
        @click="pick(site)"
      >
        <span class="site-thumb" :style="{ '--thumb-width': thumb.width, '--thumb-height': thumb.height }">
          <iframe
            :src="`/docs/sites/${site.slug}?embed=thumb`"
            :width="thumb.width"
            :height="thumb.height"
            :title="`${site.name}, preview`"
            loading="lazy"
            tabindex="-1"
            aria-hidden="true"
          ></iframe>
        </span>
        <span class="site-pick-text">
          <strong class="font-cube-bold">{{ site.name }}</strong>
          <span class="font-cube">{{ site.kind }}, for {{ site.audience }}</span>
          <span class="site-dots" aria-hidden="true">
            <i v-for="(color, i) in sitePalette(site)" :key="i" :style="{ backgroundColor: color }"></i>
          </span>
        </span>
      </button>
    </div>

    <div class="site-bar-pick">
      <div class="site-about">
        <strong class="font-cube-bold text-lg">{{ selected.name }}</strong>
        <span>{{ selected.about }}</span>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <div class="flex" role="group" aria-label="Width of the preview">
          <label v-for="size in widths" :key="size.name" class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
            <input v-model="view" type="radio" name="site-width" class="sr-only" :value="size" /> {{ size.name }}
          </label>
        </div>
        <RouterLink :to="`/docs/sites/${selected.slug}`" class="btn btn-xs btn-[#421220] corner-full">Open the site</RouterLink>
      </div>
    </div>

    <div ref="stage" class="site-stage">
      <div class="site-frame" :style="{ width: `${view.width * scale}px`, height: `${view.height * scale}px` }">
        <iframe
          :key="selected.slug"
          :src="`/docs/sites/${selected.slug}?embed=1`"
          :width="view.width"
          :height="view.height"
          :style="{ transform: `scale(${scale})` }"
          :title="`${selected.name}, ${view.name.toLowerCase()} width`"
        ></iframe>
      </div>
      <p class="site-size font-cube">{{ view.width }} px wide<template v-if="scale < 1">, shown at {{ Math.round(scale * 100) }}%</template></p>
    </div>

    <div class="site-used">
      <span class="font-cube">Made with</span>
      <RouterLink v-for="page in used" :key="page.slug" :to="`/docs/${page.slug}`" class="site-chip font-cube">{{ page.title }}</RouterLink>
    </div>

    <div ref="codes" class="site-codes">
      <DocCode :code="css" lang="css" label="app.css" />
      <DocCode :code="selected.html" :label="`${selected.slug}.html`" />
    </div>
  </div>
</template>

<style scoped>
.site-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(13.5rem, 1fr));
  gap: 0.5rem;
  padding: 0.75rem;
  color: #1f1f1f;
  background-color: #fff8ea;
  border-bottom: 3px solid #421220;
}

.site-pick {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.4rem;
  text-align: left;
  cursor: pointer;
  border: 2px solid transparent;
}

.site-pick:hover {
  background-color: #4212200f;
}

.site-pick[aria-pressed='true'] {
  border-color: #421220;
  background-color: #e15f4026;
}

.site-pick:focus-visible {
  outline: 3px solid #e15f40;
  outline-offset: 1px;
}

/* the page at 1280 px, scaled to the width of the tile */
.site-thumb {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: var(--thumb-width) / var(--thumb-height);
  overflow: hidden;
  container-type: inline-size;
  background-color: #e9dcc3;
  border: 2px solid #421220;
}

.site-thumb iframe {
  position: absolute;
  top: 0;
  left: 0;
  max-width: none;
  border: 0;
  pointer-events: none;
  transform-origin: 0 0;
  transform: scale(calc(100cqw / (var(--thumb-width) * 1px)));
}

.site-pick-text {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0 0.15rem 0.15rem;
  font-size: 0.875rem;
  line-height: 1.3;
}

.site-pick-text strong {
  font-size: 1rem;
}

.site-dots {
  display: flex;
  margin-top: 0.3rem;
}

.site-dots i {
  width: 0.9rem;
  height: 0.9rem;
  border: 2px solid #421220;
  margin-right: -2px;
}

.site-bar-pick {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem 1.5rem;
  padding: 0.6rem 1rem;
  color: #1f1f1f;
  background-color: #fff8ea;
  border-bottom: 3px solid #421220;
}

.site-about {
  display: flex;
  flex-direction: column;
  flex: 1 1 18rem;
  font-size: 0.9375rem;
  line-height: 1.4;
}

.site-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 0 0.6rem;
  background-color: #d4ba85;
  background-image: linear-gradient(45deg, #00000012 25%, transparent 25%, transparent 75%, #00000012 75%),
    linear-gradient(45deg, #00000012 25%, transparent 25%, transparent 75%, #00000012 75%);
  background-position: 0 0, 8px 8px;
  background-size: 16px 16px;
}

.site-frame {
  overflow: hidden;
  background-color: #fff;
  outline: 3px solid #421220;
  box-shadow: 6px 6px 0 #42122040;
}

.site-frame iframe {
  display: block;
  max-width: none;
  border: 0;
  transform-origin: 0 0;
}

.site-size {
  padding: 0 0.5rem;
  color: #421220;
  font-size: 0.8125rem;
  background-color: #fff8ea;
}

.site-used {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem 0.5rem;
  padding: 0.6rem 1rem;
  color: #1f1f1f;
  font-size: 0.875rem;
  background-color: #fff8ea;
  border-top: 3px solid #421220;
  border-bottom: 3px solid #421220;
}

.site-chip {
  padding: 0.05rem 0.5rem;
  color: #421220;
  background-color: #ffc565;
  border: 2px solid #421220;
}

.site-chip:hover,
.site-chip:focus-visible {
  color: #fff;
  background-color: #e15f40;
}

/* the page of a site is long: its code scrolls in a box */
.site-codes :deep(pre) {
  max-height: 26rem;
  overflow: auto;
}
</style>
