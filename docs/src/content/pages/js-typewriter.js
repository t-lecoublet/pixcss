import { p, ex, note } from '../helpers';

export default {
  slug: 'js-typewriter',
  title: 'Typewriter',
  lead: `<p>Text that appears one letter at a time, like the dialog of a role-playing
    game.</p>`,
  sections: [
    {
      id: 'demo',
      title: 'Typewriter',
      items: [
        p(`The full sentence is kept in a <code>data-text</code> attribute. A timer copies one more letter into the element at each tick.`),
        ex(
          `<div class="flex items-start gap-4 w-full max-w-xl bg-[#1d1b2e] text-white p-4 corner-void corner-white">
  <div class="size-16 shrink-0 grid place-items-center bg-[#E15F40] corner-full corner-white font-cube-bold text-3xl">?</div>
  <div class="flex-1">
    <p class="font-cube-bold text-[#FFC565]">Ferryman</p>
    <p id="line" class="font-cube text-lg min-h-14" data-text="The bridge is out. I can take you across, for a price."></p>
    <div class="flex justify-end mt-2">
      <button id="replay" class="btn btn-xs btn-[#FFC565] corner-full corner-white">Replay</button>
    </div>
  </div>
</div>`,
          {
            js: `
const line = document.querySelector('#line');
let timer;

function type() {
  const text = line.dataset.text;
  let shown = 0;

  clearInterval(timer);
  timer = setInterval(() => {
    shown += 1;
    line.textContent = text.slice(0, shown);
    if (shown >= text.length) clearInterval(timer);
  }, 35);
}

document.querySelector('#replay').addEventListener('click', type);
type();`,
          },
        ),
        note(`Screen readers would read the sentence letter by letter. Add <code>aria-label</code> with the full text on the element, or respect <code>prefers-reduced-motion</code> and print the text at once.`),
      ],
    },
    {
      id: 'sequence',
      title: 'Several lines in a row',
      items: [
        p(`Keep the lines in an array and move to the next one on a click. A click while a line is still printing finishes it first.`),
        ex(
          `<button id="talk" class="w-full max-w-xl text-left bg-white p-4 corner-void corner-[#421220] cursor-pointer">
  <span id="speech" class="font-cube text-lg block min-h-14"></span>
  <span class="font-cube text-[#E15F40] animate-pulse block text-right">click &gt;</span>
</button>`,
          {
            js: `
const lines = [
  'Welcome, traveller.',
  'The village is to the north, past the old mill.',
  'Take a torch. The nights are long here.',
];
const speech = document.querySelector('#speech');
let current = -1;
let shown = 0;
let timer;

function next() {
  // still printing: finish the line at once
  if (current >= 0 && shown < lines[current].length) {
    clearInterval(timer);
    shown = lines[current].length;
    speech.textContent = lines[current];
    return;
  }

  current = (current + 1) % lines.length;
  shown = 0;
  timer = setInterval(() => {
    shown += 1;
    speech.textContent = lines[current].slice(0, shown);
    if (shown >= lines[current].length) clearInterval(timer);
  }, 35);
}

document.querySelector('#talk').addEventListener('click', next);
next();`,
          },
        ),
      ],
    },
  ],
};
