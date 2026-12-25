import { p, ex, code, note, list, table } from '../helpers';

export default {
  slug: 'customization',
  title: 'Customization',
  lead: `<p>Everything a component draws comes from CSS variables prefixed with
    <code>--pix-</code>. Change one globally to restyle the whole site, or on one
    element to restyle just that one.</p>`,
  sections: [
    {
      id: 'three-levels',
      title: 'Three places to set a variable',
      items: [
        list([
          `<strong>In your theme</strong>, for the whole site: pixel size, brand colors, default border color.`,
          `<strong>On a container</strong>, for everything inside it: variables are inherited like any CSS property.`,
          `<strong>On the element</strong>, with a utility class (<code>btn-red-500</code>), an arbitrary property (<code>[--pix-btn-value:red]</code>) or a <code>style</code> attribute.`,
        ]),
        code(`@import "tailwindcss";
@import "pixcss";

@theme {
  /* thicker pixels everywhere */
  --pix-border-size: 4px;

  /* brand colors: btn-primary, notif-primary, corner-primary... */
  --color-primary: #e15f40;
  --color-primary-content: #ffffff;
}`),
      ],
    },
    {
      id: 'pixel-size',
      title: 'Pixel size',
      items: [
        p(`<code>--pix-border-size</code> is the size of one "pixel": the thickness of every border, the step of rounded corners, the arrow of tooltips. The default is <code>3px</code>.`),
        ex(
          `<div class="flex items-center gap-4" style="--pix-border-size: 2px">
  <button class="btn btn-[#3c8527] corner-round">2px</button>
  <input class="input corner-full w-32" value="2px" />
</div>
<div class="flex items-center gap-4" style="--pix-border-size: 3px">
  <button class="btn btn-[#3c8527] corner-round">3px</button>
  <input class="input corner-full w-32" value="3px" />
</div>
<div class="flex items-center gap-4" style="--pix-border-size: 5px">
  <button class="btn btn-[#3c8527] corner-round">5px</button>
  <input class="input corner-full w-32" value="5px" />
</div>`,
          { stage: 'flex-col gap-6' },
        ),
        p(`Set it in <code>@theme</code> for the whole site, on a wrapper for one area, or on a single element with an arbitrary property:`),
        ex(`<button class="btn btn-sky-600 corner-full">3px</button>
<button class="btn btn-sky-600 corner-full [--pix-border-size:6px]">6px</button>
<button class="btn btn-sky-600 corner-full md:[--pix-border-size:8px]">8px from md</button>`),
      ],
    },
    {
      id: 'theme-colors',
      title: 'Theme colors',
      items: [
        p(`Any color in your Tailwind theme works with every color class. Add your brand colors to <code>@theme</code> and you get <code>btn-primary</code>, <code>notif-primary</code>, <code>tooltip-primary</code>, <code>toggle-primary</code> and <code>corner-primary</code> at once.`),
        code(`@theme {
  --color-primary: #e15f40;
  --color-primary-content: #ffffff;

  --color-secondary: #ffc565;
  --color-secondary-content: #421220;
}`),
        ex(
          `<button class="btn btn-primary corner-full">primary</button>
<button class="btn btn-secondary corner-full">secondary</button>
<span class="notif notif-primary notif-shadow">primary</span>
<span class="notif notif-secondary notif-shadow">secondary</span>
<input type="checkbox" checked class="toggle-classic toggle-primary corner-full" />
<div class="tooltip tooltip-secondary open" tooltip-content="secondary">
  <div class="corner-full corner-primary bg-white px-4 py-2">corner-primary</div>
</div>`,
          { stage: 'pt-14' },
        ),
        p(`A color named <code>--color-{name}-content</code> is the text color used on top of <code>--color-{name}</code>. It is optional: without it the library picks black or white by itself.`),
        p(`<a href="/docs/theming">Theming</a> goes further: a full set of named colors, several themes on one site and a variant per theme.`),
      ],
    },
    {
      id: 'contrast',
      title: 'Automatic text color',
      items: [
        p(`Buttons, notifs and tooltips choose white text on a dark color and black text on a light one. The switch happens at a lightness set by <code>--pix-contrast-threshold</code> (an OKLCH lightness between 0 and 1, <code>0.72</code> by default).`),
        ex(
          `<div class="flex flex-wrap items-center gap-3" style="--pix-contrast-threshold: 0.5">
  <span class="w-12">0.5</span>
  <button class="btn btn-blue-800 corner-full">blue-800</button>
  <button class="btn btn-red-500 corner-full">red-500</button>
  <button class="btn btn-sky-500 corner-full">sky-500</button>
  <button class="btn btn-lime-400 corner-full">lime-400</button>
</div>
<div class="flex flex-wrap items-center gap-3">
  <span class="w-12">0.72</span>
  <button class="btn btn-blue-800 corner-full">blue-800</button>
  <button class="btn btn-red-500 corner-full">red-500</button>
  <button class="btn btn-sky-500 corner-full">sky-500</button>
  <button class="btn btn-lime-400 corner-full">lime-400</button>
</div>
<div class="flex flex-wrap items-center gap-3" style="--pix-contrast-threshold: 0.9">
  <span class="w-12">0.9</span>
  <button class="btn btn-blue-800 corner-full">blue-800</button>
  <button class="btn btn-red-500 corner-full">red-500</button>
  <button class="btn btn-sky-500 corner-full">sky-500</button>
  <button class="btn btn-lime-400 corner-full">lime-400</button>
</div>`,
          { stage: 'flex-col items-start! gap-4' },
        ),
        p(`Lower it to get black text sooner, raise it to keep white text on lighter colors. To decide yourself, use a Tailwind text utility or a <code>-content</code> theme color.`),
        ex(`<button class="btn btn-yellow-300 corner-full">automatic</button>
<button class="btn btn-yellow-300 corner-full text-red-700">text-red-700</button>
<button class="btn btn-secondary corner-full">-content color</button>`),
      ],
    },
    {
      id: 'default-border',
      title: 'Default border color',
      items: [
        p(`Components bring their own border colors. A plain element with a <code>corner-*</code> class has none until you give it one, either with <code>corner-{color}</code> on the element or with a default for the whole site:`),
        code(`@theme {
  --pix-color-top: #421220;
  --pix-color-right: #421220;
  --pix-color-bottom: #421220;
  --pix-color-left: #421220;
}`),
        p(`This site does exactly that, which is why the box below has a border without any color class.`),
        ex(`<div class="corner-full bg-white px-6 py-4">corner-full, no color class</div>
<div class="corner-full corner-teal-600 bg-white px-6 py-4">corner-teal-600</div>`),
      ],
    },
    {
      id: 'local',
      title: 'Local overrides',
      items: [
        p(`Any variable of the reference below can be set on one element. Arbitrary properties accept Tailwind variants, so a variable can change on hover or at a breakpoint.`),
        ex(`<button class="btn btn-teal-600 corner-full [--pix-btn-transition-duration:1s]">slow hover</button>
<button class="btn btn-teal-600 corner-full [--pix-color-bottom:black] [--pix-color-left:black]">hard shadow</button>
<input type="checkbox" class="toggle-switch corner-full [--pix-switch-color:#fde047]" />
<span class="notif notif-teal-600 notif-shadow [--pix-shadow:#f472b6]">pink shadow</span>`),
        p(`Set on a container, a variable reaches everything inside. Here one wrapper restyles the three boxes.`),
        ex(
          `<div class="flex flex-col gap-3" style="--pix-background-color: #421220; --pix-color-top: #fbe68f; --pix-color-right: #fbe68f; --pix-color-bottom: #e15f40; --pix-color-left: #e15f40">
  <div class="corner-full bg-(--pix-background-color) text-[#fbeace] px-4 py-2">a plain box</div>
  <div class="corner-void bg-(--pix-background-color) text-[#fbeace] px-4 py-2">another one</div>
  <div class="corner-round text-[#fbeace] px-4 py-2">and a round one</div>
</div>`,
        ),
        note(`A component that defines a variable itself does not inherit it from a parent: <code>btn</code> sets its border colors, <code>input</code> sets its background. For those, put the override on the component (class, arbitrary property or <code>style</code>).`),
      ],
    },
    {
      id: 'own-variants',
      title: 'Your own variants',
      items: [
        p(`A variant is nothing more than a class that sets variables. Declare it with <code>@utility</code> and it behaves like the built-in ones, Tailwind variants included.`),
        code(`@utility btn-danger {
  --pix-btn-value: var(--color-red-700);
  --pix-btn-fg: var(--color-red-50);
}`),
        ex(`<button class="btn btn-danger corner-full">Delete</button>
<button class="btn btn-danger corner-round">Delete</button>
<button class="btn btn-outline btn-danger">Delete</button>
<button class="btn btn-slate-600 hover:btn-danger corner-full">Danger on hover</button>`),
        p(`More examples, for borders and sizes too, in <a href="/docs/theming#own-variants">Theming</a>.`),
      ],
    },
    {
      id: 'reference',
      title: 'Variable reference',
      items: [
        p(`Global variables, read by every component:`),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-border-size', '3px', 'size of one pixel: borders, rounded corners, tooltip arrow'],
            ['--pix-contrast-threshold', '0.72', 'lightness above which the automatic text turns black'],
            ['--pix-color-top', 'set by components', 'color of the top border line'],
            ['--pix-color-right', 'set by components', 'color of the right border line'],
            ['--pix-color-bottom', 'set by components', 'color of the bottom border line'],
            ['--pix-color-left', 'set by components', 'color of the left border line'],
            ['--pix-background-color', 'set by components', 'fill of the element, used by <code>corner-round</code>'],
            ['--font-pix', '"Noto Sans"', 'font of card titles'],
          ],
        ),
        p(`Buttons and inputs:`),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-btn-value', 'gray-600', 'button color, set by <code>btn-{color}</code>'],
            ['--pix-btn-fg', 'automatic', 'button text color'],
            ['--pix-btn-font-size', '1rem', 'button font size, set by the size classes'],
            ['--pix-btn-transition-duration', '0.2s', 'duration of the hover and press transitions'],
            ['--pix-base-height', '3rem', 'height of buttons, inputs and key caps, set by the size classes'],
            ['--pix-input-padding', '1rem', 'horizontal padding of a field'],
            ['--pix-input-font-size', '1rem', 'font size of a field'],
            ['--pix-input-leading', '2', 'line height of a field'],
            ['--pix-file-button', 'gray-600', 'color of the button of a file field'],
            ['--pix-file-button-fg', 'white', 'text color of that button'],
          ],
        ),
        p(`The other components:`),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-switch-color', '#fff', 'the O / I mark of a <code>toggle-switch</code>'],
            ['--pix-gradient-light', '#c9c9c9', 'highlight of a toggle, derived by <code>toggle-{color}</code>'],
            ['--pix-gradient-dark', '#535252', 'shadow of a toggle, derived by <code>toggle-{color}</code>'],
            ['--pix-inside-shadow-box', '#fff', 'edge of the knob of a <code>toggle-classic</code>'],
            ['--pix-checkbox-value', 'gray-600', 'checkbox color, set by <code>checkbox-{color}</code>'],
            ['--pix-checkbox-pixel', '2px', 'size of one pixel of the tick, set by the size classes'],
            ['--pix-radio-value', 'gray-600', 'radio color, set by <code>radio-{color}</code>'],
            ['--pix-radio-pixel', '2px', 'size of one pixel of the dot, set by the size classes'],
            ['--pix-progress-value', 'gray-600', 'bar color, set by <code>progress-{color}</code>'],
            ['--pix-alert-value', 'gray-600', 'alert color, set by <code>alert-{color}</code>'],
            ['--pix-kbd-value', 'gray-200', 'key color, set by <code>kbd-{color}</code>'],
            ['--pix-notif-value', '#d6d6d6', 'notif color, set by <code>notif-{color}</code>'],
            ['--pix-notif-fg', 'automatic', 'notif text color'],
            ['--pix-shadow', '40% darker', 'shadow color of <code>notif-shadow</code>'],
            ['--pix-tlp-value', 'gray-600', 'tooltip color, set by <code>tooltip-{color}</code>'],
            ['--pix-tlp-fg', 'automatic', 'tooltip text color, set by <code>tooltip-text-{color}</code>'],
            ['--pix-tlp-border', 'black', 'tooltip outline, set by <code>tooltip-border-{color}</code>'],
            ['--pix-tlp-z-index', '9999', 'stacking order of the bubble'],
            ['--header-color', '#e15f40', 'title bar of a <code>code</code> window'],
            ['--accent-color', '#f8ebd6', 'background of a <code>code</code> window'],
          ],
        ),
      ],
    },
  ],
};
