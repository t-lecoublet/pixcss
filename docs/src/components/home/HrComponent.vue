<script setup>

import IconPixcss from '@/components/icons/IconPixcss.vue';


const props = defineProps({
  title: String
})

</script>

<template>
    <div class="w-full max-w-full sm:max-w-[1400px] mx-auto flex flex-nowrap justify-between monomaniac-one-regular text-[#421220] text-2xl md:text-3xl lg:text-[2.15rem] tracking-[.2em]">
        <IconPixcss class="hidden md:block" />
        <h2 class="underline underline-offset-[12px] decoration-[#E15F40] decoration-[5px] px-0 w-full text-wrap">
            {{ props.title }}
        </h2>
        <IconPixcss  class="hidden md:block" />
    </div>
</template>

<style scoped>
h2 {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    margin-top: 1rem;
    margin-bottom: 1rem;
    height: 1rem;
    white-space: nowrap;
    width: 100%;
}

@media (min-width: 768px) {
    h2::before, h2::after {
        height: .30rem;
        width: 100%;
        flex-grow: 1;
        content:'';
        background-color: #34101F;
    
    }

    h2::before {
        margin-right: 3.5rem;
        margin-left: 1rem;
    }

    h2::after {
        margin-left: 3.5rem;
        margin-right: 1rem;
    }
}
</style>