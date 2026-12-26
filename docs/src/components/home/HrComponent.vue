<script setup>
const props = defineProps({
  title: String
})
</script>

<template>
    <h2 class="section-title monomaniac-one-regular">
        <span>{{ props.title }}</span>
    </h2>
</template>

<style scoped>
/* the title of a section of the home page: the word, a short orange line
   under it, and from the tablet up a thin line on each side that fades out */
.section-title {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2rem;
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    color: #421220;
    font-size: 1.75rem;
    line-height: 1.1;
    letter-spacing: 0.2em;
    text-align: center;
}

.section-title span {
    /* the letter spacing adds a gap after the last letter: same gap before */
    padding: 0 0 0.5rem 0.2em;
    border-bottom: 3px solid #e15f40;
}

@media (min-width: 768px) {
    .section-title {
        font-size: 2.5rem;
    }

    .section-title::before,
    .section-title::after {
        content: '';
        flex: 1;
        height: 2px;
    }

    .section-title::before {
        background: linear-gradient(90deg, transparent, #42122066);
    }

    .section-title::after {
        background: linear-gradient(90deg, #42122066, transparent);
    }
}
</style>
