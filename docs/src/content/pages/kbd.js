import { p, ex, note, table } from '../helpers';

export default {
  slug: 'kbd',
  title: 'Kbd',
  lead: `<p>A key cap, to show controls and keyboard shortcuts. It goes on the
    <code>&lt;kbd&gt;</code> element, which is made for that.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>kbd</code> is a light gray key: square for one character, wider for a word. Add a border style to give it its relief.`),
        ex(`<kbd class="kbd corner-full">W</kbd>
<kbd class="kbd corner-full">Esc</kbd>
<kbd class="kbd corner-full">Space</kbd>
<kbd class="kbd corner-void">W</kbd>
<kbd class="kbd corner-round">W</kbd>
<kbd class="kbd">W</kbd>`),
        p(`<code>corner-reverse</code> swaps the light and the dark sides: the key looks pressed.`),
        ex(`<kbd class="kbd corner-full">E</kbd>
<kbd class="kbd corner-full corner-reverse">E</kbd>`),
      ],
    },
    {
      id: 'colors',
      title: 'Colors',
      items: [
        p(`<code>kbd-{color}</code> sets the key color. As on a button, the four border shades are derived from it and the text turns black or white.`),
        ex(`<kbd class="kbd kbd-white corner-full">A</kbd>
<kbd class="kbd kbd-amber-300 corner-full">B</kbd>
<kbd class="kbd kbd-red-500 corner-full">X</kbd>
<kbd class="kbd kbd-[#3c8527] corner-full">Y</kbd>
<kbd class="kbd kbd-zinc-800 corner-full">L1</kbd>
<kbd class="kbd kbd-primary corner-full">R1</kbd>`),
      ],
    },
    {
      id: 'sizes',
      title: 'Sizes',
      items: [
        p(`Four sizes. The font is yours to choose: a pixel font suits it well.`),
        ex(`<kbd class="kbd kbd-xs corner-full">Ctrl</kbd>
<kbd class="kbd kbd-sm corner-full">Ctrl</kbd>
<kbd class="kbd kbd-md corner-full">Ctrl</kbd>
<kbd class="kbd kbd-lg corner-full">Ctrl</kbd>
<kbd class="kbd kbd-lg corner-full font-cube uppercase">Ctrl</kbd>`),
        table(
          ['Class', 'Height'],
          [
            ['kbd-xs', '1.5rem (24px)'],
            ['kbd-sm', '2rem (32px)'],
            ['kbd-md', '2.5rem (40px), the default'],
            ['kbd-lg', '3rem (48px)'],
          ],
        ),
        p(`Sizes are utilities, so they take variants: <code>kbd-sm md:kbd-lg</code>.`),
      ],
    },
    {
      id: 'uses',
      title: 'In context',
      items: [
        p(`In a sentence, <code>kbd-xs</code> keeps the line height reasonable.`),
        ex(`<p>Press <kbd class="kbd kbd-xs corner-full">Ctrl</kbd> + <kbd class="kbd kbd-xs corner-full">S</kbd> to save, or <kbd class="kbd kbd-xs corner-full">Esc</kbd> to go back.</p>`),
        p(`The movement keys:`),
        ex(
          `<div class="flex flex-col items-center gap-1">
  <kbd class="kbd corner-full font-cube text-lg">W</kbd>
  <div class="flex gap-1">
    <kbd class="kbd corner-full font-cube text-lg">A</kbd>
    <kbd class="kbd corner-full font-cube text-lg">S</kbd>
    <kbd class="kbd corner-full font-cube text-lg">D</kbd>
  </div>
</div>`,
        ),
        p(`A list of controls:`),
        ex(
          `<dl class="grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-2 bg-white corner-void corner-[#421220] p-5">
  <dt><kbd class="kbd kbd-sm corner-full font-cube">Space</kbd></dt>
  <dd>Jump</dd>
  <dt><kbd class="kbd kbd-sm corner-full font-cube">E</kbd></dt>
  <dd>Open the inventory</dd>
  <dt class="flex items-center gap-1">
    <kbd class="kbd kbd-sm corner-full font-cube">Shift</kbd> +
    <kbd class="kbd kbd-sm corner-full font-cube">W</kbd>
  </dt>
  <dd>Run</dd>
  <dt><kbd class="kbd kbd-sm kbd-red-500 corner-full font-cube">Esc</kbd></dt>
  <dd>Pause</dd>
</dl>`,
        ),
        note(`Like every component, <code>kbd</code> is a Tailwind utility: it takes variants (<code>md:kbd</code>), it can go in <code>@apply</code>, and it is only in your CSS if you use it. Any Tailwind class next to it still wins: <code>kbd h-12 px-6</code>.`),
        note(`A <code>kbd</code> only shows a key. For something to click, use a <a href="/docs/button">button</a>: it has the same relief.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['kbd', 'the key cap'],
            ['kbd-{color}', 'key color, shades and text derived'],
            ['kbd-xs / -sm / -md / -lg', 'size'],
            ['corner-full / corner-void / corner-round', 'border style'],
            ['corner-reverse', 'pressed key'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-kbd-value', 'gray-200', 'key color, set by <code>kbd-{color}</code>'],
            ['--pix-kbd-fg', 'black or white', 'text color'],
            ['--pix-border-contrast', '1', 'strength of the border relief, see <a href="/docs/customization#border-contrast">Border relief</a>'],
            ['--pix-base-height', '2.5rem', 'height, and the smallest width; set by the size classes'],
            ['--pix-kbd-font-size', 'text-base', 'font size, set by the size classes'],
          ],
        ),
      ],
    },
  ],
};
