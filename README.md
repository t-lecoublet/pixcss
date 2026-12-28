<div align="center">

<a href="https://pixcss.com"><img src="docs/public/logo.svg" alt="PIX CSS logo" width="120" height="120"></a>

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
  <a href="TARIFS.md">Prices</a>
</p>

<p>
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-E15F40?style=flat-square" alt="Tailwind CSS v4">
  <img src="https://img.shields.io/badge/JavaScript-none-3c8527?style=flat-square" alt="No JavaScript">
  <img src="https://img.shields.io/badge/status-beta-FFC565?style=flat-square" alt="Status: beta">
  <img src="https://img.shields.io/badge/licence-non--commercial-421220?style=flat-square" alt="Licence: non-commercial">
</p>

<a href="https://pixcss.com"><img src="docs/public/readme/hero.png" alt="A game screen built with PIX CSS: dialog box, buttons, form fields, alert, key caps, character card, inventory and score table" width="900"></a>

</div>

> [!NOTE]
> PIX CSS is in beta: class names and looks can still change.

## Quick start

You need a project that already runs Tailwind CSS v4.

**1. Install the package**

```bash
npm install pixcss
```

**2. Import it after Tailwind**, in your main CSS file

```css
@import "tailwindcss";
@import "pixcss";
```

**3. Write a button**

```html
<button class="btn btn-red-500 corner-full">Play</button>
```

<img src="docs/public/readme/quick.png" alt="Six Play buttons: three border styles in red, then green, yellow and black" width="640">

The full guide is on [pixcss.com](https://pixcss.com/docs/getting-started).

## How a class is built

A component takes one base class, one color and one border style. The library
works out the border shades and a readable text color from that single color.

| Part | Examples | What it does |
| --- | --- | --- |
| Base | `btn` `input` `card` `alert` | Picks the component |
| Color | `btn-red-500` `btn-[#3c8527]` `btn-primary` | Any Tailwind color, any value in brackets, or a color of your theme |
| Border | `corner-full` `corner-void` `corner-round` `corner-x` `corner-y` | Picks how the pixel border is drawn |
| Size | `btn-xs` `btn-sm` `btn-lg` | Changes the size |
| Variant | `hover:btn-emerald-500` `md:btn-lg` `dark:corner-white` | Every class takes Tailwind variants |

## Components

Click a picture to open its page in the documentation.

<table>
  <tr>
    <td align="center"><a href="https://pixcss.com/docs/button"><img src="docs/public/readme/button.png" width="270" alt="Buttons"><br><b>Button</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/dropdown"><img src="docs/public/readme/dropdown.png" width="270" alt="A menu open under a button"><br><b>Dropdown</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/modal"><img src="docs/public/readme/modal.png" width="270" alt="A dialog box over a dithered backdrop"><br><b>Modal</b></a></td>
  </tr>
  <tr>
    <td align="center"><a href="https://pixcss.com/docs/swap"><img src="docs/public/readme/swap.png" width="270" alt="Two labels that swap on a click"><br><b>Swap</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/input"><img src="docs/public/readme/input.png" width="270" alt="Text fields"><br><b>Input</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/checkbox"><img src="docs/public/readme/checkbox.png" width="270" alt="Checkboxes"><br><b>Checkbox</b></a></td>
  </tr>
  <tr>
    <td align="center"><a href="https://pixcss.com/docs/radio"><img src="docs/public/readme/radio.png" width="270" alt="Radio buttons"><br><b>Radio</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/toggle"><img src="docs/public/readme/toggle.png" width="270" alt="Toggle switches"><br><b>Toggle</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/range"><img src="docs/public/readme/range.png" width="270" alt="Three sliders"><br><b>Range</b></a></td>
  </tr>
  <tr>
    <td align="center"><a href="https://pixcss.com/docs/rating"><img src="docs/public/readme/rating.png" width="270" alt="Hearts and stars"><br><b>Rating</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/fieldset"><img src="docs/public/readme/fieldset.png" width="270" alt="A group of fields with its legend"><br><b>Fieldset</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/menu"><img src="docs/public/readme/menu.png" width="270" alt="A vertical menu"><br><b>Menu</b></a></td>
  </tr>
  <tr>
    <td align="center"><a href="https://pixcss.com/docs/tabs"><img src="docs/public/readme/tabs.png" width="270" alt="Three tabs and a panel"><br><b>Tabs</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/dock"><img src="docs/public/readme/dock.png" width="270" alt="A bar of five slots"><br><b>Dock</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/steps"><img src="docs/public/readme/steps.png" width="270" alt="Four numbered steps"><br><b>Steps</b></a></td>
  </tr>
  <tr>
    <td align="center"><a href="https://pixcss.com/docs/card"><img src="docs/public/readme/card.png" width="270" alt="A card"><br><b>Card</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/notif"><img src="docs/public/readme/notif.png" width="270" alt="Notifs in seven colors"><br><b>Notif</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/kbd"><img src="docs/public/readme/kbd.png" width="270" alt="Key caps"><br><b>Key cap</b></a></td>
  </tr>
  <tr>
    <td align="center"><a href="https://pixcss.com/docs/code"><img src="docs/public/readme/code.png" width="270" alt="A code window"><br><b>Code window</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/details"><img src="docs/public/readme/details.png" width="270" alt="A list of questions that open and close"><br><b>Details</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/chat"><img src="docs/public/readme/chat.png" width="270" alt="Three chat bubbles"><br><b>Chat bubble</b></a></td>
  </tr>
  <tr>
    <td align="center"><a href="https://pixcss.com/docs/table"><img src="docs/public/readme/table.png" width="270" alt="A table of items"><br><b>Table</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/window"><img src="docs/public/readme/window.png" width="270" alt="A window with a title bar"><br><b>Window</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/timeline"><img src="docs/public/readme/timeline.png" width="270" alt="A timeline of three events"><br><b>Timeline</b></a></td>
  </tr>
  <tr>
    <td align="center"><a href="https://pixcss.com/docs/divider"><img src="docs/public/readme/divider.png" width="270" alt="Lines between two buttons"><br><b>Divider</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/alert"><img src="docs/public/readme/alert.png" width="270" alt="Three alerts"><br><b>Alert</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/progress"><img src="docs/public/readme/progress.png" width="270" alt="Progress bars"><br><b>Progress</b></a></td>
  </tr>
  <tr>
    <td align="center"><a href="https://pixcss.com/docs/tooltip"><img src="docs/public/readme/tooltip.png" width="270" alt="Tooltips"><br><b>Tooltip</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/loading"><img src="docs/public/readme/loading.png" width="270" alt="A spinner, dots and a blinking cursor"><br><b>Loading</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/skeleton"><img src="docs/public/readme/skeleton.png" width="270" alt="The outline of a card that is loading"><br><b>Skeleton</b></a></td>
  </tr>
  <tr>
    <td align="center"><a href="https://pixcss.com/docs/toast"><img src="docs/public/readme/toast.png" width="270" alt="Two messages in the corner of a screen"><br><b>Toast</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/indicator"><img src="docs/public/readme/indicator.png" width="270" alt="A count on the corner of a button"><br><b>Indicator</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/join"><img src="docs/public/readme/join.png" width="270" alt="Three buttons joined in one bar"><br><b>Join</b></a></td>
  </tr>
  <tr>
    <td align="center"><a href="https://pixcss.com/docs/corners"><img src="docs/public/readme/corners.png" width="270" alt="The five border styles"><br><b>Corners</b></a></td>
    <td align="center"><a href="https://pixcss.com/docs/frames"><img src="docs/public/readme/frames.png" width="270" alt="Three image frames"><br><b>Frames</b></a></td>
  </tr>
</table>

The documentation also has:

- a [sidebar](https://pixcss.com/docs/sidebar) that opens without JavaScript;
- recipes that combine the components: [game UI](https://pixcss.com/docs/recipe-game-ui),
  [forms](https://pixcss.com/docs/recipe-forms),
  [navigation](https://pixcss.com/docs/recipe-navigation),
  [feedback](https://pixcss.com/docs/recipe-feedback) and
  [stats](https://pixcss.com/docs/recipe-stats);
- optional JavaScript to copy and paste: [carousel](https://pixcss.com/docs/js-carousel),
  [toast](https://pixcss.com/docs/js-toast), [dialog](https://pixcss.com/docs/js-dialog),
  [typewriter](https://pixcss.com/docs/js-typewriter) and more.

## Make it yours

Everything is driven by CSS variables. Set them in `@theme`, on a container or
on one element.

```css
@theme {
  /* thickness of every pixel border */
  --pix-border-size: 4px;

  /* a theme color: gives btn-primary, notif-primary, corner-primary... */
  --color-primary: #e15f40;
  --color-primary-content: #ffffff;
}
```

- [Customization](https://pixcss.com/docs/customization): every variable and what it changes.
- [Theming](https://pixcss.com/docs/theming): `primary`, `secondary` and several themes on one site.
- [Variants](https://pixcss.com/docs/variants): `hover:`, `md:`, `dark:` on the classes of the library.
- [Fonts](https://pixcss.com/docs/fonts): the pixel fonts of the pictures above are
  not in the package. They are in the [`fonts`](fonts/) folder, with the CSS
  that declares them.

## Only what you use

Every class of the library is a Tailwind utility, so it is written to your CSS
only when Tailwind finds it in your files. With no class in use, the import
adds about 240 bytes. A button with one border style adds about 6 KB before
compression (1.2 KB gzipped).

The [package README](library/README.md) explains how to leave out the
components named after common words (`input`, `code`, `card`...), and how the
library behaves with a Tailwind prefix.

## Licence

PIX CSS is free for non-commercial use only. It is not open source.

Any use that brings, directly or indirectly, money, goods, services or any
other economic advantage (an online shop, a site with ads, a paid product, a
company site or internal tool, paid work for a client...) needs a paid
commercial licence first, except for the entities named in Annex A of the
licence.

- The binding text is [LICENCE.md](LICENCE.md) (French, with an English translation).
- The prices of the commercial licence are in [TARIFS.md](TARIFS.md).
- To ask for a commercial licence, write to pixcss@proton.me.

Versions 0.x are not covered by this licence and are no longer
offered. The fonts in `fonts/` are not part of the library: they are the work
of Idrees Hassan, under the SIL Open Font License 1.1.

## Working on the library

This part is for whoever changes the library itself. To use it in a project,
the sections above are enough.

### The folders

| Folder | What it is |
| --- | --- |
| [`library/`](library/) | The package published as `pixcss`: `index.css` and one file per component in `src/components/`. See its [README](library/README.md). |
| [`docs/`](docs/) | The site, [pixcss.com](https://pixcss.com): home page and documentation (Vue 3, Vite). Each documentation page is a data file in `docs/src/content/pages/`. |
| [`bin/`](bin/) | A playground: one page with every component, to check a change by eye. |
| [`fonts/`](fonts/) | The pixel fonts used by the site and the playground. They are not in the package; see its [README](fonts/README.md). |
| [`docker/`](docker/) | The development setup. |

### Run it

```bash
docker compose -f ./docker/docker-compose.yml up --build
```

- playground: http://localhost:5173
- site and documentation: http://localhost:5174

The two apps do not copy the library: Docker mounts `library/` and `fonts/`
inside each of them, so a change to a component shows up at once.

### Check the library

```bash
cd library
npm install
npm run check
```

It compiles the library the way a project using it would, and fails if a
component no longer builds.

### Rounded corners

The pixels of `corner-round` and of its bigger sizes (`corner-round-3`...) are
not written by hand. `library/tools/corner-round.mjs` computes them from a list
of corner profiles and prints the CSS to paste in
`library/src/components/corner.css`. It is not in the package and nothing runs
for the users of the library.

```bash
cd library
node tools/corner-round.mjs
```

### The pictures of this page

They are in `docs/public/readme/`, so the site serves them too and the package
README can show them. `library/LICENCE.md` is a copy of the licence for the npm
package: `npm pack` and `npm publish` refresh it.

### What is planned

See [TODO.md](TODO.md).
