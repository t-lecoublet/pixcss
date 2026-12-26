/*
 * The scenes of the home page carousel: small screens built with the
 * components, each one a short version of a recipe of the documentation.
 * `html` is injected as it is in a 288 x 192 px frame; `stage` adds classes
 * to that frame (its background, mostly). `to` is the recipe it comes from.
 */
const slot = (inner = '') =>
  `<div class="relative size-10 grid place-items-center bg-[#8b8b8b] corner-full corner-top-[#373737] corner-left-[#373737] corner-bottom-white corner-right-white">${inner}</div>`;
const item = (color, count) =>
  `<span class="size-5 ${color}"></span>${count ? `<span class="absolute bottom-0 right-0.5 font-cube text-xs text-white [text-shadow:1px_1px_0_#000]">${count}</span>` : ''}`;

export const scenes = [
  {
    tag: 'Game UI',
    title: 'Dialog box',
    to: '/docs/recipe-game-ui#dialog',
    stage: 'bg-[#1d1b2e] text-white',
    html: `<div class="flex items-start gap-3 w-full">
  <div class="size-12 shrink-0 grid place-items-center bg-[#E15F40] corner-full corner-white font-cube-bold text-2xl">?</div>
  <div class="flex-1 text-left">
    <p class="font-cube-bold text-[#FFC565] leading-tight">Ferryman</p>
    <p class="font-cube leading-tight">The bridge is out. I can take you across, for a price.</p>
    <div class="flex justify-end gap-2 mt-3">
      <button type="button" class="btn btn-xs btn-[#1d1b2e] corner-full corner-white">Refuse</button>
      <button type="button" class="btn btn-xs btn-[#FFC565] corner-full corner-white">Pay</button>
    </div>
  </div>
</div>`,
  },
  {
    tag: 'Game UI',
    title: 'Inventory',
    to: '/docs/recipe-game-ui#inventory',
    stage: 'bg-[#34101F]',
    html: `<div class="grid grid-cols-5 gap-1 w-fit p-2 bg-[#c6c6c6] corner-void corner-top-white corner-left-white corner-bottom-[#555] corner-right-[#555]">
  ${slot(item('bg-amber-700', 12))}${slot(item('bg-sky-400', 3))}${slot(item('bg-lime-500', 64))}${slot()}${slot()}
  ${slot(item('bg-zinc-200'))}${slot()}${slot(item('bg-red-500', 7))}${slot()}${slot()}
</div>`,
  },
  {
    tag: 'Game UI',
    title: 'Character card',
    to: '/docs/recipe-game-ui#stats',
    stage: 'bg-[#d4ba85]',
    html: `<article class="w-60 bg-white corner-void corner-[#421220] p-3 flex flex-col gap-2 text-left">
  <header class="flex items-center gap-3">
    <div class="size-10 grid place-items-center bg-[#3c8527] text-white corner-full corner-[#421220] font-cube-bold text-xl">K</div>
    <div>
      <h4 class="font-cube-bold text-lg leading-none">Kaelis</h4>
      <span class="notif notif-[#421220] text-xs font-cube">Level 12</span>
    </div>
  </header>
  <div class="flex items-center gap-2">
    <span class="w-7 font-cube">HP</span>
    <progress class="progress progress-red-500 progress-flat corner-void bg-[#421220] corner-[#421220] flex-1 h-3" value="80" max="100" aria-label="Health"></progress>
  </div>
  <div class="flex items-center gap-2">
    <span class="w-7 font-cube">MP</span>
    <progress class="progress progress-blue-500 progress-flat corner-void bg-[#421220] corner-[#421220] flex-1 h-3" value="35" max="100" aria-label="Mana"></progress>
  </div>
</article>`,
  },
  {
    tag: 'Game UI',
    title: 'Score table',
    to: '/docs/recipe-game-ui#table',
    stage: 'bg-[#d4ba85]',
    html: `<div class="w-60 bg-white corner-void corner-[#421220]">
  <table class="w-full font-cube">
    <thead class="bg-[#421220] text-[#fbe68f] uppercase">
      <tr><th class="px-3 py-1 text-left">#</th><th class="px-3 py-1 text-left">Player</th><th class="px-3 py-1 text-right">Score</th></tr>
    </thead>
    <tbody>
      <tr><td class="px-3 py-1 text-left">1</td><td class="px-3 py-1 text-left">Kaelis</td><td class="px-3 py-1 text-right">9 820</td></tr>
      <tr class="bg-[#FFC565]"><td class="px-3 py-1 text-left">2</td><td class="px-3 py-1 text-left">You</td><td class="px-3 py-1 text-right">8 450</td></tr>
      <tr><td class="px-3 py-1 text-left">3</td><td class="px-3 py-1 text-left">Orin</td><td class="px-3 py-1 text-right">7 100</td></tr>
    </tbody>
  </table>
</div>`,
  },
  {
    tag: 'Navigation',
    title: 'Title screen',
    to: '/docs/recipe-navigation#menu',
    stage: 'bg-[#1d1b2e]',
    html: `<nav class="flex flex-col gap-2 w-44" aria-label="Example menu">
  <button type="button" class="btn btn-sm btn-[#3c8527] corner-round font-cube text-lg">Continue</button>
  <button type="button" class="btn btn-sm btn-stone-500 corner-round font-cube text-lg">New game</button>
  <button type="button" class="btn btn-sm btn-stone-500 corner-round font-cube text-lg">Options</button>
</nav>`,
  },
  {
    tag: 'Navigation',
    title: 'Tabs',
    to: '/docs/recipe-navigation#tabs',
    stage: 'bg-[#d4ba85]',
    html: `<div class="group w-60 text-left">
  <div class="flex">
    <label class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
      <input type="radio" name="show-tabs" id="show-tab-stats" class="sr-only" checked /> Stats
    </label>
    <label class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
      <input type="radio" name="show-tabs" id="show-tab-items" class="sr-only" /> Items
    </label>
    <label class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
      <input type="radio" name="show-tabs" id="show-tab-map" class="sr-only" /> Map
    </label>
  </div>
  <div class="bg-white p-3 h-20 corner-full corner-[#421220]">
    <p class="hidden group-has-[#show-tab-stats:checked]:block">Level 12, 340 points.</p>
    <p class="hidden group-has-[#show-tab-items:checked]:block">A sword, a shield and three apples.</p>
    <p class="hidden group-has-[#show-tab-map:checked]:block">You are in the northern forest.</p>
  </div>
</div>`,
  },
  {
    tag: 'Forms',
    title: 'Settings panel',
    to: '/docs/recipe-forms#settings',
    stage: 'bg-[#d4ba85]',
    html: `<form class="w-60 bg-white corner-void corner-[#421220] p-3 flex flex-col gap-3 text-left" onsubmit="return false">
  <label class="flex items-center justify-between cursor-pointer">
    Music
    <input type="checkbox" checked class="toggle-classic toggle-[#3c8527] corner-full" />
  </label>
  <div class="flex items-center justify-between gap-2">
    Level
    <div class="flex">
      <label class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
        <input type="radio" name="show-level" class="sr-only" /> Easy
      </label>
      <label class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
        <input type="radio" name="show-level" class="sr-only" checked /> Hard
      </label>
    </div>
  </div>
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="checkbox" checked class="checkbox checkbox-[#E15F40] corner-full corner-[#421220]" />
    Show coordinates
  </label>
</form>`,
  },
  {
    tag: 'Feedback',
    title: 'Task in progress',
    to: '/docs/recipe-feedback#task',
    stage: 'bg-[#fff8ea]',
    html: `<div class="alert alert-sky-600 corner-full items-start w-64 text-left">
  <span class="notif notif-shadow font-cube">i</span>
  <div class="flex-1 flex flex-col gap-2">
    <p><strong>Downloading.</strong> 3 of 5 files.</p>
    <progress class="progress progress-sky-600 progress-flat corner-void h-3" value="3" max="5" aria-label="Download"></progress>
  </div>
</div>`,
  },
];
