import { p, ex, note, table } from '../helpers';

export default {
  slug: 'card',
  title: 'Card',
  lead: `<p>A framed block for content. Plain, with an image on top, or as an
    "expo" card whose text slides up over a background image.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>card</code> is a white block with a gray pixel border. Lay out the inside as you like. <code>card-{color}</code> colors the border; the background is any <code>bg-*</code> class.`),
        ex(`<article class="card w-72 p-4">
  <h3 class="font-cube-bold text-xl mb-2">Iron pickaxe</h3>
  <p>Mines stone and ores faster than a stone pickaxe.</p>
</article>
<article class="card card-[#421220] w-72 p-4 bg-[#fff8ea]">
  <h3 class="font-cube-bold text-xl mb-2">Custom colors</h3>
  <p>card-[#421220] for the border, bg-[#fff8ea] for the background.</p>
</article>
<article class="card card-primary hover:card-accent w-72 p-4">
  <h3 class="font-cube-bold text-xl mb-2">Theme color</h3>
  <p>card-primary, and hover:card-accent: the color class takes variants.</p>
</article>`),
      ],
    },
    {
      id: 'image',
      title: 'Image card',
      items: [
        p(`<code>card-image</code> stacks a picture and a <code>card-content</code> block. A <code>card-tag</code> inside the content is centered and uppercase.`),
        ex(`<article class="card card-image w-64">
  <img src="/imagePlaceholder.svg" alt="" class="w-full h-36 object-cover" />
  <div class="card-content">
    <span class="card-tag">Biome</span>
    <p>Image on top, content below.</p>
  </div>
</article>
<article class="card card-image w-64 border-[#421220]">
  <div class="h-36" style="background-image: linear-gradient(160deg, #f4c27a, #e15f40)"></div>
  <div class="card-content">
    <span class="card-tag font-cube">Desert</span>
    <p>Any block can stand in for the image.</p>
    <button class="btn btn-sm btn-[#E15F40] corner-full">Explore</button>
  </div>
</article>`),
      ],
    },
    {
      id: 'expo',
      title: 'Expo card',
      items: [
        p(`<code>card-expo</code> shows a background image with a dark band at the bottom. On hover or keyboard focus the band rises and reveals the paragraph. Give the card a size and a <code>background-image</code>.`),
        ex(`<section class="card card-expo w-72 h-72" style="background-image: linear-gradient(160deg, #9fc5a8 0%, #4f7a5b 45%, #233d32 100%)">
  <span></span>
  <article class="card-content" tabindex="0">
    <span class="card-tag">Forest</span>
    <h3 class="card-title">Hover me</h3>
    <p>This text is revealed on hover or keyboard focus.</p>
  </article>
</section>
<section class="card card-expo w-72 h-72" style="background-image: url('/imagePlaceholder.svg')">
  <span class="notif notif-red-500 font-cube">New</span>
  <article class="card-content" tabindex="0">
    <span class="card-tag font-cube">Card tag</span>
    <h3 class="card-title">Card title</h3>
    <p>The first child sits at the top: a notif, here.</p>
  </article>
</section>`),
        note(`With <code>corner-void</code> on the card, give the image as <code>--pix-corner-fill</code> instead: <code>style="--pix-corner-fill: url('/photo.png')"</code>. The lines of <code>corner-void</code> are background layers, and a <code>background-image</code> takes their place. See the <a href="/docs/corners#limits">limits of corners</a>.`),
        note(`The band is pushed to the bottom because the card spreads its children apart. With a single child, add an empty element before the <code>card-content</code>, as in the first card above. <code>tabindex="0"</code> on the content makes the reveal reachable from the keyboard.`),
      ],
    },
    {
      id: 'sizes',
      title: 'Sizes and grids',
      items: [
        p(`A card has no size of its own. Width, height and aspect ratio are utilities, and cards fit in a grid like any block.`),
        ex(
          `<div class="grid grid-cols-3 gap-4 w-full max-w-2xl">
  <section class="card card-expo aspect-square" style="background-image: linear-gradient(#7dd3fc, #0369a1)">
    <span></span>
    <article class="card-content" tabindex="0"><span class="card-tag">Sky</span><h3 class="card-title">One</h3><p>First</p></article>
  </section>
  <section class="card card-expo aspect-square" style="background-image: linear-gradient(#fcd34d, #b45309)">
    <span></span>
    <article class="card-content" tabindex="0"><span class="card-tag">Sand</span><h3 class="card-title">Two</h3><p>Second</p></article>
  </section>
  <section class="card card-expo aspect-square" style="background-image: linear-gradient(#f0abfc, #86198f)">
    <span></span>
    <article class="card-content" tabindex="0"><span class="card-tag">End</span><h3 class="card-title">Three</h3><p>Third</p></article>
  </section>
</div>`,
        ),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['card', 'base class: white block, gray border'],
            ['card-{color}', 'color of the border'],
            ['card-image', 'image on top, content below'],
            ['card-expo', 'background image, content revealed on hover or focus'],
            ['card-content', 'child: the text block'],
            ['card-title', 'child of <code>card-content</code> in an expo card: the heading'],
            ['card-tag', 'child of <code>card-content</code>: a small uppercase label'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-border-size', '3px', 'thickness of the border'],
            ['--pix-card-value', 'gray', 'color of the border'],
            ['--pix-background-color', 'white', 'background'],
          ],
        ),
      ],
    },
  ],
};
