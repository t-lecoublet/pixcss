import { p, ex, note, list } from '../helpers';

export default {
  slug: 'js-dialog',
  title: 'Dialog',
  lead: `<p>A modal window with the native <code>&lt;dialog&gt;</code> element. The
    browser handles the backdrop, the focus and the Escape key; the script is
    one line to open it. The <a href="/docs/modal">Modal</a> component does the
    layout of this recipe with classes (<code>modal</code>, <code>modal-box</code>),
    and can also open without any script.</p>`,
  sections: [
    {
      id: 'demo',
      title: 'Modal dialog',
      items: [
        p(`Style the <code>dialog</code> like any panel. <code>m-auto</code> centers it, <code>backdrop:</code> styles the layer behind. The buttons inside a <code>form method="dialog"</code> close it without script.`),
        ex(
          `<button id="open-quit" class="btn btn-[#E15F40] corner-full">Quit the game</button>

<dialog id="quit" class="m-auto w-80 bg-[#fbeace] text-[#421220] p-6 corner-void corner-[#421220] backdrop:bg-[#34101f]/70">
  <h3 class="font-cube-bold text-2xl mb-2">Quit ?</h3>
  <p class="mb-6">Your progress since the last save will be lost.</p>
  <form method="dialog" class="flex justify-end gap-3">
    <button class="btn btn-sm btn-outline btn-[#421220]" value="cancel">Cancel</button>
    <button class="btn btn-sm btn-red-600 corner-full" value="quit">Quit</button>
  </form>
</dialog>`,
          {
            js: `
const quit = document.querySelector('#quit');

document.querySelector('#open-quit').addEventListener('click', () => quit.showModal());

// optional: know which button closed it
quit.addEventListener('close', () => console.log('closed with:', quit.returnValue));`,
          },
        ),
      ],
    },
    {
      id: 'backdrop',
      title: 'Close on a click outside',
      items: [
        p(`A click on the backdrop is a click on the <code>dialog</code> element itself, outside of its content. Put the content in an inner block to tell them apart.`),
        ex(
          `<button id="open-item" class="btn btn-[#3c8527] corner-round">Inspect the item</button>

<dialog id="item" class="m-auto bg-transparent backdrop:bg-black/60">
  <div class="w-72 bg-white p-6 corner-void corner-[#3c8527] text-center">
    <h3 class="font-cube-bold text-2xl">Iron sword</h3>
    <p class="font-cube my-3">Attack +7</p>
    <span class="notif notif-[#3c8527] notif-shadow font-cube">rare</span>
  </div>
</dialog>`,
          {
            js: `
const item = document.querySelector('#item');

document.querySelector('#open-item').addEventListener('click', () => item.showModal());

item.addEventListener('click', (event) => {
  if (event.target === item) item.close();
});`,
          },
        ),
      ],
    },
    {
      id: 'notes',
      title: 'Good to know',
      items: [
        list([
          `<code>showModal()</code> blocks the rest of the page and closes on Escape. <code>show()</code> opens the same element without a backdrop and without blocking.`,
          `Tailwind resets the margins of every element, which removes the default centering of a dialog: that is what <code>m-auto</code> restores.`,
          `<code>corner-void</code> draws its lines in a border of their own, so nothing inside the dialog covers them. With <code>corner-full</code>, keep some padding.`,
        ]),
        note(`For a panel that slides from the side instead, the <a href="/docs/sidebar">Sidebar</a> component needs no script at all.`),
      ],
    },
  ],
};
