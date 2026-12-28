import { p, ex, note, table } from '../helpers';

export default {
  slug: 'skeleton',
  title: 'Skeleton',
  lead: `<p>A dithered block that stands for something still loading: one pixel
    out of two is drawn, and a full band crosses it in steps.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Blocks',
      items: [
        p(`<code>skeleton</code> draws; the size is plain Tailwind (<code>h-4 w-40</code>, <code>size-12</code>). Put <code>aria-busy="true"</code> on the part of the page that is loading and hide the blocks from screen readers.`),
        ex(
          `<div class="flex items-center gap-4 w-72" aria-busy="true">
  <div class="skeleton size-12 shrink-0" aria-hidden="true"></div>
  <div class="flex-1 flex flex-col gap-2" aria-hidden="true">
    <div class="skeleton h-4 w-32"></div>
    <div class="skeleton h-3"></div>
    <div class="skeleton h-3 w-2/3"></div>
  </div>
</div>`,
        ),
      ],
    },
    {
      id: 'content',
      title: 'On the real content',
      items: [
        p(`A skeleton hides what it holds and keeps its room. So the class can go on the real elements, with a text of about the right length: the page does not jump when the data arrives, and one line of script removes the class.`),
        ex(
          `<article id="skeleton-card" class="corner-full corner-[#421220] bg-white p-4 w-72" aria-busy="true">
  <h3 class="skeleton w-fit font-cube-bold text-xl">Iron pickaxe</h3>
  <p class="skeleton mt-2 text-sm">Mines stone and ores. Lasts 250 uses.</p>
  <p class="skeleton mt-3 w-fit font-cube text-lg">12 coins</p>
</article>

<button id="skeleton-toggle" class="btn btn-sm btn-[#421220] corner-full">Load</button>`,
          {
            stage: 'flex-col',
            js: `
const card = document.querySelector('#skeleton-card');
const button = document.querySelector('#skeleton-toggle');

button.addEventListener('click', () => {
  const loading = card.getAttribute('aria-busy') !== 'true';
  card.setAttribute('aria-busy', loading);
  card.querySelectorAll('h3, p').forEach((part) => part.classList.toggle('skeleton', loading));
  button.textContent = loading ? 'Load' : 'Reset';
});`,
          },
        ),
        note(`Only what is inside is hidden. A component that carries the class itself (<code>btn skeleton</code>) keeps its own color and border: wrap it instead, <code>&lt;div class="skeleton w-fit"&gt;</code> around the button gives a block of its size.`),
      ],
    },
    {
      id: 'looks',
      title: 'Color and strength',
      items: [
        p(`The block takes the color of the text, so it follows a dark panel by itself. <code>skeleton-{color}</code> gives it its own. <code>--pix-skeleton-opacity</code> is its strength (0.25) and <code>--pix-skeleton-pixel</code> the size of one pixel of the dither.`),
        ex(
          `<div class="flex flex-col gap-2 w-48">
  <div class="skeleton h-5"></div>
  <div class="skeleton skeleton-[#E15F40] h-5"></div>
  <div class="skeleton skeleton-[#3c8527] [--pix-skeleton-opacity:0.5] h-5"></div>
  <div class="skeleton [--pix-skeleton-pixel:6px] h-9"></div>
</div>
<div class="bg-[#421220] text-[#fbeace] p-4 w-56 flex flex-col gap-2">
  <div class="skeleton h-5 w-28"></div>
  <div class="skeleton h-3"></div>
  <div class="skeleton h-3 w-4/5"></div>
</div>`,
          { stage: 'items-start gap-8' },
        ),
      ],
    },
    {
      id: 'corners',
      title: 'With a corner style',
      items: [
        p(`A corner style goes around the block. With <code>corner-round</code> the drawing keeps the same distance from the four lines.`),
        ex(
          `<div class="skeleton corner-full corner-[#421220] h-16 w-32"></div>
<div class="skeleton corner-void corner-[#421220] bg-white h-16 w-32"></div>
<div class="skeleton corner-round corner-[#421220] h-16 w-32"></div>
<div class="skeleton corner-round corner-round-4 corner-[#421220] [--pix-background-color:white] size-16"></div>`,
          { stage: 'items-center gap-6' },
        ),
        note(`When the visitor asked their system for less motion there is no band: the block stands still. The speed is a theme variable, <code>--animate-pix-skeleton</code>.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['skeleton', 'the block: hides what it holds, keeps its size'],
            ['skeleton-{color}', 'the color'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-skeleton-value', 'the text color', 'the color, set by <code>skeleton-{color}</code>'],
            ['--pix-skeleton-opacity', '0.25', 'strength of the drawing'],
            ['--pix-skeleton-pixel', '--pix-border-size', 'one pixel of the dither'],
            ['--animate-pix-skeleton', '1.6s, 8 steps', 'theme variable: the animation. Change its speed in <code>@theme</code>.'],
          ],
        ),
      ],
    },
  ],
};
