# 0003: Content source (writing lives in a private repo)

**Status:** Accepted (2026-12-07). The writing repo is `arulpraveent/essays`; its shape is below.

## Context

- The owner writes in a separate **private** repo that holds their writing
  harness, drafts included.
- This repo (`arulpraveent/personal-page`) is **public**. Anything committed
  here stays in public git history forever, even if a post is later
  unpublished.
- The site build ([ADR 0001](0001-tech-stack.md), Eleventy) needs the published
  posts and library notes at build time.
- Deploy is GitHub Actions → GitHub Pages ([ADR 0002](0002-hosting.md)).

## Options

### A. Site build pulls the writing at build time ← recommended

The site's deploy workflow checks out the writing repo with a read-only key,
copies in only the published folder, builds, and deploys. Nothing is
committed here. The writing repo pings the site to rebuild when published
content changes.

- + Drafts and the harness never leave the private repo; the public repo
  only ever sees code.
- + Unpublishing a post really removes it: the next build doesn't have it.
- + Each repo keeps one job: writing over there, design and build here.
- − Two secrets to set up once (a read key here, a trigger token there).

### B. Writing repo pushes content into this repo

A workflow in the writing repo commits published files into `content/` here.

- − Copies the writing into public git history permanently.
- − Bot commits mixed into the site's history.

### C. Git submodule

- − Puts the private repo's address in this public repo, still needs
  credentials in CI, and submodules are fiddly to keep updated.

### D. Build the site inside the writing repo

- − Moves the site's tooling into the writing harness; mixes two concerns.

## Proposal (A in detail)

```
writing repo (private)                     site repo (public)
  finalized/ ── push to main ──trigger──►  deploy.yml
                                             1. checkout site
                                             2. checkout writing repo (read-only
                                                deploy key), only finalized/
                                                and library/
                                             3. build with Eleventy → dist/
                                             4. deploy dist/ → GitHub Pages
```

- **What counts as published:** only `finalized/` (and `library/`, once it
  exists) is checked out. Drafts, reviews and notes in `essays/` never leave
  the writing repo. Eleventy also skips anything with `draft: true` in its
  front matter, as a second guard.
- **Read access:** an SSH **deploy key** added to the writing repo as
  *read-only*; its private half is a secret in this repo
  (`WRITING_DEPLOY_KEY`). It can read that one repo and nothing else.
- **Trigger:** a small workflow in the writing repo runs on push to `main`
  when the published folder changes, and calls
  `gh workflow run deploy.yml -R arulpraveent/personal-page`. It uses a
  fine-grained token scoped to **only** this repo with **Actions: read and
  write** (secret `SITE_DEPLOY_TOKEN` in the writing repo).
- **Other triggers:** the site also rebuilds on push to its own `main`
  (design changes) and by hand (`workflow_dispatch`).
- **Traceability:** the deploy records the writing repo's commit SHA in the
  Actions run summary.
- **Mounting:** `scripts/mount-content.sh` links `src/blog/posts` →
  `$CONTENT_DIR/finalized` and `src/library/books` → `$CONTENT_DIR/library`
  before each build (both git-ignored; Eleventy is told not to honour
  `.gitignore`). `CONTENT_DIR` defaults to `content-sample/`, which has the
  same shape. `deploy.yml` has the writing-repo checkout, switched on by the
  `WRITING_REPO` variable and `WRITING_DEPLOY_KEY` secret.
- **Local preview:** `CONTENT_DIR=~/Developer/essays npm start`.

## The writing repo's shape (2026-12-07)

The site reads essays exactly as the writing harness leaves them; nothing is
added for the site's sake.

```
finalized/001-am-i-me/
  am-i-me.md   the essay: "# Am I Me", then the body; no front matter
  cover.jpg    optional cover image
  cover.txt    optional one-line credit for the cover
  README.md    the harness's notes (scores, sources): never published
```

- **The essay** is the Markdown file named after its folder (`<slug>.md` in
  `<NNN>-<slug>/`). Every other Markdown file there stays private.
- **URL:** `/blog/<slug>/`.
- **Title:** the first `# ` line (removed from the body, the page shows it).
- **Date:** the day the essay file was first committed to the writing repo
  (so CI checks out full history). Uncommitted, in a local preview: today.
- **Summary** (cards, feed, page description): the first paragraph, cut to
  whole sentences within 200 characters.
- **Cover:** a `cover.*` image in the folder replaces the generated art and
  becomes the share image (`og:image`). It is decorative (`alt=""`). Every
  image in the folder is copied next to the page, so relative image links in
  the essay work. A `cover.txt` beside it gives a one-line credit shown under
  the cover (`*italics*` and `[links](https://…)` only; the rest is escaped).
- **Book links:** a library entry's `writing: [<post slug>]` (or a post's
  `book:`) links the two both ways, so a finished essay needn't be edited.
- **Front matter is optional** and wins over all of the above: `date`,
  `summary`, `book`, `topics`, `updated`, `draft`, `art`
  (see `content-sample/README.md`).
- Code: `src/_lib/posts.js` and the `essays` preprocessor in
  `eleventy.config.js`.
- **Public logs:** Actions logs on a public repo are public; the workflow
  never prints content or secrets.

## Open

- Library: `library/<slug>.md` in the writing repo (15 entries added
  2026-12-07, no notes or finish dates yet). Front matter in
  `content-sample/README.md`.

## Decision

Option A: the site pulls `finalized/` (and `library/`) from the private
writing repo at build time, and the writing repo triggers the deploy.

## Consequences

- The writing never enters this public repo or its history.
- The writing harness keeps its own format; the site adapts to it.
- Publishing an essay = committing it to `finalized/` and pushing.
- One deploy key and one token to keep (both scoped to one repo).
