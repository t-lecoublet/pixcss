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

## Importing less

The image frames and the font classes cost nothing until you use them. The
other components are always in your CSS (about 40 KB before compression). To
take only some of them, import their files after the two that every component
relies on:

```css
@import "tailwindcss";
@import "pixcss/components/theme";
@import "pixcss/components/corner";
@import "pixcss/components/button";
```

## Fonts

The pixel fonts of the documentation are not in the package. Download them
from the [`fonts` folder](https://github.com/t-lecoublet/PIXCSS/tree/main/fonts)
of the repository, declare them with `@font-face` and name them in
`--font-cube`, `--font-cube-bold` and `--font-cube-mono`. The classes
`font-cube`, `font-cube-bold` and `font-cube-mono` then use them.

## Documentation

Every component, with live examples, is documented in the `docs` app of the
[repository](https://github.com/t-lecoublet/PIXCSS).

## License

CC BY-NC-SA.
