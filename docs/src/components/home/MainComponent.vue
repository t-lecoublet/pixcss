<script setup>
import { computed, ref } from 'vue';
import { RouterLink } from 'vue-router';
import HrComponent from './HrComponent.vue';
import SliderComponent from './SliderComponent.vue';
import PixelIcon from '@/components/icons/PixelIcon.vue';
import ComponentTile from '@/components/ComponentTile.vue';
import { featured, tiles } from '@/content/components';
// import 'highlight.js/lib/common';
// import hljsVuePlugin from "@highlightjs/vue-plugin";
// import javascript from 'highlight.js/lib/languages/javascript';

// const highlightjs = hljsVuePlugin.component;


const codeCheckbox = ref(true);

// pixel icons of the "what's the point" boxes (see PixelIcon.vue)
const iconGamepad = [
    '.##############.',
    '#..............#',
    '#...##.........#',
    '#...##......##.#',
    '#.######.##.##.#',
    '#.######.##....#',
    '#...##.........#',
    '#...##.........#',
    '#..............#',
    '.##############.',
];
const iconReuse = [
    '.....#........',
    '....##........',
    '...##########.',
    '....##......##',
    '.....#......##',
    '............##',
    '##............',
    '##......#.....',
    '##......##....',
    '.##########...',
    '........##....',
    '........#.....',
];
const iconDrop = [
    '.....##.....',
    '....####....',
    '...######...',
    '..########..',
    '.##########.',
    '.##########.',
    '.##########.',
    '..########..',
    '...######...',
];
const iconOpen = [
    '..######....',
    '.##....##...',
    '.##....##...',
    '.##.........',
    '.##.........',
    '############',
    '##........##',
    '##...##...##',
    '##...##...##',
    '##........##',
    '############',
];

const stepInstall = `npm install pixcss`;
const stepImport = `@import "tailwindcss";
@import "pixcss";`;
const stepUse = `<button class="btn btn-red-500
               corner-full">
  Play
</button>`;

const codeWith = `<section class="card card-expo w-[32rem] h-64">
 <span class="notif notif-red-500 font-cube">NEW</span>
 <article class="card-content max-h-28" tabindex="0">
  <span class="card-tag">Card Tag</span>
  <h3 class="card-title">Card Title</h3>
  <p>Lorem ipsum Dolor ...</p>
 </article>
</section>
`

// the same card without Pix: every rule of card-expo and notif, as Tailwind classes
const codeWithout = `<section class="group flex h-64 w-[32rem] max-w-full flex-col justify-between gap-2 border-[3px] border-gray-500 bg-white bg-cover bg-center pt-2">
 <span class="h-max w-fit bg-red-500 px-2 text-center font-cube text-white uppercase">NEW</span>
 <article class="relative grid h-1/4 max-h-28 place-items-center bg-black/65 pt-4 transition-all duration-350 ease-in-out group-hover:h-3/4 group-hover:bg-black/75 group-hover:py-4 group-focus-within:h-3/4 group-focus-within:bg-black/75 group-focus-within:py-4 motion-reduce:transition-none" tabindex="0">
  <span class="absolute -top-5 left-1/2 max-h-full -translate-x-1/2 overflow-hidden bg-white px-4 py-1 text-center font-medium text-black uppercase">Card Tag</span>
  <h3 class="text-center text-lg leading-6 font-bold tracking-[1px] break-words text-white uppercase">Card Title</h3>
  <p class="max-h-full overflow-hidden px-1 text-center text-white opacity-0 transition-opacity duration-350 ease-in-out group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">Lorem ipsum Dolor ...</p>
 </article>
</section>
`

// the code shown by the "with / without" switch
const shownCode = computed(() => (codeCheckbox.value ? codeWith : codeWithout).trim());

// const codeWithout2 = `<article class="bg-[white] border-[solid] border-[gray] aspect-[1] bg-center bg-cover flex flex-col justify-between pt-2 gap-2">
//     <span class="notif"> NEW </span>
//     <div class="relative bg-[rgba(0,0,0,0.650)] grid place-items-center h-1/4 pt-4">
//         <span class="font-bold text-lg leading-6 tracking-[1px] text-white text-center uppercase" style="font-family: "Noto Sans";word-wrap: break-word;"> Card Title </span>
//         <p> Lorem ipsum Dolor ... </p>
//     </div>
// </article>
// `

// onMounted(() => {
// document.querySelector('.carousel').addEventListener('scroll', async (e) => {
//     let el = e.target; let childs = [...el.children]; let size = el.scrollLeft;

//     let t = childs.findIndex((li) => size < (li.offsetLeft))

//     childs.forEach((c, i) => (i != t) ? c.classList.remove("carousel__focus") : c.classList.add("carousel__focus"));

// });



</script>
<template>
    <main class="bg-[#34101F] relative pt-[2%] pb-4 lg:px-24 lg:pt-24 lg:pb-12">
        <div
            class="bg-[#fbeace] max-w-screen lg:max-w-[1600px] mx-auto rounded-md -mt-[10%] lg:-mt-44 px-3 py-12 md:px-12 md:py-16">

            <section class="home-section">
                <header class="home-head">
                    <HrComponent title="MADE WITH PIX" />
                    <p class="home-lead">
                        Small screens built with the components. They are live: click, type, switch.
                    </p>
                </header>

                <SliderComponent />
            </section>

            <section class="home-section">
                <header class="home-head">
                    <HrComponent title="WHAT'S THE POINT?" />
                    <p class="home-lead">
                        Definitely not to make big things full of animations and features.
                    </p>
                </header>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1100px] w-full mx-auto">
                    <article class="point corner-full corner-[#421220]">
                        <span class="point-icon"><PixelIcon :rows="iconGamepad" class="w-7" /></span>
                        <h3>Basic cuboid elements</h3>
                        <p>
                            <span class="pix">Pix</span> adds elements inspired by famous games and their websites: square, sharp, to the pixel.
                        </p>
                    </article>
                    <article class="point corner-full corner-[#421220]">
                        <span class="point-icon"><PixelIcon :rows="iconDrop" class="w-5" /></span>
                        <h3>One color is enough</h3>
                        <p>
                            Give a component one color:
                            <span class="pix">Pix</span> works out the shades of its border and a text color you can read.
                        </p>
                    </article>
                    <article class="point corner-full corner-[#421220]">
                        <span class="point-icon"><PixelIcon :rows="iconReuse" class="w-6" /></span>
                        <h3>Reusable components</h3>
                        <p>
                            <span class="pix">Pix</span> is a collection of
                            <a href="https://tailwindcss.com" target="_blank" rel="noopener" class="underline">Tailwind CSS</a>
                            components in plain CSS, free for non-commercial use, that can be used and reused throughout your project.
                        </p>
                    </article>
                    <article class="point corner-full corner-[#421220]">
                        <span class="point-icon"><PixelIcon :rows="iconOpen" class="w-5" /></span>
                        <h3>Free for non-commercial use</h3>
                        <p>
                            <span class="pix">Pix</span> is free for personal, educational and non-profit projects. Using it to make money needs a
                            <RouterLink to="/docs/getting-started#licence" class="underline">commercial licence</RouterLink>. Feel free to contribute.
                        </p>
                    </article>
                </div>
            </section>

            <section class="home-section">
                <header class="home-head">
                    <HrComponent title="COMPONENTS" />
                    <p class="home-lead">
                        Everything below is a class or two. Try them, then open their page.
                    </p>
                </header>

                <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 max-w-[1400px] w-full mx-auto">
                    <ComponentTile v-for="tile in featured" :key="tile.slug" :tile="tile" />
                </div>

                <div class="flex justify-center">
                    <RouterLink to="/docs/components"
                        class="btn btn-[#421220] corner-x corner-bottom-[#1d060d] font-bold md:text-xl">
                        See all {{ tiles.length }} components
                    </RouterLink>
                </div>
            </section>

            <section class="home-section">
                <header class="home-head">
                    <HrComponent title="LESS CODE" />
                    <p class="home-lead">
                        Why use Pix? What a question, really...<br />
                        Like any library: less code to write, and less to maintain. Flip the switch.
                    </p>
                </header>

                <div class="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-10 items-center max-w-[1400px] w-full mx-auto">
                    <section class="card card-expo w-full max-w-[34rem] h-64 mx-auto"
                        style="background-image: url('/optipixcssbackground.svg')">
                        <span class="notif notif-red-500 font-cube">NEW</span>

                        <article class="card-content max-h-28" tabindex="0">
                            <span class="card-tag font-cube">Card Tag</span>
                            <h3 class="card-title">Card Title</h3>
                            <p>
                                Lorem ipsum Dolor ...
                            </p>
                        </article>
                    </section>
                    <label class="flex flex-col justify-center items-center gap-6 cursor-pointer">
                        <span class="switch-label" :class="{ on: !codeCheckbox }">WITHOUT</span>
                        <input type="checkbox" v-model="codeCheckbox" aria-label="Show the code written with Pix"
                            class="toggle-switch toggle-[#d0583d] corner-void" />
                        <span class="switch-label" :class="{ on: codeCheckbox }">WITH PIX</span>
                    </label>
                    <article class="code code-brand corner-full flex flex-col w-full max-w-[34rem] h-64 mx-auto min-w-0">
                        <!-- a header of our own: the count on the left, the three dots on the right -->
                        <header class="code-bar shrink-0">
                            <span class="font-cube" aria-live="polite">{{ shownCode.length }} characters</span>
                            <span class="code-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                        </header>
                        <!-- the code scrolls inside the window (wheel, touch, keyboard), without a bar -->
                        <pre class="code-scroll flex-1 min-h-0 overflow-x-auto overflow-y-hidden pb-0 select-none max-w-full" tabindex="0" aria-label="Code of the card"><code><highlightjs autodetect :code="shownCode" /></code></pre>
                    </article>
                </div>
            </section>

            <section class="home-section">
                <header class="home-head">
                    <HrComponent title="GET STARTED" />
                    <p class="home-lead">
                        Three steps, in a project that runs Tailwind CSS v4.
                    </p>
                </header>

                <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-[1400px] w-full mx-auto">
                    <article class="step">
                        <h3><span class="notif notif-[#E15F40] notif-shadow font-cube">1</span> Install</h3>
                        <div class="code code-brand corner-full"><pre class="overflow-x-auto"><code>{{ stepInstall }}</code></pre></div>
                        <p>Add the package to your project.</p>
                    </article>
                    <article class="step">
                        <h3><span class="notif notif-[#421220] notif-shadow font-cube">2</span> Import</h3>
                        <div class="code code-brand-dark corner-full"><pre class="overflow-x-auto"><code>{{ stepImport }}</code></pre></div>
                        <p>One line in your stylesheet. No plugin, no config file.</p>
                    </article>
                    <article class="step">
                        <h3><span class="notif notif-[#FFC565] notif-shadow font-cube">3</span> Use</h3>
                        <div class="code code-brand-gold corner-full"><pre class="overflow-x-auto"><code>{{ stepUse }}</code></pre></div>
                        <p>Write classes. Colors, borders and sizes combine freely.</p>
                    </article>
                </div>

                <div class="flex flex-wrap justify-center items-center gap-6">
                    <RouterLink to="/docs/getting-started"
                        class="btn btn-[#E15F40] corner-x corner-bottom-[#b33213] font-bold md:text-xl [text-shadow:_0_2px_0_#b33213]">
                        Read the docs
                    </RouterLink>
                    <RouterLink to="/docs/variants"
                        class="btn btn-[#421220] corner-x corner-bottom-[#1d060d] font-bold md:text-xl">
                        How variants work
                    </RouterLink>
                    <RouterLink to="/docs/customization"
                        class="btn btn-[#FFC565] corner-x corner-bottom-[#d99a2b] font-bold md:text-xl">
                        Customize
                    </RouterLink>
                </div>
            </section>

        </div>
    </main>

</template>

<style scoped>
/*
 * Reading order of the page, from loudest to quietest:
 *   section title   title font, large                    (HrComponent)
 *   lead            one or two lines right under it, lighter than the title
 *   box title       body font, bold, small capitals
 *   text            body font, regular, softer color, short lines
 * The pixel font is kept for labels of a word or two, never for a sentence.
 */
.home-section {
    display: flex;
    flex-direction: column;
    gap: 3rem;
}

.home-section + .home-section {
    margin-top: 6.5rem;
}

/* a title and its lead read as one block */
.home-head {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.25rem;
}

.home-lead {
    max-width: 46rem;
    padding: 0 0.5rem;
    color: #6b3a48;
    font-size: 1.125rem;
    line-height: 1.6;
    text-align: center;
    text-wrap: balance;
}

@media (min-width: 768px) {
    .home-lead {
        font-size: 1.25rem;
    }
}

/* the "what's the point" boxes: icon on the left, title and text next to it */
.point {
    display: grid;
    grid-template-columns: 3rem minmax(0, 1fr);
    column-gap: 1.25rem;
    row-gap: 0.5rem;
    align-items: start;
    width: 100%;
    padding: 1.5rem;
    color: #421220;
}

.point-icon {
    grid-row: span 2;
    display: grid;
    place-items: center;
    width: 3rem;
    height: 3rem;
    color: #fbe68f;
    background-color: #421220;
}

/* on a phone the text takes the whole width, under the icon and the title */
@media (max-width: 639px) {
    .point {
        grid-template-columns: 2.5rem minmax(0, 1fr);
        column-gap: 1rem;
        row-gap: 0.75rem;
        align-items: center;
        padding: 1.25rem;
    }

    .point-icon {
        grid-row: auto;
        width: 2.5rem;
        height: 2.5rem;
    }

    .point p {
        grid-column: 1 / -1;
    }
}

.point h3 {
    font-size: 1.125rem;
    font-weight: 700;
    line-height: 1.3;
    letter-spacing: 0.04em;
    text-transform: uppercase;
}

.point p,
.step p {
    color: #5e2f3c;
    font-size: 1.0625rem;
    line-height: 1.65;
}

.pix {
    color: #a93015;
    font-weight: 700;
}

/* with / without: the side that is shown is the one in full color */
.switch-label {
    color: #421220;
    font-size: 1.125rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    opacity: 0.5;
    transition: opacity 0.2s;
}

.switch-label.on {
    opacity: 1;
}

/* get started: the three steps share their rows (title, code, text), so the
   code blocks have the same height whatever the length of the texts */
.step {
    display: grid;
    grid-template-rows: subgrid;
    grid-row: span 3;
    row-gap: 1rem;
    color: #421220;
}

.step h3 {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 1.25rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
}

/* title bar of the with / without code window */
.code-bar {
    /* above the default bar, which the <pre> of the highlighter draws too */
    z-index: 1;
    justify-content: space-between;
    padding-left: 10px;
    letter-spacing: 0.05em;
}

/* the long lines of the "without" code scroll, but no scroll bar is drawn */
.code-scroll {
    scrollbar-width: none;
}

.code-scroll::-webkit-scrollbar {
    display: none;
}

/* the three pixel dots of a code window (a 15px square with its corners cut),
   drawn here because a custom header replaces the ones of the component */
.code-dots {
    display: flex;
    gap: 10px;
}

.code-dots i {
    width: 15px;
    height: 15px;
    background:
        linear-gradient(currentColor, currentColor) 0 3px / 15px 9px no-repeat,
        linear-gradient(currentColor, currentColor) 3px 0 / 9px 15px no-repeat;
}

@media (prefers-reduced-motion: reduce) {
    .switch-label {
        transition: none;
    }
}
</style>
