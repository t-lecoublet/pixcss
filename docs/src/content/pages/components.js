import { p, list, gallery } from '../helpers';
import { categories, tiles } from '../components';

export default {
  slug: 'components',
  title: 'All components',
  lead: `<p>The ${tiles.length} components and utilities of the library at a glance. Each tile is the
    real thing, live: try it, then open its page for the variants and the code.</p>`,
  sections: [
    ...categories.map((category) => ({
      id: category.id,
      title: category.title,
      items: [gallery(category.tiles)],
    })),
    {
      id: 'more',
      title: 'Going further',
      items: [
        p(`The components are meant to be combined. Two more parts of the documentation show how:`),
        list([
          `<a href="/docs/recipe-forms">Recipes</a>: forms, feedback, stats, navigation and game screens built from the components above.`,
          `<a href="/docs/js-carousel">Extra JS</a>: a carousel, toasts, a dialog, a typewriter... to copy and paste when CSS is not enough.`,
        ]),
      ],
    },
  ],
};
