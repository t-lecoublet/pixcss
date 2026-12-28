import { p, ex, note, table } from '../helpers';

export default {
  slug: 'steps',
  title: 'Steps',
  lead: `<p>The steps of a process: a numbered square for each, joined by a
    line. To show where the visitor is in an order, a quest, a tutorial.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>steps</code> goes on a list, <code>step</code> on each entry. The numbers are counted by the browser. Mark the current step with <code>aria-current="step"</code>: the ones before it are done by themselves.`),
        ex(
          `<ol class="steps steps-[#421220] w-full max-w-lg">
  <li class="step">Cart</li>
  <li class="step" aria-current="step">Address</li>
  <li class="step">Payment</li>
  <li class="step">Done</li>
</ol>`,
        ),
      ],
    },
    {
      id: 'done',
      title: 'Done steps and other signs',
      items: [
        p(`Without a current step, <code>step-done</code> marks the finished ones. <code>data-step</code> replaces the number of a step by any short text.`),
        ex(
          `<ol class="steps steps-[#3c8527] w-full max-w-lg">
  <li class="step step-done" data-step="✓">Wood</li>
  <li class="step step-done" data-step="✓">Stone</li>
  <li class="step" data-step="?">Iron</li>
  <li class="step" data-step="★">Diamond</li>
</ol>`,
        ),
      ],
    },
    {
      id: 'vertical',
      title: 'Vertical',
      items: [
        p(`<code>steps-vertical</code> stacks the steps, the text beside the square. A step can hold more than a word.`),
        ex(
          `<ol class="steps steps-vertical steps-[#E15F40] w-full max-w-sm">
  <li class="step">Gather wood</li>
  <li class="step" aria-current="step">
    <div>
      Build a crafting table
      <p class="text-xs font-normal leading-4">Four planks, in a square. Everything else starts there.</p>
    </div>
  </li>
  <li class="step">Craft a pickaxe</li>
</ol>`,
        ),
      ],
    },
    {
      id: 'looks',
      title: 'Sizes and colors',
      items: [
        p(`<code>steps-sm</code> to <code>steps-lg</code> set the side of the squares. <code>steps-{color}</code> is the color of the done steps; the ones to come are the same color, fainter.`),
        ex(
          `<ol class="steps steps-sm steps-[#421220] w-full max-w-md">
  <li class="step">Small</li>
  <li class="step" aria-current="step">Current</li>
  <li class="step">Next</li>
</ol>
<ol class="steps steps-lg steps-[#FFC565] font-cube w-full max-w-md">
  <li class="step">Large</li>
  <li class="step" aria-current="step">Yellow</li>
  <li class="step">Next</li>
</ol>`,
          { stage: 'flex-col' },
        ),
        note(`The steps only show a state. To move from one to the next, see the <a href="/docs/js-stepper">Stepper</a> recipe.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['steps', 'the list'],
            ['step', 'a step'],
            ['step-done', 'a finished step, when there is no current one'],
            ['steps-vertical', 'stacked'],
            ['steps-sm / steps-md / steps-lg', 'side of the squares'],
            ['steps-{color}', 'color of the done steps'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-steps-value', 'gray-600', 'done steps, set by <code>steps-{color}</code>'],
            ['--pix-steps-fg', 'black or white', 'number of a done step'],
            ['--pix-steps-idle', 'the color, 30%', 'steps to come'],
            ['--pix-steps-size', '2rem', 'side of a square'],
            ['--pix-steps-font-size', 'text-sm', 'size of the text, set by the size classes'],
          ],
        ),
      ],
    },
  ],
};
