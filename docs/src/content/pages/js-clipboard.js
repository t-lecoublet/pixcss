import { p, ex, note } from '../helpers';

const clipboard = `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M10 2h6v2h4v18H4V4h4V2h2zm6 4v2H8V6H6v14h12V6h-2zm-2 0V4h-4v2h4z"/></svg>`;

export default {
  slug: 'js-clipboard',
  title: 'Copy button',
  lead: `<p>The "npm i pixcss" field of the home page: a click copies the text and a
    tooltip confirms it for a second.</p>`,
  sections: [
    {
      id: 'demo',
      title: 'Copy with a tooltip',
      items: [
        p(`The tooltip is in the page from the start, held closed by the <code>hide</code> class. The script swaps it for <code>open</code>, then back.`),
        ex(
          `<div id="copy" class="tooltip tooltip-white tooltip-cube-font hide" tooltip-content="Copied to clipboard !">
  <div class="input input-sm corner-full corner-[#FBEACE] bg-[#421220] text-[#FBEACE] w-52">
    <input type="text" value="npm i pixcss" readonly class="font-mono" />
    <button class="pr-3 cursor-pointer" aria-label="Copy">${clipboard}</button>
  </div>
</div>`,
          {
            stage: 'pt-16 bg-[#34101f]',
            js: `
const copy = document.querySelector('#copy');

copy.querySelector('button').addEventListener('click', async () => {
  await navigator.clipboard.writeText(copy.querySelector('input').value);

  // show the tooltip for one second
  copy.classList.replace('hide', 'open');
  setTimeout(() => copy.classList.replace('open', 'hide'), 1000);
});`,
          },
        ),
        note(`<code>navigator.clipboard</code> only exists on secure pages: <code>https</code>, or <code>localhost</code> during development.`),
      ],
    },
    {
      id: 'button',
      title: 'A button that answers',
      items: [
        p(`Without a tooltip: the label of the button changes for a moment. The text to copy is in a <code>data-copy</code> attribute, so one script serves every button of the page.`),
        ex(
          `<button class="btn btn-sm btn-[#421220] corner-full w-28" data-copy="npm install pixcss">Copy</button>
<button class="btn btn-sm btn-[#E15F40] corner-full w-28" data-copy="@import &quot;pixcss&quot;;">Copy</button>`,
          {
            js: `
document.querySelectorAll('[data-copy]').forEach((button) => {
  const label = button.textContent;

  button.addEventListener('click', async () => {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = 'Copied !';
    setTimeout(() => (button.textContent = label), 1000);
  });
});`,
          },
        ),
      ],
    },
  ],
};
