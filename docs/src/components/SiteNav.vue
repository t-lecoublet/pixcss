<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { repo } from '@/content/links';

/*
 * The one navigation bar of the site: same logo, links, badges and GitHub
 * corner on the home page and in the docs.
 *
 *   <SiteNav overlay />                 home page: laid over the hero
 *   <SiteNav><template #start>…</template></SiteNav>
 *                                       docs: in the flow, with the menu button
 */
const props = defineProps({
  // laid over the top of the page, see-through until the page has scrolled
  // past the hero. Without it the bar is in the flow and always filled.
  overlay: Boolean,
});

const filled = ref(!props.overlay);
const limit = ref(null);
let observer;

onMounted(() => {
  if (!props.overlay) return;
  observer = new IntersectionObserver(([e]) => (filled.value = e.intersectionRatio < 1), { threshold: [1] });
  observer.observe(limit.value);
});

onUnmounted(() => observer?.disconnect());
</script>

<template>
  <nav
    class="site-nav top-0 w-full h-14 monomaniac-one-regular"
    :class="[overlay ? 'fixed z-50' : 'sticky z-40', { filled }]"
    aria-label="Main">
    <div
      class="site-nav-bar flex items-center h-full gap-4 sm:gap-6 max-w-[1500px] mx-auto pl-4 pr-16 lg:pl-8 min-[1640px]:pr-8 text-[#fbe68f] [text-shadow:_0_0px_3px_#421220]">
      <!-- the menu button of the docs -->
      <slot name="start" />

      <!-- with a menu button the links are in the menu on a phone: the room goes to the name -->
      <RouterLink to="/" class="mr-auto flex items-center h-full text-3xl" aria-label="PIX CSS (beta), home page">
        <img src="/logo.svg" alt="" class="h-10 w-10" />
        <span class="ml-2 tracking-[.4rem]" :class="{ 'hidden sm:block': !$slots.start }">PIX</span>
        <span class="text-[#E15F40] tracking-[.1rem]" :class="{ 'hidden sm:block': !$slots.start }">CSS</span>
        <span class="notif notif-[#fbe68f] font-cube text-xs ml-3 [text-shadow:none]" title="PIX CSS is in beta: names and looks can still change">Beta</span>
      </RouterLink>

      <ul class="items-center gap-4 sm:gap-6 font-bold text-lg sm:text-2xl uppercase tracking-wider" :class="$slots.start ? 'hidden md:flex' : 'flex'">
        <li><RouterLink to="/docs/getting-started" class="hover:text-white">Docs</RouterLink></li>
        <li><RouterLink to="/docs/components" class="hover:text-white">Components</RouterLink></li>
        <li class="hidden md:block"><RouterLink to="/docs/customization" class="hover:text-white">Customize</RouterLink></li>
      </ul>

      <span class="notif notif-[#E15F40] notif-shadow font-cube text-sm max-lg:hidden [text-shadow:none]">Tailwind v4</span>
    </div>

    <!-- GitHub: the folded corner of the page -->
    <a :href="repo" target="_blank" rel="noopener" aria-label="PIX CSS on GitHub" class="absolute top-0 right-0 block">
      <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" fill="none" viewBox="0 0 60 60" aria-hidden="true">
        <path fill="#D1583D" d="M0 0h59.5v59.5L0 0Z" />
        <path fill="url(#site-nav-github)" d="M42.059 0h24.832v24.832H42.059z" transform="rotate(45 42.059 0)" />
        <defs>
          <pattern id="site-nav-github" width="1" height="1" patternContentUnits="objectBoundingBox">
            <use href="#site-nav-github-image" transform="scale(.03333)" />
          </pattern>
          <image id="site-nav-github-image" width="30" height="30"
            href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeCAYAAAA7MK6iAAAAAXNSR0IArs4c6QAAAV9JREFUSIndlyFPw0AUx39HCLN4EsTA8S1ImKrZLBYLrnIKWYcFO7miaib2LeZggmQCNwJmhKUIcqTX3r1eLyVr+Jvmrvfe7/2v1/RV4a/cc53yWbTXANyqpOp8HQYxOuW4LaciqxOODaej4chYmD6mXgk94hTs0PG+68bZ0SkAi9UTUHVSJx3v2qedOrae4vXHuzHefG6Mce+gJ86X4wvKNThI03QKQBRFQfFO8OrtFYD+SR+A9eAYgIfBjbEuyzIArmZ3ABzOXgBYPi9FcPdOtXaaJIkxf59fG+M8Lx2Ri59LHMciONjxfDxhPp6EhqNwnOqKEwsY4Pz2UgYo+wcwGOwrF9i51Uoptl/bP4GC4Fgr1LkE1eBfRhsF1AE10wrWEFeSchEesApYfJ1sLn3n6mQFFx0Uk0qApnCx52qcTN5y/55LKdX0+XmrUV9dtwOOIrvVV0uNQLnS//Hv9A3sXnIiMi+3IQAAAABJRU5ErkJggg==" />
        </defs>
      </svg>
    </a>
  </nav>

  <!-- the bar of the home page fills once this line has left the screen -->
  <div v-if="overlay" ref="limit" class="site-nav-limit"></div>
</template>

<style scoped>
.site-nav {
  transition: background-color 0.75s ease, backdrop-filter 0.75s ease;
}

/* nearly opaque: the bar keeps the same color over the beige and the dark parts */
.site-nav.filled {
  background-color: #34101fe6;
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
}

@media (min-width: 640px) {
  /* a thin line under the bar, visible at both ends only */
  .site-nav-bar {
    border-bottom: 1px solid;
    border-image-source: linear-gradient(90deg, transparent 0%, #ffffff4a 1%, #ffffff4a 10%, transparent 20%, transparent 70%, #fcfcfc3b 80%, #fcfcfc3b 99%, transparent 100%);
    border-image-slice: 1;
  }
}

.site-nav-limit {
  position: absolute;
  top: 80vh;
  left: 0;
  z-index: -1;
  width: 100%;
  height: 1px;
}

@media (prefers-reduced-motion: reduce) {
  .site-nav {
    transition: none;
  }
}
</style>
