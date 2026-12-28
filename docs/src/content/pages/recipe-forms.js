import { p, ex, code, note } from '../helpers';

const chevron = `<svg class="w-3 h-2 absolute right-4 pointer-events-none" viewBox="0 0 7 4" shape-rendering="crispEdges" fill="currentColor"><path d="M0 0h7v1H0zM1 1h5v1H1zM2 2h3v1H2zM3 3h1v1H3z"/></svg>`;

export default {
  slug: 'recipe-forms',
  title: 'Form controls',
  lead: `<p>The library ships buttons, inputs, toggles, checkboxes, radios,
    <a href="/docs/range">ranges</a>, <a href="/docs/rating">ratings</a>,
    <a href="/docs/fieldset">fieldsets</a> and <a href="/docs/join">joined groups</a>.
    Selects, text areas and whole forms are a few classes away: these recipes
    build them from the components, <code>corner-*</code> borders and plain
    Tailwind. Copy them as they are.</p>`,
  sections: [
    {
      id: 'segmented',
      title: 'Segmented choice',
      items: [
        p(`Radios that look like a row of buttons. Each input is hidden in its label, and the label takes the active color with <code>has-checked:</code>. For the classic round control, see <a href="/docs/radio">Radio</a>.`),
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
        p(`The same with checkboxes gives a row of filters: several can be active.`),
        ex(
          `<div class="flex gap-2">
  <label class="btn btn-xs btn-stone-400 has-checked:btn-[#3c8527] corner-full">
    <input type="checkbox" class="sr-only" checked /> Weapons
  </label>
  <label class="btn btn-xs btn-stone-400 has-checked:btn-[#3c8527] corner-full">
    <input type="checkbox" class="sr-only" /> Armor
  </label>
  <label class="btn btn-xs btn-stone-400 has-checked:btn-[#3c8527] corner-full">
    <input type="checkbox" class="sr-only" checked /> Potions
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
        p(`Label, field, help and error message. The error state is only a different border color. The last line is a <a href="/docs/checkbox">checkbox</a>.`),
        ex(
          `<div class="grid sm:grid-cols-2 gap-6 w-full max-w-2xl">
  <label class="flex flex-col gap-1">
    <span class="font-cube uppercase">World name</span>
    <input type="text" value="New world" class="input input-sm corner-full corner-[#421220]" />
    <span class="text-sm opacity-70">Shown in the list of saves.</span>
  </label>
  <label class="flex flex-col gap-1">
    <span class="font-cube uppercase">Seed</span>
    <input type="text" value="abc" class="input input-sm corner-full corner-red-600 text-red-700" />
    <span class="text-sm text-red-700">A seed is a number.</span>
  </label>
  <label class="flex items-center gap-3 cursor-pointer sm:col-span-2">
    <input type="checkbox" class="checkbox checkbox-[#E15F40] corner-full corner-[#421220]" />
    Start with a bonus chest
  </label>
</div>`,
        ),
      ],
    },
    {
      id: 'settings',
      title: 'A settings panel',
      items: [
        p(`Everything together: toggles, a select, a segmented choice, radios, a checkbox and buttons in a framed panel.`),
        ex(
          `<form class="w-full max-w-md bg-white corner-void corner-[#421220] p-6 flex flex-col gap-5" onsubmit="return false">
  <h3 class="font-cube-bold text-2xl">Settings</h3>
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
  <div class="flex items-center justify-between gap-4">
    Camera
    <div class="flex gap-5">
      <label class="flex items-center gap-2 cursor-pointer">
        <input type="radio" name="camera" checked class="radio radio-[#E15F40] corner-[#421220]" /> First person
      </label>
      <label class="flex items-center gap-2 cursor-pointer">
        <input type="radio" name="camera" class="radio radio-[#E15F40] corner-[#421220]" /> Third
      </label>
    </div>
  </div>
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="checkbox" checked class="checkbox checkbox-[#E15F40] corner-full corner-[#421220]" />
    Show coordinates
  </label>
  <div class="flex justify-end gap-3">
    <button class="btn btn-sm btn-outline btn-[#421220]">Cancel</button>
    <button class="btn btn-sm btn-[#3c8527] corner-full">Save</button>
  </div>
</form>`,
        ),
        note(`These controls are native elements: they keep their keyboard behavior and work in a form without script. Add a visible focus style for keyboard users, for example <code>focus-visible:outline-2</code>.`),
        p(`Some class lists are long. Once a recipe suits you, give it a name in your CSS and write one class instead. Here the look of the segmented choice becomes <code>segment</code>:`),
        code(`@utility segment {
  @apply btn-sm btn-stone-400 has-checked:btn-[#E15F40];
}`),
        ex(`<div class="flex">
  <label class="btn segment corner-full">
    <input type="radio" name="named" class="sr-only" checked /> Solo
  </label>
  <label class="btn segment corner-full">
    <input type="radio" name="named" class="sr-only" /> Duo
  </label>
  <label class="btn segment corner-full">
    <input type="radio" name="named" class="sr-only" /> Squad
  </label>
</div>`),
        note(`<code>@apply</code> takes the utilities of the library with their variants: the components (<code>btn</code>, <code>input</code>, <code>notif</code>...), colors, sizes, fonts, corner styles and <code>corner-reverse</code>: <code>@apply btn btn-sm corner-void</code> gives the same button as the three classes. Keep in the markup the names a component reads there, such as <code>btn-outline</code>.`),
      ],
    },
  ],
};
