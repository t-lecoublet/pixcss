/* Title of the tab and description of the page, set on each navigation. */
export function setHead(title, description) {
  document.title = title;
  if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description);
}

export const siteDescription =
  'PIX CSS is a pixel-art component library for Tailwind CSS v4: plain CSS, no JavaScript plugin. Buttons, fields, toggles, cards, tooltips and more, in any color.';
