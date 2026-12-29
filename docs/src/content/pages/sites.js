import { p, note, siteExplorer } from '../helpers';
import { sites } from '../sites';

export default {
  slug: 'sites',
  title: 'Example sites',
  lead: `<p>Whole landing pages made with the library, each for another public and in
    another style: a game, a sailing school, a bakery, a developer tool, a game server,
    a game jam, a desktop app and a portfolio. Pick one, try it at the width of a phone, open it in full page and
    copy what you need.</p>`,
  sections: [
    {
      id: 'explorer',
      title: 'The sites',
      items: [
        p(`Every site is plain HTML with Tailwind utilities and the classes of the library:
          no JavaScript of its own. Menus, tabs, dialogs, price switches and accordions are checkboxes,
          radio buttons and <code>details</code>. The preview below is the real page, not a picture.`),
        siteExplorer(sites),
      ],
    },
    {
      id: 'how',
      title: 'How they are made',
      items: [
        p(`A site is one page and one theme. The page only names colors by their role
          (<code>bg-page</code>, <code>btn-primary</code>, <code>corner-neutral</code>,
          <code>text-muted</code>), and the <code>@theme</code> block of its <code>app.css</code>
          gives each role a value. Change the block and the same page becomes another site:
          this is explained in <a href="/docs/theming">Theming</a>.`),
        p(`The titles use <code>font-display</code> and the text <code>font-sans</code>, two more
          names of the theme. The pixel fonts are the ones of the <a href="/docs/fonts">Fonts</a> page.
          The corner color of everything that does not ask for another one comes from the four
          <code>--pix-color-*</code> variables, and the thickness of the lines from
          <code>--pix-border-size</code>: see <a href="/docs/customization">Customization</a>.`),
        note(`The names, people, prices and reviews of these sites are invented, and the pictures
          are drawn for them by scripts of the documentation (<code>docs/tools/site-art.mjs</code> and the
          <code>site-art-*.mjs</code> files next to it).
          Links and forms lead nowhere.`),
      ],
    },
  ],
};
