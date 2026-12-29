/*
 * What the <head> says about each page: title, description, address, and the
 * data a search engine reads (schema.org, as JSON-LD).
 *
 * Used twice, so that both say the same thing:
 *   - in the browser, setHead() on each navigation;
 *   - at build time, tools/seo.mjs writes one HTML file per page with these
 *     values already in it, plus sitemap.xml and robots.txt. A crawler or a
 *     link preview that does not run scripts reads those files.
 *
 * Nothing here touches `document` when the file is loaded: the build loads it
 * in Node.
 */
import { repo } from './content/links';

/** The address of the site, without a slash at the end. The only place it is written. */
export const siteUrl = 'https://pixcss.com';
export const siteName = 'PIX CSS';
export const siteTitle = 'PIX CSS - Pixelart CSS library for Tailwind 4';
export const siteDescription =
  'PIX CSS is a pixel-art component library for Tailwind CSS v4: plain CSS, no JavaScript plugin. Buttons, fields, toggles, cards, tooltips and more, in any color.';

/** The address of a page of the site ("/docs/button"); the home page keeps its slash. */
export const pageUrl = (path) => siteUrl + path;

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

/** The text of a piece of HTML: no tags, entities read, one space between words. */
export const plainText = (html = '') =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (whole, name) => {
      if (name[0] !== '#') return entities[name.toLowerCase()] ?? whole;
      const code = name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : whole;
    })
    .replace(/\s+/g, ' ')
    // a tag was replaced by a space: none before a comma or a full stop, none inside brackets
    .replace(/ ([,.;:!?)])/g, '$1')
    .replace(/\( /g, '(')
    .trim();

/** A description for a search result: whole sentences, about 200 characters at most. */
export function brief(text, max = 200) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max + 1);
  const sentence = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf(': '));
  if (sentence > max / 3) return cut.slice(0, sentence).trimEnd() + '.';
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + '…';
}

const website = { '@type': 'WebSite', '@id': `${siteUrl}/#site`, name: siteName, url: `${siteUrl}/` };

const crumbs = (...steps) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: steps.map(([name, path], index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: pageUrl(path),
  })),
});

/** The home page. */
export const homeHead = () => ({
  path: '/',
  title: siteTitle,
  description: siteDescription,
  data: [
    { '@context': 'https://schema.org', ...website, description: siteDescription, inLanguage: 'en' },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: siteName,
      description: siteDescription,
      url: `${siteUrl}/`,
      codeRepository: repo,
      programmingLanguage: 'CSS',
      runtimePlatform: 'Tailwind CSS 4',
    },
  ],
});

/** A page of the documentation (an entry of content/index.js). */
export const pageHead = (page) => {
  const path = `/docs/${page.slug}`;
  const description = brief(plainText(page.lead)) || siteDescription;
  // two pages are called "Toast": the component, and the one made with a script
  const name = page.group === 'Extra JS' ? `${page.title} (extra JS)` : page.title;
  return {
    path,
    title: `${name} - ${siteName}`,
    description,
    data: [
      {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: name,
        description,
        url: pageUrl(path),
        inLanguage: 'en',
        isPartOf: website,
      },
      page.slug === 'getting-started'
        ? crumbs([siteName, '/'], ['Docs', path])
        : crumbs([siteName, '/'], ['Docs', '/docs/getting-started'], [name, path]),
    ],
  };
};

/** An example site (an entry of content/sites/index.js). */
export const siteHead = (site) => {
  const path = `/docs/sites/${site.slug}`;
  const description = brief(site.about || siteDescription);
  return {
    path,
    title: `${site.name} - example site - ${siteName}`,
    description,
    data: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: `${site.name}, an example site made with ${siteName}`,
        description,
        url: pageUrl(path),
        inLanguage: 'en',
        isPartOf: website,
      },
      crumbs([siteName, '/'], ['Example sites', '/docs/sites'], [site.name, path]),
    ],
  };
};

/** An address with nothing behind it: search engines are told not to keep it. */
export const missingHead = () => ({
  title: `Page not found - ${siteName}`,
  description: siteDescription,
  noindex: true,
  data: [],
});

/** JSON-LD for a <script> element: "<" is written as an escape, so no text can close the element. */
export const dataText = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

/* A tag of the <head>, made when it is not there; removed when `value` is empty. */
function tag(selector, make, attribute, value) {
  let element = document.head.querySelector(selector);
  if (!value) return element?.remove();
  if (!element) {
    element = make();
    document.head.append(element);
  }
  element.setAttribute(attribute, value);
}

const meta = (key, name, value) =>
  tag(
    `meta[${key}="${name}"]`,
    () => {
      const element = document.createElement('meta');
      element.setAttribute(key, name);
      return element;
    },
    'content',
    value,
  );

/** In the browser: the tab title and the tags follow the page (takes what homeHead, pageHead... return). */
export function setHead(head) {
  const url = head.noindex ? '' : pageUrl(head.path);
  document.title = head.title;
  meta('name', 'description', head.description);
  meta('name', 'robots', head.noindex ? 'noindex' : '');
  meta('property', 'og:title', head.title);
  meta('property', 'og:description', head.description);
  meta('property', 'og:url', url);
  meta('name', 'twitter:title', head.title);
  meta('name', 'twitter:description', head.description);
  tag(
    'link[rel="canonical"]',
    () => {
      const element = document.createElement('link');
      element.rel = 'canonical';
      return element;
    },
    'href',
    url,
  );

  let script = document.getElementById('page-data');
  if (!head.data?.length) return script?.remove();
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'page-data';
    document.head.append(script);
  }
  script.textContent = dataText(head.data);
}
