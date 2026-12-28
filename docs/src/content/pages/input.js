import { p, ex, note, table } from '../helpers';

const search = `<svg class="w-5 h-5 ml-3 shrink-0" viewBox="0 0 8 8" shape-rendering="crispEdges" fill="currentColor"><path d="M1 0h4v1H1zM0 1h1v4H0zM5 1h1v4H5zM1 5h4v1H1zM5 6h2v1H5zM6 7h2v1H6z"/></svg>`;

export default {
  slug: 'input',
  title: 'Input',
  lead: `<p>A text field with a pixel border. Put <code>input</code> on the field itself,
    or on a wrapper when the field shares its frame with a button or an icon.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>input</code> gives the field its height, padding and a gray bevel. A <code>corner-*</code> class draws the border.`),
        ex(`<input type="text" placeholder="Player name" class="input corner-full" />
<input type="text" value="Steve" class="input corner-void" />`),
      ],
    },
    {
      id: 'sizes',
      title: 'Sizes',
      items: [
        p(`The same scale as buttons: <code>input-xs</code>, <code>input-sm</code>, <code>input-md</code> (default) and <code>input-lg</code>.`),
        ex(
          `<input type="text" placeholder="input-xs" class="input input-xs corner-full w-64" />
<input type="text" placeholder="input-sm" class="input input-sm corner-full w-64" />
<input type="text" placeholder="input-md" class="input input-md corner-full w-64" />
<input type="text" placeholder="input-lg" class="input input-lg corner-full w-64" />`,
          { stage: 'flex-col' },
        ),
        ex(`<input type="text" placeholder="sm, then lg from md" class="input input-sm md:input-lg corner-full w-64" />`),
      ],
    },
    {
      id: 'types',
      title: 'Field types',
      items: [
        p(`Native types keep working. Number fields lose their spin buttons, file fields get a pixel button.`),
        ex(
          `<input type="number" placeholder="number" class="input corner-full w-64" />
<input type="password" value="creeper" class="input corner-full w-64" />
<input type="search" placeholder="search" class="input corner-full w-64" />
<input type="date" class="input corner-full w-64" />
<input type="file" class="input corner-full w-80" />`,
          { stage: 'flex-col' },
        ),
        note(`<a href="/docs/checkbox">Checkboxes</a> and <a href="/docs/radio">radios</a> have their own classes. Text areas and selects are built from <code>input</code>: see <a href="/docs/recipe-forms">Form controls</a>. For a number field with its own buttons, see <a href="/docs/js-stepper">Stepper</a>.`),
      ],
    },
    {
      id: 'colors',
      title: 'Colors',
      items: [
        p(`The border follows the <code>corner-{color}</code> utilities, like everywhere else. Background and text are plain Tailwind utilities.`),
        ex(
          `<input type="text" value="default bevel" class="input corner-full w-64" />
<input type="text" value="corner-[#aaa]" class="input corner-full corner-[#aaa] w-64" />
<input type="text" value="corner-blue-500" class="input corner-full corner-blue-500 w-64" />
<input type="text" value="dark" class="input corner-full corner-[#FBEACE] bg-[#421220] text-[#FBEACE] w-64" />
<input type="text" value="error" class="input corner-void corner-red-600 bg-red-50 text-red-900 w-64" />`,
          { stage: 'flex-col' },
        ),
        p(`<code>corner-reverse</code> turns the bevel into a sunken field.`),
        ex(`<input type="text" value="raised" class="input corner-full w-48" />
<input type="text" value="sunken" class="input corner-full corner-reverse w-48" />`),
      ],
    },
    {
      id: 'borders',
      title: 'Border styles',
      items: [
        ex(
          `<input type="text" value="corner-full" class="input corner-full corner-[#421220] w-64" />
<input type="text" value="corner-void" class="input corner-void corner-[#421220] w-64" />
<input type="text" value="corner-x" class="input corner-x corner-[#421220] w-64" />
<input type="text" value="corner-y" class="input corner-y corner-[#421220] w-64" />
<input type="text" value="underline" class="input corner-x corner-top-transparent corner-bottom-[#421220] bg-transparent w-64" />`,
          { stage: 'flex-col' },
        ),
      ],
    },
    {
      id: 'wrapper',
      title: 'With a button',
      items: [
        p(`Move <code>input</code> and the border to a wrapper, and leave the field inside bare. A <code>btn</code> placed in the wrapper takes its full height and replaces the border on its side.`),
        ex(
          `<div class="input corner-full corner-[#aaa] w-80">
  <input type="text" placeholder="Server address" />
  <button class="btn corner-full corner-[#aaa] px-3">Join</button>
</div>
<div class="input corner-full corner-[#421220] w-80">
  <input type="text" placeholder="Seed" />
  <button class="btn btn-[#E15F40] corner-full px-3">Go</button>
</div>`,
          { stage: 'flex-col' },
        ),
        p(`The wrapper takes the size class, and the button follows.`),
        ex(
          `<div class="input input-sm corner-full corner-[#aaa] w-80">
  <input type="text" placeholder="input-sm" />
  <button class="btn corner-full corner-[#aaa] px-3">Send</button>
</div>
<div class="input input-lg corner-full corner-[#aaa] w-80">
  <input type="text" placeholder="input-lg" />
  <button class="btn corner-full corner-[#aaa] px-3">Send</button>
</div>`,
          { stage: 'flex-col' },
        ),
        note(`Do not add <code>h-full</code> to a button inside a wrapper: it would shrink between the wrapper's borders and the two borders would show side by side.`),
      ],
    },
    {
      id: 'icons',
      title: 'With an icon or a label',
      items: [
        p(`Anything can sit next to the bare field. Using a <code>label</code> as the wrapper makes the whole frame focus the field on click.`),
        ex(
          `<label class="input corner-full corner-[#421220] w-80">
  ${search}
  <input type="search" placeholder="Search a block" />
</label>
<label class="input corner-full corner-[#421220] w-80">
  <span class="pl-3 font-cube text-[#a93015]">https://</span>
  <input type="text" placeholder="example.com" class="pl-1!" />
</label>
<label class="input corner-full corner-[#421220] w-80">
  <input type="text" value="64" />
  <span class="pr-3 font-cube">blocks</span>
</label>`,
          { stage: 'flex-col' },
        ),
        p(`A file field in a wrapper keeps its button flush with the frame.`),
        ex(`<div class="input corner-full corner-[#aaa] w-96">
  <input type="file" />
</div>`),
      ],
    },
    {
      id: 'states',
      title: 'States',
      items: [
        p(`A focused field gets a ring in the dark shade of its border (<code>--pix-focus-color</code> to choose another color). A disabled field is faded and shows the "not allowed" cursor.`),
        ex(
          `<input type="text" placeholder="Click to focus" class="input corner-full corner-[#421220] w-64" />
<input type="text" value="Disabled" disabled class="input corner-full w-64" />
<div class="input corner-full w-64">
  <input type="text" value="Disabled, in a wrapper" disabled />
</div>
<input type="text" placeholder="Focus changes the border" class="input corner-full corner-[#aaa] focus:corner-blue-600 w-64" />`,
          { stage: 'flex-col' },
        ),
        p(`An invalid field turns its four border lines red. Two things trigger it: <code>aria-invalid="true"</code>, which you set yourself after your own check, and the browser's validation (<code>required</code>, <code>type="email"</code>...), which only speaks once the visitor has typed in the field. The color is <code>--pix-input-invalid</code>: the <code>error</code> color of your theme when it has one, <code>red-600</code> otherwise.`),
        ex(
          `<input type="text" value="Too short" aria-invalid="true" class="input corner-full w-64" />
<div class="input corner-full w-64">
  <input type="text" value="In a wrapper" aria-invalid="true" />
</div>
<input type="email" required placeholder="Type something that is not an email" class="input corner-full w-64" />
<input type="text" value="Your own color" aria-invalid="true" class="input corner-full w-64 [--pix-input-invalid:#b45309]" />`,
          { stage: 'flex-col' },
        ),
        p(`<code>input-hint</code> is the message of a field. It keeps its place under the field and shows only when the field just before it is invalid, in the same color. Type a wrong address below, then leave the field.`),
        ex(
          `<div class="grid gap-1 w-64">
  <input type="email" required placeholder="you@example.com" aria-label="E-mail" class="input corner-full" />
  <p class="input-hint">Enter a valid e-mail address.</p>
</div>
<div class="grid gap-1 w-64">
  <input type="text" value="ab" aria-invalid="true" aria-describedby="input-hint-name" aria-label="Name" class="input corner-full" />
  <p id="input-hint-name" class="input-hint">3 characters at least.</p>
</div>`,
          { stage: 'items-start' },
        ),
        note(`There is no "valid" color by default: a field that turns green as soon as it is filled is rarely wanted. When you want one, Tailwind's variant does it: <code>user-valid:corner-green-600</code>. The browser's own check needs Chrome 119, Safari 16.5 or Firefox 88; before that only <code>aria-invalid</code> is seen.`),
      ],
    },
    {
      id: 'form',
      title: 'In a form',
      items: [
        ex(
          `<form class="flex flex-col gap-4 w-80 bg-white p-6 corner-void corner-[#421220]" onsubmit="return false">
  <label class="flex flex-col gap-1">
    <span class="font-cube uppercase">Name</span>
    <input type="text" class="input input-sm corner-full" />
  </label>
  <label class="flex flex-col gap-1">
    <span class="font-cube uppercase">Password</span>
    <input type="password" class="input input-sm corner-full" />
  </label>
  <button class="btn btn-sm btn-[#3c8527] corner-full">Log in</button>
</form>`,
        ),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['input', 'base class, on the field or on a wrapper'],
            ['input-xs / input-sm / input-md / input-lg', 'height, padding and font size'],
            ['corner-full / corner-void / corner-x / corner-y', 'border style'],
            ['corner-{color}', 'border color, also per side'],
            ['disabled', 'attribute: faded, "not allowed" cursor'],
            ['aria-invalid="true"', 'attribute: border in the invalid color'],
            ['input-hint', 'on the element after a field: its message, shown when the field is invalid'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-background-color', '#ffffff', 'background of the field'],
            ['--pix-base-height', '3rem', 'height'],
            ['--pix-input-padding', '1rem', 'horizontal padding'],
            ['--pix-input-font-size', '1rem', 'font size'],
            ['--pix-input-leading', '2', 'line height'],
            ['--pix-file-button', 'gray-600', 'button of a file field'],
            ['--pix-file-button-fg', 'white', 'text of that button'],
            ['--pix-input-invalid', 'theme error color, or red-600', 'border of an invalid field'],
            ['--pix-focus-color', 'dark border shade', 'color of the focus ring'],
          ],
        ),
      ],
    },
  ],
};
