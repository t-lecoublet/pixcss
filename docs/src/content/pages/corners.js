import { p, ex, code, note, table, list } from '../helpers';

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
            ['corner-full', 'top, right, bottom, left', 'over the edge of the padding'],
            ['corner-void', 'top, right, bottom, left', 'in a border of their own, the four corner pixels stay empty'],
            ['corner-x', 'top and bottom', 'over the edge of the padding'],
            ['corner-y', 'left and right', 'over the edge of the padding'],
            ['corner-round', 'top, right, bottom, left', 'in a border of their own, with the corners cut in steps'],
          ],
        ),
        p(`With every style the lines are inside the box: an element is the size you give it. See <a href="/docs/corners#box-model">Size and space</a>, and <a href="/docs/corners#limits">Limits</a> for what each style does not do.`),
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
        p(`<code>corner-round</code> keeps a band above and below the content, as many pixels tall as the corner is wide (two by default). A layer behind the element fills the whole shape, bands included, with the background of the element, so a <code>bg-*</code> class is enough. <code>--pix-background-color</code> does the same job, and it comes first when it is set.`),
        ex(`<div class="corner-round corner-[#421220] bg-amber-200 px-6 py-2">bg-amber-200</div>
<div class="corner-round corner-[#421220] [--pix-background-color:#fde68a] px-6 py-2">--pix-background-color</div>`),
        note(`Components set <code>--pix-background-color</code> for themselves and for what they contain: on a <code>btn</code>, <code>corner-round</code> just works, and a plain rounded element inside a card or an alert takes the fill of that component unless you set the variable on it. Also use the variable for a see-through color: a <code>bg-*</code> class paints the element and the layer behind it, so the middle would come out darker than the top and the bottom.`),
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
      title: 'Size and space',
      items: [
        p(`The lines are inside the box, with every style. An element with a written size (<code>size-16</code>, <code>h-12</code>, <code>w-full</code>) is exactly that size on screen and nothing sticks out of it: no margin to add around it, no room to leave above a rounded corner.`),
        ex(`<div class="corner-full corner-[#421220] bg-white size-16"></div>
<div class="corner-void corner-[#421220] bg-white size-16"></div>
<div class="corner-round corner-[#421220] bg-white size-16"></div>
<div class="corner-round corner-round-5 corner-[#421220] bg-white size-16"></div>`,
          { stage: 'gap-6' },
        ),
        p(`What changes from one style to the next is the room left for the content. One pixel is one <code>--pix-border-size</code>, 3px by default.`),
        table(
          ['Class', 'Painted with', 'Room taken inside the box'],
          [
            ['corner-full', 'inset shadows', 'none: the lines cover the edge of the padding'],
            ['corner-x / corner-y', 'inset shadows', 'none'],
            ['corner-void', 'a transparent border, and background layers for the lines', 'a border of one pixel on each side'],
            ['corner-round', 'a transparent border, and a layer behind the content (<code>::after</code>) for the shape', 'a border as tall as the corner above and below (two pixels by default), one pixel on the left and the right'],
          ],
        ),
        p(`So an element with no written size, sized by its padding, comes out bigger with <code>corner-void</code> and <code>corner-round</code>, as it would with any CSS border: the swatches at the top of this page carry the same padding. Components take the border off their own padding: a <code>btn</code> is 48px tall and as wide with any style.`),
        note(`The sizes count the border because of <code>box-sizing: border-box</code>, which Tailwind sets on every element. With <code>box-content</code> the border is added to the size again.`),
      ],
    },
    {
      id: 'limits',
      title: 'Limits',
      items: [
        p(`Each style is painted with a different part of CSS, and each has cases it does not handle. They are listed here so you do not have to find them.`),
        p(`<strong>corner-full</strong>, <strong>corner-x</strong> and <strong>corner-y</strong> are inset shadows.`),
        list([
          `<strong>A child with a background that touches the edge</strong> covers the lines. Give the element a padding of at least one pixel (<code>p-[3px]</code>), or use <code>corner-void</code>.`,
          `<strong><code>shadow-*</code>, <code>ring-*</code>, <code>inset-shadow-*</code> and <code>inset-ring-*</code></strong> are shadows too, and take the place of the lines. Use <code>drop-shadow-*</code> and <code>outline-*</code>, or <code>corner-void</code>, whose lines are not shadows.`,
          `<strong>On an <code>&lt;img&gt;</code></strong> the picture is drawn over the lines. Use <code>corner-void</code>.`,
        ]),
        p(`<strong>corner-void</strong> is a transparent border, and the lines are background layers of the element.`),
        list([
          `<strong>A background image</strong> (<code>bg-linear-to-r</code>, <code>bg-[url(...)]</code>, <code>style="background: ..."</code>) takes the place of the lines: the image shows, without a border. Give it as <code>--pix-corner-fill</code> and it is drawn under the lines (first example below).`,
          `<strong><code>bg-cover</code>, <code>bg-center</code>, <code>bg-clip-*</code> and <code>bg-origin-*</code></strong> apply to the lines too: the corners fill up or the lines move. Put the picture on a child element.`,
          `<strong>On a screen scaled to 125% or 150%, in Chrome and Edge</strong>, the lines and the fill of a plain element are placed a fraction of a pixel apart. With lines and a fill of close colors (white lines on a white box, for the cut corners alone) a faint line of the page shows between them. Give the fill color as <code>--pix-void-fill</code>: it is carried on under the lines (second example below). Components do it themselves.`,
          `<strong>A <code>bg-*</code> color on a component</strong> (<code>btn corner-void bg-amber-400</code>) leaves a thin edge of the color of the component along the lines. Use the color class of the component: <code>btn-amber-400</code>.`,
          `<strong><code>border-2</code>, <code>border-x-4</code>, <code>border-0</code></strong> resize the border the lines sit in, and the lines move. <strong><code>border-red-500</code></strong> shows nothing. Use <code>--pix-border-size</code> for the thickness and <code>corner-{color}</code> for the color.`,
        ]),
        ex(`<div class="corner-void corner-[#421220] bg-linear-to-r from-sky-300 to-pink-300 px-6 py-3">bg-linear-to-r</div>
<div class="corner-void corner-[#421220] [--pix-corner-fill:linear-gradient(to_right,#7dd3fc,#f9a8d4)] px-6 py-3">--pix-corner-fill</div>`),
        ex(`<div class="corner-void corner-white bg-white [--pix-void-fill:white] px-6 py-3">bg-white [--pix-void-fill:white]</div>`),
        p(`<strong>corner-round</strong> is a transparent border too, and the shape is drawn by a layer behind the content, the <code>::after</code> of the element.`),
        list([
          `<strong><code>&lt;input&gt;</code>, <code>&lt;textarea&gt;</code>, <code>&lt;select&gt;</code>, <code>&lt;img&gt;</code> and <code>&lt;progress&gt;</code></strong> have no <code>::after</code>: nothing is drawn. Put <code>corner-round</code> on an element around them.`,
          `<strong><code>after:*</code> classes on the same element</strong> write to the layer of the corner. Use <code>before:*</code>, or a child element.`,
          `<strong><code>overflow-hidden</code>, <code>overflow-auto</code> and <code>truncate</code></strong> cut the whole outline off. Put them on a child element.`,
          `<strong><code>static</code></strong> detaches the layer from the element: <code>corner-round</code> sets <code>position: relative</code>. <code>absolute</code>, <code>fixed</code> and <code>sticky</code> are fine.`,
          `<strong>With a written height</strong>, the content keeps what the two bands leave: 18px of an <code>h-12</code> with <code>corner-round-5</code>. Centered text overflows into the bands and reads well, but a child with <code>h-full</code> or <code>absolute inset-0</code> only covers the middle. Use a smaller corner or a taller box.`,
          `<strong>A box shorter than its two corners</strong> grows to hold them: a <code>size-6</code> with <code>corner-round-5</code> is 30px tall.`,
          `<strong>A background image</strong> (<code>bg-linear-to-r</code>, <code>bg-[url(...)]</code>) only fills the middle, between the two bands. Use a plain color, or <code>corner-void</code> with <code>--pix-corner-fill</code>.`,
          `<strong>A see-through fill</strong> (<code>bg-white/50</code>) is painted twice in the middle, which comes out denser than the bands. Use <code>--pix-background-color</code>, see <a href="/docs/corners#round">Rounded corners</a>.`,
          `<strong><code>shadow-*</code> and <code>ring-*</code></strong> follow the box, not the cut corners. <code>drop-shadow-*</code> follows the shape.`,
          `<strong><code>border-2</code>, <code>border-x-4</code>, <code>border-0</code>, <code>border-red-500</code></strong>: as with <code>corner-void</code>, a width moves the drawing and a color shows nothing.`,
          `<strong>A width that is not a whole number of pixels, in Chrome and Edge</strong> (text almost always gives one): the last step of the two right corners is smoothed by a fraction of a pixel. Give a width in whole pixels where it matters.`,
        ]),
        p(`With any style:`),
        list([
          `<strong>An inline element that wraps on two lines</strong> (a <code>&lt;span&gt;</code> or a link in a paragraph) gets a border around each piece of line. Use <code>inline-block</code>.`,
          `<strong>A table cell</strong> with <code>corner-void</code> or <code>corner-round</code> overlaps its neighbours, because Tailwind collapses the borders of a table. Put <code>border-separate</code> on the table, or the corner on an element inside the cell.`,
          `<strong><code>checkbox</code>, <code>radio</code> and <code>toggle-switch</code></strong> do not take every style: see <a href="/docs/checkbox">Checkbox</a>, <a href="/docs/radio">Radio</a> and <a href="/docs/toggle">Toggle</a>.`,
        ]),
      ],
    },
    {
      id: 'own-component',
      title: 'In your own component',
      items: [
        p(`A button has less padding with <code>corner-void</code> and <code>corner-round</code>, whose lines take room inside the box, and a switch is wider with a border than without. The components do not look for the class: each corner style sets a few variables, and they compute their size from them. So the style can come with a variant (<code>md:corner-void</code>), a prefix or an <code>@apply</code>, and your own component can do the same.`),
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
    --pix-corner-round: 0;
    --chip-color: #e5e7eb;
  }

  /* 2rem tall with any style: the lines are inside the box */
  height: 2rem;
  /* and as wide: corner-void and corner-round take one pixel on each side */
  padding-inline: calc(0.75rem - var(--pix-border-size) * (var(--pix-corner-void) + var(--pix-corner-round)));
  /* the fill, carried on under the lines of corner-void */
  background-color: var(--chip-color);
  --pix-void-fill: var(--chip-color);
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
            ['--pix-corner-fill', 'none', 'with <code>corner-void</code>: an image drawn under the lines, a gradient or a <code>url()</code>'],
            ['--pix-void-fill', 'transparent', 'with <code>corner-void</code>: the fill color, carried on under the lines; see <a href="/docs/corners#limits">Limits</a>'],
          ],
        ),
      ],
    },
  ],
};
