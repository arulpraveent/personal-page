# Brochure inspiration (research, 2026-12-03)

Brochure-based references for the four layout variations of the "Brochure" home page
(modernist, french, japanese, longcopy). They are **layout inspiration only**: we copy
grids, type treatments and how photos and specs are set, not the artwork, logos or text.
Road cars only; no rally or racing liveries.

## How it was verified

- Every page URL and image URL below was checked on 2026-12-03 with
  `curl -sIL -A 'Mozilla/5.0'` (falling back to a GET with `-o /dev/null`). All pages returned
  HTTP 200; all images returned HTTP 200 with an `image/*` content type.
- The curl checks sent no Referer, matching `referrerpolicy=no-referrer` hotlinking.
- Each image was also downloaded and looked at, to confirm it shows a real brochure page or
  print ad, a road car, and no race livery.
- Sources: most catalogue scans come from Response.jp's long-running "懐かしのカーカタログ"
  (old car catalogues) column, which photographs original Japanese-market catalogues.
  Images are the article gallery files (`/imgs/fill2/<id>.jpg`, about 1350 px wide); the
  page link is the article. So the French and German catalogue entries are Japanese-market
  editions (same photography and layout, Japanese text). Print ads come from Fonts In Use,
  Flashbak, The Autopian and the Volkswagen Group archive.

## 1. Modernist (1970s German/Swiss catalogue)

- VW Golf Mk1 catalogue: hero + detail strip (Response.jp, catalogue scan): https://response.jp/article/2024/01/04/378155.html | Big photo, strip of 4 details, rule-underlined line. One wide photo on top, a row of four equal detail crops below it, then a short underlined headline and narrow body columns on white.
  - img: https://response.jp/imgs/fill2/1966667.jpg
- VW Golf Mk1 catalogue: photo grid spread (Response.jp, catalogue scan): https://response.jp/article/2024/01/04/378155.html | Strict grid of 40+ equal photos, one caption. A whole spread as a contact-sheet grid of equal cells; the only text is a two-line caption at the foot.
  - img: https://response.jp/imgs/fill2/1966673.jpg
- VW Golf Mk1 catalogue: colour and trim chart (Response.jp, catalogue scan): https://response.jp/article/2024/01/04/378155.html | Paint-chip cars and trim swatches on a grid. Spec page: fabric swatches as squares in a ruled table on the left, the car repeated in each paint colour on the right.
  - img: https://response.jp/imgs/fill2/1966675.jpg
- VW Golf GTI catalogue: detail grid (Response.jp, catalogue scan): https://response.jp/article/2025/12/30/405447.html | Square detail photos butted edge to edge. Close-ups (wheel, pipe, badge) as a tight 3-up grid with no gutters; a small caption block sits in the white margin.
  - img: https://response.jp/imgs/fill2/2171311.jpg
- 1982 Golf GTI print ad (Volkswagen Group image archive): https://www.volkswagen-group.com/en/images/detail/chronicle-1982-golf-gti-ad-78847 | One photo, one short headline, small columns. Photo, a one-line factual headline (a number), then small body columns: the plainest possible ad.
  - img: https://uploads.vw-mms.de/system/production/images/cws/078/847/images/c75aa1a51dcb9d92c495b4e29b2fa09ddff99f0b/B2023CW02208_web_1600.jpg?1686922772
- Volkswagen ad (1961) (Fonts In Use): https://fontsinuse.com/uses/4825/volkswagen-ad-1961 | German copy-as-layout: flush-left grotesque. The text block is the design: ragged-right grotesque copy, a small line drawing of the car, the maker's mark top right.
  - img: https://assets.fontsinuse.com/use-media/14643/upto-700xauto/69b3ce7f/1/jpeg/9818213273_7b0295300a_o.jpeg
- Volkswagen sales brochure (1979) (Fonts In Use): https://fontsinuse.com/uses/3317/volkswagen-sales-brochure-1979 | Custom Futura, models in stacked colour bands. Full-width horizontal bands, one per model, each with a name in geometric sans and a cut-out car: a list as a striped page.
  - img: https://assets.fontsinuse.com/use-media/9962/upto-700xauto/69b3c9a7/1/jpeg/tumblr_m9tpgcrPb71rcyenho1_1280.jpeg

**Layout takeaways**

- **Grid first.** A fixed column grid on white; photos are rectangles that snap to it (one wide hero, then a row of equal detail crops, or a whole contact-sheet spread).
- **Type is small and quiet.** One geometric or grotesque sans (Futura family), flush-left, short headlines underlined or ruled off; body in narrow columns. Colour is one accent at most.
- **Specs as charts.** Colour and trim become a ruled table of swatches and repeated car photos; the spec page looks like a catalogue index, not a brochure.
- **One number can be the headline** (the 1982 GTI ad): factual, short, then copy.

## 2. French (1980s colour and italics)

- Peugeot 205 GTI catalogue: cover spread (Response.jp, catalogue scan): https://response.jp/article/2026/06/14/412670.html | Full-bleed red car on a dusk-coloured field. The car fills the spread edge to edge at a low three-quarter angle; no text on the opening page at all.
  - img: https://response.jp/imgs/fill2/2218645.jpg
- Peugeot 205 catalogue: line-up page (Response.jp, catalogue scan): https://response.jp/article/2026/06/14/412670.html | Cut-out cars, paint chips, bold model names. Each model is a small cut-out car with a bold italic name and a stack of paint-chip squares beside it, on white.
  - img: https://response.jp/imgs/fill2/2218655.jpg
- Peugeot 205 CTI / Lacoste catalogue spread (Response.jp, catalogue scan): https://response.jp/article/2020/11/01/339923.html | Collage of tilted photo panels, bold italic labels. Photos set as overlapping, slightly rotated panels, each tagged with a heavy italic model name; busy but ordered.
  - img: https://response.jp/imgs/fill2/1574819.jpg
- Renault 5 Alpine catalogue page (Response.jp, catalogue scan): https://response.jp/article/2023/05/28/371491.html | Heavy slab-serif name over a cut-in photo. A huge two-weight wordmark (RENAULT 5 / ALPINE) set tight above the photo, with an inset interior shot overlapping it.
  - img: https://response.jp/imgs/fill2/1891142.jpg
- Renault Supercinq catalogue spread (Response.jp, catalogue scan): https://response.jp/article/2023/05/28/371491.html | Car on a full-bleed colour field, cyan caption bar. Studio shot on a saturated gradient field; the only text is one italic line on a solid colour bar at the bottom corner.
  - img: https://response.jp/imgs/fill2/1891146.jpg
- Renault 5 Turbo catalogue cover (Response.jp, catalogue scan): https://response.jp/article/2023/05/28/371491.html | Car photo as a colour block, giant wordmark below. A rectangle of strong blue holding the car, a short headline above, and a heavy serif word running full width below.
  - img: https://response.jp/imgs/fill2/1891631.jpg
- Citroën brochure (1969-70) (Fonts In Use): https://fontsinuse.com/uses/4567/citroen-brochure-1969-70 | Flat pop colour shapes make the car; italic tag. The car drawn as flat overlapping colour fields that bleed off the edge, with a small italic tagline tucked in the corner.
  - img: https://assets.fontsinuse.com/use-media/13910/upto-700xauto/69b3cd29/1/jpeg/4498897964_e85242188d_o.jpeg

**Layout takeaways**

- **Colour is the layout.** Full-bleed saturated fields (gradients, solid bands) carry the page; text sits on a solid colour bar or tucked in a corner.
- **Heavy, tight names.** Model names set big in heavy slab serif or bold italic sans, often stacked in two weights, sometimes overlapping the photo.
- **Cut-out cars and tilted panels.** Cars cut out on white with paint-chip squares beside them; secondary photos as rotated, overlapping panels.
- **Open on a picture, not words.** Cover spreads are just the car, edge to edge, low three-quarter angle.

## 3. Japanese (1980s-90s spec-dense catalogues)

- Honda City Turbo II catalogue: spec spread (Response.jp, catalogue scan): https://response.jp/article/2025/11/09/403231.html | Colours, equipment, specs: three ruled columns. Body colours as small car photos down the left, then equipment and specification tables in thin-ruled columns.
  - img: https://response.jp/imgs/fill2/2157306.jpg
- Honda City catalogue: cutaway spread (Response.jp, catalogue scan): https://response.jp/article/2023/10/01/375490.html | Cutaway car with leader-line captions. A big cutaway drawing in the middle, small captions around the edge joined to parts by fine leader lines, plus graphic shapes.
  - img: https://response.jp/imgs/fill2/1937046.jpg
- Honda Ballade Sports CR-X catalogue: engine (Response.jp, catalogue scan): https://response.jp/article/2023/02/19/367781.html | Spec numbers huge, captions tiny, colour tabs. Big italic section label (ENGINE), output figures set large, dense small captions keyed with coloured tabs.
  - img: https://response.jp/imgs/fill2/1855014.jpg
- Honda Civic Type R (EK9) catalogue: power unit (Response.jp, catalogue scan): https://response.jp/article/2026/03/15/408682.html | Calm white spread: drawings, curves, tiny captions. Line drawings and a torque curve float in white space with small captions; one dark photo strip on each outer edge.
  - img: https://response.jp/imgs/fill2/2192453.jpg
- Nissan March catalogue: MA-10 engine page (Response.jp, catalogue scan): https://response.jp/article/2022/09/03/361373.html | Numbered section, mixed type scales, a wink. Numbered section badge, the engine cutaway, output figures in big type on yellow, and a playful photo beside it.
  - img: https://response.jp/imgs/fill2/1793233.jpg
- Suzuki Cultus catalogue: twin-cam engine (Response.jp, catalogue scan): https://response.jp/article/2024/02/04/379102.html | Engine cutaway, English headings, text columns. Technical spread: a big cutaway, English bold headings over Japanese body text, detail drawings in a side column.
  - img: https://response.jp/imgs/fill2/1976145.jpg
- Honda Civic (1972) catalogue: cutaway (Response.jp, catalogue scan): https://response.jp/article/2021/08/14/348581.html | Cutaway with numbered callouts, captioned strip. Cutaway with numbered callouts, then a row of small captioned feature photos under it like a footnote strip.
  - img: https://response.jp/imgs/fill2/1661226.jpg

**Layout takeaways**

- **Numbered, labelled sections.** Each spread has a section badge or big English label (ENGINE, STYLING, 1) and then dense small text.
- **Mixed scales on one page.** Output figures and model names set huge; captions tiny; tables in thin-ruled columns (colours | equipment | specifications).
- **Drawings explain.** Cutaways and line drawings sit centre stage with leader-line or numbered callouts; a strip of small captioned photos acts as footnotes.
- **A little play inside the precision:** a child lifting the engine, a yellow brush stroke, a magnet. Matches our one-Easter-egg-per-view rule.

## 4. Long copy (DDB ads and 1960s small-car brochures)

- VW "Think small." (DDB, 1959) (Fonts In Use): https://fontsinuse.com/uses/1976/volkswagen-of-america-ads-1960-68 | Tiny car in a field of white, three columns. The car is a small object high in a big white space; two-word headline, then three short columns of plain copy.
  - img: https://assets.fontsinuse.com/use-media/6475/upto-700xauto/69b3c60e/1/jpeg/thinksmall.jpeg
- VW "Lemon." (DDB, 1960) (Fonts In Use): https://fontsinuse.com/uses/1976/volkswagen-of-america-ads-1960-68 | Photo two-thirds, one-word headline, columns. The classic DDB grid: photo on top two-thirds, a one-word headline with a full stop, three justified copy columns.
  - img: https://assets.fontsinuse.com/use-media/6470/upto-700xauto/69b3c60e/1/jpeg/lemon.jpeg
- Renault "The horse is better than most 1970 cars" (Fonts In Use): https://fontsinuse.com/uses/45865/the-horse-is-better-than-most-1970-cars-renau | Headline argument, copy wraps around the image. A long condensed headline, then one narrow copy column that wraps around a cut-out photo; small car at the foot.
  - img: https://assets.fontsinuse.com/static/use-media-items/160/159135/upto-700xauto/69b5830d/51938714002_84df8aef13_4k.jpeg
- Peugeot "$365 worth of standard equipment" (Fonts In Use, Peugeot of America ads 1958-61): https://fontsinuse.com/uses/9495/peugeot-of-america-ads-1958-61 | Centred serif headline, run-in prices in copy. Centred serif headline, a single paragraph listing features with prices run in, the car below, wide serif name as a signature.
  - img: https://assets.fontsinuse.com/use-media/29567/upto-700xauto/69b3de1f/1/jpeg/9343730730_9fce9b2dd9_k.jpeg
- "How luxurious can an Austin Seven get?" (1962) (Flashbak, Mini adverts 1959-1989): https://flashbak.com/?p=29121 | Question headline in serif, copy in two columns. A serif question as the headline, one centred photo, then two columns of conversational copy and a small sign-off.
  - img: https://flashbak.com/wp-content/uploads/2015/01/1962-Austin-Super-Seven-ad.jpg
- Mini "A little goes a long way." (1973) (Flashbak, Mini adverts 1959-1989): https://flashbak.com/?p=29121 | Small car far down a road, three copy columns. Photo with the car small in the frame, headline set into the photo, three columns of copy underneath.
  - img: https://flashbak.com/wp-content/uploads/2015/01/1973-BL-Mini-advert.jpg
- Early Morris Mini-Minor brochure (The Autopian, Cold Start): https://theautopian.com/this-old-mini-brochure-is-great-at-focusing-on-what-matters-sorta-cold-start | Launch brochure: copy column beside a bold idea. A column of copy on the left page, a single diagram-like illustration and a few big words on the right.
  - img: https://images-stag.jazelc.com/uploads/theautopian-m2en/cs_mini_1.jpg

**Layout takeaways**

- **White space is the hero.** One modest photo (sometimes a tiny car) and lots of white; the reader is pulled in by the headline, then the copy.
- **The DDB stack:** photo on top (about two-thirds), a short headline with a full stop, then two or three narrow justified or ragged columns. Signature/logo small at the foot.
- **Serif voice.** Centred or flush serif headlines (often a question or a plain claim), serif body; prices and specs run into the sentences instead of tables.
- **Copy can wrap the picture** (Renault horse ad): one narrow column flowing around a cut-out image. Good model for blog posts.

## Dropped

- **Citroënët Delpire pages** (citroenet.org.uk): the site refuses automated requests (HTTP 406), so it could not be verified. It is the best source on Robert Delpire's Citroën brochures; worth a look by hand.
- **Caradisiac "Citroën et la photographie… Delpire"**: page OK, but its og:image is a portrait of Delpire, not a brochure.
- **Fonts In Use Peugeot 205 Turbo 16, Citroën BX 4TC, Triumph TR7 "We beat the stripes", Toyota Supra pace car, VW GTI catalogue F3 page**: rally/race cars, race numbers or checker flags.
- **Response.jp "Type R origins" og:image** (NSX, not a hatch) and **Peugeot 205 "Mechanism" page** (shows the T16 rally car). Other pages from the same catalogues were used instead.
- **Response.jp classic Mini catalogue article** (2024/03/10/380363): now returns 404.
- **Flashbak 1973 Mini "Of all the motoring events"**: car wears an event number. **Mini Cooper S 1967 Australia** ad: race-flavoured.
- **Braun on Fonts In Use** (RT 20, TS 45, Studio 1000): product photos, not catalogue pages. No verifiable Braun/Otl Aicher catalogue spread found; the Golf Mk1 catalogue grid covers that idea.
- **Old Car Manual Project** (oldcarbrochures.org): reachable, but its Japanese/European holdings are mostly US-market saloons (Accord, Cressida); nothing better than the above.
- **Tunnel Ram Mini ads**: og:image is the site logo. **AUSmotive 1980 Golf brochure**: small images over plain http (as in c-hot-hatch.md).
- **Not searched to the end**: Fiat 500 (1957) ads and Peugeot 104/106, Citroën AX, Toyota Starlet catalogue pages. Response.jp has Starlet, Mira Turbo and Super Civic articles (gallery images verified to download) if more Japanese refs are wanted.
