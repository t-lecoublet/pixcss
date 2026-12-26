import { p, ex, note, table, frameExplorer } from '../helpers';
import { frames } from '../frames';

export default {
  slug: 'frames',
  title: 'Frames',
  lead: `<p>Decorative pixel-art frames for panels, dialogs and inventories. Each one
    is a small image stretched around the element with <code>border-image</code>.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Using a frame',
      items: [
        p(`Use <code>border-custom</code> with one of the frame classes. The frame is drawn over the edges of the element, so give the content some padding.`),
        p(`The images are embedded in the stylesheet and they weigh from 1 KB to 28 KB each. Only the frames you use end up in your CSS.`),
        ex(
          `<div class="border-custom border-custom-map bg-[#f4e3c1] w-39 h-17 grid place-items-center">map</div>
<div class="border-custom border-custom-planks w-40 h-32 grid place-items-center">planks</div>
<div class="border-custom border-custom-carrot bg-[#fdf0d5] w-28 h-29.5 grid place-items-center">carrot</div>`,
          { stage: 'gap-24 p-16 [&>:first-child]:mr-10' },
        ),
      ],
    },
    {
      id: 'all',
      title: 'All the frames',
      items: [
        p(`Pick a frame to see it on a panel and copy its markup. To draw your own, see the <a href="/docs/frame-maker">frame maker</a>.`),
        frameExplorer(frames),
      ],
    },
    {
      id: 'pixel',
      title: 'Pixel-art frames',
      items: [
        p(`Every frame but golden and planks is drawn pixel by pixel. Their edges repeat or stretch without a seam, and the background of the element stops under the frame: the frame sticks out of the element, so leave a margin around it.`),
        p(`One pixel of these frames covers 2 screen pixels. <code>--pix-frame-scale</code> changes that for the element and everything inside it. Keep a whole number, or the pixels stop being square.`),
        ex(
          `<div class="border-custom border-custom-parchment bg-[#f1dfb5] w-28 h-20 grid place-items-center [--pix-frame-scale:1]">1</div>
<div class="border-custom border-custom-parchment bg-[#f1dfb5] w-36 h-28 grid place-items-center">2</div>
<div class="border-custom border-custom-parchment bg-[#f1dfb5] w-48 h-36 grid place-items-center [--pix-frame-scale:3]">3</div>`,
          { stage: 'gap-28 p-16' },
        ),
        note(`The edges of most of these frames are a pattern that repeats a whole number of times. When the side of the element is not a multiple of the pattern, the pattern is stretched a little to fit.`),
      ],
    },
    {
      id: 'tuning',
      title: 'Tuning a frame',
      items: [
        p(`The frame lives on the <code>::before</code> of the element. The <code>border-image-*</code> utilities, used with the <code>before:</code> variant, adjust how the image is laid out. They take arbitrary values only. The golden and planks frames are tuned this way. The pixel-art frames compute their width and outset from <code>--pix-frame-scale</code>: change that variable instead.`),
        ex(
          `<div class="border-custom border-custom-golden w-36 h-28 grid place-items-center before:border-image-width-[20px]">20px</div>
<div class="border-custom border-custom-golden w-36 h-28 grid place-items-center before:border-image-width-[35px]">35px</div>
<div class="border-custom border-custom-golden w-36 h-28 grid place-items-center">default</div>`,
          { stage: 'gap-20 p-16' },
        ),
        ex(
          `<div class="border-custom border-custom-planks w-36 h-28 grid place-items-center before:border-image-width-[30px] before:border-image-outset-[6px]">thin</div>
<div class="border-custom border-custom-planks w-36 h-28 grid place-items-center before:border-image-width-[45px]">medium</div>
<div class="border-custom border-custom-planks w-36 h-28 grid place-items-center">default</div>`,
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
          `<section class="border-custom border-custom-wood bg-[#f4e3c1] w-80 p-8 text-center">
  <h3 class="font-cube-bold text-2xl mb-2">Quest complete</h3>
  <p class="font-cube mb-4">You found the lost pickaxe.</p>
  <button class="btn btn-sm btn-[#3c8527] corner-full">Claim</button>
</section>`,
          { stage: 'p-16' },
        ),
        note(`The frame is a layer drawn over the element, but it lets the pointer through: buttons, links and fields under it stay clickable.`),
      ],
    },
  ],
};
