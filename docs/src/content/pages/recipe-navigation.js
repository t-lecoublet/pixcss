import { p, ex, note } from '../helpers';

export default {
  slug: 'recipe-navigation',
  title: 'Navigation',
  lead: `<p>Menus, tabs and pagination made of buttons. Tabs work without script,
    thanks to radio inputs. Ready-made versions are components:
    <a href="/docs/menu">Menu</a>, <a href="/docs/tabs">Tabs</a>,
    <a href="/docs/dropdown">Dropdown</a>, <a href="/docs/dock">Dock</a> and
    <a href="/docs/steps">Steps</a>. These recipes show how to build your own
    from buttons.</p>`,
  sections: [
    {
      id: 'navbar',
      title: 'Navbar',
      items: [
        p(`A bar with a brand on the left and buttons on the right. The buttons share the color of the bar and only change on hover.`),
        ex(
          `<nav class="flex items-center gap-1 w-full bg-[#421220] text-[#fbeace] p-2 corner-void corner-[#E15F40]">
  <span class="font-cube-bold text-xl px-3 mr-auto">PIX</span>
  <a href="#" class="btn btn-sm btn-[#421220] hover:btn-[#E15F40]">Home</a>
  <a href="#" class="btn btn-sm btn-[#421220] hover:btn-[#E15F40]">Worlds</a>
  <a href="#" class="btn btn-sm btn-[#421220] hover:btn-[#E15F40]">Shop <span class="notif notif-yellow-300 text-xs font-cube">new</span></a>
  <a href="#" class="btn btn-sm btn-[#E15F40] corner-full">Play</a>
</nav>`,
        ),
      ],
    },
    {
      id: 'tabs',
      title: 'Tabs',
      items: [
        p(`Each tab is a label around a hidden radio. The label takes the active color with <code>has-checked:</code>, and each panel shows when its radio is checked, with <code>group-has-[...]:</code> on a common parent.`),
        ex(
          `<div class="group w-full max-w-md">
  <div class="flex">
    <label class="btn btn-sm btn-stone-400 has-checked:btn-[#E15F40] corner-full">
      <input type="radio" name="tabs" id="tab-stats" class="sr-only" checked /> Stats
    </label>
    <label class="btn btn-sm btn-stone-400 has-checked:btn-[#E15F40] corner-full">
      <input type="radio" name="tabs" id="tab-items" class="sr-only" /> Items
    </label>
    <label class="btn btn-sm btn-stone-400 has-checked:btn-[#E15F40] corner-full">
      <input type="radio" name="tabs" id="tab-map" class="sr-only" /> Map
    </label>
  </div>
  <div class="bg-white p-4 corner-full corner-[#421220]">
    <p class="hidden group-has-[#tab-stats:checked]:block">Level 12, 340 points.</p>
    <p class="hidden group-has-[#tab-items:checked]:block">A sword, a shield and three apples.</p>
    <p class="hidden group-has-[#tab-map:checked]:block">You are in the northern forest.</p>
  </div>
</div>`,
        ),
      ],
    },
    {
      id: 'pagination',
      title: 'Pagination',
      items: [
        p(`Square buttons side by side. The current page is pressed in with <code>corner-reverse</code>.`),
        ex(
          `<nav class="flex" aria-label="Pages">
  <a href="#" class="btn btn-sm btn-square btn-stone-400 corner-full" aria-label="Previous">&lt;</a>
  <a href="#" class="btn btn-sm btn-square btn-stone-400 corner-full">1</a>
  <a href="#" class="btn btn-sm btn-square btn-[#E15F40] corner-full corner-reverse" aria-current="page">2</a>
  <a href="#" class="btn btn-sm btn-square btn-stone-400 corner-full">3</a>
  <a href="#" class="btn btn-sm btn-square btn-stone-400 corner-full">4</a>
  <a href="#" class="btn btn-sm btn-square btn-stone-400 corner-full" aria-label="Next">&gt;</a>
</nav>`,
        ),
      ],
    },
    {
      id: 'breadcrumb',
      title: 'Breadcrumb',
      items: [
        ex(
          `<nav class="flex items-center gap-2 font-cube text-lg" aria-label="Breadcrumb">
  <a href="#" class="underline">Worlds</a>
  <span aria-hidden="true">&gt;</span>
  <a href="#" class="underline">Overworld</a>
  <span aria-hidden="true">&gt;</span>
  <span class="notif notif-[#421220]" aria-current="page">Village</span>
</nav>`,
        ),
      ],
    },
    {
      id: 'menu',
      title: 'Vertical menu',
      items: [
        p(`A title screen is a column of buttons with the same width.`),
        ex(
          `<nav class="flex flex-col gap-3 w-64">
  <a href="#" class="btn btn-[#3c8527] corner-round font-cube text-xl">Continue</a>
  <a href="#" class="btn btn-stone-500 corner-round font-cube text-xl">New game</a>
  <a href="#" class="btn btn-stone-500 corner-round font-cube text-xl">Options</a>
  <a href="#" class="btn btn-outline btn-red-600 font-cube text-xl">Quit</a>
</nav>`,
        ),
        p(`A side menu with a marker on the current entry.`),
        ex(
          `<nav class="flex flex-col w-56 bg-white corner-void corner-[#421220]">
  <a href="#" class="px-4 py-2 hover:bg-[#42122014]">Inventory</a>
  <a href="#" class="px-4 py-2 bg-[#421220] text-[#fbeace] corner-y corner-left-[#E15F40] corner-right-[#421220]" aria-current="page">Crafting</a>
  <a href="#" class="px-4 py-2 hover:bg-[#42122014]">Quests</a>
  <a href="#" class="px-4 py-2 hover:bg-[#42122014]">Map</a>
</nav>`,
        ),
        note(`For a menu that slides in from the edge of the screen, use the <a href="/docs/sidebar">Sidebar</a> component.`),
      ],
    },
  ],
};
