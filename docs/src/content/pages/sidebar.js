import { p, ex, code, note, table } from '../helpers';

export default {
  slug: 'sidebar',
  title: 'Sidebar',
  lead: `<p>A panel that slides in from the side of the screen. It is driven by a hidden
    checkbox, so any <code>label</code> on the page can open or close it without
    JavaScript.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`A <code>sidebar</code> holds three things: the checkbox (<code>sidebar-toggle</code>), an overlay that closes the panel when clicked (<code>sidebar-overlay</code>) and the panel itself (<code>sidebar-side</code>). A label pointing at the checkbox opens it from anywhere.`),
        ex(
          `<label for="demo-left" class="btn btn-[#E15F40] corner-full">Open the sidebar</label>

<div class="sidebar">
  <input id="demo-left" type="checkbox" class="sidebar-toggle" />
  <label for="demo-left" class="sidebar-overlay"></label>
  <div class="sidebar-side p-6 flex flex-col gap-4">
    <h3 class="cube-font-bold text-2xl">Menu</h3>
    <a href="#" class="underline">Inventory</a>
    <a href="#" class="underline">Map</a>
    <a href="#" class="underline">Settings</a>
    <label for="demo-left" class="btn btn-sm corner-full mt-auto">Close</label>
  </div>
</div>`,
        ),
      ],
    },
    {
      id: 'right',
      title: 'From the right',
      items: [
        p(`Add <code>sidebar-right</code> to the panel.`),
        ex(
          `<label for="demo-right" class="btn btn-[#3c8527] corner-full">Open on the right</label>

<div class="sidebar">
  <input id="demo-right" type="checkbox" class="sidebar-toggle" />
  <label for="demo-right" class="sidebar-overlay"></label>
  <div class="sidebar-side sidebar-right p-6 flex flex-col gap-4">
    <h3 class="cube-font-bold text-2xl">Cart</h3>
    <p>3 diamonds</p>
    <label for="demo-right" class="btn btn-sm corner-full mt-auto">Close</label>
  </div>
</div>`,
        ),
      ],
    },
    {
      id: 'style',
      title: 'Styling the panel',
      items: [
        p(`The panel is a white block, 320px wide. Change it with utilities; a real border works well on the inner edge.`),
        ex(
          `<label for="demo-styled" class="btn btn-[#421220] corner-full">Open a styled panel</label>

<div class="sidebar">
  <input id="demo-styled" type="checkbox" class="sidebar-toggle" />
  <label for="demo-styled" class="sidebar-overlay bg-[#34101f]/60"></label>
  <div class="sidebar-side w-96 bg-[#fbeace] text-[#421220] border-r-[6px] border-[#421220] p-8 flex flex-col gap-4">
    <h3 class="cube-font-bold text-3xl">Pause</h3>
    <button class="btn btn-[#3c8527] corner-full">Resume</button>
    <button class="btn btn-slate-600 corner-full">Options</button>
    <label for="demo-styled" class="btn btn-red-600 corner-full mt-auto">Quit</label>
  </div>
</div>`,
        ),
        note(`The mobile menu of this documentation is this component: shrink the window and use the button at the top left.`),
      ],
    },
    {
      id: 'script',
      title: 'Opening it from code',
      items: [
        p(`Two ways, depending on what suits your code: check the checkbox, or add the <code>sidebar-open</code> class to the <code>sidebar</code> element.`),
        code(
          `<!-- checkbox: the overlay and labels keep working -->
<input id="menu" type="checkbox" class="sidebar-toggle" checked />

<!-- class: you decide when it closes -->
<div class="sidebar sidebar-open">...</div>`,
          'xml',
        ),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['sidebar', 'container, takes no room in the page'],
            ['sidebar-toggle', 'the hidden checkbox that holds the state'],
            ['sidebar-overlay', 'dimmed layer behind the panel, usually a label that closes it'],
            ['sidebar-side', 'the panel'],
            ['sidebar-right', 'on the panel: slide from the right'],
            ['sidebar-open', 'on the container: force the panel open'],
          ],
        ),
      ],
    },
  ],
};
