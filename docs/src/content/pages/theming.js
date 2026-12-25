import { p, ex, code, note, list, table } from '../helpers';

const names = ['primary', 'secondary', 'accent', 'neutral', 'info', 'success', 'warning', 'error'];

// One row per theme color, the same pieces on each row. The class names are
// built here, so style.css lists them for Tailwind with @source inline().
const row = (name) => `<div class="flex flex-wrap items-center gap-4">
  <span class="w-24 font-cube">${name}</span>
  <button class="btn btn-sm btn-${name} corner-full">btn</button>
  <button class="btn btn-sm btn-outline btn-${name}">outline</button>
  <span class="notif notif-${name} notif-shadow">notif</span>
  <input type="checkbox" checked class="toggle-classic toggle-${name} corner-full" />
  <input type="checkbox" checked class="checkbox checkbox-${name} corner-full" aria-label="checkbox" />
  <input type="radio" checked class="radio radio-${name}" aria-label="radio" />
  <div class="corner-full corner-${name} bg-white px-3 py-1">corner</div>
</div>`;

// the preview shows every row, the code panel prints the first one only
const matrix = names.map(row).join('\n');
const matrixCode = `${row('primary')}

<!-- same markup for ${names.slice(1).join(', ')} -->`;

const themed = (theme) => `<div ${theme ? `data-theme="${theme}" ` : ''}class="flex flex-wrap items-center gap-3 w-full p-4 bg-surface text-surface-content corner-full corner-neutral">
  <span class="w-20 font-cube">${theme || 'default'}</span>
  <button class="btn btn-sm btn-primary corner-full">primary</button>
  <button class="btn btn-sm btn-secondary corner-round">secondary</button>
  <button class="btn btn-sm btn-outline btn-accent">accent</button>
  <span class="notif notif-accent notif-shadow">notif</span>
  <input type="checkbox" checked class="toggle-classic toggle-primary corner-full" />
</div>`;

export default {
  slug: 'theming',
  title: 'Theming',
  lead: `<p>Give your colors a name once (<code>primary</code>, <code>secondary</code>,
    <code>error</code>...) and every component gets a matching variant:
    <code>btn-primary</code>, <code>notif-error</code>, <code>corner-secondary</code>.
    This page builds a complete theme, colors and variants in one file.</p>`,
  sections: [
    {
      id: 'name-colors',
      title: 'Name your colors',
      items: [
        p(`A theme color is a Tailwind theme variable called <code>--color-{name}</code>. Declare it in <code>@theme</code>, after the two imports. The names are yours; the ones below are a common set.`),
        code(`@import "tailwindcss";
@import "pixcss";

@theme {
  --color-primary: #e15f40;
  --color-secondary: #ffc565;
  --color-accent: #3c8527;
  --color-neutral: #421220;

  --color-info: #3b82c4;
  --color-success: #5aa02c;
  --color-warning: #f2b632;
  --color-error: #c92f53;
}`),
        p(`That is all it takes. No class is written by hand: the color utilities of the library accept any theme color, so the names above become variants of every component.`),
      ],
    },
    {
      id: 'variants',
      title: 'The variants you get',
      items: [
        p(`Each name works with each color class. One row per theme color:`),
        ex(matrixCode, { preview: matrix, stage: 'flex-col items-start! gap-5' }),
        table(
          ['Class', 'Effect'],
          [
            ['btn-{name}', 'button color, shades and text derived'],
            ['notif-{name}', 'label color, shadow derived'],
            ['toggle-{name}', 'active color of a toggle'],
            ['checkbox-{name} / radio-{name}', 'border and mark of a checkbox or a radio'],
            ['alert-{name}', 'border of a message, tint and text derived'],
            ['progress-{name}', 'bar color, track derived'],
            ['kbd-{name}', 'key color, shades and text derived'],
            ['card-{name}', 'border of a card'],
            ['code-{name}', 'code window: title bar, pale background and dark frame derived'],
            ['tooltip-{name}', 'bubble color; also <code>tooltip-bg-</code>, <code>tooltip-text-</code>, <code>tooltip-border-{name}</code>'],
            ['corner-{name}', 'border color; also <code>corner-top-{name}</code> and the three other sides'],
          ],
        ),
        p(`The status colors are made for messages and gauges:`),
        ex(
          `<div class="alert alert-success corner-full w-full max-w-lg" role="status">
  <span class="notif notif-shadow font-cube">ok</span>
  <p>alert-success</p>
</div>
<div class="alert alert-fill alert-error corner-full w-full max-w-lg" role="alert">
  <span class="notif font-cube">x</span>
  <p>alert-fill alert-error</p>
</div>
<progress class="progress progress-warning corner-full max-w-lg" value="60" max="100" aria-label="progress-warning"></progress>`,
          { stage: 'flex-col' },
        ),
        p(`They are theme colors for Tailwind too, so the usual utilities follow: <code>bg-primary</code>, <code>text-error</code>, <code>border-secondary</code>, <code>ring-accent</code>.`),
        ex(`<div class="bg-primary text-white px-4 py-2">bg-primary</div>
<div class="bg-white text-error px-4 py-2 border-[3px] border-error">text-error border-error</div>
<div class="bg-neutral text-secondary px-4 py-2">bg-neutral text-secondary</div>`),
      ],
    },
    {
      id: 'content',
      title: 'Text color on a theme color',
      items: [
        p(`The library picks black or white text by itself. To choose it, declare a second variable with the <code>-content</code> suffix: it is the color of what is written on top.`),
        code(`@theme {
  --color-primary: #e15f40;
  --color-primary-content: #ffffff;

  --color-secondary: #ffc565;
  --color-secondary-content: #421220;
}`),
        ex(`<button class="btn btn-secondary corner-full">secondary, with -content</button>
<button class="btn btn-warning corner-full">warning, automatic</button>
<span class="notif notif-neutral notif-shadow">neutral, with -content</span>
<span class="notif notif-info notif-shadow">info, automatic</span>`),
        p(`<code>btn-{name}</code>, <code>notif-{name}</code>, <code>tooltip-{name}</code>, <code>checkbox-{name}</code>, <code>kbd-{name}</code> and a filled <code>alert-{name}</code> read it. As a Tailwind color it also gives <code>text-primary-content</code>, for your own blocks.`),
      ],
    },
    {
      id: 'themes',
      title: 'Several themes',
      items: [
        p(`A theme is the same names with other values. Redefine the variables under a selector, here a <code>data-theme</code> attribute, and everything inside follows: the markup does not change.`),
        code(`[data-theme="forest"] {
  --color-primary: #2f6b3a;
  --color-primary-content: #f1f7e8;
  --color-secondary: #d9b23c;
  --color-secondary-content: #1d2a16;
  --color-accent: #8b5a2b;
  --color-neutral: #1d2a16;
  --color-surface: #eef4e2;
  --color-surface-content: #1d2a16;

  /* a theme can change the library's own variables too */
  --pix-border-size: 4px;
}

[data-theme="night"] {
  --color-primary: #8f7bff;
  --color-primary-content: #120f24;
  --color-secondary: #33d6c5;
  --color-accent: #ff6fb1;
  --color-neutral: #c9c3f0;
  --color-surface: #16122b;
  --color-surface-content: #e9e6ff;
}`),
        ex([themed(''), themed('forest'), themed('night')].join('\n'), { stage: 'flex-col' }),
        p(`Put the attribute on <code>&lt;html&gt;</code> to theme the whole site, or on any element to theme one area. For a dark mode that follows the system, use a media query instead of an attribute:`),
        code(`@media (prefers-color-scheme: dark) {
  :root {
    --color-primary: #8f7bff;
    --color-surface: #16122b;
    --color-surface-content: #e9e6ff;
  }
}`),
        note(`Switching the attribute from a button takes three lines of script: see <a href="/docs/js-theme-switcher">Theme switcher</a>.`),
      ],
    },
    {
      id: 'theme-variants',
      title: 'A variant per theme',
      items: [
        p(`Sometimes one element must differ in one theme. Declare a Tailwind variant for the theme next to its colors, and prefix any class with it.`),
        code(`@custom-variant forest (&:where([data-theme="forest"], [data-theme="forest"] *));
@custom-variant night (&:where([data-theme="night"], [data-theme="night"] *));`),
        ex(
          `<div class="flex items-center gap-3 p-4 bg-surface text-surface-content corner-full corner-neutral">
  <button class="btn btn-sm btn-primary night:btn-accent forest:font-cube corner-full">default</button>
</div>
<div data-theme="forest" class="flex items-center gap-3 p-4 bg-surface text-surface-content corner-full corner-neutral">
  <button class="btn btn-sm btn-primary night:btn-accent forest:font-cube corner-full">forest: cube font</button>
</div>
<div data-theme="night" class="flex items-center gap-3 p-4 bg-surface text-surface-content corner-full corner-neutral">
  <button class="btn btn-sm btn-primary night:btn-accent forest:font-cube corner-full">night: accent</button>
</div>`,
        ),
        note(`The three buttons carry the same classes. Theme variants apply to colors, sizes, fonts and the components themselves; keep the corner style of a component (<code>corner-full</code>, <code>corner-round</code>...) without a variant. See <a href="/docs/variants#tailwind-variants">Tailwind variants</a>.`),
      ],
    },
    {
      id: 'own-variants',
      title: 'Variants of your own',
      items: [
        p(`A theme color is one value. When a variant needs more (a text color that is not black or white, a border, a size), write it as a utility that sets the library's variables. It then behaves like a built-in class, Tailwind variants included.`),
        code(`/* a button variant: color + text */
@utility btn-danger {
  --pix-btn-value: var(--color-red-700);
  --pix-btn-fg: var(--color-red-50);
}

/* a border variant: the four sides at once */
@utility corner-ink {
  --pix-color-top: var(--color-neutral);
  --pix-color-right: var(--color-neutral);
  --pix-color-bottom: var(--color-neutral);
  --pix-color-left: var(--color-neutral);
}

/* a size variant */
@utility btn-xl {
  --pix-base-height: 4.5rem;
  --pix-btn-font-size: var(--text-2xl);
}`),
        ex(`<button class="btn btn-danger corner-full">btn-danger</button>
<button class="btn btn-outline btn-danger">outline</button>
<button class="btn btn-secondary corner-full corner-ink">corner-ink</button>
<button class="btn btn-slate-600 hover:btn-danger corner-full">hover:btn-danger</button>
<button class="btn btn-xl btn-accent corner-round">btn-xl</button>`),
        p(`The variables each component reads are listed in <a href="/docs/customization#reference">Customization</a>.`),
      ],
    },
    {
      id: 'one-file',
      title: 'Everything in one file',
      items: [
        p(`Keep the whole theme together: names, alternate themes, their variants and your own variants. This is a complete file, ready to adapt.`),
        code(`/* theme.css */
@import "tailwindcss";
@import "pixcss";

/* 1. names: every component gets btn-primary, notif-error, corner-accent... */
@theme {
  --color-primary: #e15f40;
  --color-primary-content: #ffffff;
  --color-secondary: #ffc565;
  --color-secondary-content: #421220;
  --color-accent: #3c8527;
  --color-neutral: #421220;
  --color-neutral-content: #fbeace;
  --color-surface: #fff8ea;
  --color-surface-content: #421220;

  --color-info: #3b82c4;
  --color-success: #5aa02c;
  --color-warning: #f2b632;
  --color-error: #c92f53;

  /* the library's global settings live here too */
  --pix-border-size: 3px;
  --pix-contrast-threshold: 0.72;
  --pix-border-contrast: 1;

  /* default border of plain elements with a corner-* class */
  --pix-color-top: var(--color-neutral);
  --pix-color-right: var(--color-neutral);
  --pix-color-bottom: var(--color-neutral);
  --pix-color-left: var(--color-neutral);
}

/* 2. another theme: same names, other values */
[data-theme="night"] {
  --color-primary: #8f7bff;
  --color-primary-content: #120f24;
  --color-secondary: #33d6c5;
  --color-accent: #ff6fb1;
  --color-neutral: #c9c3f0;
  --color-neutral-content: #16122b;
  --color-surface: #16122b;
  --color-surface-content: #e9e6ff;
}

/* 3. its Tailwind variant: night:btn-accent */
@custom-variant night (&:where([data-theme="night"], [data-theme="night"] *));

/* 4. variants of your own */
@utility btn-danger {
  --pix-btn-value: var(--color-error);
  --pix-btn-fg: #ffffff;
}`),
        list([
          `Step 1 is enough for most sites.`,
          `Steps 2 and 3 are only needed with more than one theme.`,
          `Step 4 is for variants that a single color cannot describe.`,
        ]),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['You write', 'You get'],
          [
            ['--color-{name}', 'the color classes of every component, and Tailwind\'s <code>bg-</code>, <code>text-</code>, <code>border-{name}</code>'],
            ['--color-{name}-content', 'the text color on <code>btn-</code>, <code>notif-</code>, <code>tooltip-</code>, <code>checkbox-</code>, <code>kbd-</code> and filled <code>alert-{name}</code>'],
            ['[data-theme="x"] { ... }', 'another theme, applied where the attribute is set'],
            ['@custom-variant x (...)', 'the <code>x:</code> prefix for classes that apply in that theme only'],
            ['@utility btn-{name} { ... }', 'a variant that sets several variables at once'],
          ],
        ),
      ],
    },
  ],
};
