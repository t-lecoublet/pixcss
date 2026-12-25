import { p, ex, note, table } from '../helpers';

export default {
  slug: 'radio',
  title: 'Radio',
  lead: `<p>A native <code>&lt;input type="radio"&gt;</code> drawn as a pixel circle
    with a dot. No JavaScript: the browser keeps one choice per group, and the
    arrow keys move between them.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>radio</code> is the only class needed. Radios that share a <code>name</code> form a group: checking one unchecks the others.`),
        ex(`<input type="radio" name="basic" class="radio" aria-label="One" />
<input type="radio" name="basic" class="radio" checked aria-label="Two" />
<input type="radio" name="basic" class="radio" aria-label="Three" />`),
        note(`A radio draws its own round border: it takes no <code>corner-full</code> or <code>corner-void</code>.`),
      ],
    },
    {
      id: 'colors',
      title: 'Colors',
      items: [
        p(`<code>radio-{color}</code> colors the border and the dot.`),
        ex(`<input type="radio" name="color" checked class="radio radio-red-500" aria-label="Red" />
<input type="radio" name="color-2" checked class="radio radio-amber-400" aria-label="Amber" />
<input type="radio" name="color-3" checked class="radio radio-[#3c8527]" aria-label="Green" />
<input type="radio" name="color-4" checked class="radio radio-blue-600" aria-label="Blue" />
<input type="radio" name="color-5" checked class="radio radio-black" aria-label="Black" />
<input type="radio" name="color-6" checked class="radio radio-primary" aria-label="Primary" />`),
        p(`The border follows the corner colors, so it can differ from the dot. The inside is <code>--pix-background-color</code>.`),
        ex(`<input type="radio" name="border" checked class="radio radio-[#E15F40] corner-[#421220]" aria-label="Dark border" />
<input type="radio" name="border" class="radio radio-[#E15F40] corner-[#421220]" aria-label="Dark border" />
<input type="radio" name="border-2" checked class="radio radio-[#3c8527] corner-top-[#8fd17a] corner-left-[#8fd17a] corner-bottom-[#1f4a14] corner-right-[#1f4a14]" aria-label="Relief" />
<input type="radio" name="border-3" checked class="radio radio-[#421220] [--pix-background-color:#ffc565]" aria-label="Yellow inside" />`),
        p(`On a dark surface, give it a light color and a transparent inside.`),
        ex(
          `<div class="flex gap-4 bg-[#421220] p-4">
  <input type="radio" name="dark" checked class="radio radio-[#ffc565] [--pix-background-color:transparent]" aria-label="One" />
  <input type="radio" name="dark" class="radio radio-[#ffc565] [--pix-background-color:transparent]" aria-label="Two" />
  <input type="radio" name="dark" class="radio radio-[#ffc565] [--pix-background-color:transparent]" aria-label="Three" />
</div>`,
        ),
      ],
    },
    {
      id: 'sizes',
      title: 'Sizes',
      items: [
        p(`The same three sizes as the <a href="/docs/checkbox#sizes">checkbox</a>, so the two line up in a form. <code>radio-sm</code> is too small for a full circle: its corners are cut once instead of twice.`),
        ex(`<input type="radio" name="size-sm" checked class="radio radio-sm radio-[#E15F40]" aria-label="Small" />
<input type="radio" name="size-md" checked class="radio radio-md radio-[#E15F40]" aria-label="Medium" />
<input type="radio" name="size-lg" checked class="radio radio-lg radio-[#E15F40]" aria-label="Large" />
<input type="radio" name="size-sm" class="radio radio-sm radio-[#E15F40]" aria-label="Small" />
<input type="radio" name="size-md" class="radio radio-md radio-[#E15F40]" aria-label="Medium" />
<input type="radio" name="size-lg" class="radio radio-lg radio-[#E15F40]" aria-label="Large" />`),
        p(`Sizes are utilities, so they take variants: <code>radio-sm md:radio-lg</code>.`),
      ],
    },
    {
      id: 'labels',
      title: 'With a label',
      items: [
        p(`Wrap each radio in a <code>label</code>, and the group in a <code>fieldset</code> with a <code>legend</code> that asks the question.`),
        ex(
          `<fieldset class="flex flex-col gap-3">
  <legend class="font-cube uppercase mb-3">Difficulty</legend>
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="radio" name="difficulty" class="radio radio-[#E15F40] corner-[#421220]" />
    Easy
  </label>
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="radio" name="difficulty" checked class="radio radio-[#E15F40] corner-[#421220]" />
    Normal
  </label>
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="radio" name="difficulty" class="radio radio-[#E15F40] corner-[#421220]" />
    Hard
  </label>
</fieldset>`,
        ),
      ],
    },
    {
      id: 'states',
      title: 'States',
      items: [
        p(`A disabled radio is dimmed by the library. With the keyboard, the focused radio gets an outline of its color, or of <code>--pix-focus-color</code> if you set it.`),
        ex(`<input type="radio" name="disabled" disabled class="radio radio-[#E15F40]" aria-label="Disabled" />
<input type="radio" name="disabled" checked disabled class="radio radio-[#E15F40]" aria-label="Disabled, checked" />`),
        p(`A radio can show or hide its neighbours with <code>peer-checked:</code>, or style its parent with <code>has-checked:</code>. Here the whole line reacts.`),
        ex(
          `<div class="flex flex-col gap-2 w-full max-w-xs">
  <label class="flex items-center gap-3 cursor-pointer bg-white p-3 corner-full corner-[#42122033] has-checked:corner-[#E15F40]">
    <input type="radio" name="class" checked class="radio radio-[#E15F40]" />
    <span class="mr-auto">Knight</span>
    <span class="notif notif-[#E15F40] text-xs font-cube">+2 def</span>
  </label>
  <label class="flex items-center gap-3 cursor-pointer bg-white p-3 corner-full corner-[#42122033] has-checked:corner-[#E15F40]">
    <input type="radio" name="class" class="radio radio-[#E15F40]" />
    <span class="mr-auto">Archer</span>
    <span class="notif notif-[#E15F40] text-xs font-cube">+2 dex</span>
  </label>
  <label class="flex items-center gap-3 cursor-pointer bg-white p-3 corner-full corner-[#42122033] has-checked:corner-[#E15F40]">
    <input type="radio" name="class" class="radio radio-[#E15F40]" />
    <span class="mr-auto">Mage</span>
    <span class="notif notif-[#E15F40] text-xs font-cube">+2 int</span>
  </label>
</div>`,
        ),
        note(`For radios that look like a row of buttons, see <a href="/docs/recipe-forms#segmented">Form controls</a>.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['radio', 'the circle and its dot, on an <code>input type="radio"</code>'],
            ['radio-{color}', 'color of the border and of the dot'],
            ['radio-sm / -md / -lg', 'size'],
            ['corner-{color}', 'border color, when it differs from the dot'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-radio-value', 'gray-600', 'color of the dot, set by <code>radio-{color}</code>'],
            ['--pix-focus-color', 'the radio color', 'color of the keyboard focus ring'],
            ['--pix-radio-pixel', '2px', 'size of one pixel of the dot, set by the size classes'],
            ['--pix-background-color', '#ffffff', 'color of the inside'],
          ],
        ),
      ],
    },
  ],
};
