import { p, ex, table } from '../helpers';

export default {
  slug: 'timeline',
  title: 'Timeline',
  lead: `<p>A list of events down a line: a square for each, the text beside
    it. For a changelog, a history, a roadmap.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`Each child of a <code>timeline</code> is an event. <code>timeline-time</code> is the small text of the date and <code>timeline-title</code> the title; the rest is free.`),
        ex(
          `<ul class="timeline timeline-[#421220] w-full max-w-sm">
  <li>
    <time class="timeline-time">Day 1</time>
    <h3 class="timeline-title">Punched a tree</h3>
    <p class="text-sm">And made a crafting table out of it.</p>
  </li>
  <li>
    <time class="timeline-time">Day 2</time>
    <h3 class="timeline-title">Found iron</h3>
  </li>
  <li>
    <time class="timeline-time">Day 5</time>
    <h3 class="timeline-title">Lost everything in lava</h3>
    <p class="text-sm">Never dig straight down.</p>
  </li>
</ul>`,
        ),
      ],
    },
    {
      id: 'current',
      title: 'The current event',
      items: [
        p(`<code>aria-current="true"</code>, or the class <code>timeline-active</code>, puts a frame around the square of an event. <code>timeline-{color}</code> is the color.`),
        ex(
          `<ol class="timeline timeline-[#3c8527] w-full max-w-sm">
  <li>
    <span class="timeline-time">v1.0</span>
    <p class="timeline-title">First release</p>
  </li>
  <li aria-current="true">
    <span class="timeline-time">v1.1 <span class="notif notif-[#3c8527] text-xs">now</span></span>
    <p class="timeline-title">Tabs, modal and menu</p>
  </li>
  <li class="opacity-60">
    <span class="timeline-time">Later</span>
    <p class="timeline-title">More frames</p>
  </li>
</ol>`,
        ),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['timeline', 'the list; each child is an event'],
            ['timeline-time', 'small text of the date'],
            ['timeline-title', 'title of an event'],
            ['timeline-active', 'on an event: framed, like <code>aria-current</code>'],
            ['timeline-{color}', 'color of the squares'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-timeline-value', 'gray-600', 'the squares, set by <code>timeline-{color}</code>'],
            ['--pix-timeline-line', 'the color, 35%', 'the line'],
            ['--pix-timeline-size', '4 pixels', 'side of a square'],
            ['--pix-timeline-offset', '0.375rem', 'how far down the square is, to sit on the first line of text'],
          ],
        ),
      ],
    },
  ],
};
