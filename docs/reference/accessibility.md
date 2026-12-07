# Accessibility standard

**Target: WCAG 2.2 Level AA on every page** (home page and blog alike).
The fun parts of the home page get no exemption. Decided 2026-12-03.

This is the checklist we build and review against. If a design idea can't meet
it, the idea changes, not the standard.

## Colour and contrast

The site has one fixed colour scheme (no light/dark modes), so every pair below
is checked once and holds everywhere. Ratios measured with the WCAG formula.

| Pair | Ratio | Allowed use |
| --- | --- | --- |
| Ink `#1C1B20` on Paper `#F5EEE1` | 14.8:1 | All text |
| Ink on Card `#FBFAF5` | 16.4:1 | All text |
| Muted `#5E5850` on Paper | 6.1:1 | Secondary text (dates, captions) |
| Tomica Blue `#0A3AA6` on Paper | 8.4:1 | Headings, any text |
| Mars Red `#C42821` on Paper | 5.0:1 | Links and text at any size |
| Paper on Mars Red | 5.0:1 | Text on red buttons/badges |
| Ink on Pop Yellow `#E2C21A` | 9.8:1 | Text on yellow fills |
| Ink on Pop Green `#22A866` | 5.6:1 | Text on green fills |
| Pop Yellow on Paper | 1.5:1 | **Never** text; fills need an ink outline if they mean something |
| Pop Green on Paper | 2.7:1 | **Never** text; fills need an ink outline if they mean something |
| Line `#D9CFBD` on Paper | 1.3:1 | Decorative rules only; never the only edge of a control |
| Mars Red vs Ink | 3.0:1 (borderline) | So **links are underlined**; colour alone doesn't mark them |

Rules:
- Text ≥ 4.5:1; large text ≥ 3:1; UI parts and meaningful graphics ≥ 3:1
  against what's next to them (1.4.3, 1.4.11).
- Colour is never the only signal (1.4.1): links underlined, states also
  shown by text, icon or shape.
- Support `forced-colors` (Windows High Contrast): use system colours there
  and don't hide borders/focus. This isn't a colour mode we design; it's the
  user's override and we respect it.

## Structure and semantics

- Real HTML landmarks: `header`, `nav`, `main`, `footer`; one `h1` per page;
  headings in order.
- `lang="en"` on `<html>`; a unique, descriptive `<title>` per page.
- A **skip link** to `main` as the first focusable element.
- Lists are lists, buttons are `<button>`, links are `<a href>`. No clickable
  `div`s.
- The panel grid stays a meaningful reading order in the DOM; visual focus
  effects never reorder content.

## Keyboard and focus

- Everything works with a keyboard alone; no traps (2.1.1, 2.1.2).
- **Visible focus everywhere** (2.4.7) and never hidden behind sticky bars
  (2.4.11): a thick Ink or Tomica Blue outline with an offset, ≥ 3:1 against
  both paper and card.
- The "one panel in focus, the rest recedes" effect must follow keyboard focus
  too, not just the mouse, and receded panels stay readable (dimmed content
  still meets contrast).
- Targets at least 24×24 CSS px (2.5.8); aim for 44×44 on touch.

## Images and art

- Meaningful images have real `alt` text.
- **Post art (generated or placeholder) is decorative**: `alt=""` or
  `aria-hidden="true"`, and never carries information that isn't in the text.
- Textures (tartan, dimples, grille stripe, halftone) are CSS backgrounds and
  never sit behind body text.

## Motion and media

- Respect `prefers-reduced-motion`: no parallax, slides or animated reveals
  when it's set; content appears immediately.
- Nothing flashes more than 3 times a second (2.3.1).
- Anything that moves for more than 5 seconds can be paused (2.2.2).
- No autoplaying sound.

## Text and layout

- Readable at 200% zoom and at 320 px wide without horizontal scrolling
  (1.4.4, 1.4.10).
- Survives user text spacing overrides (1.4.12); no fixed-height text boxes.
- Blog body: ~18–20px, line-height ~1.6, line length ~60–75 characters.
- Unbounded (display) for short headings only; never for paragraphs.

## How we check

- Automated: axe or Lighthouse accessibility audit on every page in the build
  (tooling decided with the stack, ADR 0001).
- Manual, before each release: keyboard-only pass, a screen reader pass
  (VoiceOver), 200% zoom, reduced motion on, and Windows forced-colors (or
  its Chrome emulation).
