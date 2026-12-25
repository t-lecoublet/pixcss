<script setup>
import MainComponent from '@/components/home/MainComponent.vue'
import HeaderComponent from '@/components/home/HeaderComponent.vue'
import FooterComponent from '@/components/home/FooterComponent.vue'
import { onMounted } from 'vue'
import { setHead, siteDescription } from '@/head'

onMounted(() => setHead('PIX CSS - Pixelart component library for Tailwind CSS', siteDescription))
</script>

<template>
    <div class="bg-[#34101f]">
    <a href="#content" class="doc-skip font-cube">Skip to the content</a>
    <HeaderComponent />

    <MainComponent id="content" tabindex="-1" class="outline-none" />

    <FooterComponent />
    </div>
</template>
