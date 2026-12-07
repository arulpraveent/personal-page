// Mood board data (v2, 2026-12-03). The board page (index.html) is rendered from this file.
// Sources and notes for every entry: ../research/*.md (a-imaginary-city, b-exocortex, c-hot-hatch)
// Images are hotlinked for private reference only; never ship them with the site.
window.BOARD = {
  "options": [
    {
      "id": "a",
      "letter": "A",
      "name": "Tinkerhold",
      "pitch": "Your life as an invented city on a parchment map. The home page is the overview of Tinkerhold: each part of you is a district (the workshop, the library, the river gate, the bike road), coloured like a hold map, and the one you look at rises into focus while the rest fades back to ink.",
      "why": "Skyrim's paper map and coloured holds, Tolkien's ink-and-red maps (LOTR), and the builder games you love (Cities: Skylines, Planet Zoo, \"anything that helps me build\"). An imaginary city means no copying Bangalore or any real place. Skyrim is the flavour, not the source: the map, names, lettering and art are all our own, never Skyrim's assets, map or dragon script.",
      "keywords": [
        "imaginary city",
        "parchment and ink",
        "districts as holds",
        "builder clarity",
        "tracked small caps",
        "contour lines",
        "you are here",
        "here be drafts"
      ],
      "ground": {
        "bg": "#F2E9D4",
        "fg": "#2B2420",
        "muted": "#6A5D4C",
        "line": "#DCCDAE",
        "card": "#FAF5E8"
      },
      "palette": [
        {
          "hex": "#F2E9D4",
          "name": "Vellum",
          "role": "Background (map parchment)"
        },
        {
          "hex": "#2B2420",
          "name": "Lampblack",
          "role": "Text, roads, linework"
        },
        {
          "hex": "#A8432F",
          "name": "Kiln Red",
          "role": "Accent and links; the Workshop Quarter (career)"
        },
        {
          "hex": "#386685",
          "name": "Riverway Blue",
          "role": "Rivers and routes; the River Gate (social links)"
        },
        {
          "hex": "#5E7F45",
          "name": "Moss Ward",
          "role": "District fills: Sundays, books, Now reading"
        },
        {
          "hex": "#C99A2E",
          "name": "Lantern Ochre",
          "role": "Markers, 'you are here', toast highlight (fills only)"
        }
      ],
      "type": [
        {
          "role": "Display (a few words only)",
          "family": "IM Fell English SC",
          "css": "'IM Fell English SC', serif",
          "weight": 400,
          "sample": "Tinkerhold",
          "note": "Old printed-map lettering; for the city name and titles"
        },
        {
          "role": "Map labels and UI",
          "family": "Jost",
          "css": "'Jost', sans-serif",
          "weight": 500,
          "sample": "WORKSHOP QUARTER · LANTERN LIBRARY · RIVER GATE",
          "note": "Futura-like, close to Skyrim's quiet UI; set in tracked caps"
        },
        {
          "role": "Stats and readouts",
          "family": "Courier Prime",
          "css": "'Courier Prime', monospace",
          "weight": 400,
          "sample": "COFFEE STORES ▮▮▮▯▯ · BOOKS IN PROGRESS 3",
          "note": "A quartermaster's ledger for district stat cards"
        },
        {
          "role": "Blog reading",
          "family": "Alegreya",
          "css": "'Alegreya', serif",
          "weight": 400,
          "sample": "Sunday: the city sleeps in, and so does its only citizen.",
          "note": "Made for literature: bookish, calm, not costume"
        }
      ],
      "textures": [
        {
          "name": "Parchment",
          "css": "background-color:#F2E9D4;background-image:radial-gradient(ellipse at 18% 22%,rgba(168,120,60,.20),transparent 45%),radial-gradient(ellipse at 82% 78%,rgba(140,95,45,.18),transparent 50%),radial-gradient(ellipse at 50% 50%,transparent 55%,rgba(110,75,35,.30) 100%)"
        },
        {
          "name": "Contour lines",
          "css": "background-color:#F2E9D4;background-image:repeating-radial-gradient(ellipse 70% 55% at 35% 60%,transparent 0 9px,rgba(120,90,50,.45) 9px 10px)"
        },
        {
          "name": "Map grid",
          "css": "background-color:#F2E9D4;background-image:linear-gradient(rgba(56,102,133,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(56,102,133,.35) 1px,transparent 1px),linear-gradient(rgba(56,102,133,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(56,102,133,.12) 1px,transparent 1px);background-size:60px 60px,60px 60px,12px 12px,12px 12px"
        },
        {
          "name": "District hatching",
          "css": "background:linear-gradient(90deg,transparent 0 48%,#2B2420 48% 52%,transparent 52%),repeating-linear-gradient(45deg,rgba(168,67,47,.5) 0 1.5px,transparent 1.5px 8px) left/50% 100% no-repeat,repeating-linear-gradient(-45deg,rgba(94,127,69,.55) 0 1.5px,transparent 1.5px 8px) right/50% 100% no-repeat,#F2E9D4"
        }
      ],
      "microcopy": [
        "Granary report: coffee reserves low. Morning productivity at risk.",
        "New road opened to the Bike Quarter. Traffic: one rider, happily lost.",
        "Beyond this point: unfinished drafts, and possibly dragons."
      ],
      "ui": [
        "An invented city map (inline SVG with real text labels) as the home navigation; with JS off it is a plain list of districts",
        "Hover or focus a district: it lifts into colour, the rest fades to ink (C:S II info-view logic)",
        "Skyrim-style restraint: thin rules, tracked caps, a compass rose, no heavy panels",
        "District ledger cards with quiet stat lines, like Skyrim's stats menu",
        "A 'you are here' pin and rare, dismissible town-crier toasts"
      ],
      "sound": "A soft page turn on navigation, a faint quill scratch on hover, a distant bell for the rare toast. Off by default.",
      "blog": "The blog is the Scriptorium: plain vellum, Alegreya at a calm measure, no map. One district colour and a tiny map pin show which quarter a post belongs to.",
      "refs": [
        {
          "t": "Skyrim paper map (UESP)",
          "u": "https://en.uesp.net/wiki/Skyrim:Maps",
          "i": "https://images.uesp.net/thumb/f/fe/MER-art-Skyrim_Anthology_Map.jpg/1200px-MER-art-Skyrim_Anthology_Map.jpg",
          "w": "Parchment, ink, a compass rose: the base map mood"
        },
        {
          "t": "Skyrim's holds (UESP)",
          "u": "https://en.uesp.net/wiki/Skyrim:Holds",
          "i": "https://images.uesp.net/thumb/2/28/SR-map-All_Holds.jpg/1200px-SR-map-All_Holds.jpg",
          "w": "Muted colour washes on parchment = districts"
        },
        {
          "t": "Whiterun (UESP)",
          "u": "https://en.uesp.net/wiki/Skyrim:Whiterun",
          "i": "https://images.uesp.net/thumb/0/01/SR-place-Whiterun_02.jpg/1200px-SR-place-Whiterun_02.jpg",
          "w": "A walled city on a hill, one landmark on top"
        },
        {
          "t": "Markarth (UESP)",
          "u": "https://en.uesp.net/wiki/Skyrim:Markarth",
          "i": "https://images.uesp.net/thumb/2/28/SR-place-Markarth.jpg/1200px-SR-place-Markarth.jpg",
          "w": "A city carved in stone: warm, crafted texture"
        },
        {
          "t": "Skyrim skills menu (UESP)",
          "u": "https://en.uesp.net/wiki/Skyrim:Skills",
          "i": "https://images.uesp.net/thumb/d/d8/SR-menu-Skills_Menu.jpg/1200px-SR-menu-Skills_Menu.jpg",
          "w": "One thing in focus, the rest recedes"
        },
        {
          "t": "Skyrim stats menu (UESP)",
          "u": "https://en.uesp.net/wiki/Skyrim:Statistics",
          "i": "https://images.uesp.net/thumb/5/51/SR-menu-Statistics.jpg/1200px-SR-menu-Statistics.jpg",
          "w": "Thin rules, tracked caps, quiet numbers"
        },
        {
          "t": "Medieval Fantasy City Generator (Watabou)",
          "u": "https://watabou.itch.io/medieval-fantasy-city-generator",
          "i": "https://img.itch.zone/aW1nLzE1MzkzNzExLnBuZw==/original/W3JY59.png",
          "w": "An invented city, flat and tidy: the map style"
        },
        {
          "t": "Tolkien's Wilderland map",
          "u": "https://en.wikipedia.org/wiki/Tolkien%27s_maps",
          "i": "https://upload.wikimedia.org/wikipedia/en/f/f4/Wilderland_red-black_map_%28detail%29.jpg",
          "w": "Two inks, hand labels: black plus one red"
        },
        {
          "t": "Tolkien's contour map on graph paper",
          "u": "https://en.wikipedia.org/wiki/Tolkien%27s_maps",
          "i": "https://upload.wikimedia.org/wikipedia/en/a/a3/Gondor_Mordor_Contour_Map_Detail_Graphpaper.jpg",
          "w": "Contours and grid: a worldbuilder's working map"
        },
        {
          "t": "Manor Lords",
          "u": "https://store.steampowered.com/app/1363080/Manor_Lords/",
          "i": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1363080/bffe9f34abaae09855becd6e8ca2ddb9065b2ebb/ss_bffe9f34abaae09855becd6e8ca2ddb9065b2ebb.1920x1080.jpg",
          "w": "Organic roads and plots grown from one path"
        },
        {
          "t": "Tiny Glade",
          "u": "https://store.steampowered.com/app/2198150/Tiny_Glade/",
          "i": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2198150/ss_6a8c7a510715796a659bd9fd828cc02cf73e11de.1920x1080.jpg",
          "w": "Cosy building, almost no UI"
        },
        {
          "t": "Dorfromantik",
          "u": "https://store.steampowered.com/app/1455840/Dorfromantik/",
          "i": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1455840/ss_5388583373f0895184a83c4db492e6f6dff5af2d.1920x1080.jpg",
          "w": "Colourful but tidy patches, rivers as links"
        },
        {
          "t": "Mini Metro",
          "u": "https://dinopoloclub.com/games/mini-metro/",
          "i": "https://dinopoloclub.com/wp-content/uploads/2019/09/ss_a4dd86e1cc077d2a4c1e246fb051c72a73d5b4a0.1920x1080.jpg",
          "w": "Colour on paper, one focus at a time"
        },
        {
          "t": "Cities: Skylines II info view",
          "u": "https://store.steampowered.com/app/949230/Cities_Skylines_II/",
          "i": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/949230/d4d026f575a122df399763c566cecaa625cc41be/ss_d4d026f575a122df399763c566cecaa625cc41be.1920x1080.jpg",
          "w": "One data layer lit, the city greyed out"
        }
      ]
    },
    {
      "id": "b",
      "letter": "B",
      "name": "Exocortex",
      "pitch": "You're in the cockpit, looking out. Rain runs down the canopy, an invented neon city blurs beyond it, and the HUD on the glass is your exocortex: work, reading, the bike, each one a running fork of you. Look at a panel and it locks into focus while everything else recedes into the rain.",
      "why": "Accelerando gives the exocortex, the forks and the uploading; Pacific Rim gives the cockpit and the 'cancel the apocalypse' drive. Neither is copied: no machine in view and no film skyline, only an original city through wet glass. Forward-looking sci-fi that stays calm because only one thing is ever in focus.",
      "keywords": [
        "cockpit canopy",
        "rain on glass",
        "neon city",
        "exocortex",
        "forks of me",
        "focus lock",
        "thin-line HUD",
        "cancel the apocalypse"
      ],
      "ground": {
        "bg": "#0B0D12",
        "fg": "#E4EAF0",
        "muted": "#8A96A3",
        "line": "#243040",
        "card": "#121821"
      },
      "palette": [
        {
          "hex": "#0B0D12",
          "name": "Canopy Black",
          "role": "Background (the dark cockpit)"
        },
        {
          "hex": "#1A212B",
          "name": "Wet Asphalt",
          "role": "Panels, surfaces"
        },
        {
          "hex": "#3FB4F0",
          "name": "HUD Cyan",
          "role": "HUD lines, links, focus ring"
        },
        {
          "hex": "#FF4F8B",
          "name": "Signage Pink",
          "role": "The one thing in focus (target lock)"
        },
        {
          "hex": "#F2A03D",
          "name": "Sodium Amber",
          "role": "Warm readouts: now reading, coffee"
        },
        {
          "hex": "#D8392B",
          "name": "Accelerando Red",
          "role": "Alerts only"
        }
      ],
      "type": [
        {
          "role": "HUD labels and headings",
          "family": "Tomorrow",
          "css": "'Tomorrow', sans-serif",
          "weight": 500,
          "sample": "FORK 02 · NOW READING",
          "note": "Square-shouldered techno sans that stays readable at a glance"
        },
        {
          "role": "Exocortex log",
          "family": "JetBrains Mono",
          "css": "'JetBrains Mono', monospace",
          "weight": 400,
          "sample": "[06:42] fork/coffee merged into main",
          "note": "Also good for real code in posts"
        },
        {
          "role": "Display accent (a few words only)",
          "family": "Michroma",
          "css": "'Michroma', sans-serif",
          "weight": 400,
          "sample": "exocortex online",
          "note": "Wide cockpit lettering, a nod to the Accelerando cover"
        },
        {
          "role": "Blog reading",
          "family": "Newsreader",
          "css": "'Newsreader', serif",
          "weight": 400,
          "sample": "The rain's steady tonight. Good. Let's write.",
          "note": "Calm serif for when you step out of the cockpit"
        }
      ],
      "textures": [
        {
          "name": "Rain on the canopy",
          "css": "background:radial-gradient(circle at 20% 30%,rgba(200,230,255,.35) 0 2px,transparent 3px),radial-gradient(circle at 70% 60%,rgba(200,230,255,.3) 0 3px,transparent 4px),radial-gradient(circle at 45% 80%,rgba(200,230,255,.25) 0 2px,transparent 3px),radial-gradient(ellipse at 25% 100%,rgba(255,79,139,.45),transparent 55%),radial-gradient(ellipse at 80% 95%,rgba(242,160,61,.4),transparent 50%),linear-gradient(180deg,#0B0D12,#121a26);background-size:60px 60px,90px 90px,70px 70px,100% 100%,100% 100%,100% 100%"
        },
        {
          "name": "Scanlines",
          "css": "background-color:#0B0D12;background-image:repeating-linear-gradient(0deg,rgba(63,180,240,.09) 0 1px,transparent 1px 4px)"
        },
        {
          "name": "HUD grid and reticle",
          "css": "background-color:#0B0D12;background-image:radial-gradient(circle at 50% 50%,transparent 0 18px,rgba(63,180,240,.7) 18px 19px,transparent 19px),linear-gradient(rgba(63,180,240,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(63,180,240,.12) 1px,transparent 1px);background-size:100% 100%,24px 24px,24px 24px;background-position:center,center,center"
        },
        {
          "name": "Data rain",
          "css": "background:repeating-linear-gradient(90deg,transparent 0 7px,rgba(242,160,61,.35) 7px 8px,transparent 8px 19px,rgba(63,180,240,.25) 19px 20px,transparent 20px 31px,rgba(255,79,139,.2) 31px 32px,transparent 32px 41px),linear-gradient(180deg,#0B0D12,#1a120c)"
        }
      ],
      "microcopy": [
        "Exocortex online. Forks running: 3. One's at work, one's reading, one's still looking for the coffee.",
        "Upload paused at 40%. Most of this mind turned out to be unfinished books.",
        "Pilot: caffeinated. Bike: muddier than the pilot. Apocalypse: rescheduled."
      ],
      "ui": [
        "The home page is the view from a cockpit canopy: rain on the glass, a blurred neon city beyond, no machine in view",
        "Focus lock: the panel you look at sharpens and brightens; the rest dims and blurs into the rain",
        "Sections as 'forks' of you (work, reading, bike), each with a one-line status",
        "Thin-line HUD (Oblivion, The Expanse): lots of black, one accent per panel",
        "A boot sequence (Avinyr) as a skippable visual layer; the content is already in the HTML underneath",
        "Now reading as a slow 'memory upload' progress bar"
      ],
      "sound": "Opt-in: rain on the canopy, a low cabin hum, soft HUD ticks on focus. A big driving score is the vibe, not shipped audio.",
      "blog": "Stepping out of the cockpit: no HUD chrome, Newsreader on Canopy Black (or light mode), one cyan hairline and a small fork tag per post.",
      "refs": [
        {
          "t": "Neon street in a rain puddle",
          "u": "https://commons.wikimedia.org/wiki/File:DFC_0505_Neon-lit_city_street_at_night_reflected_in_a_rain_puddle_colorful_signs_and_lights_mirrored_on_the_wet_pavement.jpg",
          "i": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/DFC_0505_Neon-lit_city_street_at_night_reflected_in_a_rain_puddle_colorful_signs_and_lights_mirrored_on_the_wet_pavement.jpg/1280px-DFC_0505_Neon-lit_city_street_at_night_reflected_in_a_rain_puddle_colorful_signs_and_lights_mirrored_on_the_wet_pavement.jpg",
          "w": "The city outside the canopy"
        },
        {
          "t": "Streets of Seoul",
          "u": "https://commons.wikimedia.org/wiki/File:Streets_of_Seoul_-_Flickr_-_Sergiy_Galyonkin.jpg",
          "i": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Streets_of_Seoul_-_Flickr_-_Sergiy_Galyonkin.jpg/1280px-Streets_of_Seoul_-_Flickr_-_Sergiy_Galyonkin.jpg",
          "w": "Sodium amber vs signage blue"
        },
        {
          "t": "Raindrops on a window (CC0)",
          "u": "https://commons.wikimedia.org/wiki/File:Bokeh_raindrops_on_a_window_1.jpg",
          "i": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Bokeh_raindrops_on_a_window_1.jpg/1280px-Bokeh_raindrops_on_a_window_1.jpg",
          "w": "Rain on the glass, soft focus"
        },
        {
          "t": "Accelerando (Charles Stross)",
          "u": "https://en.wikipedia.org/wiki/Accelerando_(novel)",
          "i": "https://upload.wikimedia.org/wikipedia/en/0/0b/Accelerando_%28book_cover%29.jpg",
          "w": "The source: exocortex, forks, uploading"
        },
        {
          "t": "Pacific Rim Uprising connpod (Territory)",
          "u": "https://territorystudio.com/project/pacific-rim-uprising/",
          "i": "https://territorystudio.com/wp-content/uploads/2018/08/Pacific-Rim-14-e1588605023119.png",
          "w": "Inside the cockpit, HUD wrapped around you"
        },
        {
          "t": "Oblivion GFX (GMUNK)",
          "u": "https://gmunk.com/OBLIVION-GFX",
          "i": "https://freight.cargo.site/w/800/i/7d68f2a85287fd530087bc2e056d00153ea27bf82a06c90a70d0df3e60ea0ee8/OBLVN_GFX_CHAN_01.gif",
          "w": "Calm console, one task per screen"
        },
        {
          "t": "Ghost in the Shell UI (Territory)",
          "u": "https://territorystudio.com/project/ghost-in-the-shell/",
          "i": "https://territorystudio.com/wp-content/uploads/2018/08/Film_GITS_L_HU_001.jpg",
          "w": "Cyberbrain data over a neon street"
        },
        {
          "t": "Blade Runner 2049 UI (Territory)",
          "u": "https://territorystudio.com/project/blade-runner-2049/",
          "i": "https://territorystudio.com/wp-content/uploads/2018/08/Films_BR2049_Th_002.jpg",
          "w": "Restrained UI in rain and neon"
        },
        {
          "t": "The Expanse UI (HUDS+GUIS)",
          "u": "https://www.hudsandguis.com/home/2021/theexpanse",
          "i": "https://media.hudsandguis.com/1619003794743-SNBP7KD6I66RHSHYCA3X/img-expanse.png",
          "w": "Cockpit screens from the inside"
        },
        {
          "t": "Strike Suit Zero (Territory)",
          "u": "https://territorystudio.com/project/strike-suit-zero/",
          "i": "https://new.territorystudio.com/wp-content/uploads/2018/09/Games_SSZ_Th_001.jpg",
          "w": "Dense, but readable"
        },
        {
          "t": "Nightflyers (Territory)",
          "u": "https://territorystudio.com/project/nightflyers/",
          "i": "https://new.territorystudio.com/wp-content/uploads/2019/03/Nightflyers_Th_TerritoryStudio_004.jpg",
          "w": "Ship UI, calm and dark"
        },
        {
          "t": "2Advanced Field Station 02",
          "u": "https://www.awwwards.com/sites/2advanced-field-station-02",
          "i": "https://assets.awwwards.com/awards/submissions/2026/05/6a00523a63936064739236.png",
          "w": "A terminal mixed with prose"
        },
        {
          "t": "Avinyr",
          "u": "https://www.awwwards.com/sites/avinyr",
          "i": "https://assets.awwwards.com/awards/submissions/2026/04/69e40a3c31c40313720300.jpeg",
          "w": "A polished boot sequence"
        },
        {
          "t": "Studio Nyx (template gallery)",
          "u": "https://kombai.com/gallery/inspirations/nyx/",
          "i": "https://kombai-assets.b-cdn.net/examples/thumbnails/posters2/nyx/thumbnail.webp",
          "w": "Dark HUD home page, no clutter"
        }
      ]
    },
    {
      "id": "c",
      "letter": "C",
      "name": "Hot Hatch",
      "pitch": "Small, cute, and punchier than it looks. The home page reads like a hot hatch sales brochure: warm paper, factory paint colours, a spec sheet about you, and badge-like section markers. Seriously engineered, with one goofy Easter egg per view, the way the Golf GTI hid tartan seats and a golf-ball gear knob in a properly quick car.",
      "why": "Hot hatches are literally your brief: small cute ones that can also be punchy. They're engineered and a bit handmade, casual and unfussy, and never take themselves too seriously. Factory paint gives 'I like colours' some taste.",
      "keywords": [
        "small but punchy",
        "engineered with a wink",
        "tartan seats",
        "golf-ball gear knob",
        "grille stripe",
        "spec sheet",
        "paint chips",
        "Sunday coffee"
      ],
      "ground": {
        "bg": "#F5EEE1",
        "fg": "#1C1B20",
        "muted": "#5E5850",
        "line": "#D9CFBD",
        "card": "#FBFAF5"
      },
      "palette": [
        {
          "hex": "#F5EEE1",
          "name": "Brochure Paper",
          "role": "Background (warm sales-brochure stock)"
        },
        {
          "hex": "#1C1B20",
          "name": "Dashboard Black",
          "role": "Text, rules (Mk1 GTI / 205 dashboards)"
        },
        {
          "hex": "#C42821",
          "name": "Mars Red",
          "role": "Primary accent, links (Golf GTI Mk1 paint; 5:1)"
        },
        {
          "hex": "#0A3AA6",
          "name": "Tomica Blue",
          "role": "Second accent, headings (Type R Tomica chips; 8.4:1)"
        },
        {
          "hex": "#E2C21A",
          "name": "Pop Yellow",
          "role": "Fills only, ink on top (Renault 5 E-Tech)"
        },
        {
          "hex": "#22A866",
          "name": "Pop Green",
          "role": "Fills only, ink on top (Renault 5 E-Tech)"
        }
      ],
      "type": [
        {
          "role": "Display",
          "family": "Unbounded",
          "css": "'Unbounded', sans-serif",
          "weight": 800,
          "sample": "SMALL. PUNCHY.",
          "note": "Wide and round like the badge on a small car: friendly, not aggressive"
        },
        {
          "role": "Spec sheet and numbers",
          "family": "Archivo Condensed",
          "css": "'Archivo', sans-serif",
          "weight": 600,
          "stretch": "75%",
          "sample": "0–useful: 1 cup · Boot: 2 books · Kerb weight: optimistic",
          "note": "Brochure spec tables; condensed cut of one variable family"
        },
        {
          "role": "UI",
          "family": "Bricolage Grotesque",
          "css": "'Bricolage Grotesque', sans-serif",
          "weight": 600,
          "sample": "Latest posts · Now reading · Say hi",
          "note": "Friendly, slightly quirky, easy to scan"
        },
        {
          "role": "Blog reading",
          "family": "Fraunces (soft)",
          "css": "'Fraunces', serif",
          "weight": 400,
          "sample": "Sunday: one coffee, one book, zero plans.",
          "note": "Warm, soft serif for the calm register"
        }
      ],
      "textures": [
        {
          "name": "GTI tartan (Clark plaid)",
          "css": "background-color:#3A3A40;background-image:repeating-linear-gradient(0deg,transparent 0 10px,rgba(196,40,33,.8) 10px 12px,transparent 12px 22px,rgba(245,238,225,.45) 22px 23px,transparent 23px 32px),repeating-linear-gradient(90deg,transparent 0 10px,rgba(196,40,33,.8) 10px 12px,transparent 12px 22px,rgba(245,238,225,.45) 22px 23px,transparent 23px 32px),repeating-linear-gradient(0deg,rgba(0,0,0,.28) 0 16px,transparent 16px 32px),repeating-linear-gradient(90deg,rgba(0,0,0,.28) 0 16px,transparent 16px 32px)"
        },
        {
          "name": "Golf-ball dimples",
          "css": "background-color:#FBFAF5;background-image:radial-gradient(circle at 45% 40%,rgba(28,27,32,.17) 0 2.6px,transparent 3.4px),radial-gradient(circle at 45% 40%,rgba(28,27,32,.17) 0 2.6px,transparent 3.4px);background-size:12px 12px;background-position:0 0,6px 6px"
        },
        {
          "name": "Grille stripe",
          "css": "background:linear-gradient(180deg,transparent 0 47%,#C42821 47% 53%,transparent 53%),repeating-linear-gradient(180deg,#1C1B20 0 6px,#34333A 6px 8px)"
        },
        {
          "name": "Brochure halftone",
          "css": "background:linear-gradient(90deg,#F5EEE1 5%,rgba(245,238,225,0) 85%),radial-gradient(circle,#0A3AA6 2px,transparent 2.5px) 0 0/8px 8px,#F5EEE1"
        }
      ],
      "microcopy": [
        "Engine: one human, coffee-injected. 0 to useful in one cup. Sunday tune: two cups and a book.",
        "Standard equipment: this page. Optional extras: tartan seats, sarcasm, a golf ball where the gear knob should be.",
        "New in the garage: a bike. Fewer doors, more friends. Still not over it."
      ],
      "ui": [
        "A spec-sheet 'About me' set like an 80s brochure table (engine: coffee, boot: books)",
        "Badge-style section markers: small, one colour, like a GTI or Type R badge",
        "Panel grid home page (Order and Chaos), one panel in focus, the rest recedes",
        "A paint-chip row for 'Now reading' or the social links",
        "Print-ad hero (1982 GTI ad): one image, one short headline, small body columns",
        "One Easter egg per view (a plaid lining, a dimpled button), never a sticker storm"
      ],
      "sound": "None by default. Maybe an opt-in soft door 'thunk' or indicator tick on toggles.",
      "blog": "The blog leaves the showroom: warm paper, Fraunces body, and one thin Mars Red line under the title like the GTI grille. Badges, plaid and paint chips stay on the home page.",
      "refs": [
        {
          "t": "Peugeot 205 GTI",
          "u": "https://commons.wikimedia.org/wiki/File:1990_Peugeot_205_GTi_1.6_Front.jpg",
          "i": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/1990_Peugeot_205_GTi_1.6_Front.jpg/1280px-1990_Peugeot_205_GTi_1.6_Front.jpg",
          "w": "The small, punchy car: white body, one red line"
        },
        {
          "t": "Peugeot 205 GTI interior",
          "u": "https://commons.wikimedia.org/wiki/File:Peugeot_205_GTI_interior.jpg",
          "i": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Peugeot_205_GTI_interior.jpg/1280px-Peugeot_205_GTI_interior.jpg",
          "w": "Red carpet and red piping: colour as a detail"
        },
        {
          "t": "Golf GTI Mk1 grille stripe (evo)",
          "u": "https://www.evo.co.uk/volkswagen/golf/203134/volkswagen-golf-gti-mk1-grille-stripe-art-of-speed",
          "i": "https://images.evo.co.uk/evo/2020/09/Volkswagen%20Golf%20GTI%20Mk1%20grille%20.jpg?w=1260&h=710&fit=crop&q=75&auto=format,compress&dpr=1",
          "w": "One thin red line is the whole identity"
        },
        {
          "t": "GTI tartan seats and golf-ball knob",
          "u": "https://wjla.com/news/auto-matters/how-the-volkswagen-gti-got-those-plaid-seats-and-golf-ball-shifter",
          "i": "https://wjla.com/resources/media/e01cc201-758a-4ce7-add8-3ca01cc3cd32-jumbo16x9_How_plaid_became_part_of_Volkswagen_Golf_GTI_historyLarge10305.jpg?1571066162984",
          "w": "Serious car, goofy Easter egg: the model for C"
        },
        {
          "t": "1982 Golf GTI print ad (VW Group)",
          "u": "https://www.volkswagen-group.com/en/images/detail/chronicle-1982-golf-gti-ad-78847",
          "i": "https://uploads.vw-mms.de/system/production/images/cws/078/847/images/c75aa1a51dcb9d92c495b4e29b2fa09ddff99f0b/B2023CW02208_web_1600.jpg?1686922772",
          "w": "One photo, one headline, small body copy"
        },
        {
          "t": "Renault 5 E-Tech in Pop Yellow",
          "u": "https://commons.wikimedia.org/wiki/File:Renault_5_E-Tech_Electric_Auto_Zuerich_2024_DSC_6501.jpg",
          "i": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Renault_5_E-Tech_Electric_Auto_Zuerich_2024_DSC_6501.jpg/1280px-Renault_5_E-Tech_Electric_Auto_Zuerich_2024_DSC_6501.jpg",
          "w": "Cute, colourful, and still a proper little car"
        },
        {
          "t": "Renault 5 E-Tech bonnet badge",
          "u": "https://commons.wikimedia.org/wiki/File:Renault_5_E-Tech_GIMS_2024_1X7A2327.jpg",
          "i": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Renault_5_E-Tech_GIMS_2024_1X7A2327.jpg/1280px-Renault_5_E-Tech_GIMS_2024_1X7A2327.jpg",
          "w": "A '5' that's also a charge gauge: a working wink"
        },
        {
          "t": "1972 Renault 5",
          "u": "https://commons.wikimedia.org/wiki/File:1972_Renault_5,_GIMS_2024,_Le_Grand-Saconnex_(GIMS0064-2).jpg",
          "i": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/1972_Renault_5%2C_GIMS_2024%2C_Le_Grand-Saconnex_%28GIMS0064-2%29.jpg/1280px-1972_Renault_5%2C_GIMS_2024%2C_Le_Grand-Saconnex_%28GIMS0064-2%29.jpg",
          "w": "The original, shown like a toy in its box"
        },
        {
          "t": "Abarth scorpion badge",
          "u": "https://commons.wikimedia.org/wiki/File:Abarth_logo_on_Fiat_Abarth_595.jpg",
          "i": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Abarth_logo_on_Fiat_Abarth_595.jpg/1280px-Abarth_logo_on_Fiat_Abarth_595.jpg",
          "w": "A tiny car with a scorpion: badge-sized attitude"
        },
        {
          "t": "Suzuki Swift Sport",
          "u": "https://commons.wikimedia.org/wiki/File:Suzuki_Swift_Sport,_GIMS_2018,_Le_Grand-Saconnex(1X7A0523).jpg",
          "i": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Suzuki_Swift_Sport%2C_GIMS_2018%2C_Le_Grand-Saconnex%281X7A0523%29.jpg/1280px-Suzuki_Swift_Sport%2C_GIMS_2018%2C_Le_Grand-Saconnex%281X7A0523%29.jpg",
          "w": "Swift: huge in India. Sport: the punchy one"
        },
        {
          "t": "30 years of Type R (Honda)",
          "u": "https://global.honda/en/stories/048.html",
          "i": "https://global.honda/content/dam/site/global-en/stories/cq_img/048/07.jpg",
          "w": "Championship White + a small red badge"
        },
        {
          "t": "Civic Type R as a Tomica (Honda)",
          "u": "https://global.honda/en/design/interview/202501tomica55th/",
          "i": "https://global.honda/en/design/interview/202501tomica55th/images/07.webp",
          "w": "Small and cute: a toy car among paint chips"
        },
        {
          "t": "Order and Chaos (Awwwards)",
          "u": "https://www.awwwards.com/sites/order-and-chaos",
          "i": "https://assets.awwwards.com/awards/submissions/2025/08/68aecfa12c597569966239.jpg",
          "w": "Panel grid with one panel in focus"
        },
        {
          "t": "Josh W. Comeau",
          "u": "https://www.joshwcomeau.com/",
          "i": "https://www.joshwcomeau.com/opengraph-image.png?cac0cc658da9fd03",
          "w": "A calm blog with small whimsy"
        }
      ]
    }
  ]
};
