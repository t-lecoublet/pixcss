import { p, ex, note } from '../helpers';

const heart = (classes) =>
  `<svg class="w-7 h-6 ${classes}" viewBox="0 0 9 8" shape-rendering="crispEdges" fill="currentColor"><path d="M1 0h2v1H1zM6 0h2v1H6zM0 1h4v1H0zM5 1h4v1H5zM0 2h9v2H0zM1 4h7v1H1zM2 5h5v1H2zM3 6h3v1H3zM4 7h1v1H4z"/></svg>`;

export default {
  slug: 'recipe-feedback',
  title: 'Feedback',
  lead: `<p>Messages, gauges and loaders built from borders, notifs and a few
    Tailwind utilities. No extra CSS.</p>`,
  sections: [
    {
      id: 'alert',
      title: 'Alert',
      items: [
        p(`A framed message with a notif as its icon. The border color carries the meaning.`),
        ex(
          `<div class="flex items-start gap-3 w-full max-w-lg bg-white p-4 corner-full corner-sky-600">
  <span class="notif notif-sky-600 notif-shadow cube-font">i</span>
  <p><strong>Tip.</strong> Press F3 to show the coordinates.</p>
</div>
<div class="flex items-start gap-3 w-full max-w-lg bg-white p-4 corner-full corner-emerald-600">
  <span class="notif notif-emerald-600 notif-shadow cube-font">ok</span>
  <p><strong>Saved.</strong> Your world is safe.</p>
</div>
<div class="flex items-start gap-3 w-full max-w-lg bg-white p-4 corner-full corner-amber-500">
  <span class="notif notif-amber-400 notif-shadow cube-font">!</span>
  <p><strong>Low battery.</strong> Plug in your controller.</p>
</div>
<div class="flex items-start gap-3 w-full max-w-lg bg-white p-4 corner-full corner-red-600">
  <span class="notif notif-red-600 notif-shadow cube-font">x</span>
  <p><strong>Connection lost.</strong> The server did not answer.</p>
</div>`,
          { stage: 'flex-col' },
        ),
        p(`A filled version with an action.`),
        ex(
          `<div class="flex items-center gap-4 w-full max-w-lg bg-[#421220] text-[#fbeace] p-4 corner-void corner-[#E15F40]">
  <p class="mr-auto">A new version is available.</p>
  <button class="btn btn-sm btn-[#E15F40] corner-full">Update</button>
</div>`,
        ),
      ],
    },
    {
      id: 'progress',
      title: 'Progress and health bars',
      items: [
        p(`An outer frame with <code>corner-void</code> and an inner bar whose width is the value. The inner bar gets a lighter top and a darker bottom, like a button.`),
        ex(
          `<div class="flex flex-col gap-4 w-full max-w-sm">
  <div class="h-5 bg-[#421220] corner-void corner-[#421220]" role="progressbar" aria-label="Health" aria-valuenow="70" aria-valuemin="0" aria-valuemax="100">
    <div class="h-full w-[70%] bg-red-500 corner-full corner-red-500 corner-top-red-300 corner-bottom-red-800"></div>
  </div>
  <div class="h-5 bg-[#421220] corner-void corner-[#421220]" role="progressbar" aria-label="Mana" aria-valuenow="45" aria-valuemin="0" aria-valuemax="100">
    <div class="h-full w-[45%] bg-blue-500 corner-full corner-blue-500 corner-top-blue-300 corner-bottom-blue-800"></div>
  </div>
  <div class="h-3 bg-[#421220] corner-void corner-[#421220]" role="progressbar" aria-label="Experience" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100">
    <div class="h-full w-[90%] bg-lime-400"></div>
  </div>
</div>`,
        ),
        p(`A segmented gauge: one block per unit.`),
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
        p(`Tailwind's animations are enough for a pixel loader.`),
        ex(
          `<div class="flex items-end gap-1 h-8" role="status" aria-label="Loading">
  <span class="size-3 bg-[#E15F40] animate-bounce"></span>
  <span class="size-3 bg-[#E15F40] animate-bounce [animation-delay:150ms]"></span>
  <span class="size-3 bg-[#E15F40] animate-bounce [animation-delay:300ms]"></span>
</div>
<span class="notif notif-[#421220] cube-font animate-pulse">Loading...</span>
<button class="btn btn-[#3c8527] corner-full pointer-events-none" aria-busy="true">
  <span class="size-3 bg-current animate-spin"></span> Saving
</button>
<p class="cube-font text-xl">Press start<span class="animate-pulse">_</span></p>`,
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
  <span class="notif notif-zinc-300 cube-font text-2xl px-3">?</span>
  <h3 class="cube-font-bold text-xl">No save found</h3>
  <p class="opacity-70">Start a new game to create your first world.</p>
  <button class="btn btn-sm btn-[#3c8527] corner-round">New game</button>
</div>`,
        ),
        note(`For a message that appears and disappears by itself, see <a href="/docs/js-toast">Toast</a> in the Extra JS section.`),
      ],
    },
  ],
};
