<script setup>
import { RouterLink } from 'vue-router';

/*
 * A tile of the component galleries (home page and /docs/components): the
 * live component on top, a link to its page below. The link is next to the
 * preview, not around it, so the buttons and fields inside stay usable.
 */
defineProps({
  tile: { type: Object, required: true },
});
</script>

<template>
  <article class="tile">
    <div class="tile-stage" v-html="tile.html"></div>
    <RouterLink :to="`/docs/${tile.slug}`" class="tile-link monomaniac-one-regular">
      {{ tile.title }} <span aria-hidden="true">&gt;</span>
    </RouterLink>
  </article>
</template>

<style scoped>
.tile {
  display: flex;
  flex-direction: column;
  border: 3px solid #421220;
  background-color: var(--tile-stage, #fff8ea);
  box-shadow: 6px 6px 0 #42122026;
}

.tile-stage {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  min-height: 9rem;
  padding: 1.25rem;
  color: #1f1f1f;
  background-image:
    linear-gradient(#4212200d 1px, transparent 1px),
    linear-gradient(90deg, #4212200d 1px, transparent 1px);
  background-size: 12px 12px;
}

.tile-link {
  display: flex;
  justify-content: space-between;
  padding: 0.4rem 1rem;
  font-size: 1.35rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #fbe68f;
  background-color: #421220;
}

.tile-link:hover,
.tile-link:focus-visible {
  color: #fff;
  background-color: #e15f40;
}
</style>
