import { p, ex, note, table } from '../helpers';

export default {
  slug: 'join',
  title: 'Join',
  lead: `<p>Sticks buttons and fields together: one line between two
    neighbours instead of two.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>join</code> puts its children in a row and makes each one overlap the next by one border.`),
        ex(
          `<div class="join">
  <button class="btn btn-[#421220] corner-full">Easy</button>
  <button class="btn btn-[#421220] corner-full">Normal</button>
  <button class="btn btn-[#421220] corner-full">Hard</button>
</div>`,
        ),
      ],
    },
    {
      id: 'mixed',
      title: 'A field and a button',
      items: [
        ex(
          `<div class="join">
  <input class="input corner-full w-48" placeholder="Seed" aria-label="Seed" />
  <button class="btn btn-[#3c8527] corner-full">Generate</button>
</div>`,
        ),
        p(`A join is never wider than the place it is in. When the row gets too wide, on a phone for instance, the field gets narrower and the button keeps its text. Next to something else in a flex row, a join keeps its full width like any flex item: add <code>min-w-0</code> to it there.`),
      ],
    },
    {
      id: 'choice',
      title: 'A choice',
      items: [
        p(`With radio buttons in labels, the group picks one value without script. Tailwind's <code>has-checked:</code> variant colors the chosen one.`),
        ex(
          `<div class="join" role="radiogroup" aria-label="View">
  <label class="btn btn-sm corner-full has-checked:btn-[#E15F40]"><input type="radio" name="join-view" class="sr-only" checked /> Grid</label>
  <label class="btn btn-sm corner-full has-checked:btn-[#E15F40]"><input type="radio" name="join-view" class="sr-only" /> List</label>
  <label class="btn btn-sm corner-full has-checked:btn-[#E15F40]"><input type="radio" name="join-view" class="sr-only" /> Map</label>
</div>`,
        ),
      ],
    },
    {
      id: 'vertical',
      title: 'Vertical',
      items: [
        ex(
          `<div class="join join-vertical">
  <button class="btn btn-sm corner-void">Up</button>
  <button class="btn btn-sm corner-void">Stay</button>
  <button class="btn btn-sm corner-void">Down</button>
</div>`,
        ),
        note(`Made for <code>corner-full</code> and <code>corner-void</code>, whose borders are straight. Items with <code>corner-round</code> keep their own corners and only touch.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['join', 'the wrapper'],
            ['join-vertical', 'one under the other'],
            ['join-active', 'on an item: drawn over its neighbours, like the one under the pointer'],
          ],
        ),
      ],
    },
  ],
};
