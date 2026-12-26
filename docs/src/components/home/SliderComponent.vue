<template>
    <div class="slider-container lg:flex-row! lg:flex-nowrap!">

        <button type="button" class="btn btn-outline btn-square btn-[#C92F53] inline-flex! order-1 lg:order-first"
            aria-label="Previous screen" @click="prevSlide">
            <IconArrowLeft class="w-6 h-6" />
        </button>

        <div class="slider-wrapper max-w-5xl" ref="box">
            <div ref="slider" class="slider gap-8 auto-cols-[300px]" :style="{ transform: `translateX(${translateValue}px)` }">

                <div class="slide" v-for="(item, index) in slides" :key="item.title"
                    :class="{ active: index === activeIndex }" @click="updateIndex(index)">

                    <figure class="scene-frame">
                        <!-- only the screen in the middle can be used and reached with Tab -->
                        <div class="scene" :class="item.stage" :inert="index === activeIndex ? null : ''" v-html="item.html"></div>
                        <figcaption class="scene-tag font-cube">{{ item.tag }}</figcaption>
                    </figure>
                    <div class="text">
                        <h3 class="monomaniac-one-regular text-2xl tracking-widest uppercase text-[#421220]">{{ item.title }}</h3>
                        <RouterLink :to="item.to" :tabindex="index === activeIndex ? 0 : -1"
                            class="font-bold text-[#a93015] underline underline-offset-4 hover:text-[#421220]">
                            See how it is made &gt;
                        </RouterLink>
                    </div>
                </div>

            </div>
        </div>

        <button type="button" class="btn btn-outline btn-square btn-[#C92F53] inline-flex! order-last"
            aria-label="Next screen" @click="nextSlide">
            <IconArrowRight class="w-6 h-6" />
        </button>

    </div>

    <div class="flex justify-center gap-2 mt-2" role="group" aria-label="Choose a screen">
        <button v-for="(item, index) in slides" :key="item.title" type="button" class="dot"
            :class="{ active: index === activeIndex }" :aria-label="item.title"
            :aria-current="index === activeIndex ? 'true' : undefined" @click="updateIndex(index)"></button>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { RouterLink } from 'vue-router';
import IconArrowLeft from '@/components/icons/IconArrowLeft.vue';
import IconArrowRight from '@/components/icons/IconArrowRight.vue';
import { scenes } from '@/content/showcase';

// the screens shown in the carousel: live components, not images
const slides = scenes;

const box = ref();
const slider = ref();
const sliderWrapperDimensions = ref({ width: 0, height: 0 });
let wrapperObserver = null;
let sliderObserver = null;
// start on the third screen, so that there is one on each side
const activeIndex = ref(2);
const slideWidth = ref(0);
const sliderGap = ref(0);

// Fonction utilitaire pour extraire les valeurs numériques des styles
const extractNumericValue = (value) => {
    const match = value.match(/\d+/);
    return match ? parseInt(match[0]) : 0;
};

// Fonction pour mettre à jour les dimensions
const updateSliderDimensions = () => {
    if (!slider.value) return;

    const computedStyle = getComputedStyle(slider.value);
    slideWidth.value = extractNumericValue(computedStyle.getPropertyValue('grid-auto-columns'));
    sliderGap.value = extractNumericValue(computedStyle.getPropertyValue('gap'));
};

onMounted(() => {
    // Initialisation des valeurs
    updateSliderDimensions();

    // Observer pour les changements de taille
    if (slider.value) {
        sliderObserver = new ResizeObserver(() => {
            updateSliderDimensions();
        });
        sliderObserver.observe(slider.value);
    }

    if (box.value) {
        wrapperObserver = new ResizeObserver((entries) => {
            for (let entry of entries) {
                const { width, height } = entry.contentRect;
                sliderWrapperDimensions.value = { width, height };
            }
        });
        wrapperObserver.observe(box.value);
    }
});

onUnmounted(() => {
    wrapperObserver?.disconnect();
    sliderObserver?.disconnect();
});

const translateValue = computed(() => {
    const centerOffset = (sliderWrapperDimensions.value.width / 2) - (slideWidth.value / 2);
    const slideMovement = activeIndex.value * (slideWidth.value + sliderGap.value);
    return centerOffset - slideMovement;
});

const prevSlide = () => {
    activeIndex.value =
        (activeIndex.value - 1 + slides.length) % slides.length;
};

const nextSlide = () => {
    activeIndex.value = (activeIndex.value + 1) % slides.length;
};

const updateIndex = (index) => {
    if(index === activeIndex.value) return;
    activeIndex.value = index;
};
</script>

<style scoped>
.slider-container {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: center;
    width: max-content;
    max-width: 100%;
    margin: 0 auto;
    position: relative;
    gap: 10px;
}

.slider-wrapper {
    /* width of the fade on each side: short on a phone, where the screen in
       the middle takes the whole width */
    --mask-w: 20px;

    width: 100%;
    overflow: clip;
    position: relative;
    /* the screens on the sides fade out towards the edges, in three steps */
    -webkit-mask-image: linear-gradient(to right,
        transparent 0, rgb(0 0 0 / 0.4) calc(var(--mask-w) / 3), rgb(0 0 0 / 0.85) calc(var(--mask-w) * 2 / 3), #000 var(--mask-w),
        #000 calc(100% - var(--mask-w)), rgb(0 0 0 / 0.85) calc(100% - var(--mask-w) * 2 / 3), rgb(0 0 0 / 0.4) calc(100% - var(--mask-w) / 3), transparent 100%);
    mask-image: linear-gradient(to right,
        transparent 0, rgb(0 0 0 / 0.4) calc(var(--mask-w) / 3), rgb(0 0 0 / 0.85) calc(var(--mask-w) * 2 / 3), #000 var(--mask-w),
        #000 calc(100% - var(--mask-w)), rgb(0 0 0 / 0.85) calc(100% - var(--mask-w) * 2 / 3), rgb(0 0 0 / 0.4) calc(100% - var(--mask-w) / 3), transparent 100%);
}

.slider {
    transition: transform 0.5s ease-in-out;
    display: grid;
    grid-auto-flow: column; /* Set the auto-placement algorithm to column */
    grid-template-rows: 1fr;
    width: min-content;
    /* room for the screen in the middle, which is drawn 10% bigger */
    height: 21rem;
    padding-top: 2rem;
}

.slide {
    --transition: 0.5s;

    cursor: pointer;
    text-align: center;
    transition: all var(--transition) ease-in-out;

    display: flex;
    align-items: center;
    flex-direction: column;
    gap: 22px;
    opacity: 0.55;
    transform-origin: top center;
}

.slide .text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    overflow-y: clip;
    height: 0;
    opacity: 0;
    transition: all var(--transition) ease-in-out;
}

.slide.active {
    cursor: default;
    opacity: 1;
    transform: scale(1.1);
}

.slide.active .text {
    height: 4rem;
    opacity: 1;
}

/* the frame of a screen: 288 x 192, with its tag astride the bottom edge */
.scene-frame {
    position: relative;
    width: 18rem;
}

.scene {
    display: grid;
    place-items: center;
    height: 12rem;
    padding: 0.75rem;
    border: 3px solid #421220;
    box-shadow: 6px 6px 0 #42122026;
    color: #1f1f1f;
    overflow: hidden;
}

.scene-tag {
    position: absolute;
    bottom: 0;
    right: 50%;
    transform: translate(50%, 50%);
    padding: 2px 10px;
    width: max-content;
    color: #fbe68f;
    background-color: #421220;
    text-transform: uppercase;
    letter-spacing: 0.1em;
}

/* position marks under the carousel */
.dot {
    width: 0.75rem;
    height: 0.75rem;
    background-color: #42122040;
    cursor: pointer;
}

.dot:hover {
    background-color: #421220;
}

.dot.active {
    background-color: #e15f40;
}

@media (min-width: 1024px) {
    .slider-wrapper {
        --mask-w: 14%;
    }
}

@media (prefers-reduced-motion: reduce) {
    .slider,
    .slide,
    .slide .text {
        transition: none;
    }
}
</style>
