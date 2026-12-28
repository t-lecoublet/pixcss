import { p, ex, note, table } from '../helpers';

export default {
  slug: 'loading',
  title: 'Loading',
  lead: `<p>Three small signs that something is going on. They move in
    steps, like a sprite, not smoothly.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'The three signs',
      items: [
        p(`<code>loading</code> is a ring of eight blocks with a light running around it, <code>loading-dots</code> three blocks lit one after the other, <code>loading-cursor</code> a text cursor that blinks, as tall as the text it follows.`),
        ex(
          `<span class="loading" role="status" aria-label="Loading"></span>
<span class="loading-dots" role="status" aria-label="Loading"></span>
<span class="font-cube text-xl">Connecting<span class="loading-cursor" aria-hidden="true"></span></span>`,
          { stage: 'items-center gap-10' },
        ),
      ],
    },
    {
      id: 'looks',
      title: 'Sizes and colors',
      items: [
        p(`They take the color of the text (<code>text-*</code>), or <code>loading-{color}</code>. One pixel of the drawing is 2px: <code>loading-sm</code> makes it 1px, <code>loading-lg</code> 3px, and <code>--pix-loading-pixel</code> any size.`),
        ex(
          `<span class="loading loading-sm" aria-hidden="true"></span>
<span class="loading text-[#E15F40]" aria-hidden="true"></span>
<span class="loading loading-lg loading-[#3c8527]" aria-hidden="true"></span>
<span class="loading loading-[#421220] [--pix-loading-pixel:5px]" aria-hidden="true"></span>
<span class="loading-dots loading-lg loading-[#421220]" aria-hidden="true"></span>`,
          { stage: 'items-center gap-8' },
        ),
      ],
    },
    {
      id: 'use',
      title: 'In a button, in a panel',
      items: [
        ex(
          `<button class="btn btn-[#421220] corner-full" disabled>
  <span class="loading loading-sm" aria-hidden="true"></span> Saving
</button>
<div class="corner-full corner-[#421220] bg-[#421220] text-[#FFC565] px-6 py-4 font-cube flex items-center gap-4" role="status">
  <span class="loading" aria-hidden="true"></span> Generating the world
</div>`,
          { stage: 'items-center gap-8' },
        ),
        note(`A sign alone needs a name for screen readers: <code>role="status"</code> and an <code>aria-label</code>. Next to a text that already says it, hide it with <code>aria-hidden="true"</code>. When the visitor asked their system for less motion, the three signs stand still.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['loading', 'the ring'],
            ['loading-dots', 'the three blocks'],
            ['loading-cursor', 'the cursor'],
            ['loading-sm / loading-md / loading-lg', 'one pixel of the drawing: 1px, 2px, 3px'],
            ['loading-{color}', 'the color'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-loading-value', 'the text color', 'the color, set by <code>loading-{color}</code>'],
            ['--pix-loading-pixel', '2px', 'one pixel of the drawing'],
            ['--animate-pix-spin / -dots / -blink', '0.8s / 0.9s / 1s', 'theme variables: the animations. Change their speed in <code>@theme</code>.'],
          ],
        ),
      ],
    },
  ],
};
