<script setup>
import IconDocumentation from '@/components/icons/IconDocumentation.vue';
import IconClipboard from '@/components/icons/IconClipboard.vue';
import { onMounted, onUnmounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { repo } from '@/content/links';



const navBar = ref(null);
const abc = ref(null);
const tooltipClipboard = ref();

let observer;

onMounted(() => {
    observer = new IntersectionObserver(
        ([e]) => {
            navBar.value?.classList.toggle('nav-stikcy', e.intersectionRatio < 1)
        }, { threshold: [1] }
    );

    observer.observe(abc.value);
})

// the home page is left when going to /docs: stop observing
onUnmounted(() => observer?.disconnect());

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
    <!-- border-b-[#e1604044] backdrop-blur-sm bg-[#fbeace]/75-->
    <nav ref="navBar" class="nav z-50 fixed top-0 w-full h-14 monomaniac-one-regular">
        <ul
            class="flex justify-end items-center h-full gap-4 sm:gap-6 pl-3 pr-16 sm:pl-10 sm:pr-10 text-[#fbe68f] font-bold text-lg sm:text-2xl uppercase [text-shadow:_0_0px_3px_#421220] lg:max-w-[1700px] lg:mx-auto">
            <li class="mr-auto flex flex-row items-center w-auto h-full text-3xl ">
                <img src="/logo.svg" alt="" class="h-10 w-10 my-auto " />
                <span class="text-[#fbe68f] ml-2 hidden sm:block" style="letter-spacing: .4rem;">PIX</span>
                <span class="text-[#E15F40] hidden sm:block" style="letter-spacing: .1rem;">CSS</span>
                <span class="notif notif-[#fbe68f] font-cube text-xs normal-case ml-3 [text-shadow:none]" title="PIX CSS is in beta: names and looks can still change">Beta</span>
            </li>
            <li class="tracking-wider"><RouterLink to="/docs/getting-started">Docs</RouterLink></li>
            <li class="tracking-wider"><RouterLink to="/docs/button">Components</RouterLink></li>
            <li class="tracking-wider hidden md:block"><RouterLink to="/docs/customization">Customize</RouterLink></li>
            <li class="absolute top-0 right-0">
                <a :href="repo" target="_blank" rel="noopener" aria-label="PIX CSS on GitHub" class="block">
                <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" fill="none" viewBox="0 0 60 60">
                    <path fill="#D1583D" d="M0 0h59.5v59.5L0 0Z" />
                    <path fill="url(#a)" d="M42.059 0h24.832v24.832H42.059z" transform="rotate(45 42.059 0)" />
                    <defs>
                        <pattern id="a" width="1" height="1" patternContentUnits="objectBoundingBox">
                            <use href="#b" transform="scale(.03333)" />
                        </pattern>
                        <image id="b" width="30" height="30" data-name="githubPixelart-export.png"
                            href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeCAYAAAA7MK6iAAAAAXNSR0IArs4c6QAAAV9JREFUSIndlyFPw0AUx39HCLN4EsTA8S1ImKrZLBYLrnIKWYcFO7miaib2LeZggmQCNwJmhKUIcqTX3r1eLyVr+Jvmrvfe7/2v1/RV4a/cc53yWbTXANyqpOp8HQYxOuW4LaciqxOODaej4chYmD6mXgk94hTs0PG+68bZ0SkAi9UTUHVSJx3v2qedOrae4vXHuzHefG6Mce+gJ86X4wvKNThI03QKQBRFQfFO8OrtFYD+SR+A9eAYgIfBjbEuyzIArmZ3ABzOXgBYPi9FcPdOtXaaJIkxf59fG+M8Lx2Ri59LHMciONjxfDxhPp6EhqNwnOqKEwsY4Pz2UgYo+wcwGOwrF9i51Uoptl/bP4GC4Fgr1LkE1eBfRhsF1AE10wrWEFeSchEesApYfJ1sLn3n6mQFFx0Uk0qApnCx52qcTN5y/55LKdX0+XmrUV9dtwOOIrvVV0uNQLnS//Hv9A3sXnIiMi+3IQAAAABJRU5ErkJggg==" />
                    </defs>
                </svg>
                </a>
            </li>
        </ul>
    </nav>
    <header
        class="bg-[#34101F] w-full overflow-x-clip min-h-[600px] bg-bottom bg-cover bg-no-repeat flex flex-col justify-between py-40 lg:aspect-video 4xl:bg-contain lg:max-w-[2300px] lg:mx-auto  "
        style="background-image: url('/optipixcssbackground.svg');box-shadow: inset 0em -3em 10px #34101F;">
        <div class=""></div>
        <div class="mt-[3%] flex flex-row flex-nowrap justify-center items-center align-middle
             monomaniac-one-regular text-[#421220] text-6xl sm:text-8xl">
            <span class="sm:w-44 sm:h-28 pl-3 " style="letter-spacing: 1.2rem;">PIX</span>
            <img src="/logo.svg" alt="" class="w-20  sm:w-28 sm:h-28" />
            <span class=" sm:w-44 sm:h-28 pl-4" style="letter-spacing: .7rem;">CSS</span>
        </div>

        <div class="test  flex flex-col items-center w-full gap-11 relative">
            <div class="w-fit grid grid-cols-1 sm:grid-cols-2 sm:gap-x-14 gap-y-6">

                <RouterLink style="filter: drop-shadow(0px 3px 0px #00000025);" to="/docs/button"
                    class="btn btn-[#FBEACE] hover:bg-[#efd9b4] btn-sm md:btn-md sm:w-48 sm:px-2 btn-bottom-orange-300 corner-x corner-bottom-[#f3bb62]  text-[#421220] font-bold md:text-xl [text-shadow:_0_2px_0_#FFC565]">
                    DOC HERE
                    <IconDocumentation class="h-5 w-5 sm:w-6 sm:h-6  " />
                </RouterLink>

                <RouterLink style="filter: drop-shadow(0px 3px 0px #00000025);" to="/docs/getting-started"
                    class="btn btn-[#E15F40] hover:bg-[#e96a4a] btn-sm md:btn-md sm:w-48 corner-x corner-bottom-[#b33213] font-bold md:text-xl [text-shadow:_0_2px_0_#b33213]">GET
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

            <h1
                class=" monomaniac-one-regular align-middle text-center text-3xl md:text-4xl lg:text-5xl text-white mb-2">
                Pixelart component library for Tailwind CSS
            </h1>
        </div>






    </header>
    <div ref="abc" class="observerLimite"></div>

</template>

<style scoped>
header {
    height: 100vh;
    height: 100dvh;
}

@media (min-width: 640px) {
    .nav {
        --voidLine: transparent;
        transition: all .75s ease;
        /* background: linear-gradient(120deg, var(--voidLine) 10%, transparent 20%, transparent 70%, var(--voidLine) 80%); */
        background: linear-gradient(120deg, #fbeace00 10%, transparent 20%, transparent 70%, #fbeace00 80%);
        /* border-bottom: 1px solid;
        border-image-source: linear-gradient(90deg, #ffffff4a 10%, transparent 20%, transparent 70%, #fcfcfc3b 80%);
        border-image-slice: 1; */
    }

    .nav ul {
        border-bottom: 1px solid;
        border-image-source: linear-gradient(90deg,transparent 0%,#ffffff4a 1%, #ffffff4a 10%, transparent 20%, transparent 70%, #fcfcfc3b 80%,#fcfcfc3b 99%,transparent 100%);
        border-image-slice: 1;
    }

    .nav-stikcy {
        /* background: linear-gradient(120deg, #fbeaceb5 10%, transparent 20%, transparent 70%, #fbeaceb5 80%); */

        --voidLine: #fbeaceb5; 
        background-color: #381021bb;
        /* background-color: #563e62bb; */
        backdrop-filter: blur(10px);

    }
}

.observerLimite {
    position: absolute;
    top: 80vh;
    left: 0;
    height: 1px;
    width: 100%;
    z-index: -1;
    /* background-color: aqua; */
}



.test {
    z-index: 1;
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
    /* background-color: aqua; */
}
</style>