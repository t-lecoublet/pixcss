import { p, ex, code, note, table } from '../helpers';
import { fontFile, fontsFolder } from '../links';

const download = (name) => `<a href="${fontFile(name)}" target="_blank" rel="noopener">${name}</a>`;
const out = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

export default {
  slug: 'fonts',
  title: 'Fonts',
  lead: `<p>The pixel fonts are not part of the package. You download the ones you want,
    declare them in your stylesheet and name them in three theme variables: the
    <code>font-cube</code> classes then use them.</p>`,
  sections: [
    {
      id: 'download',
      title: 'Get the fonts',
      items: [
        p(`The fonts of this documentation are in the ${out(fontsFolder, '<code>fonts</code> folder of the repository')}. Download the ones you need and put them in your project, in <code>public/fonts</code> for example.`),
        table(
          ['File', 'Font', 'Class'],
          [
            [download('IdreesInc-Regular.otf'), 'Minecraft', '<code>font-cube</code>'],
            [download('IdreesInc-Bold.otf'), 'Minecraft Bold', '<code>font-cube-bold</code>'],
            [download('IdreesInc-Mono.otf'), 'Monocraft, a monospaced version', '<code>font-cube-mono</code>'],
          ],
          { plain: true },
        ),
        p(`They are the work of Idrees Hassan, published under the SIL Open Font License 1.1: ${out('https://github.com/IdreesInc/Minecraft-Font', 'Minecraft-Font')} and ${out('https://github.com/IdreesInc/Monocraft', 'Monocraft')}. The license lets you use them on any site; if you hand the files on, keep the license file with them (it is in the same folder).`),
      ],
    },
    {
      id: 'declare',
      title: 'Declare them',
      items: [
        p(`In your main stylesheet, after the two imports: one <code>@font-face</code> per file, then the three variables in <code>@theme</code>. The path in <code>url()</code> is where you put the files.`),
        code(`@import "tailwindcss";
@import "pixcss";

@font-face {
  font-family: "Minecraft";
  src: url("/fonts/IdreesInc-Regular.otf") format("opentype");
  font-display: swap;
}

@font-face {
  font-family: "Minecraft Bold";
  src: url("/fonts/IdreesInc-Bold.otf") format("opentype");
  font-display: swap;
}

@font-face {
  font-family: "Monocraft";
  src: url("/fonts/IdreesInc-Mono.otf") format("opentype");
  font-display: swap;
}

@theme {
  --font-cube: "Minecraft", monospace;
  --font-cube-bold: "Minecraft Bold", monospace;
  --font-cube-mono: "Monocraft", monospace;
}`),
        note(`The variables only hold a font family: any other pixel font works the same way, and you can set one of them and leave the others. A variable you do not set falls back to the monospace font of the system, so the classes never break a page.`),
      ],
    },
    {
      id: 'basic',
      title: 'The three classes',
      items: [
        ex(
          `<p class="font-cube text-3xl">font-cube: The quick brown fox 0123456789</p>
<p class="font-cube-bold text-3xl">font-cube-bold: The quick brown fox 0123456789</p>
<p class="font-cube-mono text-3xl">font-cube-mono: The quick brown fox 0123456789</p>`,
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
          `<span class="font-cube text-sm">text-sm</span>
<span class="font-cube text-base">text-base</span>
<span class="font-cube text-xl">text-xl</span>
<span class="font-cube text-3xl">text-3xl</span>
<span class="font-cube text-5xl text-[#E15F40]">text-5xl</span>`,
          { stage: 'items-baseline!' },
        ),
      ],
    },
    {
      id: 'components',
      title: 'With components',
      items: [
        p(`Add a font class to a component to change its text. Tooltips have their own classes, for the bubble alone.`),
        ex(
          `<button class="btn btn-[#3c8527] corner-full font-cube text-xl">Play</button>
<span class="notif notif-red-500 notif-shadow font-cube">New</span>
<input type="text" value="font-cube-mono" class="input corner-full font-cube-mono w-56" />
<div class="tooltip tooltip-white tooltip-font-cube tooltip-open" data-tip="tooltip-font-cube">
  <button class="btn btn-sm corner-full font-cube-bold">Hover</button>
</div>`,
          { stage: 'pt-16' },
        ),
      ],
    },
    {
      id: 'variants',
      title: 'Variants',
      items: [
        p(`The font classes are ordinary Tailwind font utilities, generated from the variables: they accept every variant.`),
        ex(`<span class="hover:font-cube text-xl cursor-default">hover:font-cube</span>
<span class="md:font-cube-bold text-xl">md:font-cube-bold</span>`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Variable', 'Default'],
          [
            ['font-cube', '<code>--font-cube</code>', 'system monospace'],
            ['font-cube-bold', '<code>--font-cube-bold</code>', 'system monospace'],
            ['font-cube-mono', '<code>--font-cube-mono</code>', 'system monospace'],
            ['tooltip-font-cube / -bold / -mono', 'the same three', 'for the bubble of a tooltip'],
          ],
        ),
        p(`The former names <code>cube-font</code>, <code>cube-font-bold</code> and <code>cube-font-mono</code> still work.`),
      ],
    },
  ],
};
