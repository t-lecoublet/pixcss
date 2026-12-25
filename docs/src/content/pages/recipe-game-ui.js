import { p, ex, note } from '../helpers';

const slot = (inner = '', extra = '') =>
  `<div class="relative size-12 grid place-items-center bg-[#8b8b8b] corner-full corner-top-[#373737] corner-left-[#373737] corner-bottom-white corner-right-white ${extra}">${inner}</div>`;
const item = (color, count) =>
  `<span class="size-6 ${color}"></span>${count ? `<span class="absolute bottom-0 right-1 font-cube text-sm text-white [text-shadow:1px_1px_0_#000]">${count}</span>` : ''}`;

export default {
  slug: 'recipe-game-ui',
  title: 'Game UI',
  lead: `<p>The library is made for this: dialog boxes, inventories, control hints and
    score tables, composed from borders, notifs and pixel fonts.</p>`,
  sections: [
    {
      id: 'dialog',
      title: 'Dialog box',
      items: [
        p(`A dark panel with a light border, a portrait, a name and the answers.`),
        ex(
          `<div class="flex items-start gap-4 w-full max-w-xl bg-[#1d1b2e] text-white p-4 corner-void corner-white">
  <div class="size-16 shrink-0 grid place-items-center bg-[#E15F40] corner-full corner-white font-cube-bold text-3xl">?</div>
  <div class="flex-1">
    <p class="font-cube-bold text-[#FFC565]">Ferryman</p>
    <p class="font-cube text-lg">The bridge is out. I can take you across, for a price.</p>
    <div class="flex justify-end gap-3 mt-3">
      <button class="btn btn-xs btn-[#1d1b2e] corner-full corner-white">Refuse</button>
      <button class="btn btn-xs btn-[#FFC565] corner-full corner-white">Pay 5 coins</button>
    </div>
  </div>
</div>`,
        ),
        note(`To print the text one letter at a time, see <a href="/docs/js-typewriter">Typewriter</a> in the Extra JS section.`),
      ],
    },
    {
      id: 'inventory',
      title: 'Inventory',
      items: [
        p(`A raised panel holding sunken slots. The two looks are the same four border colors, swapped.`),
        ex(
          `<div class="grid grid-cols-5 gap-1 w-fit p-2 bg-[#c6c6c6] corner-void corner-top-white corner-left-white corner-bottom-[#555] corner-right-[#555]">
  ${slot(item('bg-amber-700', 12))}
  ${slot(item('bg-sky-400', 3))}
  ${slot(item('bg-lime-500', 64))}
  ${slot()}
  ${slot()}
  ${slot(item('bg-zinc-200'))}
  ${slot()}
  ${slot(item('bg-red-500', 7))}
  ${slot()}
  ${slot()}
</div>`,
        ),
        p(`A hotbar: one row, the selected slot marked by a different border.`),
        ex(
          `<div class="flex gap-1 w-fit p-1 bg-[#1d1b2e]">
  ${slot(item('bg-zinc-200'), 'corner-white')}
  ${slot(item('bg-amber-700', 12))}
  ${slot(item('bg-lime-500', 64))}
  ${slot()}
  ${slot()}
</div>`,
        ),
      ],
    },
    {
      id: 'stats',
      title: 'Character card',
      items: [
        ex(
          `<article class="w-72 bg-white corner-void corner-[#421220] p-4 flex flex-col gap-3">
  <header class="flex items-center gap-3">
    <div class="size-12 grid place-items-center bg-[#3c8527] text-white corner-full corner-[#421220] font-cube-bold text-2xl">K</div>
    <div>
      <h3 class="font-cube-bold text-xl leading-none">Kaelis</h3>
      <span class="notif notif-[#421220] text-xs font-cube">Level 12</span>
    </div>
  </header>
  <div class="flex items-center gap-2">
    <span class="w-8 font-cube">HP</span>
    <progress class="progress progress-red-500 progress-flat corner-void bg-[#421220] corner-[#421220] flex-1 h-4" value="80" max="100" aria-label="Health"></progress>
  </div>
  <div class="flex items-center gap-2">
    <span class="w-8 font-cube">MP</span>
    <progress class="progress progress-blue-500 progress-flat corner-void bg-[#421220] corner-[#421220] flex-1 h-4" value="35" max="100" aria-label="Mana"></progress>
  </div>
  <div class="flex gap-2">
    <span class="notif notif-amber-400 text-sm font-cube">fire</span>
    <span class="notif notif-sky-500 text-sm font-cube">ice</span>
  </div>
</article>`,
        ),
      ],
    },
    {
      id: 'keys',
      title: 'Controls bar',
      items: [
        p(`The line of hints at the bottom of a screen, made of <a href="/docs/kbd">key caps</a>.`),
        ex(
          `<div class="flex flex-wrap items-center gap-x-6 gap-y-2 bg-[#1d1b2e] text-[#e9e6ff] px-5 py-3 corner-void corner-[#1d1b2e]">
  <span class="flex items-center gap-2"><kbd class="kbd kbd-xs corner-full font-cube">E</kbd> Talk</span>
  <span class="flex items-center gap-2"><kbd class="kbd kbd-xs corner-full font-cube">Space</kbd> Jump</span>
  <span class="flex items-center gap-2"><kbd class="kbd kbd-xs corner-full font-cube">Tab</kbd> Map</span>
  <span class="flex items-center gap-2 ml-auto"><kbd class="kbd kbd-xs kbd-red-500 corner-full font-cube">Esc</kbd> Menu</span>
</div>`,
        ),
      ],
    },
    {
      id: 'table',
      title: 'Score table',
      items: [
        p(`A plain table in a frame, with a pixel font and one highlighted row.`),
        ex(
          `<div class="w-full max-w-md bg-white corner-void corner-[#421220]">
  <table class="w-full font-cube text-lg">
    <thead class="bg-[#421220] text-[#fbe68f] uppercase">
      <tr><th class="px-4 py-2 text-left">#</th><th class="px-4 py-2 text-left">Player</th><th class="px-4 py-2 text-right">Score</th></tr>
    </thead>
    <tbody>
      <tr><td class="px-4 py-2">1</td><td class="px-4 py-2">Kaelis</td><td class="px-4 py-2 text-right">9 820</td></tr>
      <tr class="bg-[#FFC565]"><td class="px-4 py-2">2</td><td class="px-4 py-2">You</td><td class="px-4 py-2 text-right">8 450</td></tr>
      <tr><td class="px-4 py-2">3</td><td class="px-4 py-2">Orin</td><td class="px-4 py-2 text-right">7 100</td></tr>
    </tbody>
  </table>
</div>`,
        ),
      ],
    },
  ],
};
