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
        p(`Wrap the target in an element with the <code>tooltip</code> class and write the text in the <code>tooltip-content</code> attribute.`),
        ex(
          `<div class="tooltip" tooltip-content="Hello !">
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
        p(`The bubble sits above by default. <code>tooltip-right</code>, <code>tooltip-bottom</code> and <code>tooltip-left</code> move it. The examples below add <code>open</code> to stay visible.`),
        ex(
          `<div class="tooltip tooltip-top open" tooltip-content="top">
  <button class="btn btn-xs corner-full w-20">top</button>
</div>
<div class="tooltip tooltip-right open" tooltip-content="right">
  <button class="btn btn-xs corner-full w-20">right</button>
</div>
<div class="tooltip tooltip-bottom open" tooltip-content="bottom">
  <button class="btn btn-xs corner-full w-20">bottom</button>
</div>
<div class="tooltip tooltip-left open" tooltip-content="left">
  <button class="btn btn-xs corner-full w-20">left</button>
</div>`,
          { stage: 'py-16 gap-24' },
        ),
      ],
    },
    {
      id: 'state',
      title: 'Open and hide',
      items: [
        p(`<code>open</code> forces the bubble to show, <code>hide</code> forces it to stay hidden even on hover. Toggle them from your own code to show a message at the right time, such as "copied".`),
        ex(
          `<div class="tooltip" tooltip-content="on hover">
  <button class="btn btn-xs corner-full w-24">hover</button>
</div>
<div class="tooltip open" tooltip-content="always">
  <button class="btn btn-xs corner-full w-24">open</button>
</div>
<div class="tooltip hide" tooltip-content="never">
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
          `<div class="tooltip open" tooltip-content="default"><span class="notif">default</span></div>
<div class="tooltip tooltip-white open" tooltip-content="white"><span class="notif">white</span></div>
<div class="tooltip tooltip-black open" tooltip-content="black"><span class="notif">black</span></div>
<div class="tooltip tooltip-red-500 open" tooltip-content="red-500"><span class="notif">red</span></div>
<div class="tooltip tooltip-yellow-300 open" tooltip-content="yellow-300"><span class="notif">yellow</span></div>
<div class="tooltip tooltip-[#3c8527] open" tooltip-content="#3c8527"><span class="notif">custom</span></div>
<div class="tooltip tooltip-primary open" tooltip-content="primary"><span class="notif">theme</span></div>`,
          { stage: 'pt-16 gap-14' },
        ),
        p(`Three more utilities set each part on its own: <code>tooltip-bg-{color}</code>, <code>tooltip-text-{color}</code> and <code>tooltip-border-{color}</code>.`),
        ex(
          `<div class="tooltip tooltip-bg-orange-500 tooltip-text-white tooltip-border-purple-700 open" tooltip-content="three colors">
  <span class="notif">bg + text + border</span>
</div>
<div class="tooltip tooltip-white tooltip-border-[#E15F40] tooltip-text-[#E15F40] open" tooltip-content="outlined">
  <span class="notif">border + text</span>
</div>
<div class="tooltip tooltip-[#421220] tooltip-border-[#fbe68f] tooltip-text-[#fbe68f] open" tooltip-content="gold on dark">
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
        p(`The text is drawn by a pseudo-element, so the font classes have a tooltip version.`),
        ex(
          `<div class="tooltip tooltip-white tooltip-cube-font open" tooltip-content="Regular"><span class="notif normal-case">tooltip-cube-font</span></div>
<div class="tooltip tooltip-white tooltip-cube-font-bold open" tooltip-content="Bold"><span class="notif normal-case">tooltip-cube-font-bold</span></div>
<div class="tooltip tooltip-white tooltip-cube-font-mono open" tooltip-content="Mono"><span class="notif normal-case">tooltip-cube-font-mono</span></div>`,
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
          `<div class="tooltip tooltip-bottom tooltip-[#421220]" tooltip-content="3 to 16 characters">
  <input type="text" placeholder="Hover the field" class="input input-sm corner-full w-48" />
</div>
<p>A <span class="tooltip tooltip-yellow-300 underline decoration-dotted cursor-help" tooltip-content="An explosive mob">creeper</span> is behind you.</p>
<div class="tooltip tooltip-right tooltip-red-500" tooltip-content="Danger">
  <span class="btn btn-square btn-sm btn-red-500 corner-full">!</span>
</div>`,
          { stage: 'py-14 gap-10' },
        ),
        note(`The bubble shows a single line and cuts longer texts. Keep the content short. <code>tooltip-content</code> is a plain attribute, not a <code>data-</code> attribute.`),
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
            ['open / hide', 'force visible / force hidden'],
            ['tooltip-{color}', 'bubble color, with automatic text color'],
            ['tooltip-bg-{color}', 'bubble color only'],
            ['tooltip-text-{color}', 'text color'],
            ['tooltip-border-{color}', 'outline and arrow color'],
            ['tooltip-cube-font / -bold / -mono', 'pixel font for the text'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-tlp-value', 'gray-600', 'bubble color'],
            ['--pix-tlp-fg', 'automatic', 'text color'],
            ['--pix-tlp-border', 'black', 'outline and arrow color'],
            ['--pix-tlp-z-index', '9999', 'stacking order'],
            ['--pix-border-size', '3px', 'pixel size of the outline and arrow'],
          ],
        ),
      ],
    },
  ],
};
