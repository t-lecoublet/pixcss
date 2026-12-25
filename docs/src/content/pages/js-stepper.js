import { p, ex, note } from '../helpers';

export default {
  slug: 'js-stepper',
  title: 'Stepper',
  lead: `<p>A number field with minus and plus buttons. The library hides the native
    spin buttons of number fields; this puts pixel ones back.</p>`,
  sections: [
    {
      id: 'demo',
      title: 'Number stepper',
      items: [
        p(`The field and its buttons share one <code>input</code> wrapper. Each button carries its step in a <code>data-step</code> attribute, and the script relies on the native <code>stepUp()</code> and <code>stepDown()</code>, which respect <code>min</code>, <code>max</code> and <code>step</code>.`),
        ex(
          `<div class="input corner-full corner-[#421220] w-44" data-stepper>
  <button class="btn btn-square btn-[#E15F40] corner-full" data-step="-1" aria-label="Less">-</button>
  <input type="number" value="1" min="0" max="64" class="text-center" aria-label="Quantity" />
  <button class="btn btn-square btn-[#E15F40] corner-full" data-step="1" aria-label="More">+</button>
</div>
<div class="input input-sm corner-full corner-[#421220] w-40" data-stepper>
  <button class="btn btn-square btn-stone-500 corner-full" data-step="-1" aria-label="Less">-</button>
  <input type="number" value="50" min="0" max="100" step="10" class="text-center" aria-label="Volume" />
  <button class="btn btn-square btn-stone-500 corner-full" data-step="1" aria-label="More">+</button>
</div>`,
          {
            js: `
document.querySelectorAll('[data-stepper]').forEach((stepper) => {
  const input = stepper.querySelector('input');

  stepper.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.step > 0) input.stepUp();
      else input.stepDown();

      // tell the rest of the page, as if the visitor had typed the value
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });
});`,
          },
        ),
      ],
    },
    {
      id: 'bound',
      title: 'Linked to a gauge',
      items: [
        p(`Because the stepper fires a real <code>input</code> event, anything can listen to it. Here the value drives a <a href="/docs/progress">progress bar</a>.`),
        ex(
          `<div id="volume" class="flex items-center gap-4">
  <div class="input input-sm corner-full corner-[#421220] w-40">
    <button class="btn btn-square btn-[#3c8527] corner-full" data-step="-1" aria-label="Less">-</button>
    <input type="number" value="60" min="0" max="100" step="20" class="text-center" aria-label="Volume" />
    <button class="btn btn-square btn-[#3c8527] corner-full" data-step="1" aria-label="More">+</button>
  </div>
  <progress class="progress progress-lime-400 corner-void bg-[#421220] corner-[#421220] w-48" value="60" max="100" aria-label="Volume"></progress>
</div>`,
          {
            js: `
const volume = document.querySelector('#volume');
const field = volume.querySelector('input');
const bar = volume.querySelector('progress');

volume.querySelectorAll('[data-step]').forEach((button) => {
  button.addEventListener('click', () => {
    if (button.dataset.step > 0) field.stepUp();
    else field.stepDown();
    field.dispatchEvent(new Event('input', { bubbles: true }));
  });
});

const update = () => (bar.value = field.value);
field.addEventListener('input', update);
update();`,
          },
        ),
        note(`The buttons take the height of the wrapper by themselves, and <code>btn-square</code> makes them as wide: see <a href="/docs/input#wrapper">Input, with a button</a>.`),
      ],
    },
  ],
};
