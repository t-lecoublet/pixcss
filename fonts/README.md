# Pixel fonts

PIXCSS does not ship fonts. These three files are here to download, for anyone
who wants the pixel look of the documentation:

| File | Family | Class |
| --- | --- | --- |
| `IdreesInc-Regular.otf` | Minecraft | `font-cube` |
| `IdreesInc-Bold.otf` | Minecraft Bold | `font-cube-bold` |
| `IdreesInc-Mono.otf` | Monocraft | `font-cube-mono` |

## Use them

Copy the files into your project (a `public/fonts` folder, for example),
declare them and name them in the three theme variables of the library:

```css
@import "tailwindcss";
@import "pixcss";

@font-face {
  font-family: "Minecraft";
  src: url("/fonts/IdreesInc-Regular.otf") format("opentype");
  font-display: swap;
}

@font-face {
  font-family: "Minecraft Bold";
  src: url("/fonts/IdreesInc-Bold.otf") format("opentype");
  font-display: swap;
}

@font-face {
  font-family: "Monocraft";
  src: url("/fonts/IdreesInc-Mono.otf") format("opentype");
  font-display: swap;
}

@theme {
  --font-cube: "Minecraft", monospace;
  --font-cube-bold: "Minecraft Bold", monospace;
  --font-cube-mono: "Monocraft", monospace;
}
```

Any other font works the same way: the variables only hold a font family.

## Credits and license

The fonts are the work of Idrees Hassan, published under the SIL Open Font
License 1.1 (the two license files of this folder):

- Minecraft (regular and bold): https://github.com/IdreesInc/Minecraft-Font
- Monocraft: https://github.com/IdreesInc/Monocraft

They are fan projects, not affiliated with Minecraft or Mojang.
