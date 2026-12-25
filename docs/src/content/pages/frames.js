import { p, ex, note, table } from '../helpers';

export default {
  slug: 'frames',
  title: 'Frames',
  lead: `<p>Decorative pixel-art frames for panels, dialogs and inventories. Each one
    is a small image stretched around the element with <code>border-image</code>.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'The four frames',
      items: [
        p(`Use <code>border-custom</code> with one of the frame classes. The frame is drawn over the edges of the element, so give the content some padding.`),
        p(`The images are embedded in the stylesheet and some are heavy (the blue frame is 79 KB). Only the frames you use end up in your CSS.`),
        ex(
          `<div class="border-custom border-custom-golden w-40 h-32 grid place-items-center">golden</div>
<div class="border-custom border-custom-wood w-40 h-32 grid place-items-center">wood</div>
<div class="border-custom border-custom-blue w-40 h-32 grid place-items-center">blue</div>
<div class="border-custom border-custom-glass w-40 h-32 grid place-items-center bg-[#421220] text-white">glass</div>`,
          { stage: 'gap-20 p-16' },
        ),
      ],
    },
    {
      id: 'tuning',
      title: 'Tuning a frame',
      items: [
        p(`The frame lives on the <code>::before</code> of the element. The <code>border-image-*</code> utilities, used with the <code>before:</code> variant, adjust how the image is laid out. They take arbitrary values only.`),
        ex(
          `<div class="border-custom border-custom-golden w-36 h-28 grid place-items-center before:border-image-width-[20px]">20px</div>
<div class="border-custom border-custom-golden w-36 h-28 grid place-items-center before:border-image-width-[35px]">35px</div>
<div class="border-custom border-custom-golden w-36 h-28 grid place-items-center">default</div>`,
          { stage: 'gap-20 p-16' },
        ),
        ex(
          `<div class="border-custom border-custom-wood w-36 h-28 grid place-items-center before:border-image-width-[30px] before:border-image-outset-[6px]">thin</div>
<div class="border-custom border-custom-wood w-36 h-28 grid place-items-center before:border-image-width-[45px]">medium</div>
<div class="border-custom border-custom-wood w-36 h-28 grid place-items-center">default</div>`,
          { stage: 'gap-20 p-16' },
        ),
        table(
          ['Utility', 'CSS property', 'Use'],
          [
            ['border-image-width-[...]', 'border-image-width', 'thickness of the frame'],
            ['border-image-outset-[...]', 'border-image-outset', 'how far the frame sticks out of the element'],
            ['border-image-slice-[...]', 'border-image-slice', 'where the source image is cut into corners and edges'],
            ['border-image-repeat-[...]', 'border-image-repeat', '<code>stretch</code>, <code>repeat</code> or <code>round</code> for the edges'],
            ['border-image-source-[...]', 'border-image-source', 'the image itself'],
            ['border-image-[...]', 'border-image', 'the shorthand'],
          ],
        ),
      ],
    },
    {
      id: 'panel',
      title: 'A panel',
      items: [
        p(`A frame around real content. The outset of the frame is not part of the layout: leave a margin around the element.`),
        ex(
          `<section class="border-custom border-custom-wood before:border-image-width-[40px] bg-[#f4e3c1] w-80 p-8 text-center">
  <h3 class="font-cube-bold text-2xl mb-2">Quest complete</h3>
  <p class="font-cube mb-4">You found the lost pickaxe.</p>
  <button class="btn btn-sm btn-[#3c8527] corner-full">Claim</button>
</section>`,
          { stage: 'p-14' },
        ),
        note(`The frame is a layer drawn over the element, but it lets the pointer through: buttons, links and fields under it stay clickable.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['border-custom', 'base class, required'],
            ['border-custom-golden', 'gold ornament'],
            ['border-custom-wood', 'wooden planks'],
            ['border-custom-blue', 'blue metal'],
            ['border-custom-glass', 'glass pane, for dark backgrounds'],
          ],
        ),
      ],
    },
  ],
};
