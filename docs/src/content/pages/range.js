import { p, ex, note, table } from '../helpers';

export default {
  slug: 'range',
  title: 'Range',
  lead: `<p>The native slider, drawn as a bar that fills up to a block. The
    value, the steps and the keyboard are the browser's.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>range</code> goes on an <code>input type="range"</code>. It takes the whole width: set one with <code>w-*</code>.`),
        ex(
          `<input type="range" class="range corner-full w-72" min="0" max="100" value="40" aria-label="Volume" />`,
        ),
      ],
    },
    {
      id: 'looks',
      title: 'Colors and sizes',
      items: [
        p(`<code>range-{color}</code> is the filled side; the track is a dark shade of it. <code>range-xs</code> to <code>range-lg</code> set the height. The frame is <code>corner-full</code> or <code>corner-void</code>, in the corner colors when you set them.`),
        ex(
          `<input type="range" class="range range-[#3c8527] corner-full w-72" value="70" aria-label="Health" />
<input type="range" class="range range-[#E15F40] range-sm corner-void corner-[#421220] w-72" value="30" aria-label="Music" />
<input type="range" class="range range-[#421220] range-lg corner-full corner-white [--pix-range-thumb:#FFC565] w-72" value="50" step="25" aria-label="Quality" />
<input type="range" class="range range-xs w-72" value="60" aria-label="Thin" />
<input type="range" class="range corner-full w-72" value="50" disabled aria-label="Disabled" />`,
          { stage: 'flex-col' },
        ),
      ],
    },
    {
      id: 'value',
      title: 'Showing the value',
      items: [
        p(`The field does not print its value. A line of script copies it where you want.`),
        ex(
          `<label class="flex items-center gap-3 font-cube">
  FOV
  <input id="range-fov" type="range" class="range range-[#421220] corner-full w-56" min="30" max="110" value="70" />
  <output id="range-fov-value" class="w-10">70</output>
</label>`,
          {
            js: `
const fov = document.querySelector('#range-fov');

fov.addEventListener('input', () => {
  document.querySelector('#range-fov-value').textContent = fov.value;
});`,
          },
        ),
        note(`<code>corner-round</code> is not drawn on a range: it needs a pseudo-element, and a form field has none. The filled side follows the left-to-right direction.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['range', 'the slider'],
            ['range-{color}', 'the filled side'],
            ['range-xs / range-sm / range-md / range-lg', 'height'],
            ['corner-full / corner-void', 'frame'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-range-value', 'gray-600', 'the filled side, set by <code>range-{color}</code>'],
            ['--pix-background-color', 'a dark shade', 'the track'],
            ['--pix-range-thumb', 'white', 'the block that slides'],
            ['--pix-range-thumb-width', '5 pixels', 'its width'],
            ['--pix-range-height', '1.5rem', 'height'],
            ['--pix-range-thumb-light', 'the thumb, 60% white', 'light edge of the thumb'],
            ['--pix-range-thumb-dark', 'the thumb, 30% black', 'dark edge of the thumb'],
          ],
        ),
      ],
    },
  ],
};
