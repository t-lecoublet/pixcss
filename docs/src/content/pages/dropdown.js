import { p, ex, note, table } from '../helpers';

export default {
  slug: 'dropdown',
  title: 'Dropdown',
  lead: `<p>Something that opens under a button: a <a href="/docs/menu">menu</a>,
    a card, a form. No JavaScript: the browser opens and closes it.</p>`,
  sections: [
    {
      id: 'details',
      title: 'With details',
      items: [
        p(`The simplest one is a <code>&lt;details&gt;</code>: the <code>summary</code> is the button, <code>dropdown-content</code> is what opens. A click opens it, a second click closes it.`),
        ex(
          `<details class="dropdown">
  <summary class="btn btn-[#421220] corner-full">Game</summary>
  <ul class="dropdown-content menu corner-full corner-[#421220] bg-white w-48">
    <li><a href="#details">Save</a></li>
    <li><a href="#details">Load</a></li>
    <li><a href="#details">Quit</a></li>
  </ul>
</details>`,
          { stage: 'items-start min-h-64' },
        ),
      ],
    },
    {
      id: 'focus',
      title: 'With the focus',
      items: [
        p(`A dropdown that is not a <code>details</code> opens while the focus is inside it, so it closes by itself on a click anywhere else. The button is a <code>div</code> with <code>tabindex="0"</code> and <code>role="button"</code>: Safari does not give the focus to a real <code>&lt;button&gt;</code> on a click.`),
        ex(
          `<div class="dropdown">
  <div tabindex="0" role="button" class="btn btn-[#E15F40] corner-full">Profile</div>
  <ul tabindex="-1" class="dropdown-content menu corner-full corner-[#421220] bg-white w-48">
    <li><a href="#focus">Skin</a></li>
    <li><a href="#focus">Friends</a></li>
    <li><a href="#focus">Log out</a></li>
  </ul>
</div>`,
          { stage: 'items-start min-h-64' },
        ),
      ],
    },
    {
      id: 'hover',
      title: 'On hover',
      items: [
        p(`<code>dropdown-hover</code> also opens it under the pointer. It still opens with the keyboard focus, and the gap between the button and the content does not close it.`),
        ex(
          `<div class="dropdown dropdown-hover">
  <div tabindex="0" role="button" class="btn btn-[#3c8527] corner-round">Hover me</div>
  <div tabindex="-1" class="dropdown-content card card-[#421220] p-4 w-56">
    <h3 class="font-cube-bold text-lg">Any content</h3>
    <p class="text-sm">A card, a form, a picture.</p>
  </div>
</div>`,
          { stage: 'items-start min-h-44' },
        ),
      ],
    },
    {
      id: 'place',
      title: 'Placement',
      items: [
        p(`The content opens under the button, aligned on its start. <code>dropdown-end</code> aligns it on the other side, <code>dropdown-top</code>, <code>dropdown-left</code> and <code>dropdown-right</code> change the side. <code>dropdown-open</code> forces it open.`),
        ex(
          `<div class="dropdown dropdown-open dropdown-right max-sm:self-start">
  <div tabindex="0" role="button" class="btn btn-sm corner-full">Right</div>
  <div class="dropdown-content corner-full corner-[#421220] bg-white p-2 text-sm">dropdown-right</div>
</div>
<div class="dropdown dropdown-open dropdown-top dropdown-end">
  <div tabindex="0" role="button" class="btn btn-sm corner-full">Top, end</div>
  <div class="dropdown-content corner-full corner-[#421220] bg-white p-2 text-sm">dropdown-top dropdown-end</div>
</div>`,
          { stage: 'items-end justify-around min-h-32 max-sm:flex-col max-sm:gap-14' },
        ),
        note(`The content is placed from its button and does not look at the edges of the window: near an edge, pick the side that has room. It is above the page with <code>--pix-dropdown-z-index</code> (50).`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['dropdown', 'the wrapper: a <code>details</code>, or any element'],
            ['dropdown-content', 'what opens'],
            ['dropdown-hover', 'also opens under the pointer'],
            ['dropdown-open', 'forced open'],
            ['dropdown-end', 'aligned on the end of the button'],
            ['dropdown-top / dropdown-left / dropdown-right', 'side it opens on'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-dropdown-gap', '--pix-border-size', 'space between the button and the content'],
            ['--pix-dropdown-z-index', '50', 'stacking order of the content'],
          ],
        ),
      ],
    },
  ],
};
