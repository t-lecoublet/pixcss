import { p, ex, note, table } from '../helpers';

export default {
  slug: 'details',
  title: 'Details',
  lead: `<p>The native <code>&lt;details&gt;</code> element with a pixel chevron. It opens
    and closes by itself, without JavaScript.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`Put the <code>details</code> class on a <code>details</code> element with a <code>summary</code>. The summary becomes an uppercase title with a chevron on the right that flips when open. The chevron takes the text color.`),
        ex(
          `<details class="details bg-white py-3 max-w-md">
  <summary>What is in the box?</summary>
  A sword, three apples and a map.
</details>`,
        ),
        ex(
          `<details open class="details bg-white py-3 max-w-md">
  <summary>Open by default</summary>
  Add the <code>open</code> attribute.
</details>`,
        ),
      ],
    },
    {
      id: 'styled',
      title: 'With a border',
      items: [
        p(`It is a block like any other: give it a background, padding and a <code>corner-*</code> border.`),
        ex(
          `<details class="details bg-white px-4 py-3 max-w-md corner-full corner-[#421220]">
  <summary>corner-full</summary>
  The border is drawn inside the block.
</details>
<details class="details bg-[#fff8ea] px-4 py-3 max-w-md corner-void corner-[#E15F40]">
  <summary class="font-cube">corner-void + font-cube</summary>
  The border is drawn outside the block.
</details>`,
          { stage: 'flex-col' },
        ),
      ],
    },
    {
      id: 'accordion',
      title: 'Accordion',
      items: [
        p(`Give several <code>details</code> the same <code>name</code> attribute: the browser then keeps only one of them open.`),
        ex(
          `<div class="w-full max-w-md flex flex-col corner-void corner-[#421220] bg-white">
  <details name="faq" open class="details py-3 px-4">
    <summary>Is it free?</summary>
    Yes, for non-commercial projects.
  </details>
  <details name="faq" class="details py-3 px-4 border-t-[3px] border-[#421220]">
    <summary>Does it need JavaScript?</summary>
    No. Everything is CSS.
  </details>
  <details name="faq" class="details py-3 px-4 border-t-[3px] border-[#421220]">
    <summary>Which Tailwind version?</summary>
    Tailwind CSS v4.
  </details>
</div>`,
        ),
        note(`The class is needed: a <code>details</code> element without it keeps the look of the browser. The summary can be reached with the Tab key and opened with Enter or Space, as the browser provides. It then gets a focus ring in the text color, or in <code>--pix-focus-color</code> if you set it.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class or element', 'Role'],
          [
            ['details', 'class, on the <code>details</code> element: full width block with a little horizontal padding'],
            ['summary', 'element: uppercase bold title, chevron on the right'],
            ['open', 'attribute: the chevron is flipped'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [['--pix-focus-color', 'the text color', 'color of the keyboard focus ring of the summary']],
        ),
      ],
    },
  ],
};
