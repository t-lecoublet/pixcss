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
        p(`The frames come in three kinds. <strong>Simple</strong>: lines and plain bars, 1 to 4 KB. <strong>Soft</strong>: flat shapes in a few colors, 1 to 7 KB. <strong>Detailed</strong>: illustrated frames, 5 to 28 KB.`),
        p(`Pick a frame to see it on a panel, choose the background of the panel and copy the markup. To draw your own, see the <a href="/docs/frame-maker">frame maker</a>.`),
        frameExplorer(frames),
      ],
    },
    {
      id: 'pixel',
      title: 'Pixel-art frames',
      items: [
        p(`Every frame but golden, diamonds and planks is drawn pixel by pixel. Their edges repeat or stretch without a seam. On the detailed ones the background of the element stops under the frame: the frame sticks out of the element, so leave a margin around it.`),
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
      id: 'ornaments',
      title: 'Line ornaments',
      items: [
        p(`Fourteen of the simple frames are a thin line with a small motif in each corner, in the spirit of golden and diamonds: cross, loop, rhomb, ring, sparkle, lattice, knot, fret, notch, arc, steps, greek, beads and zigzag. They weigh about 1 KB each and nothing is painted between the lines, so they sit on any background.`),
        ex(
          `<div class="border-custom border-custom-knot bg-[#f4e3c1] font-cube w-44 h-28 grid place-items-center">knot</div>
<div class="border-custom border-custom-sparkle bg-[#2a1f4a] text-white font-cube w-44 h-28 grid place-items-center">sparkle</div>
<div class="border-custom border-custom-lattice bg-[#f4e3c1] font-cube w-44 h-28 grid place-items-center">lattice</div>`,
          { stage: 'gap-14 p-12' },
        ),
        ex(
          `<div class="border-custom border-custom-greek bg-[#f4e3c1] font-cube w-44 h-28 grid place-items-center">greek</div>
<div class="border-custom border-custom-steps bg-[#1f2937] text-white font-cube w-44 h-28 grid place-items-center">steps</div>
<div class="border-custom border-custom-fret bg-[#f4e3c1] font-cube w-44 h-28 grid place-items-center">fret</div>`,
          { stage: 'gap-14 p-12' },
        ),
        note(`On cross, loop, rhomb, ring, sparkle, lattice, knot and beads the line follows the edge of the element and the motif sticks out of it by a few pixels: leave a margin around them. Notch, arc and steps are drawn two pixels inside the element, like the inner rule of a playing card. The color of a frame is part of its image.`),
      ],
    },
    {
      id: 'small',
      title: 'Small frames',
      items: [
        p(`Twelve of the soft frames are a few pixels thick, use a handful of colors and weigh 1 to 3 KB: brick, stitch, checker, film, stamp, hearts, dialog, terminal, selection, circuit, slime and cloud. They are drawn on the edge of the element, over its background.`),
        ex(
          `<div class="border-custom border-custom-dialog bg-[#24348f] text-white font-cube w-64 px-5 py-4">The innkeeper nods. A room for the night is 12 coins.</div>
<div class="border-custom border-custom-terminal bg-[#06170c] text-[#3dff7e] font-cube-mono text-sm w-56 px-5 py-4">&gt; save game<br>Saved in slot 2.</div>
<div class="border-custom border-custom-selection font-cube w-40 h-24 grid place-items-center">selection</div>`,
          { stage: 'gap-10 p-10' },
        ),
        ex(
          `<div class="border-custom border-custom-slime bg-[#1f2937] text-white font-cube w-44 h-28 grid place-items-center pt-4">slime</div>
<div class="border-custom border-custom-hearts bg-[#ffe9ec] font-cube w-44 h-28 grid place-items-center">hearts</div>
<div class="border-custom border-custom-cloud bg-white font-cube w-44 h-28 grid place-items-center">cloud</div>
<div class="border-custom border-custom-stamp bg-[#fbf5e6] font-cube w-36 h-28 grid place-items-center">stamp</div>`,
          { stage: 'gap-12 p-12' },
        ),
        note(`Two of them are drawn in the color of their box: give cloud a white background and stamp a cream one (<code>#fbf5e6</code>). Their bumps and teeth are the only parts that stick out of the element. The background of the element shows through the holes of film, between the two lines of terminal and between the hearts.`),
      ],
    },
    {
      id: 'tuning',
      title: 'Tuning a frame',
      items: [
        p(`The frame lives on the <code>::before</code> of the element. The <code>border-image-*</code> utilities, used with the <code>before:</code> variant, adjust how the image is laid out. They take arbitrary values only. The golden, diamonds and planks frames are tuned this way. The pixel-art frames compute their width and outset from <code>--pix-frame-scale</code>: change that variable instead.`),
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
