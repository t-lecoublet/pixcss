import { p, ex, note, table } from '../helpers';

export default {
  slug: 'menu',
  title: 'Menu',
  lead: `<p>A list of links or actions, like the menu of a game: a pixel arrow
    points at the entry under the pointer, the current one is a solid band.
    Use it alone, in a <a href="/docs/dropdown">dropdown</a> or in a
    <a href="/docs/sidebar">sidebar</a>.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>menu</code> goes on a list. Each <code>li</code> holds one link, button or label. The frame and the background are yours: a corner style and a <code>bg-*</code> class.`),
        ex(
          `<ul class="menu corner-full corner-[#421220] bg-white w-56">
  <li><a href="#basic" aria-current="page">Play</a></li>
  <li><a href="#basic">Options</a></li>
  <li><a href="#basic">Credits</a></li>
  <li><button type="button" disabled>Load (no save)</button></li>
</ul>`,
        ),
        p(`The current entry is the one with <code>aria-current</code> (any value but <code>false</code>), or with the class <code>menu-active</code> when the attribute does not fit.`),
      ],
    },
    {
      id: 'parts',
      title: 'Titles, separators and sub-menus',
      items: [
        p(`An <code>li</code> with <code>menu-title</code> is a small heading, an empty <code>li</code> is a line. A list in an <code>li</code> is a sub-menu; put it in a <code>&lt;details&gt;</code> to make it fold, without any script.`),
        ex(
          `<ul class="menu corner-void corner-[#421220] bg-[#fbeace] w-60">
  <li class="menu-title">World</li>
  <li><a href="#parts">New world</a></li>
  <li>
    <details open>
      <summary>Save files</summary>
      <ul>
        <li><a href="#parts" aria-current="true">Slot 1</a></li>
        <li><a href="#parts">Slot 2</a></li>
      </ul>
    </details>
  </li>
  <li></li>
  <li><a href="#parts">Quit <kbd class="kbd kbd-xs corner-full ml-auto">Q</kbd></a></li>
</ul>`,
        ),
      ],
    },
    {
      id: 'choice',
      title: 'A menu that picks',
      items: [
        p(`Put a radio button in a <code>label</code>: the checked one is the current entry. Hide the button itself with <code>sr-only</code>, it stays reachable with the keyboard.`),
        ex(
          `<ul class="menu menu-[#3c8527] corner-full corner-[#421220] bg-white w-56" role="radiogroup" aria-label="Difficulty">
  <li><label><input type="radio" name="menu-level" class="sr-only" /> Peaceful</label></li>
  <li><label><input type="radio" name="menu-level" class="sr-only" checked /> Normal</label></li>
  <li><label><input type="radio" name="menu-level" class="sr-only" /> Hardcore</label></li>
</ul>`,
        ),
      ],
    },
    {
      id: 'looks',
      title: 'Sizes, colors and direction',
      items: [
        p(`<code>menu-xs</code> to <code>menu-lg</code> set the height of an entry. <code>menu-{color}</code> is the band of the current entry; its text turns black or white. <code>menu-plain</code> removes the arrow and <code>menu-horizontal</code> lays the entries in a row.`),
        ex(
          `<ul class="menu menu-horizontal menu-sm menu-[#E15F40] corner-full corner-[#421220] bg-white">
  <li><a href="#looks" aria-current="page">Home</a></li>
  <li><a href="#looks">Docs</a></li>
  <li><a href="#looks">Blog</a></li>
</ul>
<ul class="menu menu-plain menu-lg menu-[#FFC565] bg-[#421220] text-white w-52">
  <li><a href="#looks" aria-current="page">Large, plain</a></li>
  <li><a href="#looks">On a dark panel</a></li>
</ul>`,
          { stage: 'flex-col' },
        ),
        note(`The tint under the pointer is a little of the text color, so it reads on any background. Safari before 17 cannot mix the text color: there the tint is a little of the menu color instead.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['menu', 'the list'],
            ['menu-xs / menu-sm / menu-md / menu-lg', 'height of an entry'],
            ['menu-{color}', 'band of the current entry'],
            ['menu-horizontal', 'entries in a row'],
            ['menu-plain', 'no arrow'],
            ['menu-title', 'on an <code>li</code>: a heading'],
            ['menu-active', 'on a link or a button: the current entry, like <code>aria-current</code>'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-menu-value', 'gray-600', 'band of the current entry, set by <code>menu-{color}</code>'],
            ['--pix-menu-fg', 'black or white', 'text of the current entry'],
            ['--pix-menu-hover', 'text color, 12%', 'tint under the pointer'],
            ['--pix-menu-line', 'text color, 25%', 'separators and the line of a sub-menu'],
            ['--pix-menu-pixel', '--pix-border-size', 'one pixel of the arrow'],
            ['--pix-menu-padding', '0.375rem', 'space around the entries'],
            ['--pix-base-height', '2.5rem', 'height of an entry'],
            ['--pix-menu-font-size', 'text-base', 'size of the text, set by the size classes'],
          ],
        ),
      ],
    },
  ],
};
