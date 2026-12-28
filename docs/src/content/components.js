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
      {
        slug: 'dropdown',
        title: 'Dropdown',
        html: `<details class="dropdown mb-20" open>
  <summary class="btn btn-sm btn-[#421220] corner-full">Game</summary>
  <ul class="dropdown-content menu menu-xs corner-full corner-[#421220] bg-white w-32">
    <li><a href="/docs/dropdown">Save</a></li>
    <li><a href="/docs/dropdown">Quit</a></li>
  </ul>
</details>`,
      },
      {
        slug: 'modal',
        title: 'Modal',
        // modal-inline: in a small frame, the real one covers the whole window
        html: `<div class="relative w-52 h-28 overflow-hidden">
  <div class="modal modal-open modal-inline p-3" role="img" aria-label="A box over a dithered page">
    <div class="modal-box corner-full corner-[#421220] p-3 text-center text-sm text-[#1f1f1f]">
      <p class="font-cube-bold">Quit?</p>
      <span class="btn btn-xs btn-[#E15F40] corner-full mt-2">Yes</span>
    </div>
  </div>
</div>`,
      },
      {
        slug: 'swap',
        title: 'Swap',
        html: `<label class="swap swap-flip font-cube-bold text-3xl">
  <input type="checkbox" aria-label="Sound" checked />
  <span class="swap-on text-[#3c8527]">ON</span>
  <span class="swap-off text-[#E15F40]">OFF</span>
</label>`,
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
      {
        slug: 'range',
        title: 'Range',
        html: `<div class="flex flex-col gap-3 w-52">
  <input type="range" class="range range-[#E15F40] corner-full" value="60" aria-label="Volume" />
  <input type="range" class="range range-sm range-[#3c8527] corner-void corner-[#421220]" value="30" aria-label="Music" />
</div>`,
      },
      {
        slug: 'rating',
        title: 'Rating',
        html: `<div class="flex flex-col items-center gap-3">
  <div class="rating" role="radiogroup" aria-label="Hearts">
    <input type="radio" name="tile-rating" aria-label="1 heart" />
    <input type="radio" name="tile-rating" aria-label="2 hearts" />
    <input type="radio" name="tile-rating" aria-label="3 hearts" checked />
    <input type="radio" name="tile-rating" aria-label="4 hearts" />
    <input type="radio" name="tile-rating" aria-label="5 hearts" />
  </div>
  <div class="rating rating-star rating-[#421220]" role="img" aria-label="4 stars out of 5">
    <span class="rating-on"></span><span class="rating-on"></span><span class="rating-on"></span><span class="rating-on"></span><span></span>
  </div>
</div>`,
      },
      {
        slug: 'fieldset',
        title: 'Fieldset',
        html: `<fieldset class="fieldset fieldset-[#421220] corner-full corner-[#421220] bg-white w-52">
  <legend>Player</legend>
  <input class="input input-xs corner-full" value="Ada" aria-label="Name" />
</fieldset>`,
      },
    ],
  },
  {
    id: 'navigation',
    title: 'Navigation',
    tiles: [
      {
        slug: 'menu',
        title: 'Menu',
        html: `<ul class="menu menu-xs menu-[#E15F40] corner-full corner-[#421220] bg-white w-40">
  <li><a href="/docs/menu" aria-current="true">Play</a></li>
  <li><a href="/docs/menu">Options</a></li>
  <li><a href="/docs/menu">Quit</a></li>
</ul>`,
      },
      {
        slug: 'tabs',
        title: 'Tabs',
        html: `<div class="tabs tabs-xs tabs-[#421220] w-52 text-sm">
  <input type="radio" name="tile-tabs" class="tab" aria-label="Items" checked />
  <div class="tab-content p-2">Sword, shield.</div>
  <input type="radio" name="tile-tabs" class="tab" aria-label="Spells" />
  <div class="tab-content p-2">Fireball.</div>
</div>`,
      },
      {
        slug: 'dock',
        title: 'Dock',
        html: `<div class="dock dock-sm corner-full corner-[#421220] font-cube" role="radiogroup" aria-label="Hotbar">
  <label><input type="radio" name="tile-dock" aria-label="Slot 1" />1</label>
  <label><input type="radio" name="tile-dock" aria-label="Slot 2" checked />2</label>
  <label><input type="radio" name="tile-dock" aria-label="Slot 3" />3</label>
  <label><input type="radio" name="tile-dock" aria-label="Slot 4" />4</label>
</div>`,
      },
      {
        slug: 'steps',
        title: 'Steps',
        html: `<ol class="steps steps-sm steps-[#421220] w-52">
  <li class="step">Cart</li>
  <li class="step" aria-current="step">Pay</li>
  <li class="step">Done</li>
</ol>`,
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
      {
        slug: 'chat',
        title: 'Chat bubble',
        html: `<div class="flex flex-col gap-2 w-52">
  <div class="chat chat-start"><div class="chat-bubble text-sm">Seen my pickaxe?</div></div>
  <div class="chat chat-end chat-[#421220]"><div class="chat-bubble text-sm">In the chest.</div></div>
</div>`,
      },
      {
        slug: 'table',
        title: 'Table',
        html: `<table class="table table-xs table-[#421220] corner-full corner-[#421220] bg-white w-52">
  <thead><tr><th>Item</th><th class="text-right">Price</th></tr></thead>
  <tbody>
    <tr><td>Sword</td><td class="text-right">12</td></tr>
    <tr><td>Shield</td><td class="text-right">8</td></tr>
  </tbody>
</table>`,
      },
      {
        slug: 'window',
        title: 'Window',
        html: `<div class="window window-[#421220] corner-full w-52">
  <div class="window-bar min-h-0">
    <span class="window-title text-xs">Inventory</span>
    <span class="window-close" role="img" aria-label="Close button"></span>
  </div>
  <div class="window-body p-2 text-sm">3 iron ingots.</div>
</div>`,
      },
      {
        slug: 'timeline',
        title: 'Timeline',
        html: `<ul class="timeline timeline-[#421220] text-sm">
  <li class="pb-2"><span class="timeline-title">Punched a tree</span></li>
  <li class="pb-2" aria-current="true"><span class="timeline-title">Found iron</span></li>
  <li><span class="timeline-title">Fell in lava</span></li>
</ul>`,
      },
      {
        slug: 'divider',
        title: 'Divider',
        html: `<div class="w-52">
  <div class="divider my-2">or</div>
  <div class="divider divider-dotted divider-[#421220] my-2"></div>
</div>`,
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
      {
        slug: 'loading',
        title: 'Loading',
        html: `<span class="loading loading-lg text-[#421220]" role="status" aria-label="Loading"></span>
<span class="loading-dots loading-lg loading-[#E15F40]" aria-hidden="true"></span>
<span class="font-cube text-xl">Wait<span class="loading-cursor" aria-hidden="true"></span></span>`,
      },
      {
        slug: 'skeleton',
        title: 'Skeleton',
        html: `<div class="flex items-center gap-3 w-48" role="img" aria-label="The outline of a card that is loading">
  <div class="skeleton size-10 shrink-0"></div>
  <div class="flex-1 flex flex-col gap-2">
    <div class="skeleton h-3 w-20"></div>
    <div class="skeleton h-3"></div>
  </div>
</div>`,
      },
      {
        slug: 'toast',
        title: 'Toast',
        // absolute: in a small frame, the real one is pinned to the window
        html: `<div class="relative w-52 h-24 bg-[#42122040] border-[3px] border-[#421220] overflow-hidden" role="img" aria-label="A message in the corner of a window">
  <div class="toast absolute [--pix-toast-margin:0.5rem]">
    <div class="alert alert-[#3c8527] corner-full px-2 py-1 text-xs">World saved.</div>
  </div>
</div>`,
      },
      {
        slug: 'indicator',
        title: 'Indicator',
        html: `<div class="indicator">
  <span class="indicator-item notif notif-red-500 font-cube text-xs">3</span>
  <span class="btn btn-sm btn-[#421220] corner-full">Inbox</span>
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
      {
        slug: 'join',
        title: 'Join',
        html: `<div class="join">
  <span class="btn btn-sm btn-[#421220] corner-full">Easy</span>
  <span class="btn btn-sm btn-[#E15F40] corner-full">Normal</span>
  <span class="btn btn-sm btn-[#421220] corner-full">Hard</span>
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
<div class="corner-round corner-[#421220] bg-white px-3 py-1 font-cube">round</div>`,
      },
      {
        slug: 'frames',
        title: 'Frames',
        html: `<div class="border-custom border-custom-wood [--pix-frame-scale:1] bg-[#f4e3c1] px-8 py-4 font-cube">wood</div>`,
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
