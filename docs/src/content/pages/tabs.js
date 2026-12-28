import { p, ex, note, table } from '../helpers';

export default {
  slug: 'tabs',
  title: 'Tabs',
  lead: `<p>Tabs standing on a panel. The open tab is one piece with its panel;
    the others are a little lower and darker. No JavaScript.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`Each tab is a radio button with the class <code>tab</code>; its text is its <code>aria-label</code>. The <code>tab-content</code> that follows a tab shows when that tab is checked. The arrow keys go from one tab to the next.`),
        ex(
          `<div class="tabs w-full max-w-md">
  <input type="radio" name="tabs-bag" class="tab" aria-label="Items" checked />
  <div class="tab-content">Sword, shield, 3 potions.</div>
  <input type="radio" name="tabs-bag" class="tab" aria-label="Spells" />
  <div class="tab-content">Fireball, heal.</div>
  <input type="radio" name="tabs-bag" class="tab" aria-label="Map" />
  <div class="tab-content">Not found yet.</div>
</div>`,
        ),
      ],
    },
    {
      id: 'html',
      title: 'An icon or any HTML in a tab',
      items: [
        p(`When a tab needs more than a text, make it a <code>label</code> around the radio button.`),
        ex(
          `<div class="tabs tabs-[#421220] w-full max-w-md">
  <label class="tab"><input type="radio" name="tabs-mail" checked /> Inbox <span class="notif notif-red-500 text-xs">3</span></label>
  <div class="tab-content">Three new messages.</div>
  <label class="tab"><input type="radio" name="tabs-mail" /> Sent</label>
  <div class="tab-content">Nothing sent today.</div>
</div>`,
        ),
      ],
    },
    {
      id: 'links',
      title: 'Links and buttons',
      items: [
        p(`Tabs can also be links, when each tab is a page: <code>tab-active</code> marks the open one. With a script of your own, use buttons and <code>aria-selected="true"</code>.`),
        ex(
          `<nav class="tabs tabs-[#E15F40] w-full max-w-md">
  <a class="tab" href="#links">Overview</a>
  <a class="tab tab-active" href="#links" aria-current="page">Changelog</a>
  <a class="tab" href="#links">Download</a>
</nav>`,
        ),
      ],
    },
    {
      id: 'looks',
      title: 'Sizes and colors',
      items: [
        p(`<code>tabs-xs</code> to <code>tabs-lg</code> set the height. <code>tabs-{color}</code> colors the lines of the tabs and of the panels. The fill of the open tab and of the panels is <code>--pix-background-color</code>; their text turns black or white to stay readable.`),
        ex(
          `<div class="tabs tabs-sm tabs-[#3c8527] [--pix-background-color:#fbeace] w-full max-w-md">
  <input type="radio" name="tabs-small" class="tab" aria-label="Small" checked />
  <div class="tab-content">A cream fill.</div>
  <input type="radio" name="tabs-small" class="tab" aria-label="Other" />
  <div class="tab-content">Same fill.</div>
  <input type="radio" name="tabs-small" class="tab" aria-label="Locked" disabled />
</div>
<div class="tabs tabs-lg tabs-[#FFC565] [--pix-background-color:#421220] w-full max-w-md">
  <input type="radio" name="tabs-large" class="tab" aria-label="Large" checked />
  <div class="tab-content">A dark fill: the text is white.</div>
  <input type="radio" name="tabs-large" class="tab" aria-label="Dark" />
  <div class="tab-content">Still dark.</div>
</div>`,
          { stage: 'flex-col' },
        ),
        note(`A tab draws its own three lines, with the two top corners missing: do not put a corner style on a tab. The text color follows the fill in browsers that can compute it (Chrome 119, Safari 16.4, Firefox 128); in older ones it is black, set <code>--pix-tabs-fg</code> yourself on a dark fill.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['tabs', 'the wrapper'],
            ['tab', 'a tab: a radio button, a label around one, a link or a button'],
            ['tab-content', 'the panel of the tab just before it'],
            ['tab-active', 'the open tab, for a link'],
            ['tabs-xs / tabs-sm / tabs-md / tabs-lg', 'height of the tabs'],
            ['tabs-{color}', 'color of the lines'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-tabs-value', 'gray-600', 'the lines, set by <code>tabs-{color}</code>'],
            ['--pix-background-color', 'white', 'fill of the open tab and of the panels'],
            ['--pix-tabs-fg', 'black or white', 'their text'],
            ['--pix-tabs-idle', 'the fill, darker', 'fill of a closed tab'],
            ['--pix-base-height', '2.5rem', 'height of the open tab'],
            ['--pix-tabs-font-size', 'text-sm', 'size of the text, set by the size classes'],
          ],
        ),
      ],
    },
  ],
};
