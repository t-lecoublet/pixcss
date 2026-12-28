import { p, ex, note, table } from '../helpers';

export default {
  slug: 'window',
  title: 'Window',
  lead: `<p>A window with a title bar and its three little buttons, for a
    panel, a dialog or a mock-up. For a block of code, see the
    <a href="/docs/code">code window</a>.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>window</code> holds a <code>window-bar</code> and a <code>window-body</code>. In the bar, <code>window-title</code> takes the room and the buttons follow: <code>window-min</code>, <code>window-max</code>, <code>window-close</code>. They are drawn in CSS and all optional.`),
        ex(
          `<div class="window window-[#421220] corner-full w-full max-w-sm">
  <div class="window-bar">
    <span class="window-title">Inventory</span>
    <button type="button" class="window-min" aria-label="Minimize"></button>
    <button type="button" class="window-max" aria-label="Maximize"></button>
    <button type="button" class="window-close" aria-label="Close"></button>
  </div>
  <div class="window-body">
    <p>3 iron ingots, 12 sticks, 1 map.</p>
  </div>
</div>`,
        ),
      ],
    },
    {
      id: 'colors',
      title: 'Colors and corners',
      items: [
        p(`One color, <code>window-{color}</code>, gives the bar and the dark frame; the text of the bar turns black or white. The fill of the body is <code>--pix-background-color</code>. The three corner styles work.`),
        ex(
          `<div class="window window-[#E15F40] corner-void [--pix-background-color:#fbeace] w-64">
  <div class="window-bar">
    <span class="window-title">Quest</span>
    <button type="button" class="window-close" aria-label="Close"></button>
  </div>
  <div class="window-body text-sm">Bring 5 apples to the baker.</div>
</div>
<div class="window window-[#FFC565] corner-round corner-round-2 w-64">
  <div class="window-bar">
    <span class="window-title">Notes</span>
    <button type="button" class="window-max" aria-label="Maximize"></button>
    <button type="button" class="window-close" aria-label="Close"></button>
  </div>
  <div class="window-body text-sm">A yellow bar: its text is black.</div>
</div>`,
          { stage: 'items-start' },
        ),
      ],
    },
    {
      id: 'modal',
      title: 'As a modal',
      items: [
        p(`A window is a good content for the box of a <a href="/docs/modal">modal</a> (<code>p-0</code> on the box, the window inside). The buttons do nothing by themselves: here the close button is in a <code>form method="dialog"</code>, which closes the dialog without script.`),
        ex(
          `<button id="window-open" class="btn btn-[#421220] corner-full">Open the window</button>

<dialog id="window-dialog" class="modal">
  <div class="modal-box max-w-sm p-0 text-[#1f1f1f]">
    <div class="window window-[#421220] corner-full">
      <form method="dialog" class="window-bar">
        <span class="window-title">Settings</span>
        <button class="window-close" aria-label="Close"></button>
      </form>
      <div class="window-body">
        <label class="flex items-center gap-3"><input type="checkbox" class="toggle-classic corner-full" checked /> Smooth lighting</label>
      </div>
    </div>
  </div>
  <form method="dialog" class="modal-backdrop"><button>Close</button></form>
</dialog>`,
          {
            js: `
document.querySelector('#window-open').addEventListener('click', () => {
  document.querySelector('#window-dialog').showModal();
});`,
          },
        ),
        note(`Give each button of the bar an <code>aria-label</code>: they have no text.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['window', 'the window'],
            ['window-bar', 'the title bar'],
            ['window-title', 'the title, cut with an ellipsis when it is too long'],
            ['window-body', 'the content'],
            ['window-min / window-max / window-close', 'the buttons of the bar'],
            ['window-{color}', 'color of the bar and of the frame'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-window-value', 'gray-600', 'the bar, set by <code>window-{color}</code>'],
            ['--pix-window-fg', 'black or white', 'text of the bar, plate of the buttons'],
            ['--pix-window-frame', 'a dark shade', 'the frame (the corner colors)'],
            ['--pix-background-color', 'white', 'fill of the body'],
          ],
        ),
      ],
    },
  ],
};
