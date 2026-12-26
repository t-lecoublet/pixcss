<script setup>
import { computed, ref, watch, watchEffect } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import DocsNav from '@/components/docs/DocsNav.vue';
import DocPage from '@/components/docs/DocPage.vue';
import PixelIcon from '@/components/icons/PixelIcon.vue';
import { findPage } from '@/content';
import { repo } from '@/content/links';
import { setHead, siteDescription } from '@/head';

const route = useRoute();
const page = computed(() => findPage(route.params.slug));

// tab title and description follow the page
watchEffect(() => {
  const text = page.value?.lead?.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  setHead(page.value ? `${page.value.title} - PIX CSS` : 'Page not found - PIX CSS', text || siteDescription);
});

// the mobile menu is the library's own sidebar: a checkbox, closed on navigation
const menuOpen = ref(false);
watch(
  () => route.path,
  () => (menuOpen.value = false),
);

const burger = ['##########', '..........', '..........', '##########', '..........', '..........', '##########'];
</script>

<template>
  <div class="min-h-screen bg-[#fbeace] text-[#421220]">
    <a href="#content" class="doc-skip font-cube">Skip to the content</a>
    <header class="sticky top-0 z-40 h-14 bg-[#34101F] monomaniac-one-regular">
      <div class="max-w-[1500px] h-full mx-auto px-4 lg:px-8 flex items-center gap-6">
        <label for="docs-menu" class="lg:hidden cursor-pointer text-[#fbe68f]" aria-label="Open the menu">
          <PixelIcon :rows="burger" class="w-7 h-5" />
        </label>

        <RouterLink to="/" class="flex items-center h-full text-3xl mr-auto">
          <img src="/logo.svg" alt="" class="h-9 w-9" />
          <span class="text-[#fbe68f] ml-2 tracking-[.4rem]">PIX</span>
          <span class="text-[#E15F40] tracking-[.1rem]">CSS</span>
          <span class="notif notif-[#fbe68f] font-cube text-xs ml-3" title="PIX CSS is in beta: names and looks can still change">Beta</span>
        </RouterLink>

        <nav class="hidden md:flex items-center gap-6 text-xl uppercase tracking-wider text-[#fbe68f]">
          <RouterLink to="/docs/getting-started" class="hover:text-white">Docs</RouterLink>
          <RouterLink to="/docs/components" class="hover:text-white">Components</RouterLink>
          <RouterLink to="/docs/customization" class="hover:text-white">Customize</RouterLink>
          <a :href="repo" target="_blank" rel="noopener" class="hover:text-white">GitHub</a>
        </nav>
        <span class="notif notif-[#E15F40] notif-shadow font-cube text-sm max-sm:hidden">Tailwind v4</span>
      </div>
    </header>

    <div class="sidebar">
      <input id="docs-menu" v-model="menuOpen" type="checkbox" class="sidebar-toggle" />
      <label for="docs-menu" class="sidebar-overlay"></label>
      <div class="sidebar-side bg-[#fbeace]! overflow-y-auto p-6 border-r-[3px] border-[#421220]">
        <DocsNav />
      </div>
    </div>

    <div class="max-w-[1500px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-[15rem_minmax(0,1fr)] gap-10">
      <aside class="hidden lg:block">
        <div class="sticky top-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto py-10 pr-4">
          <DocsNav />
        </div>
      </aside>

      <main id="content" tabindex="-1" class="min-w-0 py-10 outline-none">
        <DocPage v-if="page" :key="page.slug" :page="page" />
        <div v-else class="doc-prose">
          <h1 class="doc-title monomaniac-one-regular">Page not found</h1>
          <p>There is nothing at this address. <RouterLink to="/docs/getting-started">Back to the docs</RouterLink>, or to the <RouterLink to="/">home page</RouterLink>.</p>
        </div>
      </main>
    </div>

    <footer class="bg-[#34101F] text-[#fbeace]/70 text-sm">
      <div class="max-w-[1500px] mx-auto px-4 lg:px-8 py-6 flex flex-wrap justify-between gap-2">
        <span class="font-cube">PIX CSS - pixel-art components for Tailwind CSS</span>
        <RouterLink to="/docs/getting-started#licence" class="font-cube underline hover:text-white">Free for non-commercial use only</RouterLink>
      </div>
    </footer>
  </div>
</template>
