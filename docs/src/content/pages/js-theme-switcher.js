import { p, ex, code, note } from '../helpers';

export default {
  slug: 'js-theme-switcher',
  title: 'Theme switcher',
  lead: `<p>Change the theme from a button and remember the choice. The themes
    themselves are CSS: the script only sets one attribute.</p>`,
  sections: [
    {
      id: 'demo',
      title: 'Switch a theme',
      items: [
        p(`This example uses the three themes of the <a href="/docs/theming#themes">Theming</a> page. Each button names its theme in a <code>data-set-theme</code> attribute; the script copies it to <code>data-theme</code> on the themed element.`),
        ex(
          `<div id="themed" class="w-full max-w-xl p-6 bg-surface text-surface-content corner-full corner-neutral flex flex-col gap-5">
  <div class="flex flex-wrap gap-2">
    <button class="btn btn-xs btn-neutral corner-full" data-set-theme="">Default</button>
    <button class="btn btn-xs btn-neutral corner-full" data-set-theme="forest">Forest</button>
    <button class="btn btn-xs btn-neutral corner-full" data-set-theme="night">Night</button>
  </div>
  <div class="flex flex-wrap items-center gap-3">
    <button class="btn btn-primary corner-full">Primary</button>
    <button class="btn btn-secondary corner-round">Secondary</button>
    <span class="notif notif-accent notif-shadow">accent</span>
    <input type="checkbox" checked class="toggle-classic toggle-primary corner-full" />
  </div>
</div>`,
          {
            js: `
// the element that carries the theme: use document.documentElement for the whole site
const themed = document.querySelector('#themed');

function setTheme(name) {
  if (name) themed.dataset.theme = name;
  else delete themed.dataset.theme;
  localStorage.setItem('theme', name);
}

themed.querySelectorAll('[data-set-theme]').forEach((button) => {
  button.addEventListener('click', () => setTheme(button.dataset.setTheme));
});

// restore the last choice
setTheme(localStorage.getItem('theme') || '');`,
          },
        ),
      ],
    },
    {
      id: 'site',
      title: 'For a whole site',
      items: [
        p(`Target <code>&lt;html&gt;</code> and run the restoring line as early as possible, in the <code>&lt;head&gt;</code>, so the page never flashes in the wrong theme.`),
        code(
          `<head>
  <script>
    document.documentElement.dataset.theme = localStorage.getItem('theme') || '';
  </script>
  <link rel="stylesheet" href="/style.css" />
</head>`,
          'xml',
        ),
        p(`To start from the visitor's system setting when nothing is saved yet:`),
        code(
          `const saved = localStorage.getItem('theme');
const dark = matchMedia('(prefers-color-scheme: dark)').matches;

document.documentElement.dataset.theme = saved ?? (dark ? 'night' : '');`,
          'js',
        ),
        note(`A toggle can do the same job without script when there are only two themes: <code>&lt;html class="has-[#dark:checked]:..."&gt;</code> is possible, but the choice is then lost on the next page.`),
      ],
    },
  ],
};
