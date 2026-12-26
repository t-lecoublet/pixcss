<script setup>
import IconDocumentation from '@/components/icons/IconDocumentation.vue';
import IconClipboard from '@/components/icons/IconClipboard.vue';
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import SiteNav from '@/components/SiteNav.vue';



const tooltipClipboard = ref();

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function copyInstall(e) {
    e.preventDefault();
    navigator.clipboard.writeText('npm i pixcss');
    tooltipClipboard?.value?.classList.remove('tooltip-hide');
    await sleep(1000);
    tooltipClipboard?.value?.classList.add('tooltip-hide');
    
}



</script>

<template>
    <SiteNav overlay />
    <header
        class="hero bg-[#34101F] w-full overflow-x-clip min-h-[600px] flex flex-col justify-between py-40 lg:aspect-video lg:max-w-[2300px] lg:mx-auto  ">
        <div class=""></div>
        <div class="mt-[3%] flex flex-row flex-nowrap justify-center items-center align-middle
             monomaniac-one-regular text-[#421220] text-6xl sm:text-8xl">
            <span class="sm:w-44 sm:h-28 pl-3 " style="letter-spacing: 1.2rem;">PIX</span>
            <img src="/logo.svg" alt="" class="w-20  sm:w-28 sm:h-28" />
            <span class=" sm:w-44 sm:h-28 pl-4" style="letter-spacing: .7rem;">CSS</span>
        </div>

        <div class="test  flex flex-col items-center w-full gap-11 relative">
            <div class="w-fit grid grid-cols-1 sm:grid-cols-2 sm:gap-x-14 gap-y-6">

                <RouterLink style="filter: drop-shadow(0px 3px 0px #00000025);" to="/docs/components"
                    class="btn btn-[#FBEACE] hover:bg-[#efd9b4] btn-sm md:btn-md sm:w-56 sm:px-2 btn-bottom-orange-300 corner-x corner-bottom-[#f3bb62]  text-[#421220] font-bold md:text-xl [text-shadow:_0_2px_0_#FFC565]">
                    COMPONENTS
                </RouterLink>

                <RouterLink style="filter: drop-shadow(0px 3px 0px #00000025);" to="/docs/getting-started"
                    class="btn btn-[#E15F40] hover:bg-[#e96a4a] btn-sm md:btn-md sm:w-56 corner-x corner-bottom-[#b33213] font-bold md:text-xl [text-shadow:_0_2px_0_#b33213]">GET
                    STARTED</RouterLink>

                <div ref="tooltipClipboard" data-tip="Copied to clipboard !" class="tooltip tooltip-white tooltip-hide tooltip-top tooltip-font-cube col-span-2 mx-auto tooltip-open">
                    <div style="filter: drop-shadow(0px 3px 0px #00000025);"
                    class="input input-sm sm:input-md corner-full bg-[#421220] corner-[#FBEACE] text-[#FBEACE] w-40 sm:w-48">
                    <input type="text" value="npm i pixcss" readonly aria-label="Install command" class="code-font cursor-text">
                    <button type="button" class="pr-3 cursor-pointer" aria-label="Copy the install command" @click="copyInstall">
                        <IconClipboard class="w-6 h-6" />
                    </button>
                    </div>
                </div>

            </div>

            <h1 class="hero-tagline monomaniac-one-regular">
                Pixelart CSS library for Tailwind 4
            </h1>
        </div>






    </header>

</template>

<style scoped>
header {
    height: 100vh;
    height: 100dvh;
}

/*
 * The artwork is on a layer of its own, under the content, so that it can
 * fade into the color of the page without fading the title and the buttons.
 * Two masks, kept where both are opaque:
 *   - to the bottom, the artwork melts into the page before the beige panel
 *     (it is gone at 87% of the height, above the ground line of the drawing);
 *   - to the sides, only on screens wider than the artwork (it stops at
 *     2300px): the fade grows from nothing at 2000px to 12% of the width.
 * Each fade goes through two middle steps, so it has no visible start or end.
 */
.hero {
    position: relative;
    isolation: isolate;
}

.hero::before,
.test::before {
    --side: clamp(0px, 100vw - 2000px, 12%);
}

.hero::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background: url('/optipixcssbackground.svg') bottom / cover no-repeat;
    -webkit-mask-image:
        linear-gradient(to bottom, #000 0%, #000 52%, rgb(0 0 0 / 0.85) 63%, rgb(0 0 0 / 0.4) 74%, rgb(0 0 0 / 0.12) 81%, transparent 87%),
        linear-gradient(to right,
            transparent 0%, rgb(0 0 0 / 0.4) calc(var(--side) / 3), rgb(0 0 0 / 0.85) calc(var(--side) * 2 / 3), #000 var(--side),
            #000 calc(100% - var(--side)), rgb(0 0 0 / 0.85) calc(100% - var(--side) * 2 / 3), rgb(0 0 0 / 0.4) calc(100% - var(--side) / 3), transparent 100%);
    mask-image:
        linear-gradient(to bottom, #000 0%, #000 52%, rgb(0 0 0 / 0.85) 63%, rgb(0 0 0 / 0.4) 74%, rgb(0 0 0 / 0.12) 81%, transparent 87%),
        linear-gradient(to right,
            transparent 0%, rgb(0 0 0 / 0.4) calc(var(--side) / 3), rgb(0 0 0 / 0.85) calc(var(--side) * 2 / 3), #000 var(--side),
            #000 calc(100% - var(--side)), rgb(0 0 0 / 0.85) calc(100% - var(--side) * 2 / 3), rgb(0 0 0 / 0.4) calc(100% - var(--side) / 3), transparent 100%);
    -webkit-mask-composite: source-in;
    mask-composite: intersect;
}

.test {
    z-index: 1;
}

/* the line under the buttons: a quiet caption in the yellow of the menu, in
   spaced capitals like the section titles, with a thin fading line on each
   side from the tablet up */
.hero-tagline {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    width: 100%;
    max-width: 62rem;
    margin-bottom: 0.5rem;
    padding: 0 1rem;
    color: #fbe68f;
    font-size: 1.05rem;
    line-height: 1.4;
    letter-spacing: 0.14em;
    text-align: center;
    text-transform: uppercase;
    text-wrap: balance;
}

@media (min-width: 768px) {
    .hero-tagline {
        font-size: 1.5rem;
        letter-spacing: 0.2em;
    }

    .hero-tagline::before,
    .hero-tagline::after {
        content: "";
        flex: 1;
        height: 2px;
    }

    .hero-tagline::before {
        background: linear-gradient(90deg, transparent, #fbe68f88);
    }

    .hero-tagline::after {
        background: linear-gradient(90deg, #fbe68f88, transparent);
    }
}

.test::before {
    z-index: -1;
    content: "";
    position: absolute;
    bottom: -65%;
    width: 100%;
    height: 150%;
    left: 0;
    background: linear-gradient(0deg, transparent 1%,rgba(66, 18, 32, 0.10) 10%,rgba(66, 18, 32, 0.25) 20%, rgba(66, 18, 32, 0.6) 40%, rgba(66, 18, 32, 0.5) 75%, transparent 100%);
    /* the veil behind the buttons and the title fades on the sides like the artwork */
    -webkit-mask-image: linear-gradient(to right,
        transparent 0%, rgb(0 0 0 / 0.4) calc(var(--side) / 3), rgb(0 0 0 / 0.85) calc(var(--side) * 2 / 3), #000 var(--side),
        #000 calc(100% - var(--side)), rgb(0 0 0 / 0.85) calc(100% - var(--side) * 2 / 3), rgb(0 0 0 / 0.4) calc(100% - var(--side) / 3), transparent 100%);
    mask-image: linear-gradient(to right,
        transparent 0%, rgb(0 0 0 / 0.4) calc(var(--side) / 3), rgb(0 0 0 / 0.85) calc(var(--side) * 2 / 3), #000 var(--side),
        #000 calc(100% - var(--side)), rgb(0 0 0 / 0.85) calc(100% - var(--side) * 2 / 3), rgb(0 0 0 / 0.4) calc(100% - var(--side) / 3), transparent 100%);
    /* background-color: aqua; */
}
</style>