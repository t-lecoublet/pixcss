import { p, ex, note, table, code } from '../helpers';

export default {
  slug: 'modal',
  title: 'Modal',
  lead: `<p>A box over the page, on a dithered backdrop. Three ways to open
    it: the native <code>&lt;dialog&gt;</code>, a checkbox, or a link.</p>`,
  sections: [
    {
      id: 'dialog',
      title: 'With dialog',
      items: [
        p(`The recommended one. <code>modal</code> goes on a <code>&lt;dialog&gt;</code>, <code>modal-box</code> on the box inside. Opening takes one line of script, <code>showModal()</code>; the browser then keeps the focus inside and closes on Escape. Closing needs no script: any button in a <code>form method="dialog"</code> does it.`),
        ex(
          `<button id="modal-open-quit" class="btn btn-[#E15F40] corner-full">Quit the game</button>

<dialog id="modal-quit" class="modal">
  <div class="modal-box corner-full corner-[#421220] bg-[#fbeace] text-[#421220]">
    <h3 class="font-cube-bold text-2xl">Quit?</h3>
    <p class="mt-2">Your progress since the last save will be lost.</p>
    <form method="dialog" class="modal-action">
      <button class="btn btn-sm btn-outline btn-[#421220]">Stay</button>
      <button class="btn btn-sm btn-red-600 corner-full">Quit</button>
    </form>
  </div>
  <form method="dialog" class="modal-backdrop"><button>Close</button></form>
</dialog>`,
          {
            js: `
document.querySelector('#modal-open-quit').addEventListener('click', () => {
  document.querySelector('#modal-quit').showModal();
});`,
          },
        ),
        p(`<code>modal-backdrop</code> is optional: it covers the window behind the box, so a click outside closes the modal. Its text is only read by screen readers.`),
      ],
    },
    {
      id: 'checkbox',
      title: 'With a checkbox',
      items: [
        p(`No script at all: a hidden checkbox with <code>modal-toggle</code>, just before the modal, holds the state. Any <code>label</code> for it opens or closes the modal.`),
        ex(
          `<label for="modal-item" class="btn btn-[#3c8527] corner-round">Inspect the item</label>

<input type="checkbox" id="modal-item" class="modal-toggle" aria-label="Item details" />
<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-item-title">
  <div class="modal-box corner-round corner-round-2 corner-[#3c8527] max-w-xs text-center text-[#1f1f1f]">
    <h3 id="modal-item-title" class="font-cube-bold text-2xl">Iron sword</h3>
    <p class="font-cube my-3">Attack +7</p>
    <div class="modal-action justify-center">
      <label for="modal-item" class="btn btn-sm btn-[#3c8527] corner-full">Close</label>
    </div>
  </div>
  <label class="modal-backdrop" for="modal-item">Close</label>
</div>`,
        ),
        note(`This one does not trap the focus and does not close on Escape: the browser only does that for a <code>&lt;dialog&gt;</code>. Keep it for simple content.`),
      ],
    },
    {
      id: 'link',
      title: 'With a link',
      items: [
        p(`A modal with an <code>id</code> is open while the address ends with that id. A link to <code>#</code> closes it.`),
        code(
          `<a href="#rules" class="btn corner-full">Read the rules</a>

<div id="rules" class="modal" role="dialog" aria-modal="true">
  <div class="modal-box corner-full">
    <p>No griefing. No cheating.</p>
    <div class="modal-action"><a href="#" class="btn btn-sm corner-full">Got it</a></div>
  </div>
</div>`,
          'xml',
        ),
      ],
    },
    {
      id: 'place',
      title: 'Box and placement',
      items: [
        p(`The box is yours: a corner style, a width (<code>max-w-*</code>, 32rem by default), a color (<code>bg-*</code>, or <code>--pix-background-color</code> with <code>corner-round</code>). <code>modal-top</code> and <code>modal-bottom</code> put it against an edge of the window. A box taller than the window scrolls with the modal.`),
        p(`<code>modal-inline</code> keeps a modal inside a frame: it covers its nearest positioned ancestor (<code>relative</code>) and not the window, and the page keeps scrolling. It is made for a dialog inside a game screen or a preview, with <code>modal-open</code> or the checkbox; a <code>dialog</code> opened with <code>showModal()</code> always covers the window. The three frames below use it to show the three places.`),
        ex(
          `<div class="relative h-56 w-full overflow-hidden">
  <div class="modal modal-open modal-inline modal-top">
    <div class="modal-box corner-full corner-[#421220] max-w-56 p-4 text-sm text-[#1f1f1f]">modal-top</div>
  </div>
</div>
<div class="relative h-56 w-full overflow-hidden">
  <div class="modal modal-open modal-inline [--pix-modal-backdrop:rgb(66_18_32/0.6)] [--pix-modal-pixel:6px]">
    <div class="modal-box corner-void corner-[#E15F40] bg-[#421220] max-w-56 p-4 text-sm text-white">Centered, with a bigger and redder dither</div>
  </div>
</div>
<div class="relative h-56 w-full overflow-hidden">
  <div class="modal modal-open modal-inline modal-bottom">
    <div class="modal-box corner-round corner-[#3c8527] max-w-56 p-4 text-sm text-[#1f1f1f]">modal-bottom</div>
  </div>
</div>`,
          { stage: 'grid grid-cols-1 sm:grid-cols-3 gap-4' },
        ),
        note(`While a modal is open the page behind does not scroll, except with <code>modal-inline</code>. <code>modal-open</code> forces a modal open: a script can add and remove it, in place of the checkbox.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['modal', 'the layer over the page: a <code>dialog</code>, or any element'],
            ['modal-box', 'the box'],
            ['modal-action', 'a row of buttons at the end of the box'],
            ['modal-backdrop', 'covers the window behind the box: a click on it closes'],
            ['modal-toggle', 'the checkbox, just before the modal'],
            ['modal-open', 'forced open'],
            ['modal-inline', 'covers its nearest positioned ancestor, not the window; no scroll lock'],
            ['modal-top / modal-bottom', 'box against an edge of the window'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-modal-backdrop', 'black, 40%', 'color of the backdrop'],
            ['--pix-modal-dither', 'black, 30%', 'one pixel out of two is darker by this color'],
            ['--pix-modal-pixel', '--pix-border-size', 'size of a pixel of the dither'],
            ['--pix-modal-z-index', '999', 'stacking order (a <code>dialog</code> opened with <code>showModal()</code> is over everything anyway)'],
            ['--pix-background-color', 'white', 'fill of the box'],
          ],
        ),
      ],
    },
  ],
};
