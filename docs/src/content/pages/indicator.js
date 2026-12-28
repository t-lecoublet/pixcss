import { p, ex, note, table } from '../helpers';

export default {
  slug: 'indicator',
  title: 'Indicator',
  lead: `<p>Pins something small on a corner of something else: a count on
    a button, a status dot on an avatar, a key cap on a slot.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>indicator</code> wraps the two. <code>indicator-item</code> is the one that is pinned, on the top right corner.`),
        ex(
          `<div class="indicator">
  <span class="indicator-item notif notif-red-500 font-cube text-xs">3</span>
  <button class="btn btn-[#421220] corner-full">Inbox</button>
</div>
<div class="indicator">
  <span class="indicator-item size-3 bg-[#3c8527]" role="img" aria-label="Online"></span>
  <div class="size-12 bg-[#E15F40] corner-full corner-[#421220]"></div>
</div>`,
          { stage: 'items-center gap-12' },
        ),
      ],
    },
    {
      id: 'place',
      title: 'Corners',
      items: [
        p(`<code>indicator-start</code> pins it on the left, <code>indicator-bottom</code> at the bottom; together, on the bottom left. Several items can share one indicator.`),
        ex(
          `<div class="indicator">
  <kbd class="indicator-item indicator-bottom kbd kbd-xs corner-full">E</kbd>
  <span class="indicator-item indicator-start notif notif-[#3c8527] text-xs">new</span>
  <div class="card card-[#421220] p-4 w-40 text-sm">Iron pickaxe</div>
</div>`,
          { stage: 'p-10' },
        ),
        note(`The item sticks out of the corner by <code>--pix-indicator-offset</code> (3 pixels), a whole number of pixels: no transform, so it stays sharp. Set it to <code>0px</code> to keep the item inside the corner.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['indicator', 'the wrapper'],
            ['indicator-item', 'what is pinned, on the top right corner'],
            ['indicator-start', 'on the item: at the left'],
            ['indicator-bottom', 'on the item: at the bottom'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [['--pix-indicator-offset', '3 pixels', 'how far the item sticks out of the corner']],
        ),
      ],
    },
  ],
};
