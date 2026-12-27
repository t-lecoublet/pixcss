<script setup>
import { computed, defineAsyncComponent } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import DocExample from './DocExample.vue';
import DocCode from './DocCode.vue';
import ComponentTile from '@/components/ComponentTile.vue';
import FrameExplorer from './FrameExplorer.vue';
import SiteExplorer from './SiteExplorer.vue';
import { neighbours } from '@/content';

// the tool of one page only: loaded when that page is opened
const FrameMaker = defineAsyncComponent(() => import('./FrameMaker.vue'));

const props = defineProps({
  page: { type: Object, required: true },
});

const around = computed(() => neighbours(props.page.slug));

// links written in the page data are plain <a>: route them without reloading
const router = useRouter();
function onClick(event) {
  const link = event.target.closest('a');
  const href = link?.getAttribute('href');
  if (href?.startsWith('/') && !link.target) {
    event.preventDefault();
    router.push(href);
  }
}
</script>

<template>
  <div class="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_13rem] gap-10">
    <article class="min-w-0" @click="onClick">
      <header class="mb-10">
        <p class="font-cube text-[#a93015] uppercase tracking-widest mb-2">{{ page.group }}</p>
        <h1 class="doc-title monomaniac-one-regular">{{ page.title }}</h1>
        <div class="doc-prose doc-lead" v-html="page.lead"></div>
      </header>

      <section v-for="section in page.sections" :key="section.id" :id="section.id" class="doc-section">
        <h2 class="doc-h2 monomaniac-one-regular">
          <a :href="`#${section.id}`" class="doc-anchor" aria-hidden="true">#</a>
          {{ section.title }}
        </h2>

        <template v-for="(item, index) in section.items" :key="index">
          <div v-if="item.type === 'p'" class="doc-prose"><p v-html="item.html"></p></div>

          <DocExample
            v-else-if="item.type === 'example'"
            :code="item.code"
            :preview="item.preview"
            :stage="item.stage"
            :js="item.js"
          />

          <div v-else-if="item.type === 'code'" class="doc-example">
            <DocCode :code="item.code" :lang="item.lang" :label="item.label" />
          </div>

          <div v-else-if="item.type === 'note'" class="doc-note doc-prose">
            <span class="font-cube-bold doc-note-mark">!</span>
            <p v-html="item.html"></p>
          </div>

          <div v-else-if="item.type === 'list'" class="doc-prose">
            <ul>
              <li v-for="(entry, i) in item.entries" :key="i" v-html="entry"></li>
            </ul>
          </div>

          <div v-else-if="item.type === 'gallery'" class="doc-gallery">
            <ComponentTile v-for="tile in item.tiles" :key="tile.slug" :tile="tile" />
          </div>

          <FrameExplorer v-else-if="item.type === 'frames'" :frames="item.frames" />

          <FrameMaker v-else-if="item.type === 'frame-maker'" />

          <SiteExplorer v-else-if="item.type === 'sites'" :sites="item.sites" />

          <div v-else-if="item.type === 'table'" class="doc-table-wrap">
            <table class="doc-table">
              <thead>
                <tr>
                  <th v-for="cell in item.head" :key="cell">{{ cell }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, r) in item.rows" :key="r">
                  <td v-for="(cell, c) in row" :key="c">
                    <code v-if="c === 0 && !item.plain">{{ cell }}</code>
                    <span v-else v-html="cell"></span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
      </section>

      <nav class="doc-pager">
        <RouterLink v-if="around.previous" :to="`/docs/${around.previous.slug}`" class="doc-pager-link">
          <span class="font-cube">&lt; previous</span>
          <strong>{{ around.previous.title }}</strong>
        </RouterLink>
        <span v-else></span>
        <RouterLink v-if="around.next" :to="`/docs/${around.next.slug}`" class="doc-pager-link text-right">
          <span class="font-cube">next &gt;</span>
          <strong>{{ around.next.title }}</strong>
        </RouterLink>
      </nav>
    </article>

    <aside class="hidden xl:block">
      <div class="sticky top-24">
        <p class="doc-nav-title monomaniac-one-regular">On this page</p>
        <ul class="doc-toc">
          <li v-for="section in page.sections" :key="section.id">
            <a :href="`#${section.id}`">{{ section.title }}</a>
          </li>
        </ul>
      </div>
    </aside>
  </div>
</template>
