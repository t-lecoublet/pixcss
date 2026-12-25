import { p, ex, note, table } from '../helpers';

export default {
  slug: 'checkbox',
  title: 'Checkbox',
  lead: `<p>A native <code>&lt;input type="checkbox"&gt;</code> with a pixel tick.
    No JavaScript and no image: it works in forms and with the keyboard, and
    the tick takes any color.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>checkbox</code> draws the box and the tick. Add a border style: <code>corner-full</code> or <code>corner-void</code>.`),
        ex(`<input type="checkbox" class="checkbox corner-full" aria-label="Empty" />
<input type="checkbox" checked class="checkbox corner-full" aria-label="Checked" />
<input type="checkbox" class="checkbox corner-void" aria-label="Empty" />
<input type="checkbox" checked class="checkbox corner-void" aria-label="Checked" />`),
      ],
    },
    {
      id: 'colors',
      title: 'Colors',
      items: [
        p(`<code>checkbox-{color}</code> colors the border and the checked box. The tick turns black or white to stay readable.`),
        ex(`<input type="checkbox" checked class="checkbox checkbox-red-500 corner-full" aria-label="Red" />
<input type="checkbox" checked class="checkbox checkbox-amber-300 corner-full" aria-label="Amber" />
<input type="checkbox" checked class="checkbox checkbox-[#3c8527] corner-full" aria-label="Green" />
<input type="checkbox" checked class="checkbox checkbox-blue-600 corner-void" aria-label="Blue" />
<input type="checkbox" checked class="checkbox checkbox-black corner-void" aria-label="Black" />
<input type="checkbox" checked class="checkbox checkbox-primary corner-full" aria-label="Primary" />`),
        p(`The border follows the corner colors, like everywhere else: one color, or one per side for a relief. The empty box is <code>--pix-background-color</code>.`),
        ex(`<input type="checkbox" checked class="checkbox checkbox-[#E15F40] corner-full corner-[#421220]" aria-label="Dark border" />
<input type="checkbox" class="checkbox checkbox-[#E15F40] corner-full corner-[#421220]" aria-label="Dark border" />
<input type="checkbox" checked class="checkbox checkbox-[#3c8527] corner-full corner-top-[#8fd17a] corner-left-[#8fd17a] corner-bottom-[#1f4a14] corner-right-[#1f4a14]" aria-label="Relief" />
<input type="checkbox" class="checkbox checkbox-[#E15F40] corner-void corner-[#421220] [--pix-background-color:#ffc565]" aria-label="Yellow box" />`),
      ],
    },
    {
      id: 'sizes',
      title: 'Sizes',
      items: [
        p(`The tick is made of square pixels. A size sets how big one of them is, so the tick always lands on whole screen pixels: 1px with <code>checkbox-sm</code>, 2px by default, 3px with <code>checkbox-lg</code>.`),
        ex(`<input type="checkbox" checked class="checkbox checkbox-sm checkbox-[#E15F40] corner-full" aria-label="Small" />
<input type="checkbox" checked class="checkbox checkbox-md checkbox-[#E15F40] corner-full" aria-label="Medium" />
<input type="checkbox" checked class="checkbox checkbox-lg checkbox-[#E15F40] corner-full" aria-label="Large" />
<input type="checkbox" checked class="checkbox checkbox-sm checkbox-[#E15F40] corner-void" aria-label="Small" />
<input type="checkbox" checked class="checkbox checkbox-md checkbox-[#E15F40] corner-void" aria-label="Medium" />
<input type="checkbox" checked class="checkbox checkbox-lg checkbox-[#E15F40] corner-void" aria-label="Large" />`),
        table(
          ['Class', 'Tick pixel', 'Box, with a 3px border'],
          [
            ['checkbox-sm', '1px', '15px'],
            ['checkbox-md', '2px, the default', '24px'],
            ['checkbox-lg', '3px', '33px'],
          ],
        ),
        p(`Sizes are utilities, so they take variants: <code>checkbox-sm md:checkbox-lg</code>.`),
      ],
    },
    {
      id: 'labels',
      title: 'With a label',
      items: [
        p(`Wrap the checkbox in a <code>label</code> so the text is clickable too.`),
        ex(
          `<div class="flex flex-col gap-3">
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="checkbox" checked class="checkbox checkbox-[#E15F40] corner-full corner-[#421220]" />
    Show coordinates
  </label>
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="checkbox" class="checkbox checkbox-[#E15F40] corner-full corner-[#421220]" />
    Invert mouse
  </label>
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="checkbox" checked class="checkbox checkbox-[#E15F40] corner-full corner-[#421220]" />
    <span class="font-cube uppercase">Hard mode</span>
  </label>
</div>`,
        ),
      ],
    },
    {
      id: 'states',
      title: 'States',
      items: [
        p(`The checked state is the native one: set the <code>checked</code> attribute, or read <code>:checked</code> in CSS. A disabled checkbox is dimmed by the library. With the keyboard, the focused checkbox gets an outline of its color, or of <code>--pix-focus-color</code> if you set it.`),
        ex(`<input type="checkbox" disabled class="checkbox checkbox-[#E15F40] corner-full" aria-label="Disabled" />
<input type="checkbox" checked disabled class="checkbox checkbox-[#E15F40] corner-full" aria-label="Disabled, checked" />
<label class="flex items-center gap-3 opacity-50">
  <input type="checkbox" disabled class="checkbox corner-void disabled:opacity-100" />
  Locked option
</label>`),
        p(`Because it is a real checkbox, it can drive its neighbours with <code>peer-checked:</code>, without a line of script.`),
        ex(
          `<div class="flex flex-col gap-3">
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="checkbox" checked class="peer checkbox checkbox-[#3c8527] corner-full" />
    <span class="peer-checked:line-through peer-checked:opacity-50">Find the blacksmith</span>
  </label>
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="checkbox" class="peer checkbox checkbox-[#3c8527] corner-full" />
    <span class="peer-checked:line-through peer-checked:opacity-50">Bring back 10 iron ores</span>
  </label>
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="checkbox" class="peer checkbox checkbox-[#3c8527] corner-full" />
    <span class="peer-checked:line-through peer-checked:opacity-50">Forge the sword</span>
  </label>
</div>`,
        ),
      ],
    },
    {
      id: 'indeterminate',
      title: 'Neither checked nor unchecked',
      items: [
        p(`A checkbox has a third state, <code>indeterminate</code>, drawn as a dash. HTML has no attribute for it: it is set from a script. The usual case is a box that controls a list and shows that only a part of it is checked.`),
        ex(
          `<div id="loot" class="flex flex-col gap-3">
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="checkbox" id="loot-all" class="checkbox checkbox-[#E15F40] corner-full corner-[#421220]" />
    <span class="font-cube uppercase">Take everything</span>
  </label>
  <label class="flex items-center gap-3 cursor-pointer ml-8">
    <input type="checkbox" checked data-loot class="checkbox checkbox-[#E15F40] corner-full corner-[#421220]" />
    Iron sword
  </label>
  <label class="flex items-center gap-3 cursor-pointer ml-8">
    <input type="checkbox" data-loot class="checkbox checkbox-[#E15F40] corner-full corner-[#421220]" />
    12 gold coins
  </label>
  <label class="flex items-center gap-3 cursor-pointer ml-8">
    <input type="checkbox" data-loot class="checkbox checkbox-[#E15F40] corner-full corner-[#421220]" />
    Old map
  </label>
</div>`,
          {
            js: `
const all = document.querySelector('#loot-all');
const items = [...document.querySelectorAll('#loot [data-loot]')];

function refresh() {
  const count = items.filter((item) => item.checked).length;
  all.checked = count === items.length;
  all.indeterminate = count > 0 && count < items.length;
}

all.addEventListener('change', () => {
  items.forEach((item) => (item.checked = all.checked));
});
items.forEach((item) => item.addEventListener('change', refresh));
refresh();`,
          },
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
            ['checkbox', 'the box and its tick, on an <code>input type="checkbox"</code>'],
            ['checkbox-{color}', 'color of the border and of the checked box'],
            ['checkbox-sm / -md / -lg', 'size'],
            ['corner-full / corner-void', 'border style'],
            ['corner-{color}', 'border color, when it differs from the box'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-checkbox-value', 'gray-600', 'color of the checked box, set by <code>checkbox-{color}</code>'],
            ['--pix-checkbox-fg', 'black or white', 'color of the tick'],
            ['--pix-focus-color', 'the checkbox color', 'color of the keyboard focus ring'],
            ['--pix-checkbox-pixel', '2px', 'size of one pixel of the tick, set by the size classes'],
            ['--pix-background-color', '#ffffff', 'color of the empty box'],
          ],
        ),
        note(`<code>corner-round</code> is not available on a checkbox. For a round control see <a href="/docs/radio">Radio</a>, and for a switch see <a href="/docs/toggle">Toggle</a>.`),
      ],
    },
  ],
};
