import { p, ex, table } from '../helpers';

export default {
  slug: 'notif',
  title: 'Notif',
  lead: `<p>A small uppercase label: a badge, a tag, a status, a counter.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>notif</code> is a light gray label that fits its text.`),
        ex(`<span class="notif">default</span>
<span class="notif notif-shadow">notif-shadow</span>
<span class="notif notif-widest">notif-widest</span>
<span class="notif notif-shadow notif-widest">both</span>`),
      ],
    },
    {
      id: 'colors',
      title: 'Colors',
      items: [
        p(`<code>notif-{color}</code> sets the background. The text turns black or white to stay readable, and the shadow of <code>notif-shadow</code> is a darker shade of the same color.`),
        ex(`<span class="notif notif-red-500 notif-shadow">red-500</span>
<span class="notif notif-orange-400 notif-shadow">orange-400</span>
<span class="notif notif-lime-400 notif-shadow">lime-400</span>
<span class="notif notif-emerald-600 notif-shadow">emerald-600</span>
<span class="notif notif-sky-500 notif-shadow">sky-500</span>
<span class="notif notif-violet-700 notif-shadow">violet-700</span>
<span class="notif notif-[#421220] notif-shadow">#421220</span>
<span class="notif notif-primary notif-shadow">primary</span>`),
      ],
    },
    {
      id: 'text',
      title: 'Text and size',
      items: [
        p(`The font size, case and font are utilities. Pixel fonts suit it well.`),
        ex(`<span class="notif notif-[#E15F40] text-xs">text-xs</span>
<span class="notif notif-[#E15F40] text-sm">text-sm</span>
<span class="notif notif-[#E15F40]">default</span>
<span class="notif notif-[#E15F40] text-xl">text-xl</span>
<span class="notif notif-[#E15F40] normal-case">Normal case</span>
<span class="notif notif-[#E15F40] font-cube">font-cube</span>
<span class="notif notif-[#E15F40] font-cube-bold">font-cube-bold</span>`),
      ],
    },
    {
      id: 'uses',
      title: 'In context',
      items: [
        p(`As a counter on the corner of a button:`),
        ex(
          `<div class="relative">
  <button class="btn btn-slate-700 corner-full">Inbox</button>
  <span class="notif notif-red-500 notif-shadow text-xs absolute -top-2 -right-3">3</span>
</div>
<div class="relative">
  <button class="btn btn-[#3c8527] corner-round">Quests</button>
  <span class="notif notif-yellow-300 notif-shadow text-xs font-cube absolute -top-3 -right-3">new</span>
</div>`,
          { stage: 'gap-10' },
        ),
        p(`As a status next to a title, or a row of tags:`),
        ex(
          `<h3 class="flex items-center gap-3 text-xl font-bold">
  Survival server
  <span class="notif notif-[#3c8527] notif-shadow text-sm">online</span>
</h3>
<div class="flex gap-2">
  <span class="notif notif-sky-600 text-sm font-cube">pvp</span>
  <span class="notif notif-amber-400 text-sm font-cube">economy</span>
  <span class="notif notif-fuchsia-600 text-sm font-cube">modded</span>
</div>`,
          { stage: 'flex-col' },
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
            ['notif', 'base class'],
            ['notif-{color}', 'background color, with automatic text color'],
            ['notif-shadow', 'hard 2px shadow in a darker shade'],
            ['notif-widest', 'wide letter spacing and a little padding'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-notif-value', '#d6d6d6', 'background color'],
            ['--pix-notif-default', 'none', 'color of the notifs inside an element when they have no color class; an alert sets it'],
            ['--pix-notif-fg', 'automatic', 'text color'],
            ['--pix-shadow', '40% darker', 'shadow color'],
          ],
        ),
      ],
    },
  ],
};
