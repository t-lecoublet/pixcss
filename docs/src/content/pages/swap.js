import { p, ex, note, table } from '../helpers';

export default {
  slug: 'swap',
  title: 'Swap',
  lead: `<p>Two things in one place: a click shows the other one. A sound
    button, a menu icon that becomes a cross, a text that flips. No
    JavaScript.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>swap</code> is a <code>label</code> around a checkbox and two children: <code>swap-on</code> is shown when the checkbox is checked, <code>swap-off</code> when it is not. The swap is as big as the bigger of the two.`),
        ex(
          `<label class="swap font-cube-bold text-3xl">
  <input type="checkbox" aria-label="Sound" />
  <span class="swap-on text-[#3c8527]">ON</span>
  <span class="swap-off text-[#E15F40]">OFF</span>
</label>`,
        ),
      ],
    },
    {
      id: 'flip',
      title: 'Turning',
      items: [
        p(`<code>swap-flip</code> closes one side and opens the other, in steps. The children can be anything, components included.`),
        ex(
          `<label class="swap swap-flip">
  <input type="checkbox" aria-label="Follow" />
  <span class="swap-on btn btn-[#3c8527] corner-full">Following</span>
  <span class="swap-off btn btn-outline btn-[#421220] corner-full">Follow</span>
</label>
<label class="swap swap-flip text-[#421220]">
  <input type="checkbox" aria-label="Menu" />
  <svg class="swap-on" width="35" height="35" viewBox="0 0 7 7" fill="currentColor" aria-hidden="true"><path d="M0 0h1v1h1v1h1v1h1V2h1V1h1V0h1v1H6v1H5v1H4v1h1v1h1v1h1v1H6V6H5V5H4V4H3v1H2v1H1v1H0V6h1V5h1V4h1V3H2V2H1V1H0z"/></svg>
  <svg class="swap-off" width="35" height="35" viewBox="0 0 7 7" fill="currentColor" aria-hidden="true"><path d="M0 1h7v1H0zM0 3h7v1H0zM0 5h7v1H0z"/></svg>
</label>`,
          { stage: 'items-center gap-10' },
        ),
      ],
    },
    {
      id: 'active',
      title: 'Without a checkbox',
      items: [
        p(`When a script of yours holds the state, drop the checkbox and add or remove <code>swap-active</code> on the swap.`),
        ex(
          `<button type="button" class="swap swap-active font-cube" aria-pressed="true">
  <span class="swap-on notif notif-[#3c8527]">Online</span>
  <span class="swap-off notif">Offline</span>
</button>`,
        ),
        note(`The checkbox is invisible but still there: the Tab key reaches it and the space bar swaps. Give it an <code>aria-label</code> that says what it switches.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['swap', 'the wrapper: a <code>label</code> around a checkbox'],
            ['swap-on', 'shown when checked'],
            ['swap-off', 'shown when not checked'],
            ['swap-flip', 'turns from one to the other'],
            ['swap-active', 'forces the "on" side, without a checkbox'],
          ],
        ),
      ],
    },
  ],
};
