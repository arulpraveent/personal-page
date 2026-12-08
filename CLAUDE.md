# CLAUDE.md

Guidance for Claude Code (and humans) working in this repo.

## What this is

Personal site of Arul Praveen T: a **home page about me** and a **blog**.
The home page is for someone who wants to know me, not a recruiter's CV; career
is one section of it. Past work is written up as posts. A personal-projects
showcase is out of scope for now. Hosted on **GitHub Pages** for now, deployed by GitHub Actions; a self-managed
VPS may come later (`docs/decisions/0002-hosting.md`).

## Status

- Stack: **Eleventy 3, alone** (accepted). See `docs/decisions/0001-tech-stack.md`.
- Content (posts, library notes) lives in the owner's **private** writing repo
  and is pulled in at build time; this repo is **public**, so never commit
  writing here. Essays come from `arulpraveent/essays`, read as-is from
  `finalized/<NNN>-<slug>/<slug>.md` (+ `cover.*`). See
  `docs/decisions/0003-content-source.md`.
- Scaffolded (2026-12-03): the final mockup is now Eleventy templates in `src/`,
  building from the essays repo in CI (`content-sample/` locally by default).
- Hosting: GitHub Pages via `.github/workflows/deploy.yml` (ADR 0002). Pages is
  on (source: Actions, custom domain `arulpraveent.com`, 2026-12-07), live
  over enforced HTTPS since 2026-12-08; the build reads `arulpraveent/essays`
  with a read-only deploy key.

## Ground rules

1. **Build step by step.** Do only the step asked. Don't scaffold ahead.
2. **Content must be scrapable.** Every page's real text lives in the static HTML.
   JS (and 3D, if ever used; it's optional) is an enhancement layered on top,
   never the only way to see content. The site must read fine with JS disabled.
3. **Host-agnostic output.** The build produces plain static files in `dist/`
   that any web server can serve. No server runtime required.
4. **Ask before adding a dependency.** Say what it does and why plain code won't do.
5. **Record decisions.** Anything non-obvious (stack, hosting, deploy flow)
   gets a short ADR in `docs/decisions/`.
6. **Log discussions.** After a planning session, add or update the day's entry
   in `docs/discussions/` (discussed / decided / open).
7. **Accessible: WCAG 2.2 AA on every page**, the fun home page included.
   Checklist: `docs/reference/accessibility.md`. One fixed colour scheme; no
   dark/light modes.
8. **Git:** use the repo-local git identity (personal account), don't change it.
   Commit or push only when asked.

## Layout

```
.
├── .claude/           # Claude Code settings: todo tools on; hooks/sync-todos.sh keeps tasks + log in sync
├── CLAUDE.md          # this file
├── README.md          # public-facing intro
├── .github/workflows/ # deploy.yml: build with Eleventy, publish to GitHub Pages
├── eleventy.config.js # build config: filters, collections, art transform, drafts
├── package.json       # one dependency: @11ty/eleventy
├── content-sample/    # placeholder posts + library notes (real ones live in the private writing repo)
├── src/               # site source (Eleventy input) → dist/ (output, git-ignored)
│   ├── _data/         # site.json (name, links), career.json, playlist.json
│   ├── _includes/     # layouts/ (base, post) and partials/ (header, JSON-LD, macros)
│   ├── _lib/          # art.js (post art), jsonld.js (structured data), posts.js (essay folder → post)
│   ├── assets/        # css/site.css, fonts/ (self-hosted woff2), js/playlist.js, favicon
│   ├── blog/          # blog.11tydata.js; posts/ is a link to the content's finalized/
│   ├── library/       # library.11tydata.js; books/ is a link to the content folder
│   └── *.njk          # pages: home, blog, library, 404, feed, sitemap, robots, llms.txt
├── docs/              # project docs (not shipped to the site)
│   ├── decisions/     # ADRs: numbered, one decision per file
│   ├── discussions/   # discussion log: one file per planning session
│   ├── moodboard/     # inspiration data: gather (inbox) → arrange (board) → extract
│   ├── mockups/       # static HTML style mockups (lorem ipsum); design reference, not app code
│   ├── reference/     # base references: content inventory, design notes, links
│   └── runbooks/      # how to run / build / deploy, step by step
└── scripts/           # executable helper scripts (build, deploy, provision)
```

Never commit real writing: `src/blog/posts`, `src/library/books` and `.writing/`
are git-ignored links/checkouts (ADR 0003).

## Commands

| Command | What it does |
| --- | --- |
| `npm start` | Local preview with live reload at http://localhost:8080 (drafts shown) |
| `npm run build` | Build `dist/`; warns about yellow placeholders still on the pages |
| `CONTENT_DIR=~/Developer/essays npm start` | Preview with the real writing (the essays repo's `finalized/` and `library/`) |

Both run `scripts/mount-content.sh` first. Details: `docs/runbooks/local-dev.md`.
