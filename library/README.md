<div align="center">

<a href="https://pixcss.com"><img src="https://pixcss.com/logo.svg" alt="PIX CSS logo" width="120" height="120"></a>

<h1>PIX CSS</h1>

<p>
  <b>Pixel-art components for Tailwind CSS v4.</b><br>
  Plain CSS: no JavaScript plugin, no config file.
</p>

<p>
  <a href="https://pixcss.com/docs/getting-started">Documentation</a> ·
  <a href="https://pixcss.com/docs/button">Components</a> ·
  <a href="https://pixcss.com/docs/customization">Customization</a> ·
  <a href="LICENCE.md">Licence</a> ·
  <a href="https://github.com/t-lecoublet/PIXCSS/blob/main/TARIFS.md">Prices</a>
</p>

<a href="https://pixcss.com"><img src="https://pixcss.com/readme/hero.png" alt="A game screen built with PIX CSS: dialog box, buttons, form fields, alert, key caps, character card, inventory and score table" width="900"></a>

</div>

PIX CSS is in beta: class names and looks can still change.

## Install

You need a project that already runs Tailwind CSS v4.

```bash
npm install pixcss
```

```css
@import "tailwindcss";
@import "pixcss";
```

```html
<button class="btn btn-red-500 corner-full">Play</button>
```

<img src="https://pixcss.com/readme/quick.png" alt="Six Play buttons: three border styles in red, then green, yellow and black" width="640">

One base class (`btn`), one color (`btn-red-500`, any color of your theme or
`btn-[#hex]`) and one border style (`corner-full`, `corner-void`,
`corner-round`). The library works out the border shades and a readable text
color from that single color.

## What is inside

[Button](https://pixcss.com/docs/button),
[input](https://pixcss.com/docs/input),
[checkbox](https://pixcss.com/docs/checkbox),
[radio](https://pixcss.com/docs/radio),
[toggle](https://pixcss.com/docs/toggle),
[card](https://pixcss.com/docs/card),
[notif](https://pixcss.com/docs/notif),
[alert](https://pixcss.com/docs/alert),
[progress](https://pixcss.com/docs/progress),
[key cap](https://pixcss.com/docs/kbd),
[tooltip](https://pixcss.com/docs/tooltip),
[code window](https://pixcss.com/docs/code),
[details](https://pixcss.com/docs/details),
[sidebar](https://pixcss.com/docs/sidebar),
[menu](https://pixcss.com/docs/menu),
[dropdown](https://pixcss.com/docs/dropdown),
[tabs](https://pixcss.com/docs/tabs),
[modal](https://pixcss.com/docs/modal),
[join](https://pixcss.com/docs/join),
[table](https://pixcss.com/docs/table),
[rating](https://pixcss.com/docs/rating),
[range](https://pixcss.com/docs/range),
[dock](https://pixcss.com/docs/dock),
[chat bubble](https://pixcss.com/docs/chat),
[fieldset](https://pixcss.com/docs/fieldset),
[window](https://pixcss.com/docs/window),
[steps](https://pixcss.com/docs/steps),
[timeline](https://pixcss.com/docs/timeline),
[loading](https://pixcss.com/docs/loading),
[skeleton](https://pixcss.com/docs/skeleton),
[divider](https://pixcss.com/docs/divider),
[swap](https://pixcss.com/docs/swap),
[indicator](https://pixcss.com/docs/indicator),
[toast](https://pixcss.com/docs/toast),
the [`corner-*` borders](https://pixcss.com/docs/corners) and a few
[image frames](https://pixcss.com/docs/frames).

- Colors and sizes are Tailwind utilities, so variants work:
  `hover:btn-emerald-500`, `md:btn-lg`, `dark:corner-white`.
- Everything is driven by CSS variables (`--pix-border-size`,
  `--pix-btn-value`...) that you can set in `@theme`, on a container or on one
  element. They are listed on the
  [customization page](https://pixcss.com/docs/customization).
- Theme colors work out of the box: declare `--color-primary` and
  `--color-primary-content` in `@theme`, write `btn-primary`.
- Buttons, fields and toggles have their disabled, invalid and keyboard-focus
  styles built in.
- Menus, dropdowns, tabs, modals, ratings and swaps open, close and keep their
  state without a line of script: they rely on `<details>`, radio inputs,
  checkboxes, `<dialog>` and `:focus-within`.
- Tested in the oldest browsers Tailwind CSS v4 supports (Chrome 111,
  Safari 16.4, Firefox 128) and in the current ones.

## Only what you use

Every class of the library is a Tailwind utility: it is written to your CSS
only when Tailwind finds it in your files, it takes variants (`md:btn`,
`hover:alert-fill`, `md:corner-void`) and it can go in `@apply`. With no class of the library in
use, the import adds about 240 bytes; a button with one corner style adds about
6 KB before compression (1.2 KB gzipped).

Tailwind looks for class names as plain words, so `input`, `code`, `details`,
`card`, `table`, `menu`, `window`, `loading`, `range` or `steps` are usually
found in a project even when the component is not used. Their rules cost 0.5
to 5 KB each and do nothing as long as no element carries the class.
To leave them out, name the ones you do not use (Tailwind 4.1 or later):

```css
@source not inline("input code details card alert progress sidebar menu table window range loading modal steps tabs");
```

Tailwind classes next to a component still win (`btn h-20`, `input w-64`). Your
own rules that change a component must be outside any layer or be utilities
themselves: the library is in the `utilities` layer, above `components`.

With a prefix (`@import "tailwindcss" prefix(tw)`) the classes take it like
Tailwind's own: `tw:btn tw:btn-red-500 tw:corner-full`. The names a component
only reads keep their spelling: `btn-outline`, `card-content`, `tooltip-open`...

The import also adds one variable, `--pix-license`, that names the library and
its licence in your stylesheet. It draws nothing; the licence asks you to leave
it in place.

## Fonts

The pixel fonts of the documentation are not in the package. Download them
from the [`fonts` folder](https://github.com/t-lecoublet/PIXCSS/tree/main/fonts)
of the repository, declare them with `@font-face` and name them in
`--font-cube`, `--font-cube-bold` and `--font-cube-mono`. The classes
`font-cube`, `font-cube-bold` and `font-cube-mono` then use them. The
[fonts page](https://pixcss.com/docs/fonts) shows the CSS to write.

## Documentation

Every component, with live examples and the code to copy, is on
[pixcss.com](https://pixcss.com/docs/getting-started).

## Licence

PIX CSS is free for non-commercial use only. It is not open source.

Any use that brings, directly or indirectly, money, goods, services or any
other economic advantage (an online shop, a site with ads, a paid product, a
company site or internal tool, paid work for a client...) needs a paid
commercial licence first, except for the entities named in Annex A of the
licence.

The binding text is [LICENCE.md](LICENCE.md) (French, with an English
translation). The prices of the commercial licence are in
[TARIFS.md](https://github.com/t-lecoublet/PIXCSS/blob/main/TARIFS.md). To ask
for a commercial licence, write to pixcss@proton.me.
Versions 0.x are not covered by this licence and are no longer
offered.
