# Mood board

The mood board is **inspiration data**: a collection of references that the
site's design is built **from**. It is not a mock-up of the site.

Baseline method: [Mood Board: A Visual Guide to Design Inspiration](https://abimbola-victoria.medium.com/mood-board-52f9d2308dc3)
(Abimbola Victoria, 2023). In short:

- A mood board is a collage of inspiration that covers colour, typography, icon
  style, UI, images and textures, plus anything else that adds to the visual
  story of the project.
- It serves three purposes: **inspiration**, **communication** (everyone sees
  the same direction) and **getting past creative block**.
- Keep it digital so it's easy to share and edit.
- Sources: Dribbble, Pinterest, Behance, Awwwards, Land-book, etc.
- **Gather first, arrange later.** Don't organise anything at the start; get
  every thought into one place.

## How we run it

| Phase | What happens | Where |
| --- | --- | --- |
| 0. Profile | Dating-app-style interview about the whole person, not just one interest | [`inbox.md`](inbox.md) |
| 1. Gather | Claude gathers references from the profile; no ordering yet | [`inbox.md`](inbox.md), [`images/`](images/) |
| 2. Arrange | Build **2–3 distinct board options**; the user picks or mixes | [`board/`](board/): `data.js` → `index.html` (open locally), sources in [`research/`](research/) |
| 3. Extract | Pull the design inputs out of the board: palette, type, textures, UI patterns, icon style | [`../reference/theme.md`](../reference/theme.md) (done 2026-12-03: option C, Hot Hatch, looks only) |

Rules:

- **Everything is a reference, not a design.** We don't mock up the site here.
- **Each entry says why.** A link without a reason is just noise.
- **The user's reaction decides.** Candidates Claude finds are proposals until
  the user keeps them.
- Images saved in `images/` are for private reference only; they are never
  published with the site.

## Categories

Imagery · Colour · Typography · UI · Icon style · Texture · Words · Sound
