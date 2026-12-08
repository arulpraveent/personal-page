# 2026-12-07: Connecting the essays repo

## Discussed

- The owner's first essay is finalized: "Am I Me", in the private writing repo
  `arulpraveent/essays` at `finalized/001-am-i-me/am-i-me.md`, with
  `cover.jpg` and a README of review scores. Owner: "this will be the
  structure moving on from now."
- The essay has no front matter: the title is its `# ` line; no date or
  summary in the file.

- Finalizing the home page: the owner asked what content is still needed,
  disliked the footer tagline "Built by hand, step by step.", and asked how
  RSS works.

## Decided

- The site reads the essays repo **as-is**; no front matter needed
  ([ADR 0003](../decisions/0003-content-source.md), now Accepted):
  - only the Markdown file named after its folder is published; `README.md`
    and any other notes there are not;
  - title from the `# ` line, date from the essay's first commit, summary
    from the first paragraph, `cover.*` as the cover and share image;
  - optional front matter still overrides any of it.
- CI checks out only `finalized/` and `library/` from the essays repo, with
  full history (for the dates). `WRITING_CONTENT_PATH` is gone; only
  `WRITING_REPO` and `WRITING_DEPLOY_KEY` are needed.
- `content-sample/` now has the same shape as the essays repo.
- Checked locally: `CONTENT_DIR=~/Developer/essays npm run build` gives
  `/blog/am-i-me/` dated 7 Dec 2026 (the finalize commit), with its cover on
  the post, the blog list and the home page, and in `og:image` and JSON-LD.

- Footer tagline removed; the footer now reads "© year name" and "RSS feed".
- RSS: an Atom feed at `/feed.xml` is built from the same posts on every
  deploy (full text, newest first), linked in the footer and advertised in
  every page's `<head>` so readers find it from the site address. No service
  needed; it goes live with the site.

- Home page filled from the owner's answers: LinkedIn, public email
  (`recruitarulpraveent@gmail.com`), photo (their WhatsApp picture, cropped
  to 4:5, 800×1000, no location data; also the home page's share image),
  career (Realfast and DeepVision Tech / Let's Talk Sign), and four YouTube
  Music playlists. The first one ("Yuvan for life") gets the player; the
  other three are listed under it with a few tracks each. Names, track
  counts and tracks were read from the public playlist pages.
- Section and nav label are now "Playlists" (there are four).

- Trim, at the owner's ask ("We don't bloat"): the About section (with its
  At a glance box) is gone; the hero keeps two short paragraphs (the
  Coimbatore / beach / Sundays paragraph is cut); sections renumbered
  01 Career to 05 Elsewhere; "About" left the nav.
- Career years: DeepVision Tech 2020–2026 (until June 2026), Realfast
  2026–now (from June 2026). No placeholders remain on the home page.

- Career line now "I'm trying to make LLMs do my job." "word play" is the
  featured playlist.
- The hero tagline "A tinkerer with a sense of curiosity." is gone (owner
  didn't like it). The page keeps an `h1` with the owner's name for screen
  readers only; the meta description no longer uses the phrase.
- Library: 15 entries from the owner's list, as `library/<slug>.md` in the
  essays repo (not committed there yet): 6 on the desk (Permutation City,
  The Black Swan, Accelerando, Saga, Absolute Batman, One Piece) and 9
  finished. New optional fields: `kind` (comic/manga); `finished` and the
  note are optional (undated ones are listed under "Finished"/"Earlier").
  The home page shows only what's on the desk; the library page uses the
  same compact shelf grid. Sorted by author, then title, until dates exist.

- Download count confirmed (could be more): the career line says "10,000+".
- Cover credit: yes. Credits come from an optional `cover.txt` in the essay
  folder; added one for "Am I Me" in the essays repo. The painting is public
  domain per Wikimedia Commons (Commons dates it 1917–1920, the essay README
  c. 1915–17, so the credit leaves the date out).

- Mobile check (owner asked): every page at 390px and 320px, no
  horizontal scroll, no undersized tap targets. Fixed: the home menu now fits
  one row from 360px up (only 320px wraps); books sit two to a row on phones
  (one below 330px), which halves the library's length.

- Accelerando and The Black Swan are finished (owner), so 4 on the desk and
  11 finished.

- "Am I Me" came from reading Accelerando, so they link both ways: the post
  ends with "From the library: Accelerando", and the library entry shows
  "From the blog: Am I Me" (also in JSON-LD). New optional library field
  `writing: [<post slug>]` declares the link from the book's side, so the
  finalized essay stays untouched; a post's `book:` still works too.

- Deploy (owner: "I think we are ready to deploy"):
  - Interview notes (`docs/reference/about-me.md`, `docs/moodboard/inbox.md`)
    stay off GitHub (git-ignored) at the owner's choice: they hold personal
    details, and this repo is public.
  - Read-only deploy key on `arulpraveent/essays`; secret
    `WRITING_DEPLOY_KEY` and variable `WRITING_REPO` set here.
  - Pages switched on (source: Actions), custom domain `arulpraveent.com`.
  - Essays repo: `library/` and `cover.txt` committed and pushed.

- DNS added at Cloudflare by the owner (A ×4, AAAA ×4, `www` CNAME, DNS
  only). Checked: all resolve to GitHub; http://arulpraveent.com serves the
  site and `www` redirects to it. Waiting on GitHub's HTTPS certificate.

## Open

- Auto-publish from the essays repo: a trigger workflow there plus a
  fine-grained token (Actions read/write on personal-page only), which the
  owner creates in GitHub settings. Until then, publish by re-running the
  deploy (`gh workflow run deploy.yml -R arulpraveent/personal-page`).
- Enforce HTTPS once GitHub issues the certificate.
- The essays repo has no `library/` yet, so the Library is empty with real
  content. The home page and library page say so gracefully.
- Content still needed to finalize the home page (sent to the owner): photo,
  LinkedIn, a public email, career entries, playlist, library notes, and a
  read-through of the drafted home copy (hero, About, At a glance).
- Playlists: which one is featured, and the tracks shown (picked by Claude
  from the top of each list).
- Still to come from the owner: library notes, cover credit. The interests
  that lived in About (games, anime, films, music, the bike) are off the page
  for now.
- Book guesses to confirm: Discworld #3 = Equal Rites; "Greek mythology
  heroes" = Heroes (Stephen Fry); "Power of Calculus" = Infinite Powers
  (Steven Strogatz).
- Library: optional notes and rough finish years. In the essays repo,
  `library/` and `finalized/001-am-i-me/cover.txt` are not committed yet.
