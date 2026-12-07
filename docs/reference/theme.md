# Theme brief

Living reference for the site's look and feel. Decisions are logged in
[`../discussions/`](../discussions/). The values below were extracted from
mood board v2, option C ([`../moodboard/board/data.js`](../moodboard/board/data.js),
sources in [`../moodboard/research/c-hot-hatch.md`](../moodboard/research/c-hot-hatch.md)).

## Direction: Hot Hatch (chosen 2026-12-03)

**Small, cute, and punchier than it looks.** The site looks like a well-made
little car and its sales brochure: warm paper, factory paint colours, badge-like
markers, a clean spec-sheet layout. It's seriously engineered, with **one small
visual Easter egg per view** (the model is the Golf GTI's tartan seats and
golf-ball gear knob in a properly quick car).

- **The cars, not racing.** No liveries, race numbers, checker flags or rally
  stripes. The references are road cars and their details.
- **Looks only, not the writing.** The theme changes how the site looks. It
  does **not** change the tone of the writing: no car puns or spec-sheet jokes
  in the copy ("engine: coffee" etc. is out). Text is written in the owner's
  own voice. The mood board's tone-of-voice lines are not used.
- **Original.** Inspired by real cars; no carmaker logos, badges or ad
  artwork are reproduced. Badges and textures are our own drawings.

## Palette

| Token | Name | Hex | Use | Contrast on paper |
| --- | --- | --- | --- | --- |
| `--paper` | Brochure Paper | `#F5EEE1` | Page background | |
| `--card` | Championship White | `#FBFAF5` | Cards, panels (approximate) | |
| `--ink` | Dashboard Black | `#1C1B20` | Text, rules | 14.8:1 |
| `--red` | Mars Red | `#C42821` | Primary accent, links | 5.0:1 |
| `--blue` | Tomica Blue | `#0A3AA6` | Second accent, headings | 8.4:1 |
| `--yellow` | Pop Yellow | `#E2C21A` | Fills only, ink on top | (ink on it 9.8:1) |
| `--green` | Pop Green | `#22A866` | Fills only, ink on top | (ink on it 5.6:1) |

Sources: Mars Red from Golf GTI Mk1 paint; Tomica Blue from Honda's Civic
Type R Tomica paint chips; Pop Yellow and Pop Green from the Renault 5 E-Tech;
Championship White from Honda Type R (approximate). Alternate yellow: Suzuki
Swift Sport Champion Yellow.

Rules: one accent shouts at a time. Yellow and green are never text colours on
paper. Links are underlined (red vs ink is only 3:1). Full contrast table and
rules: [`accessibility.md`](accessibility.md).

**One colour scheme, no modes (decided 2026-12-03).** We decide how the site
looks: no dark mode, no light/dark toggle, no `prefers-color-scheme` variants,
on the home page or the blog. (Windows forced-colors is still respected; that's
an accessibility override, not a mode.)

## Type

| Role | Family | Notes |
| --- | --- | --- |
| Display (home page headings, badges) | **Unbounded** 700–800 | Wide and round like a small-car badge. Short words only. |
| Spec sheet and numbers | **Archivo** at `wdth` 75, 600 | Brochure tables, dates, stats. Variable width 62–125. |
| UI (nav, labels, buttons) | **Bricolage Grotesque** 600 | Friendly, easy to scan. |
| Blog reading | **Fraunces** (SOFT axis), 400 | Warm, soft serif for long reading. |

All on Google Fonts; to be **self-hosted** (subset woff2) in the build. This
satisfies the earlier "serif + sans" decision: Fraunces for reading, the sans
families for everything else.

## Textures and motifs

Pure CSS (definitions in `board/data.js`, option C). Used sparingly on the home
page, never behind text:

- **Tartan** (our own plaid, in Mars Red on grey): linings, a hover reveal
- **Golf-ball dimples**: a button or toggle surface
- **Grille stripe**: black slats with one red line; section dividers
- **Brochure halftone** in Tomica Blue, fading out: behind a hero image

## Layout: Long-copy ad × French 80s (chosen 2026-12-03)

Reference build: [`../mockups/final/`](../mockups/final/) (home + post, real
draft text). Brochure references: [`../moodboard/research/brochures.md`](../moodboard/research/brochures.md).

- **From the 1960s long-copy ads:** every home-page section is one "ad
  page": generous space, a serif (Fraunces) headline that ends in a full stop,
  three columns of copy with a red drop cap, a small sign-off with an initials
  roundel. Text is the hero.
- **From the 1980s French brochures:** full-bleed colour fields with slanted
  edges (blue hero, dark writing band), wide heavy italic capitals (Archivo
  wdth 125, 900 italic) for the wordmark, kickers and slanted red section tabs,
  a cut-out photo in a slanted frame with red behind it, paint chips, the
  yellow "at a glance" box, slanted buttons, a yellow/red/blue stripe above the
  footer.
- **Blog post:** blue slanted header with the italic-caps kicker and a serif
  title; calm column below with a drop cap and a picture the text wraps around
  (`shape-outside`).
- Post art on this layout: **stripes** (slanted frame); placeholder as before.
- Unbounded is no longer used in this layout except the initials roundel.
- **Library, not "Now reading" (decided 2026-12-03).** Books are a library:
  each book gets a slanted colour "cover", the title, a small note or thought,
  and a **"From the blog" link only when a post came out of it**. The home page
  shows the book on the desk plus the three most recent, linking to a full
  library page grouped by year (`../mockups/final/library.html`).
- **Playlist (decided 2026-12-03; replaces the short-lived "Recommended
  blogs" idea).** Home section 05, a green band with slanted edges: the owner's
  YouTube Music playlist. A few track names are real HTML text (scrapable); the
  player is **click-to-load** (youtube-nocookie embed via the playlist ID, no
  third-party requests and no autoplay until the visitor asks), plus an "Open
  in YouTube Music" link. Section order: About, Career, Writing, Library,
  Playlist, Elsewhere.

## Layout and UI patterns (earlier, still useful)

- **Panel grid**, one panel in focus and the rest recedes (the focus rule).
- **Spec-sheet layout** for the about section: a clean brochure table. The
  layout is the theme; the content in it is plain, honest text.
- **Badge-style section markers**: small, one colour each.
- **Paint-chip row** for "Now reading" or the social links.
- **Print-ad hero**: one image, one short headline, small body columns.
- **One Easter egg per view** (a plaid lining, a dimpled button); never a
  sticker storm.
- Sound: none by default.

## Blog (calm register)

The blog leaves the showroom: warm paper, Fraunces body, and **one thin Mars
Red line under the title** like the GTI grille stripe. Badges, plaid and paint
chips stay on the home page.

## Settled (still true)

- **Two registers:** the home page is fun and personal; blog posts are
  text-first: calm, quiet, highly readable.
- **Fun, not chaotic.** Even the home page must look polished. **The content
  you're looking at is in focus, and everything around it recedes.**
- **No separate CV page.** The home page is "about me"; career is one section.
- **3D:** optional; not part of the base design.
- **Scrapable:** every page's text is in the static HTML; effects are layered
  on with CSS/JS and respect `prefers-reduced-motion`.
- **Accessibility: WCAG 2.2 AA on every page**, home page included. See
  [`accessibility.md`](accessibility.md).
- **Post art:** each post gets generated art (deterministic, from its slug,
  in this palette, built as inline SVG at build time), **plus a placeholder
  art piece** used wherever a post (or page) has no art of its own. Art is
  decorative (`alt=""`) and never sits behind text.

## Superseded

- **Colour modes.** The earlier "blog follows the OS, with a toggle" and the
  cockpit's "home always dark" are both replaced by one fixed colour scheme.
- The **cockpit concept** (mech cockpit HUD, home always dark, boot sequence,
  opt-in ambient sound) from round 2 is replaced by Hot Hatch. Kept in the
  2026-12-03 discussion log for history.
- Mood board v1 directions (City Builder, Enginseer) and v2 options A
  (Tinkerhold) and B (Exocortex) were not chosen.

## Open

- [ ] Fill the facts the sample marks as placeholders: career roles,
      companies and years; LinkedIn and email links; books and notes for the library; the YouTube Music playlist ID and a few track names; a real photo.
- [ ] Writing style/voice: revisit later (owner likes the sample's structure;
      the wording is a draft).
- [ ] Owner to rewrite or approve the drafted copy (home page and the
      "Building this site, slowly" post) in their own voice.
- [ ] Writing voice for the home page copy (the owner's own; to be drafted
      with them, not themed).
- [ ] A reading blog the owner likes, as a reference for post typography.
