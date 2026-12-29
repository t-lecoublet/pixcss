/*
 * Vite plugin, build only: what a search engine needs and a single-page app
 * does not give.
 *
 * The site is one index.html whose content is drawn by a script. A crawler or
 * a link preview that does not run scripts would see the same empty page, with
 * the title of the home page, at every address. After the build this plugin
 * writes into the output folder:
 *
 *   - one HTML file per page, in pages/ (pages/docs/button.html for
 *     /docs/button, and so on): index.html with the title, the description,
 *     the address and the schema.org data of that page, and its text in a
 *     <noscript> block. The app starts from it as it does from index.html;
 *   - 404.html, the "Page not found" page, marked noindex;
 *   - sitemap.xml and robots.txt.
 *
 * The files are in a folder of their own and not at their address: a real
 * docs/sites/ folder next to the page /docs/sites makes a web server redirect
 * that page to "/docs/sites/". A server that knows nothing about pages/ keeps
 * answering every address with index.html, as before.
 *
 * The values come from src/head.js, the same code the app runs in the
 * browser, and the list of pages from src/content: nothing to keep in step by
 * hand. public/.htaccess tells Apache to answer /docs/button with
 * pages/docs/button.html.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const escape = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* The text of one item of a documentation page (see src/content/helpers.js). */
function item(entry) {
  switch (entry.type) {
    case 'p':
      return `<p>${entry.html}</p>`;
    case 'note':
      return `<p><strong>Note.</strong> ${entry.html}</p>`;
    case 'list':
      return `<ul>${entry.entries.map((line) => `<li>${line}</li>`).join('')}</ul>`;
    case 'example':
      return `<pre><code>${escape(entry.code)}</code></pre>${entry.js ? `<pre><code>${escape(entry.js)}</code></pre>` : ''}`;
    case 'code':
      return `<pre><code>${escape(entry.code)}</code></pre>`;
    case 'table':
      return `<table><thead><tr>${entry.head.map((cell) => `<th>${cell}</th>`).join('')}</tr></thead><tbody>${entry.rows
        .map((row) => `<tr>${row.map((cell, index) => `<td>${index === 0 && !entry.plain ? `<code>${cell}</code>` : cell}</td>`).join('')}</tr>`)
        .join('')}</tbody></table>`;
    case 'gallery':
      return `<ul>${entry.tiles.map((tile) => `<li><a href="/docs/${tile.slug}">${escape(tile.title)}</a></li>`).join('')}</ul>`;
    case 'frames':
      return `<ul>${entry.frames.map((frame) => `<li><code>${escape(frame.frame)}</code>: ${escape(frame.about)}</li>`).join('')}</ul>`;
    case 'sites':
      return `<ul>${entry.sites
        .map((site) => `<li><a href="/docs/sites/${site.slug}">${escape(site.name)}</a> (${escape(site.kind)}): ${escape(site.about)}</li>`)
        .join('')}</ul>`;
    default:
      // a tool drawn by a script (the frame maker): nothing to read without it
      return '';
  }
}

/* The menu of the documentation, as plain links: every page leads to every other. */
const menu = (groups) =>
  `<nav><p><a href="/">PIX CSS</a></p>${groups
    .map((group) => `<p>${escape(group.title)}</p><ul>${group.pages.map((page) => `<li><a href="/docs/${page.slug}">${escape(page.title)}</a></li>`).join('')}</ul>`)
    .join('')}</nav>`;

const pageText = (page, groups) =>
  `<main><h1>${escape(page.title)}</h1>${page.lead ?? ''}${page.sections
    .map((section) => `<section><h2>${escape(section.title)}</h2>${section.items.map((entry) => item(entry)).join('')}</section>`)
    .join('')}</main>${menu(groups)}`;

const siteText = (site, pages, groups) =>
  `<main><h1>${escape(site.name)}</h1><p>${escape(site.kind)}, for ${escape(site.audience)}. An example site made with PIX CSS.</p><p>${escape(site.about)}</p><p>Made with:</p><ul>${site.uses
    .map((slug) => pages.find((page) => page.slug === slug))
    .filter(Boolean)
    .map((page) => `<li><a href="/docs/${page.slug}">${escape(page.title)}</a></li>`)
    .join('')}</ul><p><a href="/docs/sites">All the example sites</a></p></main>${menu(groups)}`;

const homeText = (head, groups) => `<main><h1>${escape(head.title)}</h1><p>${escape(head.description)}</p></main>${menu(groups)}`;

/* One tag of the <head>: its value replaced, or the tag added before </head>. */
function setTag(html, pattern, make, value) {
  const found = pattern.test(html);
  if (!value) return html.replace(new RegExp(`[ \\t]*${pattern.source}\\r?\\n?`), '');
  // a function as the replacement: the text may hold a "$", which replace() would read
  if (found) return html.replace(pattern, () => make(value));
  return html.replace('</head>', () => `  ${make(value)}\n</head>`);
}

const metaTag = (key, name) => [
  new RegExp(`<meta ${key}="${name}" content="[^"]*">`),
  (value) => `<meta ${key}="${name}" content="${escape(value)}">`,
];

/* index.html turned into the file of one page. */
function fill(html, head, body, { siteUrl, dataText }) {
  const url = head.noindex ? '' : siteUrl + head.path;
  let out = html.replace(/<title>[^<]*<\/title>/, () => `<title>${escape(head.title)}</title>`);
  out = setTag(out, ...metaTag('name', 'description'), head.description);
  out = setTag(out, ...metaTag('name', 'robots'), head.noindex ? 'noindex' : '');
  out = setTag(out, ...metaTag('property', 'og:title'), head.title);
  out = setTag(out, ...metaTag('property', 'og:description'), head.description);
  out = setTag(out, ...metaTag('property', 'og:url'), url);
  out = setTag(out, ...metaTag('name', 'twitter:title'), head.title);
  out = setTag(out, ...metaTag('name', 'twitter:description'), head.description);
  out = setTag(out, /<link rel="canonical" href="[^"]*">/, (value) => `<link rel="canonical" href="${escape(value)}">`, url);
  out = setTag(
    out,
    /<script type="application\/ld\+json" id="page-data">[^<]*<\/script>/,
    (value) => `<script type="application/ld+json" id="page-data">${value}</script>`,
    head.data?.length ? dataText(head.data) : '',
  );
  if (!body) return out;
  if (!out.includes('</body>')) throw new Error('seo: no </body> in index.html');
  // read by a crawler that runs no script, and by a person who turned them
  // off (hence the little styling); a browser that runs them never shows it
  const style = 'max-width:60rem;margin:0 auto;padding:1.5rem;color:#421220;background:#fbeace;line-height:1.6';
  return out.replace('</body>', () => `  <noscript><div class="doc-prose" style="${style}">${body}</div></noscript>\n</body>`);
}

export default function seo() {
  let config;
  return {
    name: 'pixcss-seo',
    apply: 'build',
    configResolved(resolved) {
      config = resolved;
    },
    async closeBundle() {
      const out = path.resolve(config.root, config.build.outDir);
      // without the comment of index.html, which is about the source file
      const shell = fs.readFileSync(path.join(out, 'index.html'), 'utf8').replace(/[ \t]*<!--[\s\S]*?-->\r?\n?/, '');

      // the content and the head values are source files of the app: read them
      // through Vite, which knows their imports ("@/...", no extension)
      const server = await createServer({
        root: config.root,
        configFile: false,
        logLevel: 'error',
        appType: 'custom',
        server: { middlewareMode: true, hmr: false, ws: false },
        optimizeDeps: { noDiscovery: true, include: [] },
        resolve: { alias: config.resolve.alias },
      });
      let content, sitesIndex, head;
      try {
        content = await server.ssrLoadModule('/src/content/index.js');
        sitesIndex = await server.ssrLoadModule('/src/content/sites/index.js');
        head = await server.ssrLoadModule('/src/head.js');
      } finally {
        await server.close();
      }
      const { pages, groups } = content;
      const { sites } = sitesIndex;

      const write = (file, text) => {
        const target = path.join(out, file);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, text);
      };
      const addresses = [];
      const page = (file, values, body) => {
        write(file, fill(shell, values, body, head));
        if (!values.noindex) addresses.push(values.path);
      };

      page('index.html', head.homeHead(), homeText(head.homeHead(), groups));
      for (const entry of pages) page(`pages/docs/${entry.slug}.html`, head.pageHead(entry), pageText(entry, groups));
      for (const entry of sites) page(`pages/docs/sites/${entry.slug}.html`, head.siteHead(entry), siteText(entry, pages, groups));
      page('404.html', head.missingHead(), `<main><h1>Page not found</h1><p>There is nothing at this address.</p></main>${menu(groups)}`);

      write(
        'sitemap.xml',
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${addresses
          .map((address) => `  <url><loc>${escape(head.siteUrl + address)}</loc></url>`)
          .join('\n')}\n</urlset>\n`,
      );
      write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${head.siteUrl}/sitemap.xml\n`);

      config.logger.info(`seo: ${addresses.length} pages, sitemap.xml, robots.txt, 404.html`);
    },
  };
}
