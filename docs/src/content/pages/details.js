import { p, ex, note, table } from '../helpers';

export default {
  slug: 'details',
  title: 'Details',
  lead: `<p>The native <code>&lt;details&gt;</code> element with a pixel chevron. It opens
    and closes by itself, without JavaScript and without a class.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`Write a <code>details</code> with a <code>summary</code>. The summary becomes an uppercase title with a chevron on the right that flips when open.`),
        ex(
          `<details class="bg-white py-3 max-w-md">
  <summary>What is in the box?</summary>
  A sword, three apples and a map.
</details>`,
        ),
        ex(
          `<details open class="bg-white py-3 max-w-md">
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
          `<details class="bg-white px-4 py-3 max-w-md corner-full corner-[#421220]">
  <summary>corner-full</summary>
  The border is drawn inside the block.
</details>
<details class="bg-[#fff8ea] px-4 py-3 max-w-md corner-void corner-[#E15F40]">
  <summary class="cube-font">corner-void + cube-font</summary>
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
  <details name="faq" open class="py-3 px-4">
    <summary>Is it free?</summary>
    Yes, for non-commercial projects.
  </details>
  <details name="faq" class="py-3 px-4 border-t-[3px] border-[#421220]">
    <summary>Does it need JavaScript?</summary>
    No. Everything is CSS.
  </details>
  <details name="faq" class="py-3 px-4 border-t-[3px] border-[#421220]">
    <summary>Which Tailwind version?</summary>
    Tailwind CSS v4.
  </details>
</div>`,
        ),
        note(`The style applies to every <code>details</code> element of the page as soon as the library is imported. There is no class to add, and none to remove it.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Element', 'Role'],
          [
            ['details', 'full width block with a little horizontal padding'],
            ['summary', 'uppercase bold title, chevron on the right'],
            ['details[open]', 'the chevron is flipped'],
          ],
        ),
      ],
    },
  ],
};
