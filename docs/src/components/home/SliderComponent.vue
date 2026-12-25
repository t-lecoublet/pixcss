<template>
    <div class="slider-container lg:flex-row! lg:flex-nowrap!">

        <button class="btn btn-outline btn-square btn-[#C92F53] inline-flex! order-1 lg:order-first"
            @click="prevSlide">
            <IconArrowLeft class="w-6 h-6" />
        </button>

        <div class="slider-wrapper max-w-5xl" ref="box" style="--mask-w : 10px ;">
            <div ref="slider" class="slider gap-8 auto-cols-[300px] h-96" style="--default-active: 2" :style="{ transform: `translateX(${translateValue}px)` }">

                <div class="slide" v-for="(item, index) in slides" :key="index"
                    :class="{ active: index === activeIndex }" @click="updateIndex(index)">
                    
                    <figure class="w-72 h-40">
                        <img class="w-full h-full object-cover border-[3px] border-gray-500" src="/imagePlaceholder.svg" alt="image" />
                        <span class="card-tag font-cube">Card tag</span>
                    </figure>
                    <span class="text">
                        <h3 class="card-title">Card Title</h3>
                        <a :href="`#element` + (index + 1)">next</a>
                    </span>
                </div>

            </div>
        </div>

        <button class="btn btn-outline btn-square btn-[#C92F53] inline-flex! order-last"
            @click="nextSlide">
            <IconArrowRight class="w-6 h-6" />
        </button>

    </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import IconArrowLeft from '@/components/icons/IconArrowLeft.vue';
import IconArrowRight from '@/components/icons/IconArrowRight.vue';

// Références et état
const slides = ref(
    Array.from({ length: 10 }, (_, i) => ({
        title: `Slide ${i + 1}`,
        image: "/imagePlaceholder.svg",
    }))
);

const box = ref();
const slider = ref();
const sliderWrapperDimensions = ref({ width: 0, height: 0 });
let resizeObserver = null;
const activeIndex = ref(0);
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
        const resizeObserver = new ResizeObserver(() => {
            updateSliderDimensions();
        });
        resizeObserver.observe(slider.value);

        const defaultActive = parseInt(slider.value.style.getPropertyValue('--default-active'));
        if (!isNaN(defaultActive)) {
            activeIndex.value = defaultActive;
        }
    }

    if (box.value) {
        resizeObserver = new ResizeObserver((entries) => {
            for (let entry of entries) {
                const { width, height } = entry.contentRect;
                sliderWrapperDimensions.value = { width, height };
            }
        });
        resizeObserver.observe(box.value);
    }
});

onUnmounted(() => {
    resizeObserver?.disconnect();
});

const translateValue = computed(() => {
    const centerOffset = (sliderWrapperDimensions.value.width / 2) - (slideWidth.value / 2);
    const slideMovement = activeIndex.value * (slideWidth.value + sliderGap.value);
    return centerOffset - slideMovement;
});

const prevSlide = () => {
    activeIndex.value =
        (activeIndex.value - 1 + slides.value.length) % slides.value.length;
};

const nextSlide = () => {
    activeIndex.value = (activeIndex.value + 1) % slides.value.length;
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
    width: 100%;
    overflow: clip;
    position: relative;
    -webkit-mask: linear-gradient(90deg,
            transparent,
            white calc(var(--mask-w)*2),
            white calc(100% - var(--mask-w)*2),
            transparent);
    mask: linear-gradient(90deg, transparent, white calc(var(--mask-w)*2), white calc(100% - var(--mask-w)*2), transparent);
    /* border: outset 2px #c92f53; */
}

.slider {
    /* display: flex;
    flex-direction: row; */
    transition: transform 0.5s ease-in-out;
    /* width: max-content; */

    display: grid;
    /* grid-template-columns: 1fr auto; */
    grid-auto-flow: column; /* Set the auto-placement algorithm to column */
    /* grid-auto-columns: 300px; */
    grid-template-rows: 1fr;
    width: min-content;
}

    /* flex: 0 0 300px; */
    /* margin: 0 calc(var(--gap) / 2); */
.slide {
    --transition: 0.5s;

    cursor: pointer;
    /* overflow: hidden; */
    text-align: center;
    transition: all var(--transition) ease-in-out;
    /* box-sizing: border-box; */

    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    margin:100px 0;
    gap:25px;




}

.slide .text {
    overflow-y: clip;
    height: 0;
    transition: all var(--transition) ease-in-out;
}

.slide.active {
    cursor: default;
    transform: scale(1.1);
}

.slide.active .text {
    height: calc(100%)
}
.slide figure {
    position: relative;

}
.slide figure .card-tag {
    position: absolute;
    background-color: white;
    bottom: 0;
    right: 50%;
    transform: translate(50%, 50%);
    padding: 5px;
    height: max-content;
    width: max-content;
}

/* .slide img {
    width: max-content;
    height: auto;
    max-height: 200px;
} */

/* .slide h3 {
    margin-top: 10px;
    font-size: 1.2rem;
    color: #333;
} */

/* .slide>div {
    transition: transform 0.5s ease-in-out;
}

.slide.active>div {
    transform: scale(1.1);
} */

.controls {
    padding: 10px 20px;
    background-color: #c92f53;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1rem;
}

.controls:hover {
    background-color: #a52242;
}
</style>