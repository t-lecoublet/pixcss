import { p, ex, code, note, table } from '../helpers';

export default {
  slug: 'corners',
  title: 'Corners',
  lead: `<p>The pixel borders used by every component, available on any element.
    A border is four lines, one per side, each with its own color.</p>`,
  sections: [
    {
      id: 'styles',
      title: 'Styles',
      items: [
        p(`Five classes decide which lines are drawn and where.`),
        ex(
          `<div class="corner-full corner-[#421220] doc-swatch">corner-full</div>
<div class="corner-void corner-[#421220] doc-swatch">corner-void</div>
<div class="corner-x corner-[#421220] doc-swatch">corner-x</div>
<div class="corner-y corner-[#421220] doc-swatch">corner-y</div>
<div class="corner-round corner-[#421220] doc-swatch">corner-round</div>`,
          { stage: 'gap-6' },
        ),
        table(
          ['Class', 'Lines', 'Position'],
          [
            ['corner-full', 'top, right, bottom, left', 'inside the box'],
            ['corner-void', 'top, right, bottom, left', 'outside the box, the four corner pixels stay empty'],
            ['corner-x', 'top and bottom', 'inside the box'],
            ['corner-y', 'left and right', 'inside the box'],
            ['corner-round', 'top, right, bottom, left', 'around the box, with one pixel cut in each corner'],
          ],
        ),
      ],
    },
    {
      id: 'colors',
      title: 'Colors',
      items: [
        p(`<code>corner-{color}</code> colors the four lines. It takes theme colors, arbitrary colors and named colors, like every color class.`),
        ex(`<div class="corner-full corner-red-500 doc-swatch">red-500</div>
<div class="corner-full corner-emerald-600 doc-swatch">emerald-600</div>
<div class="corner-full corner-[#6d28d9] doc-swatch">#6d28d9</div>
<div class="corner-full corner-primary doc-swatch">primary</div>
<div class="corner-void corner-sky-500 doc-swatch">void</div>
<div class="corner-round corner-amber-500 doc-swatch">round</div>`),
      ],
    },
    {
      id: 'sides',
      title: 'One side at a time',
      items: [
        p(`<code>corner-top-{color}</code>, <code>corner-right-{color}</code>, <code>corner-bottom-{color}</code> and <code>corner-left-{color}</code> each color one line. Combined with <code>corner-{color}</code>, the side class wins.`),
        ex(`<div class="corner-full corner-[#d4d4d4] corner-top-red-500 doc-swatch">top</div>
<div class="corner-full corner-[#d4d4d4] corner-right-red-500 doc-swatch">right</div>
<div class="corner-full corner-[#d4d4d4] corner-bottom-red-500 doc-swatch">bottom</div>
<div class="corner-full corner-[#d4d4d4] corner-left-red-500 doc-swatch">left</div>`),
        p(`<code>corner-tl-{color}</code>, <code>corner-tr-{color}</code>, <code>corner-br-{color}</code> and <code>corner-bl-{color}</code> color the two sides that meet in a corner: top and left, top and right, bottom and right, bottom and left. When classes disagree on a side, the one that names the fewest sides wins: a side over a pair, a pair over <code>corner-{color}</code>.`),
        ex(`<div class="corner-full corner-[#d4d4d4] corner-tl-red-500 doc-swatch">tl</div>
<div class="corner-full corner-[#d4d4d4] corner-tr-red-500 doc-swatch">tr</div>
<div class="corner-full corner-[#d4d4d4] corner-br-red-500 doc-swatch">br</div>
<div class="corner-full corner-[#d4d4d4] corner-bl-red-500 doc-swatch">bl</div>`),
        p(`Two light sides and two dark sides give the classic bevel, in two classes. Swap them and the block sinks.`),
        ex(`<div class="corner-full corner-tr-white corner-bl-zinc-600 bg-zinc-300 px-6 py-4">raised</div>
<div class="corner-full corner-tr-zinc-600 corner-bl-white bg-zinc-300 px-6 py-4">sunken</div>
<div class="corner-void corner-tr-white corner-bl-zinc-600 bg-zinc-300 px-6 py-4">raised, void</div>`),
        p(`Two keywords are accepted in place of a color, on the four lines or on one side. <code>transparent</code> hides a line: here <code>corner-x</code> keeps only its bottom line, as an underline.`),
        ex(`<a href="#" class="corner-x corner-top-transparent corner-bottom-[#E15F40] px-1 py-2 font-cube text-xl">A pixel underline</a>
<div class="corner-full corner-transparent corner-left-[#E15F40] bg-white px-6 py-3">A quote bar</div>`),
        p(`<code>current</code> follows the text color, so one class colors the text and its border together, hover included.`),
        ex(`<span class="corner-full corner-current text-[#E15F40] px-4 py-2">text-[#E15F40]</span>
<span class="corner-full corner-current text-[#3c8527] px-4 py-2">text-[#3c8527]</span>
<a href="#" class="corner-void corner-current text-[#421220] hover:text-[#E15F40] px-4 py-2 transition-colors">Hover me</a>
<span class="corner-x corner-top-transparent corner-bottom-current text-sky-700 px-1 py-2">corner-bottom-current</span>`),
      ],
    },
    {
      id: 'reverse',
      title: 'Reverse',
      items: [
        p(`<code>corner-reverse</code> swaps top with bottom and left with right, without touching the colors. Toggle it to press a block in.`),
        ex(`<div class="corner-full corner-tr-white corner-bl-zinc-600 bg-zinc-300 px-6 py-4">normal</div>
<div class="corner-full corner-reverse corner-tr-white corner-bl-zinc-600 bg-zinc-300 px-6 py-4">corner-reverse</div>
<button class="btn btn-[#E15F40] corner-round">normal</button>
<button class="btn btn-[#E15F40] corner-round corner-reverse">corner-reverse</button>`),
        p(`<code>corner-reverse-x</code> and <code>corner-reverse-y</code> are each half of it. They are named after the corner style that draws the same lines: <code>-x</code> swaps top with bottom, <code>-y</code> swaps left with right. A button is lit from the top right: <code>-y</code> moves the light to the top left, <code>-x</code> to the bottom right, and the two together to the bottom left, like <code>corner-reverse</code>.`),
        ex(`<button class="btn btn-[#E15F40] corner-full">normal</button>
<button class="btn btn-[#E15F40] corner-full corner-reverse-y">corner-reverse-y</button>
<button class="btn btn-[#E15F40] corner-full corner-reverse-x">corner-reverse-x</button>
<button class="btn btn-[#E15F40] corner-full corner-reverse">corner-reverse</button>`),
        p(`The colors of a border are inherited, so an element inside a panel can take the colors of the panel and reverse them, without naming them again.`),
        ex(`<div class="flex gap-2 p-3 bg-zinc-300 corner-void corner-tr-white corner-bl-zinc-600">
  <div class="size-12 bg-zinc-400 corner-full corner-reverse"></div>
  <div class="size-12 bg-zinc-400 corner-full corner-reverse"></div>
  <div class="size-12 bg-zinc-400 corner-full corner-reverse"></div>
</div>`),
        p(`They take Tailwind variants, so the light can flip on hover, for the time of a press, or from a breakpoint.`),
        ex(`<div class="corner-full hover:corner-reverse corner-tr-white corner-bl-zinc-600 bg-zinc-300 px-6 py-4">hover:corner-reverse</div>
<button class="btn btn-[#E15F40] corner-full active:corner-reverse [--pix-btn-press:0px]">active:corner-reverse</button>
<div class="corner-void md:corner-reverse corner-tr-white corner-bl-zinc-600 bg-zinc-300 px-6 py-4">md:corner-reverse</div>`),
      ],
    },
    {
      id: 'round',
      title: 'Rounded corners',
      items: [
        p(`<code>corner-round</code> cuts a corner two pixels wide. Add <code>corner-round-3</code>, <code>corner-round-4</code> or <code>corner-round-5</code> for a wider one: the number is the width of the corner in pixels, and the steps follow a quarter circle.`),
        ex(`<div class="corner-round corner-[#421220] bg-white px-6 py-1">corner-round</div>
<div class="corner-round corner-round-3 corner-[#421220] bg-white px-6 py-1">corner-round-3</div>
<div class="corner-round corner-round-4 corner-[#421220] bg-white px-6 py-1">corner-round-4</div>
<div class="corner-round corner-round-5 corner-[#421220] bg-white px-6 py-1">corner-round-5</div>`, { stage: 'gap-8 py-10' }),
        p(`The four sides keep their own colors, <code>corner-reverse</code> still flips the light, and the size takes variants: <code>md:corner-round-4</code>. With a bigger pixel the same corners read as real pixel art.`),
        ex(`<div class="corner-round corner-round-5 corner-top-sky-400 corner-right-lime-500 corner-bottom-rose-500 corner-left-amber-400 bg-white [--pix-border-size:6px] px-8 py-1">four colors</div>
<div class="corner-round corner-round-4 corner-[#421220] bg-amber-200 [--pix-border-size:6px] px-8 py-1">6px pixels</div>
<button class="btn btn-[#E15F40] corner-round corner-round-4">button</button>
<button class="btn btn-[#E15F40] corner-round corner-round-4 corner-reverse">reversed</button>
<button class="btn btn-[#3c8527] corner-round corner-round-5 btn-depth">on a base</button>`, { stage: 'gap-8 py-14' }),
        p(`<code>corner-round</code> draws its top and bottom lines outside the element, as many pixels above and below as the corner is wide (two by default). The fill of that extra area follows the background of the element, so a <code>bg-*</code> class is enough. <code>--pix-background-color</code> does the same job, and it comes first when it is set.`),
        ex(`<div class="corner-round corner-[#421220] bg-amber-200 px-6 py-2">bg-amber-200</div>
<div class="corner-round corner-[#421220] [--pix-background-color:#fde68a] px-6 py-2">--pix-background-color</div>`),
        note(`Components set <code>--pix-background-color</code> for themselves and for what they contain: on a <code>btn</code>, <code>corner-round</code> just works, and a plain rounded element inside a card or an alert takes the fill of that component unless you set the variable on it. Also use the variable for a see-through color: a <code>bg-*</code> class paints the element and the area behind it, so the middle would come out darker than the top and the bottom.`),
      ],
    },
    {
      id: 'size',
      title: 'Thickness',
      items: [
        p(`All lines are one <code>--pix-border-size</code> thick (3px by default). Change it for one element, one area or the whole site.`),
        ex(`<div class="corner-full corner-[#421220] [--pix-border-size:1px] doc-swatch">1px</div>
<div class="corner-full corner-[#421220] doc-swatch">3px</div>
<div class="corner-full corner-[#421220] [--pix-border-size:6px] doc-swatch">6px</div>
<div class="corner-round corner-[#421220] [--pix-border-size:6px] doc-swatch">6px</div>
<div class="corner-void corner-[#421220] [--pix-border-size:9px] doc-swatch">9px</div>`,
          { stage: 'gap-8' },
        ),
      ],
    },
    {
      id: 'box-model',
      title: 'Space taken',
      items: [
        p(`Borders are painted with shadows, not with the CSS <code>border</code> property, so they behave differently from one style to the next.`),
        table(
          ['Class', 'Painted with', 'Space'],
          [
            ['corner-full', 'inset shadows', 'none added: the lines cover the edge of the padding'],
            ['corner-void', 'outer shadows', 'a margin of one border on each side'],
            ['corner-x / corner-y', 'inset shadows', 'none added'],
            ['corner-round', 'side borders and a pseudo-element', 'side borders, plus a vertical margin as tall as the corner (two borders by default)'],
          ],
        ),
        note(`Because <code>corner-full</code> is an inset shadow, a child with a background that touches the edge covers it. Add padding of at least one border, or use <code>corner-void</code>.`),
      ],
    },
    {
      id: 'own-component',
      title: 'In your own component',
      items: [
        p(`A button is shorter with <code>corner-void</code>, whose lines are outside the box, and a switch is wider with <code>corner-full</code>. The components do not look for the class: each corner style sets a few variables, and they compute their size from them. So the style can come with a variant (<code>md:corner-void</code>), a prefix or an <code>@apply</code>, and your own component can do the same.`),
        table(
          ['Variable', 'Value'],
          [
            ['--pix-corner-full', '1 with <code>corner-full</code>, 0 with another style'],
            ['--pix-corner-void', '1 with <code>corner-void</code>, 0 with another style'],
            ['--pix-corner-round', '1 with <code>corner-round</code>, 0 with another style'],
            ['--pix-round', 'with <code>corner-round</code>: the height of the corner, in borders (2 by default)'],
            ['--pix-corner-reverse', '1 with <code>corner-reverse</code> (not with <code>corner-reverse-x</code> or <code>-y</code>)'],
          ],
        ),
        code(`@utility chip {
  /* no corner, unless a corner style on the chip says otherwise: the
     variables are inherited, and a parent may have a corner */
  :where(&) {
    --pix-corner-void: 0;
  }

  /* 2rem in all, with the lines of corner-void (outside the box) or without */
  height: calc(2rem - 2 * var(--pix-border-size) * var(--pix-corner-void));
}`),
        note(`The <code>:where(&)</code> block weighs nothing, so the value set by the corner style wins, whatever the order of the classes.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['corner-full / corner-void / corner-x / corner-y / corner-round', 'border style; take variants (<code>md:corner-full</code>)'],
            ['corner-round-3 / corner-round-4 / corner-round-5', 'with <code>corner-round</code>: a corner 3, 4 or 5 pixels wide; <code>corner-round-2</code> is the default; take variants'],
            ['corner-reverse', 'swap top with bottom and left with right; takes variants'],
            ['corner-reverse-x / corner-reverse-y', 'swap top with bottom only, or left with right only; take variants'],
            ['corner-{color}', 'color of the four lines'],
            ['corner-top-{color} / -right- / -bottom- / -left-', 'color of one line'],
            ['corner-tl-{color} / -tr- / -br- / -bl-', 'color of two lines that meet in a corner: top and left, top and right, bottom and right, bottom and left'],
            ['corner-transparent / corner-{side}-transparent', 'hide the four lines, one, or two (<code>corner-tl-transparent</code>)'],
            ['corner-current / corner-{side}-current', 'follow the text color; same sides'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-border-size', '3px', 'thickness of the lines'],
            ['--pix-color-top / -right / -bottom / -left', 'none', 'color of each line'],
            ['--pix-background-color', 'none', 'fill used by <code>corner-round</code>; without it, the background of the element'],
          ],
        ),
      ],
    },
  ],
};
