import { p, ex, note, table } from '../helpers';

export default {
  slug: 'fieldset',
  title: 'Fieldset',
  lead: `<p>A titled panel for a group of fields: the legend is a name plate
    that sits across the top line of the panel.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>fieldset</code> goes on a <code>&lt;fieldset&gt;</code>; its <code>&lt;legend&gt;</code> becomes the plate. Inside, the fields are stacked and take the whole width. <code>fieldset-label</code> is the small text over a field, <code>fieldset-hint</code> the one under it.`),
        ex(
          `<fieldset class="fieldset fieldset-[#421220] corner-full corner-[#421220] bg-white w-full max-w-xs">
  <legend>Player</legend>
  <label class="fieldset-label" for="fieldset-name">Name</label>
  <input id="fieldset-name" class="input input-sm corner-full" value="Ada" />
  <p class="fieldset-hint">Shown to the other players.</p>
  <label class="fieldset-label" for="fieldset-mail">E-mail</label>
  <input id="fieldset-mail" type="email" class="input input-sm corner-full" placeholder="ada@example.com" />
</fieldset>`,
        ),
      ],
    },
    {
      id: 'any',
      title: 'On any element',
      items: [
        p(`It does not have to be a form: on any block, the plate is the child with <code>fieldset-legend</code>. Every corner style works, and <code>fieldset-{color}</code> colors the plate.`),
        ex(
          `<section class="fieldset fieldset-[#E15F40] corner-void corner-[#421220] bg-[#fbeace] w-64">
  <h3 class="fieldset-legend">Sound</h3>
  <label class="flex items-center gap-2"><input type="checkbox" class="checkbox checkbox-sm corner-full" checked /> Music</label>
  <label class="flex items-center gap-2"><input type="checkbox" class="checkbox checkbox-sm corner-full" /> Effects</label>
</section>
<section class="fieldset fieldset-[#3c8527] corner-round corner-round-2 corner-[#421220] w-64">
  <h3 class="fieldset-legend">Stats</h3>
  <p>Level 12, 340 xp.</p>
</section>`,
          { stage: 'items-start' },
        ),
        note(`Half the plate sticks out above the panel: the fieldset keeps a top margin for it (0.75rem), which <code>mt-*</code> replaces. A <code>disabled</code> fieldset disables all its fields, as in plain HTML.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['fieldset', 'the panel'],
            ['fieldset-legend', 'the plate, when it is not a <code>legend</code>'],
            ['fieldset-label', 'small text over a field'],
            ['fieldset-hint', 'small text under a field'],
            ['fieldset-{color}', 'color of the plate'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-fieldset-value', 'gray-600', 'the plate, set by <code>fieldset-{color}</code>'],
            ['--pix-fieldset-fg', 'black or white', 'text of the plate'],
            ['--pix-fieldset-padding', '1rem', 'padding of the panel'],
          ],
        ),
      ],
    },
  ],
};
