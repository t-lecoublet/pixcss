/*
 * Building blocks of a documentation page. A page is plain data:
 *   { slug, title, lead, sections: [{ id, title, items: [...] }] }
 * and every item below is rendered by components/docs/DocPage.vue.
 *
 * ex() is the important one: the same HTML string is injected in the preview
 * and printed in the code panel, so the two can never drift apart. Tailwind
 * finds the classes because it scans these files like any other source.
 */

/** A paragraph (HTML allowed). */
export const p = (html) => ({ type: 'p', html });

/**
 * A live example: preview + code from one string.
 * Options: `stage` adds classes to the preview area, `js` is a script printed
 * under the HTML and run on the preview (it must find its elements by id).
 */
export const ex = (code, options = {}) => ({
  type: 'example',
  code: code.trim(),
  ...options,
  js: options.js?.trim(),
});

/** Code only, no preview. lang: xml | css | js | plaintext */
export const code = (source, lang = 'css', label) => ({
  type: 'code',
  code: source.trim(),
  lang,
  label: label ?? { xml: 'HTML', css: 'CSS', js: 'JavaScript', plaintext: 'Terminal' }[lang],
});

/** A highlighted remark. */
export const note = (html) => ({ type: 'note', html });

/** A table. Cells are HTML; the first column is printed as code unless { plain: true }. */
export const table = (head, rows, options = {}) => ({ type: 'table', head, rows, ...options });

/** A bullet list (HTML allowed in each entry). */
export const list = (entries) => ({ type: 'list', entries });

/** The frame explorer: a grid of small squares, the picked frame on a panel, its markup (see content/frames.js). */
export const frameExplorer = (frames) => ({ type: 'frames', frames });

/** The frame maker tool of /docs/frame-maker. */
export const frameMaker = () => ({ type: 'frame-maker' });

/** A grid of component tiles (see content/components.js): live preview + link to the page. */
export const gallery = (tiles) => ({ type: 'gallery', tiles });

/** The explorer of the example sites of /docs/sites (see content/sites/). */
export const siteExplorer = (sites) => ({ type: 'sites', sites });
