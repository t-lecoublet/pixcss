import { p, ex, table } from '../helpers';

export default {
  slug: 'fonts',
  title: 'Fonts',
  lead: `<p>Three pixel fonts ship with the library. They are declared by the import:
    there is no file to copy and nothing to configure.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'The three fonts',
      items: [
        ex(
          `<p class="cube-font text-3xl">cube-font: The quick brown fox 0123456789</p>
<p class="cube-font-bold text-3xl">cube-font-bold: The quick brown fox 0123456789</p>
<p class="cube-font-mono text-3xl">cube-font-mono: The quick brown fox 0123456789</p>`,
          { stage: 'flex-col items-start!' },
        ),
      ],
    },
    {
      id: 'sizes',
      title: 'Sizes',
      items: [
        p(`The classes only set the font family. Size, color and spacing are the usual utilities.`),
        ex(
          `<span class="cube-font text-sm">text-sm</span>
<span class="cube-font text-base">text-base</span>
<span class="cube-font text-xl">text-xl</span>
<span class="cube-font text-3xl">text-3xl</span>
<span class="cube-font text-5xl text-[#E15F40]">text-5xl</span>`,
          { stage: 'items-baseline!' },
        ),
      ],
    },
    {
      id: 'components',
      title: 'With components',
      items: [
        p(`Add a font class to a component to change its text. Tooltips have their own classes because their text is a pseudo-element.`),
        ex(
          `<button class="btn btn-[#3c8527] corner-full cube-font text-xl">Play</button>
<span class="notif notif-red-500 notif-shadow cube-font">New</span>
<input type="text" value="cube-font-mono" class="input corner-full cube-font-mono w-56" />
<div class="tooltip tooltip-white tooltip-cube-font open" tooltip-content="tooltip-cube-font">
  <button class="btn btn-sm corner-full cube-font-bold">Hover</button>
</div>`,
          { stage: 'pt-16' },
        ),
      ],
    },
    {
      id: 'variants',
      title: 'Variants',
      items: [
        p(`The font classes are utilities: they accept Tailwind variants.`),
        ex(`<span class="hover:cube-font text-xl cursor-default">hover:cube-font</span>
<span class="md:cube-font-bold text-xl">md:cube-font-bold</span>`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Font family'],
          [
            ['cube-font', '"IdreesInc-Regular"'],
            ['cube-font-bold', '"IdreesInc-Bold"'],
            ['cube-font-mono', '"IdreesInc-Mono"'],
            ['tooltip-cube-font / -bold / -mono', 'the same fonts, for the text of a tooltip'],
          ],
        ),
      ],
    },
  ],
};
