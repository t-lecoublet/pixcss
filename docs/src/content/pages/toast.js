import { p, ex, note, table } from '../helpers';

export default {
  slug: 'toast',
  title: 'Toast',
  lead: `<p>A stack of messages pinned to a side of the window, over the
    page. The toast is only the place: what it holds is an
    <a href="/docs/alert">alert</a>, a card, anything.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>toast</code> is fixed at the bottom right of the window and stacks its children. Each one comes in from the edge, in steps.`),
        p(`With Tailwind's <code>absolute</code> next to it, the toast is pinned to its nearest positioned ancestor (<code>relative</code>) and not to the window: a message inside a game screen, or the frames of this page.`),
        ex(
          `<div class="relative h-56 w-full max-w-lg overflow-hidden bg-[#fbeace] corner-full corner-[#421220]">
  <div class="toast absolute" role="status" aria-live="polite">
    <div class="alert alert-[#3c8527] corner-full text-sm">World saved.</div>
    <div class="alert alert-[#421220] alert-fill corner-full text-sm">Ada joined the game.</div>
  </div>
</div>`,
        ),
      ],
    },
    {
      id: 'place',
      title: 'Placement',
      items: [
        p(`<code>toast-top</code> or <code>toast-bottom</code>, with <code>toast-start</code>, <code>toast-center</code> or <code>toast-end</code>.`),
        ex(
          `<div class="relative h-56 w-full max-w-lg overflow-hidden bg-[#fbeace] corner-full corner-[#421220]">
  <div class="toast absolute toast-top toast-start"><div class="notif notif-[#421220]">start</div></div>
  <div class="toast absolute toast-top toast-center"><div class="notif notif-[#421220]">center</div></div>
  <div class="toast absolute toast-top toast-end"><div class="notif notif-[#421220]">end</div></div>
  <div class="toast absolute toast-start"><div class="notif notif-[#E15F40]">start</div></div>
  <div class="toast absolute toast-center"><div class="notif notif-[#E15F40]">center</div></div>
  <div class="toast absolute toast-end"><div class="notif notif-[#E15F40]">end</div></div>
</div>`,
        ),
      ],
    },
    {
      id: 'live',
      title: 'Adding and removing messages',
      items: [
        p(`The CSS places and animates; adding a message and taking it away after a while is the job of a few lines of script. The toast below is a real one, pinned to this window.`),
        ex(
          `<button id="toast-add" class="btn btn-[#421220] corner-full">Save the world</button>

<div id="toast-stack" class="toast toast-top toast-end" role="status" aria-live="polite"></div>`,
          {
            js: `
const stack = document.querySelector('#toast-stack');

document.querySelector('#toast-add').addEventListener('click', () => {
  const message = document.createElement('div');
  message.className = 'alert alert-[#3c8527] corner-full text-sm';
  message.textContent = 'World saved at ' + new Date().toLocaleTimeString();
  stack.append(message);
  setTimeout(() => message.remove(), 3000);
});`,
          },
        ),
        note(`Put <code>role="status"</code> and <code>aria-live="polite"</code> on the toast, and keep it in the page from the start: screen readers then announce each message added to it. The toast lets the clicks through between its messages. For more (a close button, a pause on hover), see the <a href="/docs/js-toast">Toast recipe</a>.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['toast', 'the stack, at the bottom right of the window'],
            ['toast-top / toast-bottom', 'edge of the window'],
            ['toast-start / toast-center / toast-end', 'side of the window'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-toast-margin', '1rem', 'distance from the edges of the window'],
            ['--pix-toast-z-index', '60', 'stacking order'],
            ['--pix-toast-from', '1rem (-1rem at the top)', 'how far a message comes from'],
            ['--animate-pix-toast', '0.2s, 4 steps', 'theme variable: the entrance of a message'],
          ],
        ),
      ],
    },
  ],
};
