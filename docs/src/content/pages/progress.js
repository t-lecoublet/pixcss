import { p, ex, note, table } from '../helpers';

export default {
  slug: 'progress',
  title: 'Progress',
  lead: `<p>A progress, health or experience bar. It is the native
    <code>&lt;progress&gt;</code> element: the value is an attribute, there is
    no width to compute, and screen readers announce it.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`Put <code>progress</code> on a <code>&lt;progress&gt;</code> element and give it a <code>value</code> and a <code>max</code>. It takes the width of its parent.`),
        ex(
          `<div class="flex flex-col gap-4 w-full max-w-sm">
  <progress class="progress" value="30" max="100" aria-label="Loading"></progress>
  <progress class="progress" value="65" max="100" aria-label="Loading"></progress>
  <progress class="progress" value="100" max="100" aria-label="Loading"></progress>
</div>`,
        ),
        p(`<code>max</code> is any number: <code>value="3" max="5"</code> fills three fifths of the bar.`),
      ],
    },
    {
      id: 'borders',
      title: 'Border styles',
      items: [
        p(`<code>corner-void</code> leaves the four corner pixels empty, <code>corner-full</code> closes them. The bar is the same size with both.`),
        ex(
          `<div class="flex flex-col gap-4 w-full max-w-sm">
  <progress class="progress progress-[#E15F40] corner-void" value="70" max="100" aria-label="corner-void"></progress>
  <progress class="progress progress-[#E15F40] corner-full" value="70" max="100" aria-label="corner-full"></progress>
</div>`,
        ),
      ],
    },
    {
      id: 'colors',
      title: 'Colors',
      items: [
        p(`<code>progress-{color}</code> is the color of the bar. Its highlight, its shadow and the dark track behind it are derived from it.`),
        ex(
          `<div class="flex flex-col gap-4 w-full max-w-sm">
  <progress class="progress progress-red-500 corner-void" value="70" max="100" aria-label="Health"></progress>
  <progress class="progress progress-blue-500 corner-void" value="45" max="100" aria-label="Mana"></progress>
  <progress class="progress progress-lime-400 corner-void" value="90" max="100" aria-label="Experience"></progress>
  <progress class="progress progress-amber-400 corner-void" value="25" max="100" aria-label="Stamina"></progress>
  <progress class="progress progress-primary corner-void" value="60" max="100" aria-label="Primary"></progress>
</div>`,
        ),
        p(`The track is the background of the element, so a <code>bg-*</code> utility changes it. The border follows the corner colors.`),
        ex(
          `<div class="flex flex-col gap-4 w-full max-w-sm">
  <progress class="progress progress-red-500 corner-void bg-[#421220] corner-[#421220]" value="70" max="100" aria-label="Dark track"></progress>
  <progress class="progress progress-[#3c8527] corner-void bg-white corner-[#421220]" value="55" max="100" aria-label="White track"></progress>
  <progress class="progress progress-[#E15F40] corner-full bg-[#ffc565] corner-[#421220]" value="40" max="100" aria-label="Yellow track"></progress>
</div>`,
        ),
      ],
    },
    {
      id: 'sizes',
      title: 'Height and width',
      items: [
        p(`Both are plain Tailwind: <code>h-3</code>, <code>h-8</code>, <code>w-48</code>. The height is the whole bar, border included: 6px are left for the track of an <code>h-3</code> bar. On a thin bar, <code>progress-flat</code> removes the highlight and the shadow.`),
        ex(
          `<div class="flex flex-col gap-4 w-full max-w-sm">
  <progress class="progress progress-lime-400 progress-flat corner-void h-3" value="90" max="100" aria-label="h-3"></progress>
  <progress class="progress progress-lime-400 progress-flat corner-void h-4" value="90" max="100" aria-label="h-4"></progress>
  <progress class="progress progress-red-500 corner-void" value="70" max="100" aria-label="Default"></progress>
  <progress class="progress progress-red-500 corner-void h-8" value="70" max="100" aria-label="h-8"></progress>
  <progress class="progress progress-blue-500 corner-void w-32" value="50" max="100" aria-label="w-32"></progress>
</div>`,
        ),
      ],
    },
    {
      id: 'indeterminate',
      title: 'Without a value',
      items: [
        p(`Leave out the <code>value</code> attribute when the end is unknown: a block walks along the track, one step at a time.`),
        ex(
          `<div class="flex flex-col gap-4 w-full max-w-sm">
  <progress class="progress progress-[#E15F40] corner-void" aria-label="Loading"></progress>
  <progress class="progress progress-[#3c8527] corner-full bg-white corner-[#421220]" aria-label="Loading"></progress>
</div>`,
        ),
        note(`Visitors who asked their system for less motion get still stripes instead of the animation.`),
      ],
    },
    {
      id: 'uses',
      title: 'In context',
      items: [
        p(`With a label and the number next to it:`),
        ex(
          `<div class="flex flex-col gap-3 w-full max-w-sm bg-white corner-void corner-[#421220] p-4">
  <div class="flex items-center gap-3">
    <span class="w-8 font-cube">HP</span>
    <progress class="progress progress-red-500 corner-void bg-[#421220] corner-[#421220] flex-1" value="70" max="100" aria-label="Health"></progress>
    <span class="w-14 text-right font-cube">70/100</span>
  </div>
  <div class="flex items-center gap-3">
    <span class="w-8 font-cube">MP</span>
    <progress class="progress progress-blue-500 corner-void bg-[#421220] corner-[#421220] flex-1" value="18" max="40" aria-label="Mana"></progress>
    <span class="w-14 text-right font-cube">18/40</span>
  </div>
  <div class="flex items-center gap-3">
    <span class="w-8 font-cube">XP</span>
    <progress class="progress progress-lime-400 progress-flat corner-void bg-[#421220] corner-[#421220] flex-1 h-4" value="900" max="1000" aria-label="Experience"></progress>
    <span class="w-14 text-right font-cube">LV 7</span>
  </div>
</div>`,
        ),
        p(`From a script, set the <code>value</code> property; the bar follows.`),
        ex(
          `<div class="flex items-center gap-4 w-full max-w-sm">
  <progress id="download" class="progress progress-[#3c8527] corner-void flex-1" value="0" max="100" aria-label="Download"></progress>
  <button id="download-start" class="btn btn-sm btn-[#3c8527] corner-full">Start</button>
</div>`,
          {
            js: `
const bar = document.querySelector('#download');
const start = document.querySelector('#download-start');
let timer;

start.addEventListener('click', () => {
  clearInterval(timer);
  bar.value = 0;
  timer = setInterval(() => {
    bar.value += 10;
    if (bar.value >= bar.max) clearInterval(timer);
  }, 200);
});`,
          },
        ),
        note(`For a gauge made of separate blocks or hearts, see <a href="/docs/recipe-feedback">Feedback</a>.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['progress', 'the bar, on a <code>progress</code> element'],
            ['progress-{color}', 'color of the bar'],
            ['progress-flat', 'no highlight and no shadow on the bar'],
            ['corner-void / corner-full', 'border style'],
            ['corner-{color}', 'border color'],
            ['bg-{color}', 'track color'],
            ['h-* / w-*', 'height and width'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-progress-value', 'gray-600', 'color of the bar, set by <code>progress-{color}</code>'],
            ['--pix-progress-light', 'lighter shade', 'top line of the bar'],
            ['--pix-progress-dark', 'darker shade', 'bottom line of the bar'],
            ['--pix-background-color', 'much darker shade', 'track, and the border unless a corner color is set'],
          ],
        ),
      ],
    },
  ],
};
