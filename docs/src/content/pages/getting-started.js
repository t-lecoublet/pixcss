import { p, ex, code, note, list, table } from '../helpers';

export default {
  slug: 'getting-started',
  title: 'Getting started',
  lead: `<p>PIX CSS is a pixel-art component library for Tailwind CSS v4. It is plain CSS:
    no JavaScript plugin, no config file, nothing to build. You import one stylesheet and
    write classes.</p>`,
  sections: [
    {
      id: 'install',
      title: 'Install',
      items: [
        p(`You need a project that already runs <a href="https://tailwindcss.com/docs/installation" target="_blank" rel="noopener">Tailwind CSS v4</a>. Then add the package:`),
        code(`npm install pixcss`, 'plaintext'),
        p(`Import it in your main stylesheet, right after Tailwind:`),
        code(`@import "tailwindcss";
@import "pixcss";`),
        p(`That is the whole setup. The pixel fonts of these pages are optional and not in the package: <a href="/docs/fonts">Fonts</a> explains how to add them.`),
      ],
    },
    {
      id: 'first-component',
      title: 'Your first component',
      items: [
        p(`A component is one base class (<code>btn</code>), a color (<code>btn-red-500</code>) and a border style (<code>corner-full</code>). The color can be any color of your Tailwind theme or an arbitrary value.`),
        ex(`<button class="btn btn-red-500 corner-full">Play</button>
<button class="btn btn-[#3c8527] corner-round">Continue</button>
<button class="btn btn-outline btn-blue-500">Options</button>`),
        p(`From that single color the library derives the four border shades and picks a readable text color. You never write the shades yourself, unless you want to.`),
      ],
    },
    {
      id: 'how-to-read',
      title: 'How to read these pages',
      items: [
        p(`Every example shows the result on top and the exact markup that produced it below. The preview is rendered from the printed code, so what you copy is what you see.`),
        list([
          `<a href="/docs/variants">Variants</a> explains the logic shared by all components: border styles, the four sides, colors, sizes.`,
          `<a href="/docs/customization">Customization</a> lists the CSS variables and shows how to change them globally or locally.`,
          `<a href="/docs/theming">Theming</a> shows how to name your colors (primary, secondary...) and switch between themes.`,
          `<a href="/docs/recipe-forms">Recipes</a> and <a href="/docs/js-carousel">Extra JS</a> are ready-to-copy pieces built with the library.`,
          `Each component page ends with a table of its classes and variables.`,
        ]),
      ],
    },
    {
      id: 'browser-support',
      title: 'Browser support',
      items: [
        p(`PIX CSS targets the same browsers as Tailwind CSS v4: Chrome and Edge 111, Safari 16.4, Firefox 128, and later. The components are tested in these three old versions as well as in the current ones. Shades are computed with <code>color-mix()</code> and the automatic text color with relative color syntax.`),
        note(`Chrome and Edge 111 to 118 have no relative color syntax: there the automatic text color falls back to a fixed one, white on the colored components (button, notif, menu, table header, window bar, steps...) and black on the light ones (chat bubble, tabs, dock, key cap). Set the text color yourself (<code>text-black</code>, or the <code>--pix-*-fg</code> variable of the component) where the fallback is hard to read, if you support these versions.`),
      ],
    },
    {
      id: 'partial',
      title: 'Only what you use, and prefixes',
      items: [
        p(`Every class of the library is a Tailwind utility, like <code>flex</code> or <code>px-4</code>: Tailwind writes it to your CSS only when it finds it in your files. A project that uses the button and one corner style gets the button and that corner style, nothing else. With no class of the library in use, the import adds about 240 bytes.`),
        note(`Tailwind looks for class names as plain words. <code>input</code>, <code>code</code>, <code>details</code>, <code>card</code>, <code>table</code>, <code>menu</code>, <code>window</code>, <code>loading</code>, <code>range</code> or <code>steps</code> are words a project often contains (an <code>&lt;input&gt;</code> tag, the word "code" in a text), so their rules are usually written even when you do not use the component: 0.5 to 5 KB each before compression. They do nothing as long as no element carries the class.`),
        p(`To leave them out, name the components you do not use. Tailwind (4.1 or later) then never writes these classes:`),
        code(`@import "tailwindcss";
@import "pixcss";
@source not inline("input code details card alert progress sidebar menu table window range loading modal steps tabs");`, 'css', 'app.css'),
        p(`The components can also be imported one by one, after the two files every component relies on. It no longer saves weight; it only limits which class names exist.`),
        code(`@import "tailwindcss";
@import "pixcss/components/theme";
@import "pixcss/components/corner";
@import "pixcss/components/button";
@import "pixcss/components/input";`),
        p(`The file names are those of the components: <code>button</code>, <code>input</code>, <code>checkbox</code>, <code>radio</code>, <code>toggle</code>, <code>card</code>, <code>notif</code>, <code>alert</code>, <code>progress</code>, <code>kbd</code>, <code>tooltip</code>, <code>code</code>, <code>details</code>, <code>sidebar</code>, <code>menu</code>, <code>dropdown</code>, <code>join</code>, <code>tabs</code>, <code>modal</code>, <code>table</code>, <code>rating</code>, <code>range</code>, <code>dock</code>, <code>chat</code>, <code>fieldset</code>, <code>window</code>, <code>steps</code>, <code>timeline</code>, <code>loading</code>, <code>skeleton</code>, <code>divider</code>, <code>swap</code>, <code>indicator</code>, <code>toast</code>, <code>frame</code> and <code>fonts</code>.`),
        p(`With a Tailwind prefix (<code>@import "tailwindcss" prefix(tw)</code>), the classes of the library take the prefix like Tailwind's own, variants after it:`),
        code(`<button class="tw:btn tw:btn-red-500 tw:md:btn-lg tw:corner-full">Save</button>
<button class="tw:btn tw:btn-red-500 btn-outline">Cancel</button>`, 'xml'),
        note(`The names a component only reads keep their spelling under a prefix: <code>btn-outline</code>, <code>btn-square</code>, <code>btn-depth</code>, <code>notif-shadow</code>, <code>toggle-horizontal</code>, <code>tooltip-open</code>, <code>card-content</code>, <code>sidebar-side</code>... They are the "read by a component" row of the table on the Variants page.`),
      ],
    },
    {
      id: 'from-v3',
      title: 'Coming from the Tailwind 3 plugin',
      items: [
        p(`The JavaScript plugin is gone. Remove it from the <code>plugins</code> array of <code>tailwind.config.js</code> and import the stylesheet as shown above.`),
        list([
          `Sizes (<code>btn-sm</code>, <code>input-lg</code>) are now real utilities, so <code>md:btn-lg</code> works.`,
          `The important modifier moved to the end in Tailwind 4: <code>!flex</code> becomes <code>flex!</code>.`,
          `The fonts are no longer shipped: see <a href="/docs/fonts">Fonts</a>.`,
        ]),
        p(`A few names changed, so that the library no longer touches anything that does not carry one of its classes:`),
        table(
          ['Before', 'Now'],
          [
            ['<details>', '<code>&lt;details class="details"&gt;</code>: the class is needed'],
            ['content / title / tag', '<code>card-content</code> / <code>card-title</code> / <code>card-tag</code>, inside a card'],
            ['open / hide', '<code>tooltip-open</code> / <code>tooltip-hide</code>, on a tooltip'],
            ['static', '<code>sidebar-static</code>, on a sidebar'],
            ['tooltip-content="..."', '<code>data-tip="..."</code> (the old attribute is still read)'],
            ['cube-font / -bold / -mono', '<code>font-cube</code> / <code>-bold</code> / <code>-mono</code> (the old names still work)'],
            ['--header-color / --accent-color', '<code>--pix-code-header</code> / <code>--pix-code-accent</code>, on a code window'],
          ],
        ),
        list([
          `A code window is gray by default: <code>code-[#e15f40]</code> gives the former orange one.`,
          `Buttons, fields and toggles now have their own disabled and keyboard-focus styles.`,
        ]),
      ],
    },
    {
      id: 'licence',
      title: 'Licence',
      items: [
        p(`PIX CSS is free for any non-commercial use: personal projects, learning, teaching, the non-economic activities of non-profit organisations. It is not open source.`),
        p(`As soon as the library is used, directly or indirectly, to obtain money, goods, services or any other economic advantage, a paid commercial licence is needed <strong>before</strong> the use starts. That covers, among others:`),
        list([
          `a site or an app that sells or rents something, even if only some of its pages use the library;`,
          `a site with ads, affiliation, sponsorship, subscriptions or paid content;`,
          `a paid product: software, SaaS, game, theme, template, UI kit;`,
          `any use by or for a company or a freelancer, showcase sites and internal tools included;`,
          `paid work for a client.`,
        ]),
        note(`This is a summary. The only binding text is the <a href="https://github.com/t-lecoublet/PIXCSS/blob/main/LICENCE.md" target="_blank" rel="noopener">LICENCE.md</a> file of the repository, also shipped in the package. It lists the entities exempted from the fee. The prices of the commercial licence, and how to ask for one, are in <a href="https://github.com/t-lecoublet/PIXCSS/blob/main/TARIFS.md" target="_blank" rel="noopener">TARIFS.md</a>.`),
      ],
    },
  ],
};
