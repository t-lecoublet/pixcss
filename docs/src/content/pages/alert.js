import { p, ex, note, table } from '../helpers';

export default {
  slug: 'alert',
  title: 'Alert',
  lead: `<p>A framed message: a tip, a confirmation, a warning, an error. One
    color gives the border, the background and the text.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>alert</code> lays its content in a row. Add a border style, like on any component.`),
        ex(
          `<div class="alert corner-full w-full max-w-lg" role="status">
  <p>The game was saved 2 minutes ago.</p>
</div>`,
        ),
      ],
    },
    {
      id: 'colors',
      title: 'Colors',
      items: [
        p(`<code>alert-{color}</code> is the border. The background is a light tint of it and the text a dark shade, so one class is enough. A <code>notif</code> placed directly inside takes the same color and makes a good icon.`),
        ex(
          `<div class="alert alert-sky-600 corner-full w-full max-w-lg" role="status">
  <span class="notif notif-shadow font-cube">i</span>
  <p><strong>Tip.</strong> Press F3 to show the coordinates.</p>
</div>
<div class="alert alert-emerald-600 corner-full w-full max-w-lg" role="status">
  <span class="notif notif-shadow font-cube">ok</span>
  <p><strong>Saved.</strong> Your world is safe.</p>
</div>
<div class="alert alert-amber-500 corner-full w-full max-w-lg" role="status">
  <span class="notif notif-shadow font-cube">!</span>
  <p><strong>Low battery.</strong> Plug in your controller.</p>
</div>
<div class="alert alert-red-600 corner-full w-full max-w-lg" role="alert">
  <span class="notif notif-shadow font-cube">x</span>
  <p><strong>Connection lost.</strong> The server did not answer.</p>
</div>`,
          { stage: 'flex-col' },
        ),
        p(`Theme colors work too: <code>alert-primary</code>, <code>alert-error</code>. See <a href="/docs/theming">Theming</a>.`),
      ],
    },
    {
      id: 'fill',
      title: 'Filled',
      items: [
        p(`<code>alert-fill</code> uses the plain color as background. The text turns black or white to stay readable, and the notif inside is inverted.`),
        ex(
          `<div class="alert alert-fill alert-sky-600 corner-full w-full max-w-lg" role="status">
  <span class="notif font-cube">i</span>
  <p>A new quest is available at the tavern.</p>
</div>
<div class="alert alert-fill alert-amber-300 corner-full w-full max-w-lg" role="status">
  <span class="notif font-cube">!</span>
  <p>Your inventory is almost full.</p>
</div>
<div class="alert alert-fill alert-red-600 corner-full w-full max-w-lg" role="alert">
  <span class="notif font-cube">x</span>
  <p>You died. All your items were dropped.</p>
</div>`,
          { stage: 'flex-col' },
        ),
      ],
    },
    {
      id: 'borders',
      title: 'Border styles and colors',
      items: [
        p(`The three corner styles work, and the border follows the corner colors when you want it different from the alert.`),
        ex(
          `<div class="alert alert-[#3c8527] corner-full w-full max-w-lg" role="status">
  <p>corner-full</p>
</div>
<div class="alert alert-[#3c8527] corner-void w-full max-w-lg" role="status">
  <p>corner-void</p>
</div>
<div class="alert alert-[#3c8527] corner-round w-full max-w-lg" role="status">
  <p>corner-round</p>
</div>
<div class="alert alert-fill alert-[#421220] corner-void corner-[#E15F40] w-full max-w-lg" role="status">
  <p>alert-fill, with its own border color</p>
</div>
<div class="alert alert-[#E15F40] corner-full corner-transparent corner-left-[#E15F40] w-full max-w-lg" role="status">
  <p>One side only</p>
</div>`,
          { stage: 'flex-col' },
        ),
      ],
    },
    {
      id: 'content',
      title: 'Content',
      items: [
        p(`An alert is a flex row with its items centered. Push a button to the right with <code>ml-auto</code>.`),
        ex(
          `<div class="alert alert-fill alert-[#421220] corner-void corner-[#E15F40] w-full max-w-lg" role="status">
  <p>A new version is available.</p>
  <button class="btn btn-sm btn-[#E15F40] corner-full ml-auto">Update</button>
</div>
<div class="alert alert-red-600 corner-full w-full max-w-lg" role="alert">
  <span class="notif notif-shadow font-cube">x</span>
  <p>The save file could not be read.</p>
  <button class="btn btn-xs btn-red-600 corner-full ml-auto">Retry</button>
</div>`,
          { stage: 'flex-col' },
        ),
        p(`For a title and a longer text, group them in one element and align the icon to the top with <code>items-start</code>.`),
        ex(
          `<div class="alert alert-amber-500 corner-full items-start w-full max-w-lg" role="status">
  <span class="notif notif-shadow font-cube">!</span>
  <div>
    <h3 class="font-cube-bold text-lg">Storm coming</h3>
    <p>Find a shelter before nightfall. Crops left outside will be lost, and the roads to the north will be closed until morning.</p>
  </div>
</div>`,
        ),
        note(`Give the alert a role so screen readers announce it when it appears: <code>role="alert"</code> for an error that needs attention now, <code>role="status"</code> for the rest. For a message that appears and leaves by itself, see <a href="/docs/js-toast">Toast</a>.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['alert', 'the message box'],
            ['alert-{color}', 'its color: border, tinted background, dark text'],
            ['alert-fill', 'plain color as background, automatic text color'],
            ['corner-full / corner-void / corner-round', 'border style'],
            ['corner-{color}', 'border color, when it differs from the alert'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-alert-value', 'gray-600', 'the color, set by <code>alert-{color}</code>'],
            ['--pix-alert-fg', 'dark shade', 'text color'],
            ['--pix-alert-content', 'black or white', 'text color with <code>alert-fill</code>; a theme color with a <code>-content</code> sets it'],
            ['--pix-background-color', 'light tint', 'background'],
          ],
        ),
      ],
    },
  ],
};
