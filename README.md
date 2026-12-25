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

## What is planned

See [TODO.md](TODO.md).

## License

CC BY-NC-SA for the library. The fonts in `fonts/` are the work of Idrees
Hassan, under the SIL Open Font License 1.1.
