# PIXCSS

Pixel-art components for Tailwind CSS v4, in plain CSS (no JavaScript plugin).

```html
<button class="btn btn-red-500 corner-full">Play</button>
```

## The folders

| Folder | What it is |
| --- | --- |
| `library/` | The package published as `pixcss`: `index.css` and one file per component in `src/components/`. See its [README](library/README.md). |
| `docs/` | The site: home page and documentation (Vue 3, Vite). Each documentation page is a data file in `docs/src/content/pages/`. |
| `bin/` | A playground: one page with every component, to check a change by eye. |
| `fonts/` | The pixel fonts used by the site and the playground. They are not in the package; see its [README](fonts/README.md). |
| `docker/` | The development setup. |

## Run it

```bash
docker compose -f ./docker/docker-compose.yml up --build
```

- playground: http://localhost:5173
- site and documentation: http://localhost:5174

The two apps do not copy the library: Docker mounts `library/` and `fonts/`
inside each of them, so a change to a component shows up at once.

## Check the library

```bash
cd library
npm install
npm run check
```

It compiles the library the way a project using it would, and fails if a
component no longer builds.

## Rounded corners

The pixels of `corner-round` and of its bigger sizes (`corner-round-3`...) are
not written by hand. `library/tools/corner-round.mjs` computes them from a list
of corner profiles and prints the CSS to paste in
`library/src/components/corner.css`. It is a tool for whoever maintains the
library: it is not in the package and nothing runs for its users.

```bash
cd library
node tools/corner-round.mjs
```

## What is planned

See [TODO.md](TODO.md).

## Licence

PIXCSS is free for non-commercial use only. It is not open source.

Any use that brings, directly or indirectly, money, goods, services or any
other economic advantage (an online shop, a site with ads, a paid product, a
company site or internal tool, paid work for a client...) needs a paid
commercial licence first, except for the entities named in Annex A of the
licence.

The binding text is [LICENCE.md](LICENCE.md) (French, with an English
translation). The prices of the commercial licence are in
[TARIFS.md](TARIFS.md). Versions before 1.0.0 are not covered by this licence
and are no longer offered.

`library/LICENCE.md` is a copy of the licence for the npm package: `npm pack`
and `npm publish` refresh it.

The fonts in `fonts/` are not part of the library: they are the work of Idrees
Hassan, under the SIL Open Font License 1.1.
