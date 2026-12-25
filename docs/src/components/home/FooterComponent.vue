<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
    <footer class="bg-[#34101F] text-[#fbeace]">
        <div class="max-w-[1700px] mx-auto px-6 lg:px-24 py-12 flex flex-col md:flex-row gap-10 justify-between">
            <div class="flex flex-col gap-3 max-w-sm">
                <div class="flex items-center monomaniac-one-regular text-3xl">
                    <img src="/logo.svg" alt="" class="h-10 w-10" />
                    <span class="text-[#fbe68f] ml-2 tracking-[.4rem]">PIX</span>
                    <span class="text-[#E15F40] tracking-[.1rem]">CSS</span>
                </div>
                <p class="cube-font text-[#fbeace]/80">Pixelart component library for Tailwind CSS.</p>
            </div>

            <nav class="grid grid-cols-2 sm:grid-cols-3 gap-x-12 gap-y-8">
                <div class="flex flex-col gap-2">
                    <h4 class="monomaniac-one-regular text-xl tracking-widest text-[#fbe68f] uppercase">Docs</h4>
                    <RouterLink to="/docs/getting-started" class="hover:text-white hover:underline">Getting started</RouterLink>
                    <RouterLink to="/docs/variants" class="hover:text-white hover:underline">Variants</RouterLink>
                    <RouterLink to="/docs/customization" class="hover:text-white hover:underline">Customization</RouterLink>
                    <RouterLink to="/docs/theming" class="hover:text-white hover:underline">Theming</RouterLink>
                    <RouterLink to="/docs/recipe-forms" class="hover:text-white hover:underline">Recipes</RouterLink>
                    <RouterLink to="/docs/js-carousel" class="hover:text-white hover:underline">Extra JS</RouterLink>
                </div>
                <div class="flex flex-col gap-2">
                    <h4 class="monomaniac-one-regular text-xl tracking-widest text-[#fbe68f] uppercase">Components</h4>
                    <RouterLink to="/docs/button" class="hover:text-white hover:underline">Button</RouterLink>
                    <RouterLink to="/docs/input" class="hover:text-white hover:underline">Input</RouterLink>
                    <RouterLink to="/docs/toggle" class="hover:text-white hover:underline">Toggle</RouterLink>
                    <RouterLink to="/docs/card" class="hover:text-white hover:underline">Card</RouterLink>
                </div>
                <div class="flex flex-col gap-2">
                    <h4 class="monomaniac-one-regular text-xl tracking-widest text-[#fbe68f] uppercase">Project</h4>
                    <a href="https://github.com/t-lecoublet/PIXCSS" target="_blank" rel="noopener" class="hover:text-white hover:underline">GitHub</a>
                    <a href="https://github.com/t-lecoublet/PIXCSS/issues" target="_blank" rel="noopener" class="hover:text-white hover:underline">Issues</a>
                </div>
            </nav>
        </div>
        <div class="border-t-[3px] border-[#421220]">
            <p class="max-w-[1700px] mx-auto px-6 lg:px-24 py-4 cube-font text-[#fbeace]/60">
                Free for non-commercial use - CC BY-NC-SA
            </p>
        </div>
    </footer>
</template>
