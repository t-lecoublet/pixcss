/*
 * The example sites of /docs/sites. A site is data:
 *   slug, name       address (/docs/sites/<slug>) and title
 *   kind, audience   what it is and who it is for (shown in the explorer)
 *   about            one sentence
 *   uses             slugs of the doc pages of the components it is made of
 *   theme            its @theme: CSS variables, applied to the page as they are
 *   html             the page: plain HTML with the classes of the library
 * The pictures are the SVG files of public/sites, drawn by tools/site-art.mjs
 * and the site-art-<site>.mjs files next to it.
 */
import emberfall from './emberfall';
import blockhaven from './blockhaven';
import pixelAndCrumb from './pixel-and-crumb';
import nori from './nori';
import neonJam from './neon-jam';
import marlowFinch from './marlow-finch';
import saltwind from './saltwind';
import tilewright from './tilewright';

export const sites = [emberfall, saltwind, pixelAndCrumb, nori, blockhaven, neonJam, tilewright, marlowFinch];

export const findSite = (slug) => sites.find((site) => site.slug === slug);

/** The site before and the site after, around the list. */
export function siteNeighbours(slug) {
  const i = sites.findIndex((site) => site.slug === slug);
  const at = (n) => sites[(n + sites.length) % sites.length];
  return { previous: at(i - 1), next: at(i + 1) };
}

/** The app.css of a site: the two imports and its theme. */
export function siteCss(site) {
  const lines = Object.entries(site.theme).map(([name, value]) => `  ${name}: ${value};`);
  return `@import "tailwindcss";\n@import "pixcss";\n\n@theme {\n${lines.join('\n')}\n}`;
}

/** The colors that tell a site from the others, for the dots of its tile. */
export const sitePalette = (site) =>
  ['page', 'surface', 'primary', 'secondary', 'accent', 'neutral'].map((name) => site.theme[`--color-${name}`]);
