<script setup>
import { computed, onBeforeUnmount, watchEffect } from 'vue';
import { RouterLink, useRoute, useRouter } from 'vue-router';
import { findSite, siteNeighbours } from '@/content/sites';
import { setHead, siteDescription } from '@/head';

/*
 * One example site, alone in the page: /docs/sites/<slug>. The site is the
 * HTML of content/sites/<slug>.js, its theme is set as CSS variables on the
 * wrapper. A thin bar above it leads back to the documentation; the explorer
 * of /docs/sites shows this same page in a frame with ?embed (no bar).
 */
const route = useRoute();
const router = useRouter();

const site = computed(() => findSite(route.params.site));
const around = computed(() => (site.value ? siteNeighbours(site.value.slug) : null));
const embed = computed(() => route.query.embed);

watchEffect(() => {
  setHead(
    site.value ? `${site.value.name} - example site - PIX CSS` : 'Page not found - PIX CSS',
    site.value?.about || siteDescription,
  );
});

// a thumbnail is a picture of the top of the page: no scroll bar in it
watchEffect(() => {
  document.documentElement.classList.toggle('site-thumb', embed.value === 'thumb');
});
onBeforeUnmount(() => document.documentElement.classList.remove('site-thumb'));

/* The links of a site lead nowhere: "#id" scrolls to the block of the page,
   a documentation address is routed, anything else is ignored. */
function follow(event) {
  const link = event.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (href.startsWith('#')) {
    event.preventDefault();
    const target = href.length > 1 && event.currentTarget.querySelector(`[id="${href.slice(1)}"]`);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  } else if (href.startsWith('/')) {
    event.preventDefault();
    if (embed.value) window.top.location.assign(href);
    else router.push(href);
  }
}
</script>

<template>
  <div v-if="site">
    <header v-if="!embed" class="site-bar font-cube">
      <RouterLink :to="`/docs/sites?site=${site.slug}`" class="site-bar-link">&lt; Example sites</RouterLink>
      <p class="site-bar-name">
        <strong class="font-cube-bold">{{ site.name }}</strong>
        <span>{{ site.kind }}, made with PIX CSS</span>
      </p>
      <nav class="site-bar-nav" aria-label="Other example sites">
        <RouterLink :to="`/docs/sites/${around.previous.slug}`" class="site-bar-link">&lt; {{ around.previous.name }}</RouterLink>
        <RouterLink :to="`/docs/sites/${around.next.slug}`" class="site-bar-link">{{ around.next.name }} &gt;</RouterLink>
      </nav>
    </header>

    <!-- key: a new block for each site, so no state of a form or a menu is carried over -->
    <div :key="site.slug" class="site-root" :style="site.theme" @click="follow" @submit.prevent v-html="site.html"></div>
  </div>

  <div v-else class="min-h-screen grid place-items-center bg-[#fbeace] text-[#421220] p-8 text-center">
    <div>
      <h1 class="monomaniac-one-regular text-4xl mb-4">Site not found</h1>
      <p>There is no example site at this address. <RouterLink to="/docs/sites" class="underline">See the example sites</RouterLink>.</p>
    </div>
  </div>
</template>

<style>
/* not scoped: the page of the site is injected HTML */
.site-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.25rem 1.5rem;
  padding: 0.4rem 1rem;
  color: #fbeace;
  font-size: 0.875rem;
  background-color: #421220;
}

.site-bar-name {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: center;
  gap: 0 0.6rem;
  color: #fbe68f;
}

.site-bar-name span {
  color: #fbeace;
  opacity: 0.75;
}

.site-bar-nav {
  display: flex;
  gap: 1.25rem;
}

.site-bar-link:hover,
.site-bar-link:focus-visible {
  color: #ffc565;
  text-decoration: underline;
}

@media (max-width: 40rem) {
  .site-bar-name span {
    display: none;
  }
}

.site-root {
  /* the anchors of a site scroll under its own sticky header */
  scroll-margin-top: 0;
}

html.site-thumb {
  overflow: hidden;
  scrollbar-width: none;
}
</style>
