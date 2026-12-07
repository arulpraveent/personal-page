# 2026-12-03: Scope, theme, Claude config

## Discussed

### Scope

- The site is primarily a **blog** and a **CV page**.
- Personal projects are **not** showcased for now; that comes later, slowly.
- Past work gets written up as posts and CV entries.
- Three.js / 3D is **optional**, one possible tool and not a requirement. The site
  can be artistic through typography, layout, colour and motion without WebGL.

### Theme

Answers to the theme questions:

| Question | Choice |
| --- | --- |
| Overall feel | **Generative / artful**: clean content plus a generated art piece unique to each post |
| Colour mode | ~~Both: follow the OS setting, with a manual toggle~~ (superseded: one fixed scheme, no modes) |
| Typography | **Serif + sans** |
| CV page | ~~Web page only~~, superseded: no CV page; career is a section of the home page |

Theme brief: [`reference/theme.md`](../reference/theme.md).

### Claude Code config

- Enabled the todo / task tools for this repo in `.claude/settings.json`
  (`env.CLAUDE_CODE_ENABLE_TODO_TOOLS=1`, `todoFeatureEnabled: true`).
- Claude Code has no separate "todo notes" feature; each task's description
  holds its notes.
- Added a `UserPromptSubmit` hook (`.claude/hooks/sync-todos.sh`). On every
  message it reminds Claude to sync the task list and this log with the
  conversation. Chose a hook over a scheduler, which runs on a timer and can't
  see the conversation.

### Moodboard

- Built an interactive moodboard: [`reference/moodboard.html`](../reference/moodboard.html),
  published at https://claude.ai/artifact/XRcJjYMd2BJ9ZEa3Gvexat.
- 6 art styles (flow field, Truchet tiles, contour lines, halftone, split
  blocks, layered waves), 4 palettes (Lichen, Indigo Ink, Dusk, Graphite +
  Cobalt), 4 serif + sans pairs, and a live post + CV preview in light and dark.

### Who the site reflects

The user shared interests to drive the moodboard. Details in
[`reference/about-me.md`](../reference/about-me.md):

- Sci-fi about mind uploading, cloning and copies of a self; reads 5–6 books a year.
- Just bought a bike.
- Loves Pacific Rim.
- Colour preferences are parked for now. Moodboard work restarts from
  personality, with the user being questioned in depth first.

- Round 2 (cockpit): **full cockpit view**; **dark home page, blog
  light/dark**; **opt-in sound**; boot: user worried it would hide content from
  scrapers, so **both**: content in the static HTML, boot as a visual layer
  only. Details in `reference/theme.md`.

- **Moodboard v2** published (same URL, version 2): full cockpit with rain
  and a neon skyline; 5 systems (Pilot, Service record,
  Cargo bay, Logbook, Comms) with focus and dimming; boot layer; a "view as a
  scraper" toggle proving that the content is plain HTML; opt-in synthesized
  audio; HUD type options; amber/ice instrument colour; calm blog post sample.
- v2 feedback: a mech in the view made no sense, because **you're inside the
  mech**. Removed in version 3. The windshield shows only the city, rain and
  neon.

### Mood board restart

- The user asked to delete the moodboard artifact and **start the mood board
  from scratch**. Moodboards v1 and v2 were prototypes built *around* an idea.
  The new one is **inspiration data we build *from***: collected references,
  not a mock-up of the site.
- Baseline process: https://abimbola-victoria.medium.com/mood-board-52f9d2308dc3
  (the user pasted the text after Medium returned 403). Takeaways: the board
  covers colour, type, icon style, UI, images, textures and anything else in the
  visual story; it's for inspiration, communication and beating creative block;
  it's digital; **gather first, arrange later**.
- Set up `docs/moodboard/` with three phases: **gather** (`inbox.md`, `images/`)
  → **arrange** (board built from the inbox) → **extract** (into
  `reference/theme.md`). The inbox is seeded with everything the user has said.
- User pushback: "I'm not just a sci-fi nerd." Gathering before knowing the
  whole person was backwards, and so was asking the user to gather. Stopped the
  sci-fi-only research sweep.
- **New way of working:** a dating-app-style profile interview covering the whole
  person, then Claude gathers references and builds **2–3 mood board options**
  to choose from or mix.
- The artifact was already gone when deletion was attempted. The local source
  was removed from the repo.
- Concept decisions so far (cockpit home page, calm blog, focus rule, no mech
  in view) stay as **inputs** to the new board, not as its output.
- Profile interview answered (see `moodboard/inbox.md`). Three directions
  emerged for the mood board options:
  **A. City builder** (sim games, a connected city, Bangalore, transit maps),
  **B. Forward-deployed Enginseer** (machine-priest + cockpit, epic films,
  metal), **C. Hot hatch** (small, cute, punchy; anime and sitcom energy;
  colourful). Research for all three runs in parallel.
- Research for A/B/C saved in `moodboard/research/`. Built the board as a
  local page rendered from `board/data.js`: per option there are references
  (hotlinked images), palette, type, textures, tone of voice, UI ideas, sound
  and the blog treatment. It's local rather than an artifact because artifacts
  block external images.
- Names confirmed: Sai Abhyankkar; AI consultant; "14" was question 14
  (brands), answered "cars → hot hatches".
- Feedback on board v1:
  - **A:** likes the city builder idea, but don't copy Bangalore or any real
    city. Use an imaginary city with a base map, maybe a Skyrim city (loves
    Skyrim).
  - **B:** doesn't like the "forward-deployed" framing; make it sci-fi
    forward instead (Enginseer/Warhammer dropped).
  - **C:** not into racing; loves hot hatches as cars. The car is the
    baseline, not motorsport.
  - Board v2 built: **A Tinkerhold** (invented city on a parchment map,
    Skyrim hold-map colours, Tolkien maps, Manor Lords / Tiny Glade),
    **B Exocortex** (cockpit over a rainy neon city, Accelerando's exocortex
    and forks; refs that showed a mech were swapped out), **C Hot Hatch**
    (road cars as design objects: GTI stripe and tartan, 205 GTI, Renault 5,
    Abarth, Swift Sport, Tomica). Superseded research files removed; the
    board's font link was fixed (a malformed Fraunces axis broke every font in v1).

## Decided

- Scope: home page (about me, career as one section) + blog; no projects
  showcase yet; 3D optional.
- Theme direction as in the table above.
- Todo tools on for this project, kept in sync by a hook.
- **Two registers:** the home page is fun and personal; blog posts are calm,
  text-first and highly readable.
- **Fun ≠ chaotic** (correcting "wild" from earlier): the home page must look
  polished. Whatever the visitor is looking at is in focus; everything around
  it recedes.
- Home page includes **links to socials** and a **"Now reading"** section.
- Round 1 answers (full table in `reference/about-me.md`): a **tinkerer with
  curiosity**; **Accelerando**; Pacific Rim's **cancel-the-apocalypse energy,
  neon and rain, music, mechs**; home page fun = **cockpit-style interface**;
  favourite reading blog not yet known.
- Emerging concept: **home page as a mech cockpit/HUD**. Sections are systems
  brought into focus one at a time. Original design, not a Pacific Rim recreation.
  Blog stays out of the cockpit.
- **Theme chosen: Hot Hatch (mood board v2, option C).** Looks only: the
  theme must not change the tone of writing (no car puns or spec-sheet jokes
  in copy; text stays in the owner's voice). Palette, type, textures and UI
  patterns extracted into `reference/theme.md`. The cockpit concept is
  superseded.
- **No colour modes:** one fixed colour scheme for the whole site ("we decide
  how our site looks"). Supersedes "blog follows the OS with a toggle" and
  "home always dark".
- **Accessibility: WCAG 2.2 AA throughout**, home page included. Checklist in
  `reference/accessibility.md`; added to CLAUDE.md as a ground rule. Contrast
  check: links must be underlined (red vs ink is 3:1); yellow/green never text.
- **Post art: yes.** Generated per post, plus a **placeholder art** piece for
  anything without its own. Decorative only.
- Built **three whole-page mockups** in `docs/mockups/` (home + post each,
  lorem ipsum, Lorem Picsum photos): 1 Brochure (editorial print ad, calmest),
  2 Panels (one grid, the focused panel comes forward), 3 Showroom (yellow
  colour-block hero, bands lit as you scroll). Shared tokens and a
  deterministic post-art generator with a placeholder; built to the
  accessibility checklist.
- **Mockup round 1 → Brochure.** The user picked Brochure and asked for more
  inspiration and options from it. Round 2 in `docs/mockups/brochure/`: four
  variations modelled on real brochure eras (B1 Modernist 70s catalogue, B2
  French 80s, B3 Japanese 80s–90s catalogue, B4 60s long-copy ad), home + post
  each; real brochure references gathered by a research agent
  (`moodboard/research/brochures.md`, shown on the options page).
- **Layout chosen: B4 Long-copy ad × B2 French 80s.** Built a final sample
  (`docs/mockups/final/`, home + post) with real text drafted from the profile
  and planning notes; unknown facts are marked as yellow placeholders, not
  invented. Recorded in `reference/theme.md`.
- **Owner loves the final sample's structure.** Writing style to be revisited
  later. **"Now reading" becomes a Library:** every book with a small note or
  thought, plus a link to a blog post if one was written from it. Home shows
  the current book + three recent; a full library page groups books by year.
- ~~Recommended blogs section~~ removed at the owner's request; replaced by a
  **Playlist section** (05 · Playlist) for the owner's YouTube Music playlist:
  click-to-load player, a few track names as text, "Open in YouTube Music".
- Template accepted ("the template is ready"). Stack brief from the owner:
  only if needed, lightweight, scrapable, and carrying details of everything.
- **No separate CV page** (supersedes the earlier "CV: web page only" answer).
  The home page is "about me" for people who want to know the user, not a
  recruiter's CV. Career is one section of it, not the whole design.

- **Stack accepted: Eleventy alone** ([ADR 0001](../decisions/0001-tech-stack.md)).
  Owner asked what Eleventy is for; answer: it runs only at build time, turning
  content files into the finished HTML, feed, sitemap etc. Nothing ships to visitors.
- **Writing lives in a separate private repo** (the owner's writing harness).
  This site repo is public, so writing is never committed here; it is pulled
  in at build time.

- **Hosting: GitHub Pages for now** ([ADR 0002](../decisions/0002-hosting.md)),
  deployed by GitHub Actions (Pages artifact, no `gh-pages` branch). A VPS was
  discussed (Hostinger VPS KVM 1 looked fine) but is deferred. Supersedes
  "self-hosted on a VPS, not GitHub Pages".

- **Domain: `arulpraveent.com`**, already owned by the owner at Cloudflare
  (Cloudflare nameservers, no records yet). Custom domain on GitHub Pages is
  free; only the domain renewal costs. Repo keeps the name `personal-page`.
  Cloudflare preferred over Hostinger as a registrar (at-cost renewals).

- **Site scaffolded with Eleventy 3.1.8** (owner's go-ahead: "continue with
  the eleventy and content part now"). The final mockup is split into
  layouts, partials and data in `src/`. Post art is drawn at build time
  (`src/_lib/art.js`), the fonts are self-hosted, and the only client JS is
  the playlist loader. Each build also writes JSON-LD (Person, BlogPosting,
  Blog, Book/Review list, MusicPlaylist, breadcrumbs), Open Graph tags, an
  Atom feed, a sitemap, `robots.txt` and `llms.txt`. Checked by building,
  validating the XML and JSON, and taking screenshots at desktop and 390px.
- **Content is mounted, not committed:** `scripts/mount-content.sh` links
  `src/blog/posts` and `src/library/books` to `$CONTENT_DIR` (default
  `content-sample/`). `deploy.yml` checks out the private writing repo once
  the `WRITING_REPO` variable is set.
- Owner verified `arulpraveent.com` in GitHub (TXT record present).

## Open

- Moodboard round 2: built from the answers to the in-depth questions, not
  from colour picks. The v1 moodboard's palettes and art styles are on hold.
- Final sample (`mockups/final/`): fill placeholders (career roles/companies/
  years, LinkedIn, email, library books and notes, playlist ID + track names, photo).
- Playlist track names: typed by hand, or fetched at build time (YouTube Data
  API needs a key)? Decide with the stack. Writing style: later.
- How the library stays current (by hand vs an agent), and how a book links to
  posts in the build (e.g. a `book:` field in post front matter). Decide with
  the stack.
- A reading blog the user likes (reference for post typography).
- Content pipeline ([ADR 0003](../decisions/0003-content-source.md), proposed):
  the site build pulls the published folder from the private writing repo
  (read-only deploy key), and the writing repo triggers the site's deploy
  workflow. Needs: the writing repo's format, folder layout, how a piece is
  marked ready, whether library notes live there, and where images go.
- Content pipeline (ADR 0003): the site side is built. The owner's writing repo
  is only set up, with no writing yet; they'll come back once it's ready.
  Suggested: use the front matter in `content-sample/README.md` and a folder
  with `posts/` and `library/`, so it plugs in as is. Still needed: the
  writing repo's shape (format, folders, how a piece is marked ready, library
  notes, images), then the deploy key, variables and trigger workflow.
- Before going live: fill the yellow placeholders (career, playlist,
  LinkedIn, email, photo). Don't deploy with `content-sample/`: its post is a
  draft written from planning notes, not the owner's words.
- Go-live steps: switch on Pages (source: Actions, needs OK), set the custom
  domain, add the A/AAAA/`www` records at Cloudflare (DNS only), enforce HTTPS.
- Domain setup steps: verify `arulpraveent.com` in GitHub (TXT record),
  then enable Pages + custom domain, then A/AAAA/`www` CNAME records at
  Cloudflare (DNS only), then enforce HTTPS.
- VPS (later): Hostinger KVM 1, Ubuntu 24.04, Mumbai was the plan; one shell
  script plus a runbook for provisioning. Parked.
