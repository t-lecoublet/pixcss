# PIXCSS

Pixel-art components for Tailwind CSS v4. Plain CSS: no JavaScript plugin, no
config file, nothing to build.

```html
<button class="btn btn-red-500 corner-full">Play</button>
```

One base class (`btn`), one color (`btn-red-500`, any color of your theme or
`btn-[#hex]`) and one border style (`corner-full`, `corner-void`,
`corner-round`). The library derives the border shades and a readable text
color from that single color.

## Install

You need a project that already runs Tailwind CSS v4.

```bash
npm install pixcss
```

```css
@import "tailwindcss";
@import "pixcss";
```

## What is inside

Button, input, checkbox, radio, toggle, card, notif, alert, progress, key cap,
tooltip, code window, details, sidebar, the `corner-*` borders and a few image
frames.

- Colors and sizes are Tailwind utilities, so variants work:
  `hover:btn-emerald-500`, `md:btn-lg`, `dark:corner-white`.
- Everything is driven by CSS variables (`--pix-border-size`,
  `--pix-btn-value`...) that you can set in `@theme`, on a container or on one
  element.
- Theme colors work out of the box: declare `--color-primary` and
  `--color-primary-content` in `@theme`, write `btn-primary`.
- Buttons, fields and toggles have their disabled, invalid and keyboard-focus
  styles built in.

## Only what you use

Every class of the library is a Tailwind utility: it is written to your CSS
only when Tailwind finds it in your files, it takes variants (`md:btn`,
`hover:alert-fill`, `md:corner-void`) and it can go in `@apply`. With no class of the library in
use, the import adds about 240 bytes; a button with one corner style adds about
6 KB before compression (1.2 KB gzipped).

Tailwind looks for class names as plain words, so `input`, `code`, `details`,
`card`, `alert`, `progress` and `sidebar` are usually found in a project even
when the component is not used. Their rules cost 1 to 3 KB each and do nothing
as long as no element carries the class.
To leave them out, name the ones you do not use (Tailwind 4.1 or later):

```css
@source not inline("input code details card alert progress sidebar");
```

Tailwind classes next to a component still win (`btn h-20`, `input w-64`). Your
own rules that change a component must be outside any layer or be utilities
themselves: the library is in the `utilities` layer, above `components`.

With a prefix (`@import "tailwindcss" prefix(tw)`) the classes take it like
Tailwind's own: `tw:btn tw:btn-red-500 tw:corner-full`. The names a component
only reads keep their spelling: `btn-outline`, `card-content`, `tooltip-open`...

## Fonts

The pixel fonts of the documentation are not in the package. Download them
from the [`fonts` folder](https://github.com/t-lecoublet/PIXCSS/tree/main/fonts)
of the repository, declare them with `@font-face` and name them in
`--font-cube`, `--font-cube-bold` and `--font-cube-mono`. The classes
`font-cube`, `font-cube-bold` and `font-cube-mono` then use them.

## Documentation

Every component, with live examples, is documented in the `docs` app of the
[repository](https://github.com/t-lecoublet/PIXCSS).

## Licence

PIXCSS is free for non-commercial use only. It is not open source.

Any use that brings, directly or indirectly, money, goods, services or any
other economic advantage (an online shop, a site with ads, a paid product, a
company site or internal tool, paid work for a client...) needs a paid
commercial licence first, except for the entities named in Annex A of the
licence.

The binding text is [LICENCE.md](LICENCE.md) (French, with an English
translation). The prices of the commercial licence are in
[TARIFS.md](https://github.com/t-lecoublet/PIXCSS/blob/main/TARIFS.md).
Versions before 1.0.0 are not covered by this licence and are no longer
offered.
