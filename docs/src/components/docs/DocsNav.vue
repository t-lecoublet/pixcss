<script setup>
import { RouterLink } from 'vue-router';
import { groups } from '@/content';
</script>

<template>
  <nav class="doc-nav">
    <div v-for="group in groups" :key="group.title" class="mb-6">
      <p class="doc-nav-title monomaniac-one-regular">{{ group.title }}</p>
      <ul>
        <li v-for="page in group.pages" :key="page.slug">
          <RouterLink :to="`/docs/${page.slug}`">{{ page.title }}</RouterLink>
        </li>
      </ul>
    </div>
  </nav>
</template>
