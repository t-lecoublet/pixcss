import { p, ex, note, list } from '../helpers';

const left = `<svg class="w-5 h-5" viewBox="0 0 7 7" shape-rendering="crispEdges"><path d="M3 0h1v1H3zM2 1h1v1H2zM1 2h1v1H1zM0 3h7v1H0zM1 4h1v1H1zM2 5h1v1H2zM3 6h1v1H3z"/></svg>`;
const right = `<svg class="w-5 h-5" viewBox="0 0 7 7" shape-rendering="crispEdges"><path d="M3 0h1v1H3zM4 1h1v1H4zM5 2h1v1H5zM0 3h7v1H0zM5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3z"/></svg>`;

const slide = (n) => `      <figure class="relative shrink-0 w-56 cursor-pointer opacity-60 transition duration-500" data-slide>
        <img src="/imagePlaceholder.svg" alt="" class="w-full h-32 object-cover border-[3px] border-gray-500" />
        <figcaption class="notif notif-white cube-font normal-case absolute -bottom-3 left-1/2 -translate-x-1/2">Slide ${n}</figcaption>
      </figure>`;

export default {
  slug: 'js-carousel',
  title: 'Carousel',
  lead: `<p>The slider of the home page, in plain JavaScript: the active slide is
    centered and enlarged, the arrows and a click on a slide move it. About
    twenty lines, no dependency.</p>`,
  sections: [
    {
      id: 'demo',
      title: 'Carousel',
      items: [
        p(`The library has no JavaScript of its own. This page, like the others of this section, is a snippet to copy: the markup uses PIX classes, the script only moves things.`),
        ex(
          `<div id="carousel" class="flex items-center gap-3 w-full max-w-3xl">
  <button class="btn btn-outline btn-square btn-[#C92F53]" data-prev aria-label="Previous">${left}</button>

  <div class="flex-1 overflow-hidden" data-viewport>
    <div class="relative flex gap-8 py-10 transition-transform duration-500" data-track>
${[1, 2, 3, 4, 5, 6].map(slide).join('\n')}
    </div>
  </div>

  <button class="btn btn-outline btn-square btn-[#C92F53]" data-next aria-label="Next">${right}</button>
</div>`,
          {
            js: `
const carousel = document.querySelector('#carousel');
const viewport = carousel.querySelector('[data-viewport]');
const track = carousel.querySelector('[data-track]');
const slides = [...carousel.querySelectorAll('[data-slide]')];
let active = 1;

function show(index) {
  // wrap around at both ends
  active = (index + slides.length) % slides.length;
  const slide = slides[active];

  // move the track so the active slide sits in the middle of the viewport
  const offset = viewport.clientWidth / 2 - (slide.offsetLeft + slide.offsetWidth / 2);
  track.style.transform = 'translateX(' + offset + 'px)';

  slides.forEach((item, i) => {
    item.classList.toggle('scale-110', i === active);
    item.classList.toggle('opacity-60', i !== active);
  });
}

carousel.querySelector('[data-prev]').addEventListener('click', () => show(active - 1));
carousel.querySelector('[data-next]').addEventListener('click', () => show(active + 1));
slides.forEach((item, i) => item.addEventListener('click', () => show(i)));

// keep the active slide centered when the width changes
new ResizeObserver(() => show(active)).observe(viewport);
show(active);`,
          },
        ),
      ],
    },
    {
      id: 'how',
      title: 'How it works',
      items: [
        list([
          `The slides sit side by side in a flex <code>track</code>, wider than its <code>viewport</code>, which hides what overflows.`,
          `<code>show()</code> computes how far the track must move for the active slide to be centered, and sets a <code>translateX</code>. The <code>transition-transform</code> class animates it.`,
          `The active slide gets <code>scale-110</code> and loses <code>opacity-60</code>. Those are Tailwind classes: because they appear in the script, Tailwind generates them.`,
          `The track needs <code>relative</code>, so that <code>offsetLeft</code> is measured from the track.`,
        ]),
        note(`Tailwind only generates classes it can read in your files. If the script lives in a file Tailwind does not scan, declare the classes it toggles with <code>@source inline("scale-110 opacity-60")</code>.`),
      ],
    },
    {
      id: 'variations',
      title: 'Variations',
      items: [
        p(`Start on another slide by changing <code>active</code>. For an automatic carousel, add a timer and stop it while the pointer is over the carousel:`),
        ex(
          `<div id="auto" class="flex items-center gap-3 w-full max-w-xl">
  <div class="flex-1 overflow-hidden" data-viewport>
    <div class="relative flex gap-6 py-6 transition-transform duration-500" data-track>
      <div class="shrink-0 w-40 h-24 grid place-items-center bg-[#E15F40] text-white cube-font-bold text-2xl corner-full corner-[#421220] transition duration-500" data-slide>1</div>
      <div class="shrink-0 w-40 h-24 grid place-items-center bg-[#FFC565] cube-font-bold text-2xl corner-full corner-[#421220] transition duration-500" data-slide>2</div>
      <div class="shrink-0 w-40 h-24 grid place-items-center bg-[#3c8527] text-white cube-font-bold text-2xl corner-full corner-[#421220] transition duration-500" data-slide>3</div>
      <div class="shrink-0 w-40 h-24 grid place-items-center bg-[#421220] text-white cube-font-bold text-2xl corner-full corner-[#E15F40] transition duration-500" data-slide>4</div>
    </div>
  </div>
</div>`,
          {
            js: `
const auto = document.querySelector('#auto');
const viewport = auto.querySelector('[data-viewport]');
const track = auto.querySelector('[data-track]');
const slides = [...auto.querySelectorAll('[data-slide]')];
let active = 0;
let paused = false;

function show(index) {
  active = (index + slides.length) % slides.length;
  const slide = slides[active];
  const offset = viewport.clientWidth / 2 - (slide.offsetLeft + slide.offsetWidth / 2);
  track.style.transform = 'translateX(' + offset + 'px)';
  slides.forEach((item, i) => item.classList.toggle('scale-110', i === active));
}

auto.addEventListener('pointerenter', () => (paused = true));
auto.addEventListener('pointerleave', () => (paused = false));

const timer = setInterval(() => {
  // stop for good once the carousel has left the page
  if (!auto.isConnected) return clearInterval(timer);
  if (!paused) show(active + 1);
}, 2000);

show(active);`,
          },
        ),
      ],
    },
  ],
};
