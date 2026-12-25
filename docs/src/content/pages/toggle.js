import { p, ex, note, table } from '../helpers';

export default {
  slug: 'toggle',
  title: 'Toggle',
  lead: `<p>A checkbox dressed as a switch. It stays a native
    <code>&lt;input type="checkbox"&gt;</code>: no JavaScript, it works in forms and
    with the keyboard. Two looks are available.</p>`,
  sections: [
    {
      id: 'switch',
      title: 'Rocker switch',
      items: [
        p(`<code>toggle-switch</code> is a rocker with an O and an I mark, vertical by default.`),
        ex(`<input type="checkbox" class="toggle-switch corner-full" />
<input type="checkbox" checked class="toggle-switch corner-full" />
<input type="checkbox" class="toggle-switch corner-void" />
<input type="checkbox" checked class="toggle-switch corner-void" />`),
        p(`<code>toggle-horizontal</code> lays it on its side.`),
        ex(`<input type="checkbox" class="toggle-switch toggle-horizontal corner-full" />
<input type="checkbox" checked class="toggle-switch toggle-horizontal corner-full" />
<input type="checkbox" class="toggle-switch toggle-horizontal corner-void" />
<input type="checkbox" checked class="toggle-switch toggle-horizontal corner-void" />`),
      ],
    },
    {
      id: 'classic',
      title: 'Classic toggle',
      items: [
        p(`<code>toggle-classic</code> is a sliding knob on a track. The track is dark when off and takes the toggle color when on.`),
        ex(`<input type="checkbox" class="toggle-classic" />
<input type="checkbox" checked class="toggle-classic" />
<input type="checkbox" class="toggle-classic corner-full" />
<input type="checkbox" checked class="toggle-classic corner-full" />`),
        p(`<code>toggle-sm</code> is a smaller classic toggle.`),
        ex(`<input type="checkbox" class="toggle-classic toggle-sm" />
<input type="checkbox" checked class="toggle-classic toggle-sm" />
<input type="checkbox" class="toggle-classic toggle-sm corner-full" />
<input type="checkbox" checked class="toggle-classic toggle-sm corner-full" />`),
      ],
    },
    {
      id: 'colors',
      title: 'Colors',
      items: [
        p(`<code>toggle-{color}</code> colors the active half of a rocker switch, or the track of a checked classic toggle. The highlight and the shadow are derived from it.`),
        ex(`<input type="checkbox" checked class="toggle-switch corner-full toggle-red-500" />
<input type="checkbox" checked class="toggle-switch corner-full toggle-amber-400" />
<input type="checkbox" checked class="toggle-switch corner-full toggle-[#3c8527]" />
<input type="checkbox" checked class="toggle-switch corner-full toggle-blue-600" />
<input type="checkbox" checked class="toggle-switch toggle-horizontal corner-full toggle-[#D95C40]" />
<input type="checkbox" checked class="toggle-switch toggle-horizontal corner-full toggle-primary" />`),
        ex(`<input type="checkbox" checked class="toggle-classic corner-full toggle-red-500" />
<input type="checkbox" checked class="toggle-classic corner-full toggle-amber-400" />
<input type="checkbox" checked class="toggle-classic corner-full toggle-[#3c8527]" />
<input type="checkbox" checked class="toggle-classic corner-full toggle-blue-600" />
<input type="checkbox" checked class="toggle-classic toggle-sm toggle-primary" />`),
        p(`The frame of a rocker switch follows the corner colors.`),
        ex(`<input type="checkbox" class="toggle-switch corner-full corner-[#421220]" />
<input type="checkbox" class="toggle-switch corner-full corner-amber-400" />
<input type="checkbox" class="toggle-switch corner-void corner-blue-600 toggle-blue-600" checked />
<input type="checkbox" class="toggle-switch corner-full [--pix-switch-color:#fde047]" />`),
      ],
    },
    {
      id: 'labels',
      title: 'With a label',
      items: [
        p(`Wrap the toggle in a <code>label</code> so the text is clickable too.`),
        ex(
          `<div class="flex flex-col gap-4">
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="checkbox" checked class="toggle-classic corner-full toggle-[#3c8527]" />
    <span class="font-cube uppercase">Music</span>
  </label>
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="checkbox" class="toggle-classic corner-full toggle-[#3c8527]" />
    <span class="font-cube uppercase">Hard mode</span>
  </label>
  <label class="flex items-center gap-3 cursor-pointer">
    <input type="checkbox" checked class="toggle-switch toggle-horizontal corner-full toggle-[#D95C40]" />
    <span class="font-cube uppercase">Power</span>
  </label>
</div>`,
        ),
      ],
    },
    {
      id: 'states',
      title: 'States',
      items: [
        p(`The checked state is the native one: set the <code>checked</code> attribute, or read <code>:checked</code> in CSS. A disabled toggle is faded and shows the "not allowed" cursor.`),
        ex(`<input type="checkbox" disabled class="toggle-classic corner-full" />
<input type="checkbox" checked disabled class="toggle-classic corner-full toggle-blue-600" />
<input type="checkbox" checked disabled class="toggle-switch corner-full" />`),
        p(`Reached with the Tab key, a toggle gets a focus ring; the Space key flips it. <code>--pix-focus-color</code> changes the color of the ring.`),
        ex(`<input type="checkbox" class="toggle-classic corner-full" aria-label="Sound" />
<input type="checkbox" class="toggle-switch corner-full" aria-label="Music" />
<input type="checkbox" class="toggle-switch toggle-horizontal corner-full [--pix-focus-color:#e15f40]" aria-label="Vibration" />`),
        p(`Because it is a checkbox, a toggle can drive its neighbours with <code>peer-checked:</code>, without a line of script.`),
        ex(
          `<label class="flex items-center gap-4 cursor-pointer">
  <input type="checkbox" class="peer toggle-switch toggle-horizontal corner-full toggle-[#3c8527]" />
  <span class="notif notif-shadow notif-zinc-500 peer-checked:hidden">offline</span>
  <span class="notif notif-shadow notif-[#3c8527] hidden peer-checked:inline">online</span>
</label>`,
        ),
        note(`<code>corner-round</code> is not available on <code>toggle-switch</code>: use <code>corner-full</code> or <code>corner-void</code>.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['toggle-switch', 'rocker switch, vertical'],
            ['toggle-horizontal', 'horizontal rocker switch, with <code>toggle-switch</code>'],
            ['toggle-classic', 'sliding knob'],
            ['toggle-sm', 'smaller knob, with <code>toggle-classic</code>'],
            ['toggle-{color}', 'active color'],
            ['corner-full / corner-void', 'border style'],
            ['corner-{color}', 'frame color of a rocker switch'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-background-color', '#808080 / #d1d1d1', 'active color (switch / classic)'],
            ['--pix-gradient-light', '#c9c9c9', 'highlight'],
            ['--pix-gradient-dark', '#535252 / #2e2e2e', 'shadow, and the off track of a classic toggle'],
            ['--pix-switch-color', '#fff', 'O and I marks of a rocker switch'],
            ['--pix-inside-shadow-box', '#fff', 'edge of the knob of a classic toggle'],
            ['--pix-focus-color', 'dark border shade', 'color of the focus ring'],
          ],
        ),
      ],
    },
  ],
};
