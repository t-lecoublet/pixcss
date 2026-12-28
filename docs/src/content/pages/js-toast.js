import { p, ex, note } from '../helpers';

export default {
  slug: 'js-toast',
  title: 'Toast',
  lead: `<p>Short messages that stack in a corner of the screen and leave by
    themselves. Each one is a <code>notif</code> created by the script. The
    <a href="/docs/toast">Toast</a> component places and animates the stack with
    classes: this recipe shows the script side.</p>`,
  sections: [
    {
      id: 'demo',
      title: 'Toasts',
      items: [
        p(`One fixed container receives the messages. The <code>toast()</code> function creates a notif, shows it, then fades it out and removes it.`),
        ex(
          `<button id="toast-saved" class="btn btn-[#3c8527] corner-full">Save</button>
<button id="toast-error" class="btn btn-red-600 corner-full">Fail</button>
<button id="toast-info" class="btn btn-sky-600 corner-full">Info</button>

<div id="toasts" class="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2" aria-live="polite"></div>`,
          {
            js: `
const toasts = document.querySelector('#toasts');

function toast(message, color) {
  const item = document.createElement('div');
  item.className = 'notif notif-shadow font-cube normal-case text-lg px-4 py-1 transition-opacity duration-300 ' + color;
  item.textContent = message;
  toasts.append(item);

  // fade out after 2.5 s, then remove the element
  setTimeout(() => {
    item.classList.add('opacity-0');
    setTimeout(() => item.remove(), 300);
  }, 2500);
}

document.querySelector('#toast-saved').addEventListener('click', () => toast('Game saved', 'notif-[#3c8527]'));
document.querySelector('#toast-error').addEventListener('click', () => toast('Connection lost', 'notif-red-600'));
document.querySelector('#toast-info').addEventListener('click', () => toast('3 players online', 'notif-sky-600'));`,
          },
        ),
        note(`The color classes are written in full in the script (<code>notif-red-600</code>), never built from pieces: Tailwind must be able to read a class name to generate it. <code>aria-live="polite"</code> lets screen readers announce the messages.`),
      ],
    },
    {
      id: 'place',
      title: 'Position',
      items: [
        p(`Move the stack by changing the classes of the container. Nothing changes in the script.`),
        ex(
          `<button id="toast-top" class="btn btn-[#421220] corner-full">Top center</button>

<div id="toasts-top" class="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2" aria-live="polite"></div>`,
          {
            js: `
const stack = document.querySelector('#toasts-top');

document.querySelector('#toast-top').addEventListener('click', () => {
  const item = document.createElement('div');
  item.className = 'notif notif-[#FFC565] notif-shadow font-cube normal-case text-lg px-4 py-1';
  item.textContent = 'Achievement unlocked';
  stack.append(item);
  setTimeout(() => item.remove(), 2500);
});`,
          },
        ),
      ],
    },
  ],
};
