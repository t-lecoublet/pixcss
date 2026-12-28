import { p, ex, note } from '../helpers';

const heart = (classes) =>
  `<svg class="w-7 h-6 ${classes}" viewBox="0 0 9 8" shape-rendering="crispEdges" fill="currentColor"><path d="M1 0h2v1H1zM6 0h2v1H6zM0 1h4v1H0zM5 1h4v1H5zM0 2h9v2H0zM1 4h7v1H1zM2 5h5v1H2zM3 6h3v1H3zM4 7h1v1H4z"/></svg>`;

export default {
  slug: 'recipe-feedback',
  title: 'Feedback',
  lead: `<p>Alerts and progress bars are components: see <a href="/docs/alert">Alert</a>,
    <a href="/docs/progress">Progress</a>, <a href="/docs/loading">Loading</a>
    and <a href="/docs/toast">Toast</a>. These recipes go around them:
    gauges made of blocks, lives, loaders and empty states, built from borders,
    notifs and a few Tailwind utilities.</p>`,
  sections: [
    {
      id: 'task',
      title: 'A task in progress',
      items: [
        p(`An alert that holds a progress bar: the two take the same color.`),
        ex(
          `<div class="alert alert-sky-600 corner-full items-start w-full max-w-lg" role="status">
  <span class="notif notif-shadow font-cube">i</span>
  <div class="flex-1 flex flex-col gap-2">
    <p><strong>Downloading the update.</strong> 3 of 5 files.</p>
    <progress class="progress progress-sky-600 progress-flat corner-void h-4" value="3" max="5" aria-label="Download"></progress>
  </div>
</div>`,
        ),
      ],
    },
    {
      id: 'gauge',
      title: 'Gauges made of blocks',
      items: [
        p(`A segmented gauge: one block per unit, when a continuous bar says too little.`),
        ex(
          `<div class="flex gap-1" role="img" aria-label="6 out of 10">
  <span class="size-5 bg-lime-400 corner-full corner-lime-700"></span>
  <span class="size-5 bg-lime-400 corner-full corner-lime-700"></span>
  <span class="size-5 bg-lime-400 corner-full corner-lime-700"></span>
  <span class="size-5 bg-lime-400 corner-full corner-lime-700"></span>
  <span class="size-5 bg-lime-400 corner-full corner-lime-700"></span>
  <span class="size-5 bg-lime-400 corner-full corner-lime-700"></span>
  <span class="size-5 bg-white/60 corner-full corner-[#42122055]"></span>
  <span class="size-5 bg-white/60 corner-full corner-[#42122055]"></span>
  <span class="size-5 bg-white/60 corner-full corner-[#42122055]"></span>
  <span class="size-5 bg-white/60 corner-full corner-[#42122055]"></span>
</div>`,
        ),
        p(`Lives, with an icon per unit.`),
        ex(
          `<div class="flex gap-1" role="img" aria-label="3 lives out of 5">
  ${heart('text-red-500')}
  ${heart('text-red-500')}
  ${heart('text-red-500')}
  ${heart('text-[#42122033]')}
  ${heart('text-[#42122033]')}
</div>`,
        ),
      ],
    },
    {
      id: 'loading',
      title: 'Loading',
      items: [
        p(`Tailwind's animations are enough for a pixel loader. The last one is a <a href="/docs/progress#indeterminate">progress bar without a value</a>.`),
        ex(
          `<div class="flex items-end gap-1 h-8" role="status" aria-label="Loading">
  <span class="size-3 bg-[#E15F40] animate-bounce"></span>
  <span class="size-3 bg-[#E15F40] animate-bounce [animation-delay:150ms]"></span>
  <span class="size-3 bg-[#E15F40] animate-bounce [animation-delay:300ms]"></span>
</div>
<span class="notif notif-[#421220] font-cube animate-pulse">Loading...</span>
<button class="btn btn-[#3c8527] corner-full pointer-events-none" aria-busy="true">
  <span class="size-3 bg-current animate-spin"></span> Saving
</button>
<p class="font-cube text-xl">Press start<span class="animate-pulse">_</span></p>
<progress class="progress progress-[#E15F40] corner-void w-40" aria-label="Loading"></progress>`,
          { stage: 'gap-10' },
        ),
      ],
    },
    {
      id: 'empty',
      title: 'Empty state',
      items: [
        ex(
          `<div class="w-full max-w-sm bg-white corner-void corner-[#421220] p-8 text-center flex flex-col items-center gap-3">
  <span class="notif notif-zinc-300 font-cube text-2xl px-3">?</span>
  <h3 class="font-cube-bold text-xl">No save found</h3>
  <p class="opacity-70">Start a new game to create your first world.</p>
  <button class="btn btn-sm btn-[#3c8527] corner-round">New game</button>
</div>`,
        ),
        note(`For a message that appears and disappears by itself, see <a href="/docs/js-toast">Toast</a> in the Extra JS section.`),
      ],
    },
  ],
};
