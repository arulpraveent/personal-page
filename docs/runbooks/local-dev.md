# Local development

Preview and build the site on your machine.

## Once

```sh
npm ci            # installs Eleventy (the only dependency)
```

Node 20 or newer. CI uses Node 24.

## Preview

```sh
npm start         # http://localhost:8080, reloads as you edit
```

- Builds from `content-sample/` by default.
- Posts with `draft: true` show here but never in a real build.
- Yellow boxes are facts still to fill in (career, playlist, LinkedIn, email, photo).

To preview with your real writing, point it at the writing repo (it reads
`finalized/` and `library/`):

```sh
CONTENT_DIR=~/Developer/essays npm start
```

## Build

```sh
npm run build     # → dist/
```

- Prints `[site] Placeholders still to fill: …` while yellow boxes remain.
- `dist/` is plain static files. Any web server can serve it.

## Where things are

| To change | Edit |
| --- | --- |
| Name, links, city, photo | `src/_data/site.json` |
| Career entries | `src/_data/career.json` |
| Playlist (ID, name, tracks) | `src/_data/playlist.json` |
| Home page copy | `src/index.njk` |
| Look and feel | `src/assets/css/site.css` |
| Post page layout | `src/_includes/layouts/post.njk` |
| Post art | `src/_lib/art.js` |
| Structured data (JSON-LD) | `src/_lib/jsonld.js` |
| How an essay folder becomes a post | `src/_lib/posts.js`, ADR 0003 |
| Optional post / library front matter | see `content-sample/README.md` |

## Deploy

Push to `main` and `.github/workflows/deploy.yml` builds and publishes to
GitHub Pages (once Pages is switched on: see ADR 0002).
