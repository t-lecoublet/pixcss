import { p, ex, note, table } from '../helpers';

export default {
  slug: 'tooltip',
  title: 'Tooltip',
  lead: `<p>A pixel speech bubble shown on hover. The text comes from an attribute,
    the bubble and its arrow are drawn in CSS only.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`Wrap the target in an element with the <code>tooltip</code> class and write the text in the <code>data-tip</code> attribute.`),
        ex(
          `<div class="tooltip" data-tip="Hello !">
  <button class="btn btn-sm corner-full">Hover me</button>
</div>`,
          { stage: 'pt-16' },
        ),
      ],
    },
    {
      id: 'positions',
      title: 'Positions',
      items: [
        p(`The bubble sits above by default. <code>tooltip-right</code>, <code>tooltip-bottom</code> and <code>tooltip-left</code> move it. The examples below add <code>tooltip-open</code> to stay visible.`),
        ex(
          `<div class="tooltip tooltip-top tooltip-open" data-tip="top">
  <button class="btn btn-xs corner-full w-20">top</button>
</div>
<div class="tooltip tooltip-right tooltip-open" data-tip="right">
  <button class="btn btn-xs corner-full w-20">right</button>
</div>
<div class="tooltip tooltip-bottom tooltip-open" data-tip="bottom">
  <button class="btn btn-xs corner-full w-20">bottom</button>
</div>
<div class="tooltip tooltip-left tooltip-open" data-tip="left">
  <button class="btn btn-xs corner-full w-20">left</button>
</div>`,
          { stage: 'py-16 gap-24' },
        ),
      ],
    },
    {
      id: 'edges',
      title: 'Near an edge',
      items: [
        p(`Above and below, the bubble is centered on the element: next to the left or right edge of the screen, half of it would be cut. <code>tooltip-start</code> makes the bubble begin at the left edge of the element, <code>tooltip-end</code> makes it end at the right edge. The arrow stays on the middle of the element.`),
        ex(
          `<div class="flex w-full justify-between">
  <div class="tooltip tooltip-start tooltip-open" data-tip="Begins here and grows to the right">
    <span class="notif normal-case">tooltip-start</span>
  </div>
  <div class="tooltip tooltip-bottom tooltip-end tooltip-open" data-tip="Grows to the left and ends here">
    <span class="notif normal-case">tooltip-end</span>
  </div>
</div>`,
          { stage: 'py-16' },
        ),
        p(`On the left and right sides of the page, <code>tooltip-right</code> and <code>tooltip-left</code> do the same job: pick the one that points inwards. In a page written from right to left, start and end are swapped.`),
      ],
    },
    {
      id: 'state',
      title: 'Open and hide',
      items: [
        p(`The bubble shows on hover, and also when the keyboard focus is on the wrapper or on something inside it: press Tab to reach the first button below.`),
        ex(`<div class="tooltip" data-tip="hover or Tab">
  <button class="btn btn-sm corner-full">button inside</button>
</div>
<span class="tooltip tooltip-right" data-tip="the wrapper itself can take the focus" tabindex="0">a focusable word</span>`),
        p(`<code>tooltip-open</code> forces the bubble to show, <code>tooltip-hide</code> forces it to stay hidden even on hover. Toggle them from your own code to show a message at the right time, such as "copied".`),
        ex(
          `<div class="tooltip" data-tip="on hover">
  <button class="btn btn-xs corner-full w-24">hover</button>
</div>
<div class="tooltip tooltip-open" data-tip="always">
  <button class="btn btn-xs corner-full w-24">open</button>
</div>
<div class="tooltip tooltip-hide" data-tip="never">
  <button class="btn btn-xs corner-full w-24">hide</button>
</div>`,
          { stage: 'pt-16 gap-16' },
        ),
      ],
    },
    {
      id: 'colors',
      title: 'Colors',
      items: [
        p(`<code>tooltip-{color}</code> sets the bubble color. The text turns black or white by itself; the outline is black, and turns white on a very dark bubble.`),
        ex(
          `<div class="tooltip tooltip-open" data-tip="default"><span class="notif">default</span></div>
<div class="tooltip tooltip-white tooltip-open" data-tip="white"><span class="notif">white</span></div>
<div class="tooltip tooltip-black tooltip-open" data-tip="black"><span class="notif">black</span></div>
<div class="tooltip tooltip-red-500 tooltip-open" data-tip="red-500"><span class="notif">red</span></div>
<div class="tooltip tooltip-yellow-300 tooltip-open" data-tip="yellow-300"><span class="notif">yellow</span></div>
<div class="tooltip tooltip-[#3c8527] tooltip-open" data-tip="#3c8527"><span class="notif">custom</span></div>
<div class="tooltip tooltip-primary tooltip-open" data-tip="primary"><span class="notif">theme</span></div>`,
          { stage: 'pt-16 gap-14' },
        ),
        p(`Three more utilities set each part on its own: <code>tooltip-bg-{color}</code>, <code>tooltip-text-{color}</code> and <code>tooltip-border-{color}</code>.`),
        ex(
          `<div class="tooltip tooltip-bg-orange-500 tooltip-text-white tooltip-border-purple-700 tooltip-open" data-tip="three colors">
  <span class="notif">bg + text + border</span>
</div>
<div class="tooltip tooltip-white tooltip-border-[#E15F40] tooltip-text-[#E15F40] tooltip-open" data-tip="outlined">
  <span class="notif">border + text</span>
</div>
<div class="tooltip tooltip-[#421220] tooltip-border-[#fbe68f] tooltip-text-[#fbe68f] tooltip-open" data-tip="gold on dark">
  <span class="notif">border + text</span>
</div>`,
          { stage: 'pt-16 gap-14' },
        ),
      ],
    },
    {
      id: 'fonts',
      title: 'Fonts',
      items: [
        p(`<code>tooltip-font-cube</code>, <code>-bold</code> and <code>-mono</code> set the pixel font of the bubble only (<code>font-cube</code> on the wrapper would also change what is inside it). They use the fonts you declared, see <a href="/docs/fonts">Fonts</a>.`),
        ex(
          `<div class="tooltip tooltip-white tooltip-font-cube tooltip-open" data-tip="Regular"><span class="notif normal-case">tooltip-font-cube</span></div>
<div class="tooltip tooltip-white tooltip-font-cube-bold tooltip-open" data-tip="Bold"><span class="notif normal-case">tooltip-font-cube-bold</span></div>
<div class="tooltip tooltip-white tooltip-font-cube-mono tooltip-open" data-tip="Mono"><span class="notif normal-case">tooltip-font-cube-mono</span></div>`,
          { stage: 'pt-16 gap-14' },
        ),
      ],
    },
    {
      id: 'targets',
      title: 'On any element',
      items: [
        p(`The wrapper is an inline block: it can hold a button, a field, an icon or a word in a sentence.`),
        ex(
          `<div class="tooltip tooltip-bottom tooltip-[#421220]" data-tip="3 to 16 characters">
  <input type="text" placeholder="Hover the field" class="input input-sm corner-full w-48" />
</div>
<p>A <span class="tooltip tooltip-yellow-300 underline decoration-dotted cursor-help" data-tip="An explosive mob">creeper</span> is behind you.</p>
<div class="tooltip tooltip-right tooltip-red-500" data-tip="Danger">
  <span class="btn btn-square btn-sm btn-red-500 corner-full">!</span>
</div>`,
          { stage: 'py-14 gap-10' },
        ),
        p(`A text stays on one line while it fits, then wraps: nothing is cut. The bubble is at most <code>30rem</code> wide (and never wider than 90% of the screen); <code>--pix-tlp-max-width</code> changes that.`),
        ex(
          `<div class="tooltip tooltip-open tooltip-bottom" data-tip="A longer explanation wraps on several lines instead of being cut at the end of the first one.">
  <span class="notif">default width</span>
</div>
<div class="tooltip tooltip-open tooltip-bottom [--pix-tlp-max-width:10rem]" data-tip="The same sentence in a narrow bubble.">
  <span class="notif">10rem</span>
</div>`,
          { stage: 'flex-col gap-28 pt-6 pb-24' },
        ),
        note(`The bubble is drawn by CSS alone: it cannot tell when it reaches the edge of the screen. Near an edge, pick the position or the alignment that points inwards, see <a href="#edges">Near an edge</a>. A screen reader does not read the bubble either: when the tip is the only label of a control, repeat it in <code>aria-label</code>.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['tooltip', 'base class, on the wrapper'],
            ['tooltip-top / -right / -bottom / -left', 'position, top by default'],
            ['tooltip-start / tooltip-end', 'above and below: the bubble begins / ends at the edge of the element, centered by default'],
            ['tooltip-open / tooltip-hide', 'force visible / force hidden'],
            ['data-tip="..."', 'attribute: the text of the bubble'],
            ['tooltip-{color}', 'bubble color, with automatic text color'],
            ['tooltip-bg-{color}', 'bubble color only'],
            ['tooltip-text-{color}', 'text color'],
            ['tooltip-border-{color}', 'outline and arrow color'],
            ['tooltip-font-cube / -bold / -mono', 'pixel font for the text'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-tlp-value', 'gray-600', 'bubble color'],
            ['--pix-tlp-fg', 'automatic', 'text color'],
            ['--pix-tlp-border', 'black', 'outline and arrow color'],
            ['--pix-tlp-z-index', '9999', 'stacking order'],
            ['--pix-tlp-max-width', '30rem', 'width from which the text wraps'],
            ['--pix-border-size', '3px', 'pixel size of the outline and arrow'],
          ],
        ),
      ],
    },
  ],
};
