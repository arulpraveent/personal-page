# 0001: Tech stack

**Status:** Accepted (2026-12-03)

## Context

- A home page about me (career is one section of it) plus a blog, built up
  slowly, step by step. No CV page, no projects showcase for now.
- The design is settled: Hot Hatch theme, Long-copy ad × French 80s layout
  ([`../reference/theme.md`](../reference/theme.md), reference build in
  [`../mockups/final/`](../mockups/final/)). It is plain HTML + CSS; no 3D.
- **Lightweight.** As little tooling and client JS as possible.
- **Scrapable and detailed.** All content in the static HTML, plus
  machine-readable detail about everything on it (person, posts, books,
  playlist) for search engines and LLM crawlers. Readable with JS off.
- **Accessible:** WCAG 2.2 AA ([`../reference/accessibility.md`](../reference/accessibility.md)).
- Repeating content with relationships: posts; library books (a book links to
  the posts written from it); career entries; one playlist. Each post gets
  build-time generated art.
- Output must be plain static files, portable to any host (GitHub Pages now,
  maybe a VPS later; see ADR 0002).

## Do we need a stack at all?

Not a framework, but a small build step, yes. Hand-written HTML would mean
copying the header, footer, metadata and art into every page, keeping the
blog index, library, RSS feed and sitemap in sync by hand, and wiring
book ↔ post links manually. A generator does that from one source of truth.

## Options

### A. Plain HTML + our own Node build script

A ~200-line script: Markdown (one library, e.g. markdown-it) + JS template
literals → HTML, feed, sitemap.

- + Fewest dependencies; every line is ours.
- − We write and maintain templating, layouts, dev server/watch, collections,
  feeds, sitemap. That's the boring part of a site generator, rebuilt.

### B. Eleventy (11ty) on its own  ← recommended

A small, stable static site generator: Markdown + templates + data files in,
plain HTML out. No client JS of its own.

- + Zero JS shipped by default; output is exactly the HTML we write.
- + Collections (posts, books), data files, layouts, dev server with reload,
  and permalinks are built in. Feeds, sitemap and JSON-LD are a few lines of
  template each.
- + Content stays as Markdown/JSON files that would move to any other tool.
- + One build dependency (`@11ty/eleventy` 3.1.8). No Vite: nothing needs
  bundling.
- − One tool to learn (templates in Nunjucks).

### C. Astro

- + Purpose-built for content sites, static by default.
- − More framework and conventions than this site needs; heavier dependency tree.

### D. Next.js / SvelteKit static export

- − App frameworks; far too heavy for this.

## Recommendation

**B: Eleventy alone, plain CSS, almost no client JS.**

| Part | Choice |
| --- | --- |
| Generator | Eleventy 3 (`@11ty/eleventy`), Nunjucks layouts, Markdown content |
| Dependencies | That one, to start. Anything else is asked for first (ground rule 4). |
| CSS | One hand-written stylesheet from the mockup tokens. No Tailwind, no preprocessor. |
| Fonts | Self-hosted woff2 (Fraunces, Archivo, Bricolage Grotesque), subset to Latin. No Google Fonts at runtime. |
| Client JS | Only the playlist's click-to-load (~1 KB). Everything else works with JS off. |
| Post art | Generated at **build time** as inline SVG (port of `mockups/shared/art.js` into an Eleventy shortcode); placeholder when a post has none. |
| Images | Plain `<img>` with width/height, hand-sized for now. Optimisation plugin later only if needed. |

### Content model

```
content/
  posts/*.md          # title, date, summary, tags, book (optional), art style
  library/*.md        # title, author, status, started, finished, colour; body = the note
  _data/site.json     # name, tagline, links (GitHub, LinkedIn, email)
  _data/career.json   # role, company, years, one line
  _data/playlist.json # YouTube Music playlist ID, name, a few track names
```

A post with `book: accelerando` automatically shows on that book's library
entry under "From the blog", and the post links back to the book.

Posts and library notes are written in a separate **private** repo (the owner's
writing harness), not here. This repo is public, so the writing is pulled in
at build time and never committed here. How: [ADR 0003](0003-content-source.md).

### "Details of stuff": what the build emits for scrapers

- Semantic HTML (`article`, `time datetime`, headings, lists), real text everywhere.
- **JSON-LD** structured data: `Person` (home), `BlogPosting` (each post),
  `Book` + `Review` (each library entry), `MusicPlaylist` (playlist),
  `BreadcrumbList`.
- Open Graph and Twitter card tags per page (title, description, art image).
- **RSS/Atom feed** for posts, `sitemap.xml`, `robots.txt`.
- **`llms.txt`**: a plain-text summary of who I am and links to every post and
  book note, for LLM crawlers.

## Hosting

Separate decision: [ADR 0002](0002-hosting.md) (GitHub Pages for now, a VPS later).

## Decision

**B: Eleventy alone**, as recommended above. Accepted by the owner on
2026-12-03, once it was clear Eleventy only runs at build time: it turns the
content files into plain HTML and ships nothing to visitors.

## Consequences

- One build dependency (`@11ty/eleventy`), so `package.json` and a lockfile appear.
  Any further dependency is still asked for first.
- The mockup in `docs/mockups/final/` gets split into Nunjucks layouts and
  partials (the design) and content files (the words).
- Visitors get static HTML. The site works with JS off, and `dist/` can be
  served by any web server.
- Feeds, sitemap, JSON-LD and `llms.txt` are templates we own; there are no plugins for them yet.
- Content lives outside this repo ([ADR 0003](0003-content-source.md)), so
  local preview needs a sample content folder or a path to the writing repo.
