/*
 * One small live preview per component: the tiles of the home page and of the
 * "All components" page (/docs/components). `html` is injected as it is, so a
 * tile shows the real component, and Tailwind finds the classes because it
 * scans this file like any other source.
 *
 * `slug` is the page the tile opens.
 */
export const categories = [
  {
    id: 'actions',
    title: 'Actions',
    tiles: [
      {
        slug: 'button',
        title: 'Button',
        html: `<button class="btn btn-sm btn-[#3c8527] corner-round">Play</button>
<button class="btn btn-sm btn-[#E15F40] corner-full">Quit</button>`,
      },
    ],
  },
  {
    id: 'forms',
    title: 'Forms',
    tiles: [
      {
        slug: 'input',
        title: 'Input',
        html: `<div class="input input-sm corner-full corner-[#421220] w-52">
  <input type="text" placeholder="Seed" aria-label="Seed" />
  <button type="button" class="btn btn-[#E15F40] corner-full px-3">Go</button>
</div>`,
      },
      {
        slug: 'checkbox',
        title: 'Checkbox',
        html: `<input type="checkbox" class="checkbox corner-full" aria-label="Empty" />
<input type="checkbox" checked class="checkbox corner-full" aria-label="Checked" />
<input type="checkbox" checked class="checkbox checkbox-[#E15F40] corner-full" aria-label="Orange" />
<input type="checkbox" checked class="checkbox checkbox-[#3c8527] corner-void" aria-label="Green" />`,
      },
      {
        slug: 'radio',
        title: 'Radio',
        html: `<input type="radio" name="tile-radio" class="radio" aria-label="One" />
<input type="radio" name="tile-radio" checked class="radio radio-[#E15F40]" aria-label="Two" />
<input type="radio" name="tile-radio" class="radio radio-[#3c8527]" aria-label="Three" />`,
      },
      {
        slug: 'toggle',
        title: 'Toggle',
        html: `<input type="checkbox" checked class="toggle-switch toggle-[#d0583d] corner-full" aria-label="Rocker switch" />
<input type="checkbox" checked class="toggle-classic toggle-[#3c8527] corner-full" aria-label="Classic toggle" />
<input type="checkbox" class="toggle-switch toggle-horizontal corner-full" aria-label="Horizontal switch" />`,
      },
    ],
  },
  {
    id: 'display',
    title: 'Display',
    tiles: [
      {
        slug: 'card',
        title: 'Card',
        html: `<article class="card card-[#421220] w-52 p-3">
  <h3 class="font-cube-bold text-lg leading-tight">Iron pickaxe</h3>
  <p class="text-sm">Mines stone and ores.</p>
</article>`,
      },
      {
        slug: 'notif',
        title: 'Notif',
        html: `<span class="notif notif-red-500 notif-shadow font-cube">New</span>
<span class="notif notif-[#3c8527] notif-shadow">Online</span>
<span class="notif notif-[#FFC565] notif-shadow">x64</span>`,
      },
      {
        slug: 'kbd',
        title: 'Key cap',
        html: `<kbd class="kbd corner-full">W</kbd>
<kbd class="kbd corner-full">A</kbd>
<kbd class="kbd corner-full">S</kbd>
<kbd class="kbd corner-full">D</kbd>
<kbd class="kbd kbd-red-500 corner-full">Esc</kbd>`,
      },
      {
        slug: 'code',
        title: 'Code',
        html: `<article class="code code-brand corner-full w-52"><pre><code>npm i pixcss</code></pre></article>`,
      },
      {
        slug: 'details',
        title: 'Details',
        html: `<details open class="details bg-white px-3 py-2 w-52 corner-full corner-[#421220]">
  <summary>Loot</summary>
  A sword and a map.
</details>`,
      },
    ],
  },
  {
    id: 'feedback',
    title: 'Feedback',
    tiles: [
      {
        slug: 'alert',
        title: 'Alert',
        html: `<div class="alert alert-amber-500 corner-full w-56">
  <span class="notif notif-shadow font-cube">!</span>
  <p>Low battery.</p>
</div>`,
      },
      {
        slug: 'progress',
        title: 'Progress',
        html: `<div class="flex flex-col gap-3 w-52">
  <progress class="progress progress-[#E15F40] corner-full" value="70" max="100" aria-label="70 percent"></progress>
  <progress class="progress progress-[#3c8527] corner-void" value="40" max="100" aria-label="40 percent"></progress>
</div>`,
      },
      {
        slug: 'tooltip',
        title: 'Tooltip',
        html: `<div class="tooltip tooltip-white tooltip-font-cube tooltip-open mt-8" data-tip="Hello !">
  <button class="btn btn-sm btn-[#421220] corner-full">Hover</button>
</div>`,
      },
    ],
  },
  {
    id: 'layout',
    title: 'Layout',
    tiles: [
      {
        slug: 'sidebar',
        title: 'Sidebar',
        // a drawing: the real one covers the whole window
        html: `<div class="relative w-52 h-24 bg-[#42122040] border-[3px] border-[#421220]" role="img" aria-label="A panel that slides in from the left">
  <div class="absolute inset-y-0 left-0 w-24 bg-white border-r-[3px] border-[#421220] p-2 flex flex-col gap-1.5">
    <span class="font-cube-bold text-sm leading-none">Menu</span>
    <span class="h-1.5 w-14 bg-[#421220]/40"></span>
    <span class="h-1.5 w-10 bg-[#421220]/40"></span>
    <span class="h-1.5 w-12 bg-[#421220]/40"></span>
  </div>
</div>`,
      },
    ],
  },
  {
    id: 'utilities',
    title: 'Utilities',
    tiles: [
      {
        slug: 'corners',
        title: 'Corners',
        html: `<div class="corner-full corner-[#421220] bg-white px-3 py-2 font-cube">full</div>
<div class="corner-void corner-[#E15F40] bg-white px-3 py-2 font-cube">void</div>
<div class="corner-round corner-[#421220] [--pix-background-color:white] px-3 py-1 font-cube">round</div>`,
      },
      {
        slug: 'frames',
        title: 'Frames',
        html: `<div class="border-custom border-custom-wood before:border-image-width-[30px] before:border-image-outset-[6px] bg-[#f4e3c1] px-8 py-4 font-cube">wood</div>`,
      },
      {
        slug: 'fonts',
        title: 'Fonts',
        html: `<div class="flex flex-col items-center gap-1 leading-none">
  <span class="font-cube text-xl">font-cube</span>
  <span class="font-cube-bold text-xl">font-cube-bold</span>
  <span class="font-cube-mono">font-cube-mono</span>
</div>`,
      },
    ],
  },
];

export const tiles = categories.flatMap((category) => category.tiles);

/** The tiles of the home page, in this order. */
export const featured = ['button', 'input', 'toggle', 'tooltip', 'notif', 'corners', 'code', 'frames'].map((slug) =>
  tiles.find((tile) => tile.slug === slug),
);
