import { p, ex, note, table } from '../helpers';

export default {
  slug: 'table',
  title: 'Table',
  lead: `<p>A data table: a solid header band, a line between the rows,
    and the usual helpers (stripes, hover, an active row).</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>table</code> goes on the <code>&lt;table&gt;</code>. The frame is a corner style, the background a <code>bg-*</code> class.`),
        ex(
          `<table class="table table-[#421220] corner-full corner-[#421220] bg-white max-w-lg">
  <thead>
    <tr><th>Item</th><th>Kind</th><th class="text-right">Price</th></tr>
  </thead>
  <tbody>
    <tr><td>Iron sword</td><td>Weapon</td><td class="text-right">12</td></tr>
    <tr><td>Oak shield</td><td>Armor</td><td class="text-right">8</td></tr>
    <tr><td>Red potion</td><td>Drink</td><td class="text-right">3</td></tr>
  </tbody>
  <tfoot>
    <tr><td>Total</td><td></td><td class="text-right">23</td></tr>
  </tfoot>
</table>`,
        ),
      ],
    },
    {
      id: 'rows',
      title: 'Stripes, hover and active row',
      items: [
        p(`<code>table-zebra</code> tints one row out of two, <code>table-hover</code> the row under the pointer. A row with <code>table-active</code>, or <code>aria-selected="true"</code>, is marked.`),
        ex(
          `<table class="table table-zebra table-hover table-[#3c8527] corner-void corner-[#421220] bg-[#fbeace] max-w-lg">
  <thead>
    <tr><th>#</th><th>Player</th><th class="text-right">Score</th></tr>
  </thead>
  <tbody>
    <tr><th>1</th><td>Ada</td><td class="text-right">12 400</td></tr>
    <tr class="table-active"><th>2</th><td>You</td><td class="text-right">9 950</td></tr>
    <tr><th>3</th><td>Lin</td><td class="text-right">9 100</td></tr>
    <tr><th>4</th><td>Sam</td><td class="text-right">7 020</td></tr>
  </tbody>
</table>`,
        ),
      ],
    },
    {
      id: 'sizes',
      title: 'Sizes and small screens',
      items: [
        p(`<code>table-xs</code> to <code>table-lg</code> set the padding of the cells and the size of the text. On a narrow screen, wrap the table in a block that scrolls and put the corner style on that block, with a padding of the thickness of the line (<code>p-(--pix-border-size)</code>) so the table slides inside the frame and not over it.`),
        ex(
          `<div class="overflow-x-auto corner-full corner-[#421220] bg-white w-72 p-(--pix-border-size)">
  <table class="table table-xs table-[#E15F40] whitespace-nowrap">
    <thead>
      <tr><th>Server</th><th>Mode</th><th>Players</th><th>Ping</th><th>Version</th></tr>
    </thead>
    <tbody>
      <tr><td>Blockhaven</td><td>Survival</td><td>42 / 60</td><td>31 ms</td><td>1.21</td></tr>
      <tr><td>Emberfall</td><td>Adventure</td><td>8 / 20</td><td>58 ms</td><td>1.20</td></tr>
    </tbody>
  </table>
</div>`,
        ),
        note(`<code>table</code> is also a utility of Tailwind (<code>display: table</code>): the two are merged, and <code>table-auto</code> / <code>table-fixed</code> keep working next to <code>table-{color}</code>.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['table', 'the table'],
            ['table-{color}', 'the header band; the lines and the tints are fainter shades of it'],
            ['table-zebra', 'one row out of two is tinted'],
            ['table-hover', 'the row under the pointer is tinted'],
            ['table-active', 'on a row: marked, like <code>aria-selected="true"</code>'],
            ['table-xs / table-sm / table-md / table-lg', 'padding and text size'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-table-value', 'gray-600', 'the header band, set by <code>table-{color}</code>'],
            ['--pix-table-fg', 'black or white', 'text of the header'],
            ['--pix-table-line', 'the color, 35%', 'line between two rows'],
            ['--pix-table-stripe', 'the color, 10%', 'tint of <code>table-zebra</code>'],
            ['--pix-table-hover', 'the color, 22%', 'tint under the pointer and of the active row'],
            ['--pix-table-padding-x / -y', '1rem / 0.75rem', 'padding of the cells'],
            ['--pix-table-padding-y', '0.75rem', 'padding above and under a cell, set by the size classes'],
            ['--pix-table-font-size', 'text-sm', 'size of the text, set by the size classes'],
          ],
        ),
      ],
    },
  ],
};
