import { p, ex, note, table } from '../helpers';

const icon = (d) => `<svg width="20" height="20" viewBox="0 0 5 5" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
const home = icon('M2 0h1v1h1v1h1v3H3V3H2v2H0V2h1V1h1z');
const map = icon('M0 0h5v5H0zM1 1v3h3V1z');
const bag = icon('M1 0h3v1h1v4H0V1h1z');
const gear = icon('M2 0h1v1h1v1h1v1H4v1H3v1H2V4H1V3H0V2h1V1h1z');

export default {
  slug: 'dock',
  title: 'Dock',
  lead: `<p>A hotbar: a plate with a row of sunken slots, and a frame around
    the selected one. For the main navigation of an app, or a tool bar.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`Each child of a <code>dock</code> is a slot: a link or a button, with an icon and, if you want, a <code>dock-label</code>. The current one has <code>aria-current</code>, or the class <code>dock-active</code>.`),
        ex(
          `<nav class="dock corner-full corner-[#421220]" aria-label="Main">
  <a href="#basic" aria-current="page">${home}<span class="dock-label">Home</span></a>
  <a href="#basic">${map}<span class="dock-label">Map</span></a>
  <a href="#basic">${bag}<span class="dock-label">Bag</span></a>
  <button type="button" disabled>${gear}<span class="dock-label">Soon</span></button>
</nav>`,
        ),
      ],
    },
    {
      id: 'choice',
      title: 'A hotbar that picks',
      items: [
        p(`With a radio button in each <code>label</code>, the dock picks one value without script, and the arrow keys move the frame.`),
        ex(
          `<div class="dock dock-sm dock-[#5b3a1e] corner-void corner-[#421220] font-cube" role="radiogroup" aria-label="Hotbar">
  <label><input type="radio" name="dock-slot" aria-label="Slot 1" checked />1</label>
  <label><input type="radio" name="dock-slot" aria-label="Slot 2" />2</label>
  <label><input type="radio" name="dock-slot" aria-label="Slot 3" />3</label>
  <label><input type="radio" name="dock-slot" aria-label="Slot 4" />4</label>
  <label><input type="radio" name="dock-slot" aria-label="Slot 5" />5</label>
</div>`,
        ),
      ],
    },
    {
      id: 'looks',
      title: 'Sizes, colors and direction',
      items: [
        p(`<code>dock-sm</code> to <code>dock-lg</code> set the side of a slot. <code>dock-{color}</code> is the plate; the slots are a darker shade of it and the text turns black or white. <code>dock-vertical</code> stacks the slots.`),
        ex(
          `<nav class="dock dock-lg dock-[#3c8527] corner-full corner-[#421220]" aria-label="Large">
  <a href="#looks" class="dock-active">${home}<span class="dock-label">Home</span></a>
  <a href="#looks">${map}<span class="dock-label">Map</span></a>
</nav>
<nav class="dock dock-sm dock-vertical dock-[#421220] [--pix-dock-select:#FFC565]" aria-label="Tools">
  <a href="#looks" aria-label="Home">${home}</a>
  <a href="#looks" aria-label="Map" class="dock-active">${map}</a>
  <a href="#looks" aria-label="Bag">${bag}</a>
</nav>`,
          { stage: 'items-center justify-around' },
        ),
      ],
    },
    {
      id: 'place',
      title: 'At the bottom of the screen',
      items: [
        p(`The dock sits where it is written. To pin it, use Tailwind: <code>fixed bottom-4 left-1/2 -translate-x-1/2 z-40</code>. Leave room for it at the end of the page (<code>pb-24</code>), and for the home bar of a phone add <code>mb-[env(safe-area-inset-bottom)]</code>.`),
        note(`Give the dock a name (<code>aria-label</code>) and, when the slots only hold an icon, give each one a name too.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['dock', 'the plate; each child is a slot'],
            ['dock-label', 'small text under the icon'],
            ['dock-active', 'on a slot: selected, like <code>aria-current</code>'],
            ['dock-vertical', 'slots stacked'],
            ['dock-sm / dock-md / dock-lg', 'side of a slot'],
            ['dock-{color}', 'color of the plate'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-dock-value', 'gray-300', 'the plate, set by <code>dock-{color}</code>'],
            ['--pix-dock-slot', 'a darker shade', 'fill of a slot'],
            ['--pix-dock-fg', 'black or white', 'text and icons'],
            ['--pix-dock-select', 'white', 'frame of the selected slot'],
            ['--pix-dock-size', '3.5rem', 'side of a slot'],
            ['--pix-dock-slot-dark', 'the color, 65% black', 'dark edges of a slot'],
            ['--pix-dock-slot-light', 'the color, 70% white', 'light edges of a slot'],
            ['--pix-dock-hover', 'the color, 12% black', 'fill of the slot under the pointer'],
            ['--pix-dock-font-size', '0.625rem', 'size of the labels, set by the size classes'],
          ],
        ),
      ],
    },
  ],
};
