import { p, ex, code, note } from '../helpers';

const chevron = `<svg class="w-3 h-2 absolute right-4 pointer-events-none" viewBox="0 0 7 4" shape-rendering="crispEdges" fill="currentColor"><path d="M0 0h7v1H0zM1 1h5v1H1zM2 2h3v1H2zM3 3h1v1H3z"/></svg>`;

export default {
  slug: 'recipe-forms',
  title: 'Form controls',
  lead: `<p>The library ships buttons, inputs and toggles. Checkboxes, radios, selects
    and text areas are a few classes away: these recipes build them from
    <code>corner-*</code> borders and plain Tailwind. Copy them as they are.</p>`,
  sections: [
    {
      id: 'checkbox',
      title: 'Checkbox',
      items: [
        p(`A native checkbox without its default look, a pixel border, and a colored square in the middle when checked.`),
        ex(
          `<div class="flex flex-col gap-3">
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="checkbox" checked class="appearance-none size-6 cursor-pointer bg-white bg-center bg-no-repeat bg-[length:12px_12px] checked:bg-[linear-gradient(#E15F40,#E15F40)] corner-full corner-[#421220]" />
    Show coordinates
  </label>
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="checkbox" class="appearance-none size-6 cursor-pointer bg-white bg-center bg-no-repeat bg-[length:12px_12px] checked:bg-[linear-gradient(#E15F40,#E15F40)] corner-full corner-[#421220]" />
    Invert mouse
  </label>
  <label class="flex items-center gap-3 cursor-pointer opacity-50">
    <input type="checkbox" disabled class="appearance-none size-6 bg-white corner-full corner-[#421220]" />
    Locked option
  </label>
</div>`,
        ),
        p(`A filled version: the whole box takes the color.`),
        ex(`<input type="checkbox" checked aria-label="Green" class="appearance-none size-6 cursor-pointer bg-white checked:bg-[#3c8527] corner-full corner-[#421220]" />
<input type="checkbox" checked aria-label="Blue" class="appearance-none size-6 cursor-pointer bg-white checked:bg-blue-600 corner-void corner-[#421220]" />
<input type="checkbox" checked aria-label="Large" class="appearance-none size-8 cursor-pointer bg-white checked:bg-[#E15F40] corner-full corner-[#421220] checked:corner-[#7a2412]" />`),
      ],
    },
    {
      id: 'radio',
      title: 'Radio',
      items: [
        p(`A radio is round, so it uses <code>corner-round</code>. The native input is kept for the keyboard and the form but hidden; a <code>span</code> next to it draws the shape and reacts with <code>peer-checked:</code>. The fill of <code>corner-round</code> is the <code>--pix-background-color</code> variable.`),
        ex(
          `<div class="flex flex-col gap-2">
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="radio" name="difficulty" class="peer sr-only" />
    <span class="w-6 h-3 corner-round corner-[#421220] [--pix-background-color:white] peer-checked:[--pix-background-color:#E15F40] peer-focus-visible:corner-[#E15F40]"></span>
    Easy
  </label>
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="radio" name="difficulty" checked class="peer sr-only" />
    <span class="w-6 h-3 corner-round corner-[#421220] [--pix-background-color:white] peer-checked:[--pix-background-color:#E15F40] peer-focus-visible:corner-[#E15F40]"></span>
    Normal
  </label>
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="radio" name="difficulty" class="peer sr-only" />
    <span class="w-6 h-3 corner-round corner-[#421220] [--pix-background-color:white] peer-checked:[--pix-background-color:#E15F40] peer-focus-visible:corner-[#E15F40]"></span>
    Hard
  </label>
</div>`,
        ),
        note(`<code>corner-round</code> adds two border sizes above and below the element. For a square result the element is twice as wide as it is tall: <code>w-6 h-3</code> draws a 24 by 24 pixel radio.`),
        p(`Radios can also look like buttons. The input is hidden and the label reacts to it with <code>has-checked:</code>.`),
        ex(
          `<div class="flex">
  <label class="btn btn-sm btn-stone-400 has-checked:btn-[#E15F40] corner-full">
    <input type="radio" name="mode" class="sr-only" checked /> Solo
  </label>
  <label class="btn btn-sm btn-stone-400 has-checked:btn-[#E15F40] corner-full">
    <input type="radio" name="mode" class="sr-only" /> Duo
  </label>
  <label class="btn btn-sm btn-stone-400 has-checked:btn-[#E15F40] corner-full">
    <input type="radio" name="mode" class="sr-only" /> Squad
  </label>
</div>`,
        ),
      ],
    },
    {
      id: 'select',
      title: 'Select',
      items: [
        p(`Use the wrapper mode of <code>input</code>: the frame is on a <code>label</code>, the native <code>select</code> inside is bare, and a pixel chevron replaces the system arrow.`),
        ex(
          `<label class="input corner-full corner-[#421220] w-64 relative">
  <select class="appearance-none bg-transparent w-full h-full pl-4 pr-10 outline-none cursor-pointer">
    <option>Survival</option>
    <option>Creative</option>
    <option>Adventure</option>
  </select>
  ${chevron}
</label>
<label class="input input-sm corner-full corner-[#421220] w-48 relative">
  <select class="appearance-none bg-transparent w-full h-full pl-3 pr-10 outline-none cursor-pointer">
    <option>English</option>
    <option>Français</option>
  </select>
  ${chevron}
</label>`,
        ),
      ],
    },
    {
      id: 'textarea',
      title: 'Text area',
      items: [
        p(`<code>input</code> works on a <code>textarea</code>. Give it a height, vertical padding and a normal line height.`),
        ex(`<textarea class="input corner-full corner-[#421220] w-80 h-28 py-2 leading-normal" placeholder="Write on the sign..."></textarea>`),
      ],
    },
    {
      id: 'field',
      title: 'A complete field',
      items: [
        p(`Label, field, help and error message. The error state is only a different border color.`),
        ex(
          `<div class="grid sm:grid-cols-2 gap-6 w-full max-w-2xl">
  <label class="flex flex-col gap-1">
    <span class="cube-font uppercase">World name</span>
    <input type="text" value="New world" class="input input-sm corner-full corner-[#421220]" />
    <span class="text-sm opacity-70">Shown in the list of saves.</span>
  </label>
  <label class="flex flex-col gap-1">
    <span class="cube-font uppercase">Seed</span>
    <input type="text" value="abc" class="input input-sm corner-full corner-red-600 text-red-700" />
    <span class="text-sm text-red-700">A seed is a number.</span>
  </label>
</div>`,
        ),
      ],
    },
    {
      id: 'settings',
      title: 'A settings panel',
      items: [
        p(`Everything together: toggles, a select, radios and buttons in a framed panel.`),
        ex(
          `<form class="w-full max-w-md bg-white corner-void corner-[#421220] p-6 flex flex-col gap-5" onsubmit="return false">
  <h3 class="cube-font-bold text-2xl">Settings</h3>
  <label class="flex items-center justify-between cursor-pointer">
    Music
    <input type="checkbox" checked class="toggle-classic toggle-[#3c8527] corner-full" />
  </label>
  <label class="flex items-center justify-between cursor-pointer">
    Sound effects
    <input type="checkbox" class="toggle-classic toggle-[#3c8527] corner-full" />
  </label>
  <div class="flex items-center justify-between gap-4">
    Language
    <label class="input input-sm corner-full corner-[#421220] w-40 relative">
      <select class="appearance-none bg-transparent w-full h-full pl-3 pr-10 outline-none cursor-pointer">
        <option>English</option>
        <option>Français</option>
      </select>
      ${chevron}
    </label>
  </div>
  <div class="flex items-center justify-between gap-4">
    Difficulty
    <div class="flex">
      <label class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
        <input type="radio" name="level" class="sr-only" /> Easy
      </label>
      <label class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
        <input type="radio" name="level" class="sr-only" checked /> Normal
      </label>
      <label class="btn btn-xs btn-stone-400 has-checked:btn-[#E15F40] corner-full">
        <input type="radio" name="level" class="sr-only" /> Hard
      </label>
    </div>
  </div>
  <div class="flex justify-end gap-3">
    <button class="btn btn-sm btn-outline btn-[#421220]">Cancel</button>
    <button class="btn btn-sm btn-[#3c8527] corner-full">Save</button>
  </div>
</form>`,
        ),
        note(`These controls are native elements: they keep their keyboard behavior and work in a form without script. Add a visible focus style for keyboard users, for example <code>focus-visible:outline-2</code>.`),
        p(`The class lists are long. Once a recipe suits you, give it a name in your CSS and write one class instead:`),
        code(`@utility checkbox {
  @apply appearance-none size-6 cursor-pointer bg-white bg-center bg-no-repeat bg-[length:12px_12px];
  @apply checked:bg-[linear-gradient(#E15F40,#E15F40)] corner-[#421220];
}`),
        ex(`<label class="flex items-center gap-3 cursor-pointer">
  <input type="checkbox" checked class="checkbox corner-full" />
  One class, plus its border style
</label>`),
        note(`<code>@apply</code> only takes utilities: colors, sizes and fonts of the library can go in it (<code>corner-[#421220]</code>, <code>btn-sm</code>, <code>cube-font</code>). Structure classes such as <code>corner-full</code>, <code>btn</code> or <code>input</code> stay in the markup.`),
      ],
    },
  ],
};
