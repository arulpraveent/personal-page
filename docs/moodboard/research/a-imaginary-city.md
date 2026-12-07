# Direction A: Imaginary City (research, 2026-12-03)

Replaces `a-city-builder.md` after feedback on board v1: keep the city builder,
drop Bangalore and every real city, use an invented city with Skyrim as the main
flavour. Working name for the city: **Tinkerhold**.

Verified by a research agent on 2026-12-03: every page URL returned HTTP 200 and
every image URL returned HTTP 200 with an image content type
(`curl -sIL -A 'Mozilla/5.0'`). UESP images also load with a foreign referrer,
so hotlinking works. Images are game art or non-free scans: mood board use only,
never shipped. The site itself stays original: our own invented map, names,
lettering and art; no Skyrim assets, map or dragon script.

## Imagery
- Skyrim paper map (UESP): https://en.uesp.net/wiki/Skyrim:Maps | parchment, ink, compass rose, small red city marks: the base map mood
  - img: https://images.uesp.net/thumb/f/fe/MER-art-Skyrim_Anthology_Map.jpg/1200px-MER-art-Skyrim_Anthology_Map.jpg
- Skyrim's holds (UESP): https://en.uesp.net/wiki/Skyrim:Holds | muted colour washes over parchment; holds become districts
  - img: https://images.uesp.net/thumb/2/28/SR-map-All_Holds.jpg/1200px-SR-map-All_Holds.jpg
- Whiterun (UESP): https://en.uesp.net/wiki/Skyrim:Whiterun | a walled city on a hill with one landmark on top
  - img: https://images.uesp.net/thumb/0/01/SR-place-Whiterun_02.jpg/1200px-SR-place-Whiterun_02.jpg
- Markarth (UESP): https://en.uesp.net/wiki/Skyrim:Markarth | a city carved in stone: warm, crafted texture
  - img: https://images.uesp.net/thumb/2/28/SR-place-Markarth.jpg/1200px-SR-place-Markarth.jpg
- Medieval Fantasy City Generator (Watabou, itch.io): https://watabou.itch.io/medieval-fantasy-city-generator | an invented city drawn flat and tidy: closest to the map style we want
  - img: https://img.itch.zone/aW1nLzE1MzkzNzExLnBuZw==/original/W3JY59.png
- Tolkien's Wilderland map (Wikipedia, non-free): https://en.wikipedia.org/wiki/Tolkien%27s_maps | two inks, black plus one red, hand lettering
  - img: https://upload.wikimedia.org/wikipedia/en/f/f4/Wilderland_red-black_map_%28detail%29.jpg
- Tolkien's Gondor/Mordor contour map on graph paper (Wikipedia, non-free): https://en.wikipedia.org/wiki/Tolkien%27s_maps | contours and grid: a worldbuilder's working map (source for two textures)
  - img: https://upload.wikimedia.org/wikipedia/en/a/a3/Gondor_Mordor_Contour_Map_Detail_Graphpaper.jpg

## UI
- Skyrim skills menu (UESP): https://en.uesp.net/wiki/Skyrim:Skills | one thing in focus, the rest recedes
  - img: https://images.uesp.net/thumb/d/d8/SR-menu-Skills_Menu.jpg/1200px-SR-menu-Skills_Menu.jpg
- Skyrim stats menu (UESP): https://en.uesp.net/wiki/Skyrim:Statistics | thin rules, tracked caps, quiet numbers: model for district stat cards
  - img: https://images.uesp.net/thumb/5/51/SR-menu-Statistics.jpg/1200px-SR-menu-Statistics.jpg
- Manor Lords (Steam): https://store.steampowered.com/app/1363080/Manor_Lords/ | organic roads and plots that grow from one path
  - img: https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1363080/bffe9f34abaae09855becd6e8ca2ddb9065b2ebb/ss_bffe9f34abaae09855becd6e8ca2ddb9065b2ebb.1920x1080.jpg
- Tiny Glade (Steam): https://store.steampowered.com/app/2198150/Tiny_Glade/ | cosy building with almost no UI
  - img: https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2198150/ss_6a8c7a510715796a659bd9fd828cc02cf73e11de.1920x1080.jpg
- Dorfromantik (Steam): https://store.steampowered.com/app/1455840/Dorfromantik/ | colourful but tidy patches, rivers as links
  - img: https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1455840/ss_5388583373f0895184a83c4db492e6f6dff5af2d.1920x1080.jpg
- Mini Metro (kept from v1): https://dinopoloclub.com/games/mini-metro/ | colour on paper, one focus at a time
  - img: https://dinopoloclub.com/wp-content/uploads/2019/09/ss_a4dd86e1cc077d2a4c1e246fb051c72a73d5b4a0.1920x1080.jpg
- Cities: Skylines II info view (Steam): https://store.steampowered.com/app/949230/Cities_Skylines_II/ | one data layer lit, the rest greyed out: the hover/focus model
  - img: https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/949230/d4d026f575a122df399763c566cecaa625cc41be/ss_d4d026f575a122df399763c566cecaa625cc41be.1920x1080.jpg

## Considered, not on the board
- Islanders (Steam 1046030): minimal score ring and build bar; good, but sea-heavy and low-poly, off the parchment mood.
- Against the Storm (Steam 1336490): its world map is fantasy-map-like, but the in-game UI is too dense for "never chaotic".
- Planet Zoo welfare cards (v1): replaced by Skyrim's stats menu as the stat-card model.
- Dyson Logos map archive (dysonlogos.blog): fine hand-inked maps, but the og:image is a banner, and the site rate-limited us (429).
- Fantasy map (Wikipedia, Aredia): generic satellite-style, not ink-on-parchment.
- Removed from v1: Namma Metro diagram, Bombaat Bengaluru, Bengaluru skyline, Isometric NYC, tej.as, AIGA/DOT pictograms, C:S II zoning toolbar, Townscaper.

## Verification failures
- Paradox Interactive C:S II features page (used in v1): now returns HTTP 406 to curl. Replaced by the C:S II Steam page and a Steam screenshot.
- elderscrolls.fandom.com city pages: HTTP 403. Used UESP instead.
- gameuidatabase.com: HTTP 403.

## Type
All checked on fonts.google.com (specimen pages and css2 API return 200).
- IM Fell English SC: display, a few words only (city name, titles). Old printed-map lettering.
- Jost (500): map labels and UI in tracked caps. Futura-like, close to Skyrim's restrained UI face without copying it.
- Courier Prime (400): stats and readouts; a quartermaster's ledger.
- Alegreya (400): blog reading. Designed for literature; bookish but calm.
- Alternates: IM Fell DW Pica (display), Alegreya Sans SC (labels), Cinzel (display, more formal).

Google Fonts URL fragment for the board:
`family=IM+Fell+English+SC&family=Jost:wght@500&family=Courier+Prime&family=Alegreya:wght@400`

## Colour sources
- Skyrim holds map: muted washes (dusty red, olive green, ochre, slate blue, lilac grey) over tan parchment. Used as a mood only; hexes are our own.
- Tolkien's Wilderland map: black ink plus one red.
- Tolkien's working maps: blue graph-paper grid, brown contour lines.

## Palette (named for Tinkerhold)
Contrast is against Vellum #F2E9D4.
- Vellum #F2E9D4: background (map parchment)
- Lampblack #2B2420: text, roads, linework (12.6:1)
- Kiln Red #A8432F: accent and links; the Workshop Quarter (career) (4.95:1)
- Riverway Blue #386685: rivers and routes; the River Gate (social links) (5.1:1)
- Moss Ward #5E7F45: district fills for Sundays, books, Now reading (3.8:1, fills and large text only)
- Lantern Ochre #C99A2E: markers, "you are here", toast highlight (2.1:1, fills only)
- Ground: muted #6A5D4C (5.3:1), line #DCCDAE, card #FAF5E8

## Textures (pure CSS)
Parchment (radial stains plus vignette) · Contour lines (repeating radial gradient) ·
Map grid (blue major/minor graph paper) · District hatching (red and green hatch either side of an ink road).
