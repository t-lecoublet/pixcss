/*
 * Search of the documentation menu: plain substring matching over the page
 * data (titles, texts, example code, table cells), built on the first query.
 * A result is a page or one of its sections.
 */
import { pages } from './index';

const strip = (html = '') =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

function itemText(item) {
  switch (item.type) {
    case 'p':
    case 'note':
      return strip(item.html);
    case 'example':
    case 'code':
      return item.code;
    case 'list':
      return item.entries.map(strip).join(' ');
    case 'table':
      return item.rows.flat().map(strip).join(' ');
    case 'frames':
      return item.frames.map((frame) => `${frame.frame} ${frame.about}`).join(' ');
    case 'sites':
      return item.sites.map((site) => `${site.name} ${site.kind} ${site.audience}`).join(' ');
    case 'gallery':
      return item.tiles.map((tile) => tile.title).join(' ');
    default:
      return '';
  }
}

let index;

function build() {
  index = pages.flatMap((page) => [
    { page, section: null, title: page.title.toLowerCase(), text: `${page.title} ${strip(page.lead)}`.toLowerCase() },
    ...page.sections.map((section) => ({
      page,
      section,
      title: section.title.toLowerCase(),
      text: `${section.title} ${section.items.map(itemText).join(' ')}`.toLowerCase(),
    })),
  ]);
}

/** Every word of the query must be found. Pages and title matches come first. */
export function search(query, limit = 12) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  if (!index) build();

  const found = [];
  for (const entry of index) {
    if (!words.every((word) => entry.text.includes(word))) continue;
    let score = entry.section ? 0 : 2;
    if (words.every((word) => entry.title.includes(word))) score += 4;
    if (words.every((word) => entry.page.title.toLowerCase().includes(word))) score += 1;
    found.push({ entry, score });
  }

  // Array.prototype.sort is stable: equal scores keep the order of the menu
  return found
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry }) => ({
      to: `/docs/${entry.page.slug}${entry.section ? `#${entry.section.id}` : ''}`,
      page: entry.page.title,
      section: entry.section?.title,
    }));
}
