<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import HrComponent from './HrComponent.vue';
import SliderComponent from './SliderComponent.vue';
import PixelIcon from '@/components/icons/PixelIcon.vue';
// import 'highlight.js/lib/common';
// import hljsVuePlugin from "@highlightjs/vue-plugin";
// import javascript from 'highlight.js/lib/languages/javascript';

// const highlightjs = hljsVuePlugin.component;


const codeCheckbox = ref(true);

// pixel icons of the three "what's the point" boxes (see PixelIcon.vue)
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

const gallery = [
    { title: 'Button', to: '/docs/button' },
    { title: 'Input', to: '/docs/input' },
    { title: 'Toggle', to: '/docs/toggle' },
    { title: 'Tooltip', to: '/docs/tooltip' },
    { title: 'Notif', to: '/docs/notif' },
    { title: 'Corners', to: '/docs/corners' },
    { title: 'Code', to: '/docs/code' },
    { title: 'Frames', to: '/docs/frames' },
];

const stepInstall = `npm install pixcss`;
const stepImport = `@import "tailwindcss";
@import "pixcss";`;
const stepUse = `<button class="btn btn-red-500 corner-full">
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

const codeWithout = `<section class="bg-[white] border-[solid] border-[gray] aspect-[1] bg-center bg-cover flex flex-col justify-between pt-2 gap-2">
 <span class="notif notif-red-500 font-cube">NEW</span>
 <article class="relative bg-[rgba(0,0,0,0.650)] grid place-items-center h-1/4 pt-4" tabindex="0">
  <span class="absolute -translate-x-2/4 text-[black] bg-[white] text-center max-h-full overflow-hidden px-4 py-1 left-2/4 -top-5 uppercase">Card Tag</span>
  <h3 class="font-bold text-lg leading-6 tracking-[1px] text-white text-center uppercase" style="font-family: "Noto Sans";word-wrap: break-word;">Card Title</h3>
  <p class="opacity-0 text-center align-middle text-white max-h-full overflow-hidden px-1 py-0">Lorem ipsum Dolor ...</p>
 </article>
</section>
`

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
    <main class="bg-[#34101F] relative py-[2%] lg:p-24 pb-0!">
        <div
            class="bg-[#fbeace] min-h-[200vh] max-w-screen lg:max-w-[1700px]  mx-auto rounded-t-md -mt-[10%] lg:-mt-44 md:p-12">

            <section class="flex flex-col">
                <HrComponent title="NEWS" />
                <SliderComponent />
            </section>
            <section class="flex flex-col gap-20 p-2 pb-20">
                <HrComponent title="WHAT'S THE POINT?" />

                <p class="text-center text-[#421220] font-semibold md:text-xl px-2">
                    Definitely not to making big things with animations and features.
                </p>

                <div class="flex flex-col lg:flex-row gap-8 lg:gap-14 justify-center items-center lg:items-stretch">
                    <article class="point corner-full corner-[#421220]">
                        <h3><PixelIcon :rows="iconGamepad" class="h-5 w-8" /> Basic cuboid elements</h3>
                        <p class="font-cube">
                            <span class="text-[#E15F40]">Pix</span> try to add elements inspired by famous games and their website.
                        </p>
                    </article>
                    <article class="point corner-full corner-[#421220]">
                        <h3><PixelIcon :rows="iconReuse" class="h-6 w-7" /> Reusable components</h3>
                        <p class="font-cube">
                            <span class="text-[#E15F40]">Pix</span> is a collection of
                            <a href="https://tailwindcss.com" target="_blank" rel="noopener" class="underline">Tailwind CSS</a>
                            components, free for non-commercial use, that can be used and reused throughout your project.
                        </p>
                    </article>
                    <article class="point corner-full corner-[#421220]">
                        <h3><PixelIcon :rows="iconOpen" class="h-6 w-6" /> Free for non-commercial use</h3>
                        <p class="font-cube">
                            <span class="text-[#E15F40]">Pix</span> is free for personal, educational and non-profit projects. Using it to make money needs a
                            <RouterLink to="/docs/getting-started#licence" class="underline">commercial licence</RouterLink>. Feel free to contribute.
                        </p>
                    </article>
                </div>

                <p class="text-center text-[#421220] font-semibold md:text-xl leading-relaxed px-2">
                    Why use Pix ?<br />
                    But what a question, really...<br />
                    Like other libraries, cleaner code, faster and easier to maintain:
                </p>

                <div class="flex flex-col 2xl:flex-row gap-10 justify-center items-center w-full">
                    <section  class="card card-expo h-min min-h-64 max-w-screen w-full md:w-[34rem] sm:h-64 "
                        style="background-image: url('/imagePlaceholder.svg')">
                        <span class="notif notif-red-500 font-cube">NEW</span>

                        <article class="card-content max-h-28" tabindex="0">
                            <span class="card-tag font-cube">Card Tag</span>
                            <h3 class="card-title">Card Title</h3>
                            <p>
                                Lorem ipsum Dolor ...
                            </p>
                        </article>
                    </section>
                    <div class="flex flex-col justify-center items-center gap-6">
                        <span class="text-[#421220] font-bold md:text-xl [text-shadow:_0_2px_0_#FFC565]"> WITHOUT
                        </span>
                        <input type="checkbox" @change="(event) => { codeCheckbox = event?.target?.checked }"
                            class="toggle-switch toggle-[#d0583d] corner-void" checked />
                        <span class="text-[#421220] font-bold md:text-xl [text-shadow:_0_2px_0_#FFC565]"> WITH PIX
                        </span>
                    </div>
                    <article class="code code-brand corner-full h-auto max-w-screen w-full md:w-[34rem] lg:h-64">
                        <pre class="overflow-x-scroll select-none max-w-screen"><code><highlightjs autodetect :code="codeCheckbox ? codeWith : codeWithout" /></code></pre>
                    </article>
                </div>


            </section>

            <section class="flex flex-col gap-14 p-2 pb-20">
                <HrComponent title="COMPONENTS" />

                <p class="text-center text-[#421220] font-semibold md:text-xl px-2">
                    Everything below is a class or two. Try them, then open their page.
                </p>

                <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 max-w-[1400px] w-full mx-auto">
                    <article v-for="item in gallery" :key="item.title" class="tile">
                        <div class="tile-stage">
                            <template v-if="item.title === 'Button'">
                                <button class="btn btn-sm btn-[#3c8527] corner-round">Play</button>
                                <button class="btn btn-sm btn-[#E15F40] corner-full">Quit</button>
                            </template>
                            <template v-else-if="item.title === 'Input'">
                                <div class="input input-sm corner-full corner-[#421220] w-52">
                                    <input type="text" placeholder="Seed" />
                                    <button class="btn btn-[#E15F40] corner-full px-3">Go</button>
                                </div>
                            </template>
                            <template v-else-if="item.title === 'Toggle'">
                                <input type="checkbox" checked class="toggle-switch toggle-[#d0583d] corner-full" aria-label="Rocker switch" />
                                <input type="checkbox" checked class="toggle-classic toggle-[#3c8527] corner-full" aria-label="Classic toggle" />
                                <input type="checkbox" class="toggle-switch toggle-horizontal corner-full" aria-label="Horizontal switch" />
                            </template>
                            <template v-else-if="item.title === 'Tooltip'">
                                <div class="tooltip tooltip-white tooltip-font-cube tooltip-open mt-8" data-tip="Hello !">
                                    <button class="btn btn-sm btn-[#421220] corner-full">Hover</button>
                                </div>
                            </template>
                            <template v-else-if="item.title === 'Notif'">
                                <span class="notif notif-red-500 notif-shadow font-cube">New</span>
                                <span class="notif notif-[#3c8527] notif-shadow">Online</span>
                                <span class="notif notif-[#FFC565] notif-shadow">x64</span>
                            </template>
                            <template v-else-if="item.title === 'Corners'">
                                <div class="corner-full corner-[#421220] bg-white px-3 py-2 font-cube">full</div>
                                <div class="corner-void corner-[#E15F40] bg-white px-3 py-2 font-cube">void</div>
                                <div class="corner-round corner-[#421220] [--pix-background-color:white] px-3 py-1 font-cube">round</div>
                            </template>
                            <template v-else-if="item.title === 'Code'">
                                <article class="code code-brand corner-full w-52"><pre><code>npm i pixcss</code></pre></article>
                            </template>
                            <template v-else-if="item.title === 'Frames'">
                                <div class="border-custom border-custom-wood before:border-image-width-[30px] before:border-image-outset-[6px] bg-[#f4e3c1] px-8 py-4 font-cube">wood</div>
                            </template>
                        </div>
                        <RouterLink :to="item.to" class="tile-link monomaniac-one-regular">
                            {{ item.title }} <span aria-hidden="true">&gt;</span>
                        </RouterLink>
                    </article>
                </div>
            </section>

            <section class="flex flex-col gap-14 p-2 pb-24">
                <HrComponent title="GET STARTED" />

                <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-[1400px] w-full mx-auto">
                    <article class="step">
                        <h3><span class="notif notif-[#E15F40] notif-shadow font-cube">1</span> Install</h3>
                        <div class="code code-brand corner-full"><pre class="overflow-x-auto"><code>{{ stepInstall }}</code></pre></div>
                        <p>Add the package to a project that runs Tailwind CSS v4.</p>
                    </article>
                    <article class="step">
                        <h3><span class="notif notif-[#E15F40] notif-shadow font-cube">2</span> Import</h3>
                        <div class="code code-brand corner-full"><pre class="overflow-x-auto"><code>{{ stepImport }}</code></pre></div>
                        <p>One line in your stylesheet. No plugin, no config file.</p>
                    </article>
                    <article class="step">
                        <h3><span class="notif notif-[#E15F40] notif-shadow font-cube">3</span> Use</h3>
                        <div class="code code-brand corner-full"><pre class="overflow-x-auto"><code>{{ stepUse }}</code></pre></div>
                        <p>Write classes. Colors, borders and sizes combine freely.</p>
                    </article>
                </div>

                <div class="flex flex-wrap justify-center gap-6">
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
/* the three "what's the point" boxes */
.point {
    width: 100%;
    max-width: 21.5rem;
    padding: 1rem 1.25rem 1.5rem 0.75rem;
    color: #421220;
}

.point h3 {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 0.5rem;
    font-size: 1.25rem;
    font-weight: 700;
    text-transform: uppercase;
    text-shadow: 0 2px 0 #ffc565;
}

.point p {
    padding-left: 2.75rem;
    line-height: 1.2;
}

/* component gallery */
.tile {
    display: flex;
    flex-direction: column;
    border: 3px solid #421220;
    background-color: #fff8ea;
    box-shadow: 6px 6px 0 #42122026;
}

.tile-stage {
    flex: 1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    min-height: 9rem;
    padding: 1.25rem;
    color: #1f1f1f;
    background-image:
        linear-gradient(#4212200d 1px, transparent 1px),
        linear-gradient(90deg, #4212200d 1px, transparent 1px);
    background-size: 12px 12px;
}

.tile-link {
    display: flex;
    justify-content: space-between;
    padding: 0.4rem 1rem;
    font-size: 1.35rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: #fbe68f;
    background-color: #421220;
}

.tile-link:hover {
    color: #fff;
    background-color: #e15f40;
}

/* get started */
.step {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    color: #421220;
}

.step h3 {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 1.25rem;
    font-weight: 700;
    text-transform: uppercase;
    text-shadow: 0 2px 0 #ffc565;
}

.step .code {
    flex: 1;
}
</style>
