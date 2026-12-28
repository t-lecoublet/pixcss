import { p, ex, code, note, list, table } from '../helpers';

export default {
  slug: 'variants',
  title: 'Variants',
  lead: `<p>Every component follows the same four ideas: a base class, one color that
    everything else is derived from, a border style, and a size. Learn them once and
    you can guess most class names.</p>`,
  sections: [
    {
      id: 'grammar',
      title: 'The grammar',
      items: [
        p(`A PIX element is described by a handful of classes that each answer one question.`),
        table(
          ['Class', 'Question', 'Examples'],
          [
            ['btn', 'What is it?', '<code>btn</code> <code>input</code> <code>checkbox</code> <code>notif</code> <code>alert</code> <code>card</code>'],
            ['btn-red-500', 'Which color?', '<code>btn-lime-600</code> <code>notif-[#421220]</code> <code>alert-primary</code>'],
            ['corner-full', 'Which border?', '<code>corner-void</code> <code>corner-round</code> <code>corner-x</code> <code>corner-y</code>'],
            ['btn-sm', 'Which size?', '<code>btn-xs</code> <code>input-sm</code> <code>checkbox-lg</code> <code>kbd-sm</code>'],
            ['btn-outline', 'Which look?', '<code>btn-square</code> <code>notif-shadow</code> <code>alert-fill</code>'],
          ],
        ),
        ex(`<button class="btn">btn</button>
<button class="btn btn-red-500">+ color</button>
<button class="btn btn-red-500 corner-full">+ border</button>
<button class="btn btn-red-500 corner-full btn-sm">+ size</button>`),
      ],
    },
    {
      id: 'one-color',
      title: 'One color in, the rest derived',
      items: [
        p(`You give a component one color. It becomes the fill, and the library computes four border shades from it plus a text color that stays readable. Change the color and the whole relief follows.`),
        ex(`<button class="btn btn-red-500 corner-full">red-500</button>
<button class="btn btn-amber-300 corner-full">amber-300</button>
<button class="btn btn-emerald-700 corner-full">emerald-700</button>
<button class="btn btn-[#6d28d9] corner-full">#6d28d9</button>
<button class="btn btn-black corner-full">black</button>`),
        p(`The color accepts three kinds of value:`),
        list([
          `a color of your Tailwind theme: <code>btn-red-500</code>, <code>notif-lime-400</code>;`,
          `an arbitrary color in brackets: <code>btn-[#3c8527]</code>, <code>btn-[rgb(60_133_39)]</code>;`,
          `a named color you added to the theme: <code>btn-primary</code> (see <a href="/docs/theming">Theming</a>).`,
        ]),
      ],
    },
    {
      id: 'sides',
      title: 'Four sides: top, right, bottom, left',
      items: [
        p(`A pixel border is four independent lines. The light comes from the top right: the top side is the lightest, then the right; the bottom is the darkest, then the left. That is what makes a flat rectangle look like a raised block.`),
        ex(
          `<div class="corner-full corner-top-sky-400 corner-right-lime-500 corner-bottom-rose-500 corner-left-amber-400 bg-white px-10 py-8 text-center" style="--pix-border-size: 10px">
  <span class="text-sky-500">top</span> ·
  <span class="text-lime-600">right</span> ·
  <span class="text-rose-500">bottom</span> ·
  <span class="text-amber-500">left</span>
</div>`,
        ),
        p(`Each side is a CSS variable, and each has its own utility. <code>corner-{color}</code> paints the four sides at once, the side utilities repaint one of them.`),
        table(
          ['Class', 'Variable', 'Default shade on a button'],
          [
            ['corner-top-{color}', '<code>--pix-color-top</code>', 'the color mixed with 80% white'],
            ['corner-right-{color}', '<code>--pix-color-right</code>', 'the color mixed with 50% white'],
            ['corner-bottom-{color}', '<code>--pix-color-bottom</code>', 'the color mixed with 45% black'],
            ['corner-left-{color}', '<code>--pix-color-left</code>', 'the color mixed with 25% black'],
            ['corner-{color}', 'all four', '-'],
          ],
        ),
        ex(`<button class="btn btn-blue-600 corner-full">derived</button>
<button class="btn btn-blue-600 corner-full corner-black">one color</button>
<button class="btn btn-blue-600 corner-full corner-black corner-bottom-yellow-400">one side</button>
<button class="btn btn-blue-600 corner-full corner-top-white corner-bottom-blue-950">two sides</button>`),
        p(`To keep the derived shades but bring them closer to the color, or push them further, set <code>--pix-border-contrast</code>: it multiplies the four percentages above (see <a href="/docs/customization#border-contrast">Border relief</a>).`),
        ex(`<button class="btn btn-blue-600 corner-full [--pix-border-contrast:0]">0</button>
<button class="btn btn-blue-600 corner-full [--pix-border-contrast:0.5]">0.5</button>
<button class="btn btn-blue-600 corner-full">1</button>
<button class="btn btn-blue-600 corner-full [--pix-border-contrast:1.25]">1.25</button>`),
        p(`<code>corner-reverse</code> swaps top with bottom and left with right. The light now comes from below, and the block looks pressed in.`),
        ex(`<button class="btn btn-[#3c8527] corner-full">raised</button>
<button class="btn btn-[#3c8527] corner-full corner-reverse">pressed</button>
<button class="btn btn-[#3c8527] corner-round">raised</button>
<button class="btn btn-[#3c8527] corner-round corner-reverse">pressed</button>`),
        p(`It takes variants: <code>active:corner-reverse</code> flips the light only while a button is held.`),
        ex(`<button class="btn btn-[#3c8527] corner-full active:corner-reverse [--pix-btn-press:0px]">hold me</button>
<button class="btn btn-[#3c8527] corner-round active:corner-reverse [--pix-btn-press:0px]">hold me</button>`),
      ],
    },
    {
      id: 'shapes',
      title: 'Border styles',
      items: [
        p(`The <code>corner-*</code> classes decide where the four lines are drawn. They work on components and on any element.`),
        ex(
          `<div class="corner-full corner-[#421220] doc-swatch">corner-full</div>
<div class="corner-void corner-[#421220] doc-swatch">corner-void</div>
<div class="corner-x corner-[#421220] doc-swatch">corner-x</div>
<div class="corner-y corner-[#421220] doc-swatch">corner-y</div>
<div class="corner-round corner-[#421220] doc-swatch">corner-round</div>`,
          { stage: 'gap-6' },
        ),
        table(
          ['Class', 'Draws', 'Effect on the size'],
          [
            ['corner-full', 'four lines inside the box', 'none: the border eats into the padding'],
            ['corner-void', 'four lines in a border of their own, corners left empty', 'none on a written size; the content has one border less room on each side'],
            ['corner-x', 'top and bottom lines only', 'none'],
            ['corner-y', 'left and right lines only', 'none'],
            ['corner-round', 'four lines with the corners cut in steps; <code>corner-round-3</code> to <code>-5</code> for wider corners', 'none on a written size; the content has less room above and below, by the width of the corner (two borders by default)'],
          ],
        ),
        note(`The lines are always inside the box, so mixed borders line up: a <code>btn</code> is 48px tall on screen whether it is <code>corner-full</code>, <code>corner-void</code> or <code>corner-round</code>. See <a href="/docs/corners">Corners</a> for the full reference, and its <a href="/docs/corners#limits">limits</a>.`),
      ],
    },
    {
      id: 'sizes',
      title: 'Sizes',
      items: [
        p(`Buttons and inputs share one scale, so a field and its button always have the same height.`),
        table(
          ['Suffix', 'Height', 'Classes'],
          [
            ['-xs', '2rem (32px)', '<code>btn-xs</code> <code>input-xs</code>'],
            ['-sm', '2.5rem (40px)', '<code>btn-sm</code> <code>input-sm</code>'],
            ['-md', '3rem (48px), the default', '<code>btn-md</code> <code>input-md</code>'],
            ['-lg', '3.5rem (56px)', '<code>btn-lg</code> <code>input-lg</code>'],
          ],
        ),
        p(`Key caps have a scale of their own, one step smaller (<code>kbd-xs</code> to <code>kbd-lg</code>). Checkboxes and radios have three sizes, counted in pixels of their mark (<code>checkbox-sm</code>, <code>-md</code>, <code>-lg</code>).`),
        ex(
          `<div class="flex gap-2"><input class="input input-xs corner-full w-40" placeholder="input-xs" /><button class="btn btn-xs corner-full">btn-xs</button></div>
<div class="flex gap-2"><input class="input input-sm corner-full w-40" placeholder="input-sm" /><button class="btn btn-sm corner-full">btn-sm</button></div>
<div class="flex gap-2"><input class="input input-md corner-full w-40" placeholder="input-md" /><button class="btn btn-md corner-full">btn-md</button></div>
<div class="flex gap-2"><input class="input input-lg corner-full w-40" placeholder="input-lg" /><button class="btn btn-lg corner-full">btn-lg</button></div>`,
          { stage: 'flex-col' },
        ),
      ],
    },
    {
      id: 'tailwind-variants',
      title: 'Tailwind variants',
      items: [
        p(`The components, their colors and sizes, the corner styles, <code>corner-reverse</code> and the fonts are Tailwind utilities. Every Tailwind variant applies to them: <code>hover:</code>, <code>focus:</code>, <code>md:</code>, <code>dark:</code>, <code>group-hover:</code>...`),
        ex(`<button class="btn btn-slate-600 hover:btn-red-500 corner-full">hover: color</button>
<button class="btn btn-slate-600 corner-full hover:corner-yellow-300">hover: border</button>
<button class="btn btn-slate-600 corner-full btn-sm md:btn-lg">sm, then lg from md</button>
<button class="btn btn-slate-600 corner-full hover:font-cube">hover: font</button>`),
        p(`A component itself takes variants too, and keeps the colors and sizes written next to it:`),
        ex(`<span class="md:notif notif-emerald-600">a notif from md up</span>
<div class="alert alert-sky-600 corner-full hover:alert-fill">
  <span class="notif font-cube">i</span>
  <p>hover:alert-fill</p>
</div>
<progress class="progress progress-flat md:progress-emerald-500 corner-void w-64" value="60" max="100"></progress>`, { stage: 'flex-col' }),
        p(`The names a component only reads are written as they are, without a variant:`),
        table(
          ['Kind', 'Classes', 'Variants'],
          [
            ['color', '<code>btn-{color}</code> <code>notif-{color}</code> <code>toggle-{color}</code> <code>tooltip-{color}</code> <code>checkbox-{color}</code> <code>radio-{color}</code> <code>progress-{color}</code> <code>alert-{color}</code> <code>kbd-{color}</code> <code>card-{color}</code> <code>code-{color}</code> <code>menu-{color}</code> <code>tabs-{color}</code> <code>table-{color}</code> <code>rating-{color}</code> <code>range-{color}</code> <code>dock-{color}</code> <code>chat-{color}</code> <code>fieldset-{color}</code> <code>window-{color}</code> <code>steps-{color}</code> <code>timeline-{color}</code> <code>loading-{color}</code> <code>skeleton-{color}</code> <code>divider-{color}</code> <code>corner-{color}</code>', 'yes'],
            ['size', '<code>btn-xs</code> ... <code>btn-lg</code>, <code>input-xs</code> ... <code>input-lg</code>, <code>kbd-xs</code> ... <code>kbd-lg</code>, <code>checkbox-sm</code> ... <code>checkbox-lg</code>, <code>radio-sm</code> ... <code>radio-lg</code>, and the same for <code>menu-*</code>, <code>tabs-*</code>, <code>table-*</code>, <code>range-*</code> (xs to lg), <code>rating-*</code>, <code>dock-*</code>, <code>steps-*</code>, <code>loading-*</code> (sm to lg)', 'yes'],
            ['font', '<code>font-cube</code> <code>font-cube-bold</code> <code>font-cube-mono</code>', 'yes'],
            ['light', '<code>corner-reverse</code>', 'yes'],
            ['component', '<code>btn</code> <code>input</code> <code>checkbox</code> <code>radio</code> <code>toggle-switch</code> <code>toggle-classic</code> <code>tooltip</code> <code>notif</code> <code>alert</code> <code>progress</code> <code>kbd</code> <code>card</code> <code>code</code> <code>details</code> <code>sidebar</code> <code>menu</code> <code>dropdown</code> <code>join</code> <code>tabs</code> <code>modal</code> <code>table</code> <code>rating</code> <code>rating-star</code> <code>range</code> <code>dock</code> <code>chat</code> <code>fieldset</code> <code>window</code> <code>steps</code> <code>timeline</code> <code>loading</code> <code>loading-dots</code> <code>loading-cursor</code> <code>skeleton</code> <code>divider</code> <code>swap</code> <code>indicator</code> <code>toast</code> <code>input-hint</code>', 'yes'],
            ['state of a component', '<code>alert-fill</code> <code>progress-flat</code>', 'yes'],
            ['corner size', '<code>corner-round-3</code> <code>corner-round-4</code> <code>corner-round-5</code>', 'yes'],
            ['corner style', '<code>corner-full</code> <code>corner-void</code> <code>corner-x</code> <code>corner-y</code> <code>corner-round</code>', 'yes'],
            ['read by a component', '<code>btn-outline</code> <code>btn-square</code> <code>btn-depth</code> <code>notif-shadow</code> <code>notif-widest</code> <code>toggle-horizontal</code> <code>toggle-sm</code> <code>card-image</code> <code>card-expo</code> <code>tooltip-top</code> <code>tooltip-open</code> <code>sidebar-open</code> <code>menu-horizontal</code> <code>dropdown-hover</code> <code>dropdown-end</code> <code>join-vertical</code> <code>modal-open</code> <code>modal-inline</code> <code>table-zebra</code> <code>steps-vertical</code> <code>divider-dotted</code> <code>swap-flip</code> <code>toast-top</code> ..., and the children: <code>card-content</code> <code>sidebar-side</code> <code>dropdown-content</code> <code>tab</code> <code>tab-content</code> <code>modal-box</code> <code>chat-bubble</code> <code>window-bar</code> <code>step</code> <code>swap-on</code> <code>indicator-item</code> ...', 'no'],
          ],
          { plain: true },
        ),
        p(`A corner style takes variants too, on a plain element and on a component. A button has less padding with <code>corner-void</code> and a switch is wider with a border than without: they follow the style that applies, because each corner style sets a few variables that the component reads.`),
        ex(`<button class="btn btn-slate-600 corner-round md:corner-full">round, then full from md</button>
<button class="btn btn-slate-600 corner-full md:corner-void">full, then void from md</button>
<input type="checkbox" class="toggle-switch corner-void md:corner-full" />`),
        note(`The style of the variant takes over entirely: with <code>corner-round md:corner-full</code>, nothing of <code>corner-round</code> is left from <code>md</code> up, neither its border nor its layer.`),
      ],
    },
    {
      id: 'overrides',
      title: 'Plain Tailwind still wins',
      items: [
        p(`A component is a utility like Tailwind's own, written so that the Tailwind classes next to it still win, with no <code>!</code> needed: padding, width, letter case, font weight, text color.`),
        ex(`<button class="btn btn-indigo-600 corner-full">default</button>
<button class="btn btn-indigo-600 corner-full normal-case tracking-normal">normal-case</button>
<button class="btn btn-indigo-600 corner-full px-12">px-12</button>
<button class="btn btn-indigo-600 corner-full text-yellow-300 font-black">text-yellow-300</button>`),
        code(
          `/* what the library ships, simplified */
@utility btn {
  /* defaults at zero specificity: btn-sm and btn-red-500 always win over them */
  :where(&) { --pix-base-height: 3rem; --pix-btn-value: gray; }

  /* one class: h-20, printed after btn by Tailwind, wins */
  height: var(--pix-base-height);

  /* states and modifiers count one class too */
  &:where(:hover) { --pix-background-color: ...; }
  &:where(.btn-outline) { background-color: transparent; }
}

@utility btn-sm { --pix-base-height: 2.5rem; }
@utility btn-*  { --pix-btn-value: --value(--color, [color]); }`,
        ),
        list([
          `<strong>One exception.</strong> <code>sr-only</code> sets several properties and Tailwind prints it before most components, so it loses its size to them. Hide a component with <code>hidden</code> or <code>invisible</code>, or put <code>sr-only</code> on a wrapper.`,
          `<strong>Two components on one element</strong> (<code>card-tag notif</code>, <code>btn tooltip</code>) both apply, and the one Tailwind prints last wins where they disagree. When the result is not the one you want, nest two elements.`,
          `<strong>Your own CSS.</strong> The library is in the <code>utilities</code> layer. A rule of yours that changes a component must be outside any layer, or a utility itself (<code>@utility</code>): in <code>@layer components</code> or <code>@layer base</code> it would lose.`,
        ]),
      ],
    },
  ],
};
