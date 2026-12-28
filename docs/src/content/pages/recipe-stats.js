import { p, ex, note } from '../helpers';

/* small pixel drawings, one path each: they take the color of the text */
const icon = (viewBox, path, classes) =>
  `<svg class="${classes}" viewBox="${viewBox}" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="${path}"/></svg>`;

const heart = (classes) =>
  icon('0 0 9 8', 'M1 0h2v1H1zM6 0h2v1H6zM0 1h4v1H0zM5 1h4v1H5zM0 2h9v2H0zM1 4h7v1H1zM2 5h5v1H2zM3 6h3v1H3zM4 7h1v1H4z', classes);

const coin = (classes) =>
  icon('0 0 8 8', 'M2 0h4v1H2zM1 1h6v1H1zM0 2h3v4H0zM5 2h3v4H5zM1 6h6v1H1zM2 7h4v1H2z', classes);

const gem = (classes) =>
  icon('0 0 9 7', 'M2 0h5v1H2zM1 1h7v1H1zM0 2h9v1H0zM1 3h7v1H1zM2 4h5v1H2zM3 5h3v1H3zM4 6h1v1H4z', classes);

/* one bar of the block chart: its height is a number of blocks of 12px.
   The classes are written whole, so that Tailwind finds them in this file. */
const bar = (day, letter, value, classes) =>
  `    <li class="flex flex-col items-center gap-1">
      <span class="w-5 ${classes} bg-(image:--blocks)"></span>
      <span class="text-[#421220]" aria-hidden="true">${letter}</span>
      <span class="sr-only">${day}: ${value}</span>
    </li>`;

/* one line of the character sheet: the gauge is ten pips wide */
const attribute = (name, value, color) =>
  `    <dt>${name}</dt>
    <dd><progress class="progress ${color} progress-flat h-3 w-[117px] bg-[#42122026] mask-(--pips)" value="${value}" max="10" aria-label="${name}"></progress></dd>
    <dd class="text-right">${value}</dd>`;

export default {
  slug: 'recipe-stats',
  title: 'Stats',
  lead: `<p>The numbers of a game: lives, coins, a score, the strength of a
    hero, the best day of the week. None of them is a component. Each recipe
    is a small layout made of <code>corner-*</code> borders, pixel fonts, the
    <a href="/docs/progress">progress</a> bar and plain Tailwind.</p>`,
  sections: [
    {
      id: 'hud',
      title: 'Resource counters',
      items: [
        p(`The strip at the top of a game screen: a small drawing and a number, in the monospace pixel font so the digits do not move when they change. The name of each resource is there for screen readers only.`),
        ex(
          `<ul class="bg-[#421220] text-[#fbeace] corner-void corner-[#421220] px-5 py-2 flex items-center gap-6 font-cube-mono text-xl">
  <li class="flex items-center gap-2">
    ${heart('w-[27px] h-6 text-red-500')}
    <span class="sr-only">Lives:</span>3
  </li>
  <li class="flex items-center gap-2">
    ${coin('size-6 text-[#FFC565]')}
    <span class="sr-only">Coins:</span>340
  </li>
  <li class="flex items-center gap-2">
    ${gem('w-[27px] h-[21px] text-sky-400')}
    <span class="sr-only">Gems:</span>12
  </li>
</ul>`,
        ),
      ],
    },
    {
      id: 'score',
      title: 'Arcade score',
      items: [
        p(`A score with a fixed number of digits: the zeros in front are there, fainter, like the unlit segments of a counter. They are hidden from screen readers, which read the number alone.`),
        ex(
          `<dl class="bg-black corner-full corner-[#421220] px-6 py-4 flex flex-wrap gap-x-10 gap-y-3 font-cube-mono">
  <div>
    <dt class="text-xs tracking-widest text-red-500">1UP</dt>
    <dd class="text-3xl text-white"><span class="opacity-25" aria-hidden="true">00</span>12400</dd>
  </div>
  <div>
    <dt class="text-xs tracking-widest text-red-500">HI-SCORE</dt>
    <dd class="text-3xl text-[#FFC565]"><span class="opacity-25" aria-hidden="true">00</span>15020</dd>
  </div>
</dl>`,
        ),
      ],
    },
    {
      id: 'gauge',
      title: 'Level and experience',
      items: [
        p(`A value out of a maximum reads faster with a <a href="/docs/progress">progress</a> bar under it.`),
        ex(
          `<div class="bg-[#421220] text-[#fbeace] corner-full corner-[#FFC565] p-4 w-64">
  <dl class="flex items-baseline justify-between">
    <dt class="font-cube text-sm">Level</dt>
    <dd class="font-cube-bold text-3xl text-[#FFC565]">12</dd>
  </dl>
  <progress class="progress progress-[#FFC565] corner-full corner-[#fbeace] h-4 mt-2" value="340" max="500" aria-label="Experience"></progress>
  <p class="mt-1 font-cube-mono text-xs opacity-70">340 / 500 xp</p>
</div>`,
        ),
      ],
    },
    {
      id: 'sheet',
      title: 'A character sheet',
      items: [
        p(`Attributes out of ten, as pips. Each gauge is a real <code>progress</code>, so its value is announced, and a mask cuts it into ten: the pattern is written once, in a variable on the list.`),
        ex(
          `<div class="corner-round corner-[#421220] [--pix-background-color:#fbeace] p-4">
  <h3 class="font-cube-bold text-xl">Ada, knight</h3>
  <dl class="mt-3 grid grid-cols-[auto_auto_auto] items-center gap-x-3 gap-y-2 font-cube-mono text-sm [--pips:repeating-linear-gradient(90deg,#000_0_9px,#0000_9px_12px)]">
${attribute('STR', 7, 'progress-[#E15F40]')}
${attribute('AGI', 4, 'progress-[#3c8527]')}
${attribute('MAG', 2, 'progress-[#421220]')}
${attribute('LCK', 9, 'progress-[#421220]')}
  </dl>
</div>`,
        ),
        note(`<code>mask-(--pips)</code> needs Tailwind 4.1 or later. Where the mask is not applied the gauge is a plain bar, still right. For a gauge made of separate elements, see <a href="/docs/recipe-feedback#gauge">Feedback</a>.`),
      ],
    },
    {
      id: 'versus',
      title: 'One against the other',
      items: [
        p(`Two numbers that share a total: one <code>progress</code>, with the color of the second number as its track (<code>bg-*</code>).`),
        ex(
          `<div class="w-72 font-cube">
  <div class="flex items-end justify-between">
    <p>Wins <span class="font-cube-bold text-2xl text-[#3c8527]">12</span></p>
    <p><span class="font-cube-bold text-2xl text-[#E15F40]">3</span> Losses</p>
  </div>
  <progress class="progress progress-[#3c8527] progress-flat bg-[#E15F40] corner-full corner-[#421220] h-5 mt-1" value="12" max="15" aria-label="12 wins out of 15 games"></progress>
</div>`,
        ),
      ],
    },
    {
      id: 'chart',
      title: 'A chart made of blocks',
      items: [
        p(`One bar per day, and each bar is a pile of blocks: a repeating background, written once in a variable, and a height that is a number of blocks (12px each). The bars take the color of the text, so one class marks the best day.`),
        ex(
          `<figure class="corner-full corner-[#421220] bg-white p-4">
  <figcaption class="font-cube text-sm">Blocks mined, one square = 100</figcaption>
  <ol class="mt-3 flex items-end gap-2 font-cube-mono text-xs text-[#E15F40] [--blocks:repeating-linear-gradient(0deg,currentColor_0_9px,transparent_9px_12px)]">
${bar('Monday', 'M', 300, 'h-[36px]')}
${bar('Tuesday', 'T', 500, 'h-[60px]')}
${bar('Wednesday', 'W', 200, 'h-[24px]')}
${bar('Thursday', 'T', 600, 'h-[72px]')}
${bar('Friday', 'F', 400, 'h-[48px]')}
${bar('Saturday', 'S', 700, 'h-[84px] text-[#3c8527]')}
${bar('Sunday', 'S', 100, 'h-[12px]')}
  </ol>
</figure>`,
        ),
      ],
    },
    {
      id: 'podium',
      title: 'A podium',
      items: [
        p(`The first three of a ranking. The list is in the order of the ranks; <code>order-*</code> puts the winner in the middle.`),
        ex(
          `<ol class="flex items-end gap-2 text-center">
  <li class="order-2 w-24">
    <p class="font-cube">Ada</p>
    <p class="font-cube-mono text-xs opacity-70">15 020</p>
    <div class="mt-1 h-24 bg-[#FFC565] corner-full corner-[#421220] grid place-items-center font-cube-bold text-4xl">1</div>
  </li>
  <li class="order-1 w-24">
    <p class="font-cube">Lin</p>
    <p class="font-cube-mono text-xs opacity-70">12 400</p>
    <div class="mt-1 h-16 bg-zinc-300 corner-full corner-[#421220] grid place-items-center font-cube-bold text-3xl">2</div>
  </li>
  <li class="order-3 w-24">
    <p class="font-cube">Sam</p>
    <p class="font-cube-mono text-xs opacity-70">9 100</p>
    <div class="mt-1 h-11 bg-[#E15F40] text-white corner-full corner-[#421220] grid place-items-center font-cube-bold text-2xl">3</div>
  </li>
</ol>`,
        ),
        note(`The whole ranking goes in a <a href="/docs/table">table</a>.`),
      ],
    },
    {
      id: 'loading',
      title: 'While it loads',
      items: [
        p(`The <a href="/docs/skeleton">skeleton</a> class on each number, with as many digits as it will have: the counter keeps its size while the values are on their way.`),
        ex(
          `<dl class="bg-black corner-full corner-[#421220] px-6 py-4 flex flex-wrap gap-x-10 gap-y-3 font-cube-mono" aria-busy="true">
  <div>
    <dt class="text-xs tracking-widest text-red-500">1UP</dt>
    <dd class="skeleton text-3xl text-white">0000000</dd>
  </div>
  <div>
    <dt class="text-xs tracking-widest text-red-500">HI-SCORE</dt>
    <dd class="skeleton text-3xl text-[#FFC565]">0000000</dd>
  </div>
</dl>`,
        ),
      ],
    },
  ],
};
