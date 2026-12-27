import { p, ex, code, note, table } from '../helpers';

const heart = `<svg class="w-5 h-5" viewBox="0 0 9 8" shape-rendering="crispEdges"><path d="M1 0h2v1H1zM6 0h2v1H6zM0 1h4v1H0zM5 1h4v1H5zM0 2h9v2H0zM1 4h7v1H1zM2 5h5v1H2zM3 6h3v1H3zM4 7h1v1H4z"/></svg>`;
const arrow = `<svg class="w-4 h-4" viewBox="0 0 7 7" shape-rendering="crispEdges"><path d="M3 0h1v1H3zM4 1h1v1H4zM5 2h1v1H5zM0 3h7v1H0zM5 4h1v1H5zM4 5h1v1H4zM3 6h1v1H3z"/></svg>`;
const plus = `<svg class="w-4 h-4" viewBox="0 0 5 5" shape-rendering="crispEdges"><path d="M2 0h1v2h2v1H3v2H2V3H0V2h2z"/></svg>`;

export default {
  slug: 'button',
  title: 'Button',
  lead: `<p>A block you can press. One color sets the fill, the four border shades and
    the text color; a <code>corner-*</code> class chooses how the border is drawn.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>btn</code> alone is a flat gray button. Add a <code>corner-*</code> class to give it its relief.`),
        ex(`<button class="btn">Flat</button>
<button class="btn corner-full">Full</button>
<button class="btn corner-void">Void</button>
<button class="btn corner-round">Round</button>`),
      ],
    },
    {
      id: 'colors',
      title: 'Colors',
      items: [
        p(`<code>btn-{color}</code> takes any color of your Tailwind theme.`),
        ex(`<button class="btn btn-red-500 corner-full">red-500</button>
<button class="btn btn-orange-400 corner-full">orange-400</button>
<button class="btn btn-lime-500 corner-full">lime-500</button>
<button class="btn btn-teal-600 corner-full">teal-600</button>
<button class="btn btn-blue-600 corner-full">blue-600</button>
<button class="btn btn-purple-700 corner-full">purple-700</button>
<button class="btn btn-zinc-900 corner-full">zinc-900</button>
<button class="btn btn-white corner-full">white</button>`),
        p(`Use brackets for a color that is not in the theme.`),
        ex(`<button class="btn btn-[#3c8527] corner-full">#3c8527</button>
<button class="btn btn-[#E15F40] corner-full">#E15F40</button>
<button class="btn btn-[rgb(66_18_32)] corner-full">rgb()</button>
<button class="btn btn-[oklch(0.8_0.15_200)] corner-full">oklch()</button>`),
        p(`Named theme colors work too. When the theme also defines a <code>-content</code> color, it becomes the text color.`),
        ex(`<button class="btn btn-primary corner-full">primary</button>
<button class="btn btn-secondary corner-full">secondary</button>`),
      ],
    },
    {
      id: 'corners',
      title: 'Borders',
      items: [
        p(`The same button with each border style. All of them take the same room on screen, so they can be mixed in one row.`),
        ex(`<button class="btn btn-[#3c8527]">none</button>
<button class="btn btn-[#3c8527] corner-full">corner-full</button>
<button class="btn btn-[#3c8527] corner-void">corner-void</button>
<button class="btn btn-[#3c8527] corner-round">corner-round</button>
<button class="btn btn-[#3c8527] corner-x">corner-x</button>
<button class="btn btn-[#3c8527] corner-y">corner-y</button>`),
        p(`<code>corner-reverse</code> inverts the light: use it for a pressed or selected state.`),
        ex(`<button class="btn btn-indigo-600 corner-full">raised</button>
<button class="btn btn-indigo-600 corner-full corner-reverse">pressed</button>
<button class="btn btn-indigo-600 corner-round">raised</button>
<button class="btn btn-indigo-600 corner-round corner-reverse">pressed</button>`),
        p(`A round button can be rounder: add <code>corner-round-3</code>, <code>corner-round-4</code> or <code>corner-round-5</code> to <code>corner-round</code>. The button keeps its height. See <a href="/docs/corners#round">Corners</a>.`),
        ex(`<button class="btn btn-[#3c8527] corner-round">corner-round</button>
<button class="btn btn-[#3c8527] corner-round corner-round-3">corner-round-3</button>
<button class="btn btn-[#3c8527] corner-round corner-round-4">corner-round-4</button>
<button class="btn btn-[#3c8527] corner-round corner-round-5">corner-round-5</button>
<button class="btn btn-lg btn-[#3c8527] corner-round corner-round-5">btn-lg</button>`),
        p(`Repaint the border, entirely or one side at a time.`),
        ex(`<button class="btn btn-amber-400 corner-full corner-black">corner-black</button>
<button class="btn btn-amber-400 corner-void corner-[#421220]">void + color</button>
<button class="btn btn-[#FBEACE] corner-x corner-bottom-[#f3bb62]">thick bottom</button>
<button class="btn btn-zinc-800 corner-full corner-tr-fuchsia-400">two sides</button>`),
      ],
    },
    {
      id: 'sizes',
      title: 'Sizes',
      items: [
        p(`Four heights, from 32px to 56px. <code>btn-md</code> is the default.`),
        ex(`<button class="btn btn-xs btn-rose-600 corner-full">btn-xs</button>
<button class="btn btn-sm btn-rose-600 corner-full">btn-sm</button>
<button class="btn btn-md btn-rose-600 corner-full">btn-md</button>
<button class="btn btn-lg btn-rose-600 corner-full">btn-lg</button>`),
        ex(`<button class="btn btn-xs btn-rose-600 corner-round">btn-xs</button>
<button class="btn btn-sm btn-rose-600 corner-round">btn-sm</button>
<button class="btn btn-md btn-rose-600 corner-round">btn-md</button>
<button class="btn btn-lg btn-rose-600 corner-round">btn-lg</button>`),
        p(`Sizes accept responsive variants. This button is small on a phone and large from the <code>md</code> breakpoint.`),
        ex(`<button class="btn btn-sm md:btn-lg btn-rose-600 corner-full">Resize the window</button>`),
      ],
    },
    {
      id: 'outline',
      title: 'Outline',
      items: [
        p(`<code>btn-outline</code> draws only the frame in the button color and fills it on hover.`),
        ex(`<button class="btn btn-outline">default</button>
<button class="btn btn-outline btn-red-500">red-500</button>
<button class="btn btn-outline btn-[#3c8527]">#3c8527</button>
<button class="btn btn-outline btn-blue-600 btn-sm">small</button>
<button class="btn btn-outline btn-primary">primary</button>`),
        p(`With <code>corner-full</code> or <code>corner-round</code>, the lines of the corner are the frame: they carry the four shades of the color, and <code>corner-round</code> gives its stepped outline, in any size. Hover fills the whole shape. <code>[--pix-border-contrast:0]</code> keeps the lines in the button color itself.`),
        ex(`<button class="btn btn-outline btn-[#E15F40] corner-round">corner-round</button>
<button class="btn btn-outline btn-[#E15F40] corner-round corner-round-4">corner-round-4</button>
<button class="btn btn-outline btn-[#E15F40] corner-round [--pix-border-contrast:0]">one color</button>
<button class="btn btn-outline btn-[#E15F40] corner-full">corner-full</button>`),
      ],
    },
    {
      id: 'square',
      title: 'Square and icons',
      items: [
        p(`<code>btn-square</code> makes the width equal to the height, for a single icon or letter.`),
        ex(`<button class="btn btn-square btn-xs btn-[#E15F40] corner-full">A</button>
<button class="btn btn-square btn-sm btn-[#E15F40] corner-full">B</button>
<button class="btn btn-square btn-[#E15F40] corner-full">${heart}</button>
<button class="btn btn-square btn-lg btn-[#E15F40] corner-full">${plus}</button>
<button class="btn btn-square btn-[#E15F40] corner-void">${heart}</button>
<button class="btn btn-square btn-outline btn-[#C92F53]">${arrow}</button>`),
        p(`An SVG inside a button takes the text color. Put it before or after the label; the gap is built in.`),
        ex(`<button class="btn btn-pink-600 corner-full">${heart} Like</button>
<button class="btn btn-sky-600 corner-round">Next ${arrow}</button>
<button class="btn btn-yellow-300 corner-full">${plus} New game</button>`),
      ],
    },
    {
      id: 'states',
      title: 'States',
      items: [
        p(`Hover darkens the fill. A press sinks the button: it moves down by one border size, in one step, and its fill gets a little darker. The border keeps its shades and nothing is scaled, so the pixels stay sharp. <a href="#press">Changing the press</a> shows other ways to react.`),
        ex(`<button class="btn btn-emerald-600 corner-full">Hover and press me</button>
<button class="btn btn-emerald-600 corner-round">Hover and press me</button>`),
        p(`The color classes accept variants, so the hover, focus or active color is yours to choose.`),
        ex(`<button class="btn btn-slate-600 hover:btn-emerald-500 corner-full">hover:btn-emerald-500</button>
<button class="btn btn-slate-600 focus:btn-fuchsia-600 corner-full">focus:btn-fuchsia-600</button>
<button class="btn btn-slate-600 active:btn-red-600 corner-full">active:btn-red-600</button>`),
        p(`Reach a button with the Tab key and it gets a ring in its own color, outside the border. <code>--pix-focus-color</code> changes the color of the ring, for one button or for the whole site.`),
        ex(`<button class="btn btn-emerald-600 corner-full">Tab to me</button>
<button class="btn btn-emerald-600 corner-round">Then to me</button>
<button class="btn btn-outline btn-emerald-600">Outline too</button>
<button class="btn btn-emerald-600 corner-full [--pix-focus-color:#421220]">Dark ring</button>`),
        p(`A disabled button is faded, shows the "not allowed" cursor and no longer reacts to hover or press. A link cannot be disabled: give it <code>aria-disabled="true"</code> for the same look (and take its <code>href</code> away, the attribute alone does not stop the click).`),
        ex(`<button class="btn btn-emerald-600 corner-full" disabled>Disabled</button>
<button class="btn btn-emerald-600 corner-round" disabled>Disabled</button>
<button class="btn btn-outline btn-emerald-600" disabled>Disabled</button>
<a class="btn btn-emerald-600 corner-full" aria-disabled="true">Link</a>`),
        p(`The built-in look is a starting point: Tailwind's <code>disabled:</code> variant adds to it.`),
        ex(`<button class="btn btn-emerald-600 corner-full disabled:grayscale" disabled>Gray when disabled</button>`),
      ],
    },
    {
      id: 'press',
      title: 'Changing the press',
      items: [
        p(`By default a pressed button sinks by one border size and its fill gets darker. You can change how far it goes with <code>--pix-btn-press</code>, and what its border does with the <code>active:</code> variant.`),
        ex(`<button class="btn btn-emerald-600 corner-full">default</button>
<button class="btn btn-emerald-600 corner-full [--pix-btn-press:0px]">stays in place</button>
<button class="btn btn-emerald-600 corner-full [--pix-btn-press:6px]">goes deeper</button>`),
        p(`<code>active:corner-reverse</code> flips the light for as long as the button is held, the way <code>corner-reverse</code> does for good. With <code>[--pix-btn-press:0px]</code> the button stays in place and only its relief changes; without it, the two effects add up.`),
        ex(`<button class="btn btn-[#E15F40] corner-full active:corner-reverse [--pix-btn-press:0px]">light flips</button>
<button class="btn btn-[#E15F40] corner-round active:corner-reverse [--pix-btn-press:0px]">light flips</button>
<button class="btn btn-[#E15F40] corner-full active:corner-reverse">flips and sinks</button>`),
        p(`<a href="/docs/customization#border-contrast"><code>--pix-border-contrast</code></a> can change on press too. At <code>0</code> the relief disappears and the button goes flat.`),
        ex(`<button class="btn btn-sky-600 corner-full active:[--pix-border-contrast:0]">flat when pressed</button>
<button class="btn btn-sky-600 corner-void active:[--pix-border-contrast:0] [--pix-btn-press:0px]">flat, in place</button>
<button class="btn btn-sky-600 corner-full active:[--pix-border-contrast:1.25]">stronger relief</button>`),
        p(`To make one of these the rule for a whole project, set the variable once, or give the combination a class name of your own.`),
        code(`/* every button stays in place */
@theme {
  --pix-btn-press: 0px;
}

/* your own press style: <button class="btn btn-flip corner-full"> */
@utility btn-flip {
  --pix-btn-press: 0px;
  @apply active:corner-reverse;
}`, 'css'),
        ex(`<button class="btn btn-flip btn-[#E15F40] corner-full">btn-flip</button>
<button class="btn btn-flip btn-[#421220] corner-round">btn-flip</button>`),
      ],
    },
    {
      id: 'depth',
      title: 'On a base',
      items: [
        p(`<code>btn-depth</code> stands the button on a base: a dark band under it, two border sizes tall. A press pushes the button into the base, which gets shorter.`),
        ex(`<button class="btn btn-red-500 corner-full btn-depth">full</button>
<button class="btn btn-emerald-600 corner-void btn-depth">void</button>
<button class="btn btn-blue-600 corner-round btn-depth">round</button>
<button class="btn btn-yellow-300 corner-full btn-depth btn-square">${plus}</button>
<button class="btn btn-red-500 corner-full btn-depth" disabled>disabled</button>`),
        p(`<code>--pix-btn-depth</code> is the height of the base and <code>--pix-btn-depth-color</code> its color, a dark shade of the button by default. Give <code>--pix-btn-press</code> the same value as the depth and the button goes all the way down.`),
        ex(`<button class="btn btn-[#3c8527] corner-full btn-depth [--pix-btn-depth:3px]">3px</button>
<button class="btn btn-[#3c8527] corner-full btn-depth">default</button>
<button class="btn btn-[#3c8527] corner-full btn-depth [--pix-btn-depth:12px]">12px</button>
<button class="btn btn-[#3c8527] corner-full btn-depth [--pix-btn-depth:12px] [--pix-btn-press:12px]">all the way down</button>
<button class="btn btn-[#3c8527] corner-full btn-depth [--pix-btn-depth-color:#421220]">own color</button>`),
        note(`The base takes room under the button, as a bottom margin of its height: in a centered row, a button with a base sits a little higher than one without. <code>btn-outline</code> has no base.`),
      ],
    },
    {
      id: 'elements',
      title: 'On any element',
      items: [
        p(`<code>btn</code> is only a class. Use it on a link, a label or a form input.`),
        ex(`<a href="#" class="btn btn-violet-600 corner-full">a link</a>
<label class="btn btn-violet-600 corner-full"><input type="checkbox" class="accent-white" /> a label</label>
<input type="submit" value="an input" class="btn btn-violet-600 corner-full" />`),
      ],
    },
    {
      id: 'layout',
      title: 'Width and groups',
      items: [
        p(`Size and place a button with ordinary utilities.`),
        ex(
          `<button class="btn btn-cyan-700 corner-full w-full">w-full</button>
<button class="btn btn-cyan-700 corner-full w-48">w-48</button>
<button class="btn btn-cyan-700 corner-full px-16">px-16</button>`,
          { stage: 'flex-col' },
        ),
        p(`Buttons with <code>corner-full</code> touch without a gap, which makes a segmented control. Mark the selected one with <code>corner-reverse</code>.`),
        ex(
          `<div class="flex">
  <button class="btn btn-sm btn-stone-500 corner-full">Easy</button>
  <button class="btn btn-sm btn-stone-500 corner-full corner-reverse">Normal</button>
  <button class="btn btn-sm btn-stone-500 corner-full">Hard</button>
</div>`,
        ),
      ],
    },
    {
      id: 'text',
      title: 'Text',
      items: [
        p(`Labels are uppercase, medium weight, with wide letter spacing. Override any of it with utilities, or switch to a pixel font.`),
        ex(`<button class="btn btn-orange-600 corner-full">Default</button>
<button class="btn btn-orange-600 corner-full normal-case tracking-normal">Normal case</button>
<button class="btn btn-orange-600 corner-full font-cube text-xl">Cube font</button>
<button class="btn btn-orange-600 corner-full font-cube-bold">Cube bold</button>`),
        note(`The text color is chosen automatically from the button color. See <a href="/docs/customization#contrast">Automatic text color</a> to tune or override it.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['btn', 'base class'],
            ['btn-{color}', 'color: theme color, <code>btn-[#hex]</code> or named color with optional <code>-content</code>'],
            ['btn-xs / btn-sm / btn-md / btn-lg', 'height and font size'],
            ['btn-outline', 'frame only, filled on hover'],
            ['btn-square', 'width equal to the height'],
            ['btn-depth', 'stands on a base, pushed in by a press'],
            ['disabled / aria-disabled="true"', 'attributes, not classes: faded, no hover or press'],
            ['corner-full / corner-void / corner-round / corner-x / corner-y', 'border style'],
            ['corner-round-3 / corner-round-4 / corner-round-5', 'with <code>corner-round</code>: a wider corner'],
            ['corner-reverse', 'inverted light, pressed look; <code>active:corner-reverse</code> for the time of a press'],
            ['corner-{color}', 'border color, also per side: <code>corner-top-{color}</code>...'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-btn-value', 'gray-600', 'button color'],
            ['--pix-btn-fg', 'automatic', 'text color'],
            ['--pix-border-contrast', '1', 'strength of the border relief, see <a href="/docs/customization#border-contrast">Border relief</a>'],
            ['--pix-base-height', '3rem', 'height'],
            ['--pix-btn-font-size', '1rem', 'font size'],
            ['--pix-btn-transition-duration', '0.2s', 'hover transition'],
            ['--pix-btn-press', 'one border size', 'how far a pressed button moves down, <code>0px</code> to stay in place'],
            ['--pix-btn-depth', 'two border sizes', 'height of the base of <code>btn-depth</code>'],
            ['--pix-btn-depth-color', '65% darker', 'color of the base of <code>btn-depth</code>'],
            ['--pix-focus-color', 'the button color', 'color of the keyboard focus ring'],
          ],
        ),
      ],
    },
  ],
};
