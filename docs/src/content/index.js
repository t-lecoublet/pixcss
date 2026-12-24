import gettingStarted from './pages/getting-started';
import variants from './pages/variants';
import customization from './pages/customization';
import button from './pages/button';
import input from './pages/input';
import toggle from './pages/toggle';
import card from './pages/card';
import notif from './pages/notif';
import tooltip from './pages/tooltip';
import codeWindow from './pages/code';
import details from './pages/details';
import sidebar from './pages/sidebar';
import corners from './pages/corners';
import frames from './pages/frames';
import fonts from './pages/fonts';

/* The order here is the order of the menu and of the previous / next links. */
export const groups = [
  { title: 'Start', pages: [gettingStarted, variants, customization] },
  { title: 'Components', pages: [button, input, toggle, card, notif, tooltip, codeWindow, details, sidebar] },
  { title: 'Utilities', pages: [corners, frames, fonts] },
];

groups.forEach((group) => group.pages.forEach((page) => (page.group = group.title)));

export const pages = groups.flatMap((group) => group.pages);

export const findPage = (slug) => pages.find((page) => page.slug === slug);

export function neighbours(slug) {
  const index = pages.findIndex((page) => page.slug === slug);
  return { previous: pages[index - 1], next: pages[index + 1] };
}
