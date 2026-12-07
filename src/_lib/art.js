// Post art, generated at build time and inlined as SVG (no client JS).
// Deterministic: the same slug always gives the same picture.
// Ported from docs/mockups/shared/art.js.
//
// In templates or Markdown, write an empty figure and the build fills it in:
//   <figure class="art" data-art="post-slug" data-style="chips|stripes|grille" aria-hidden="true"></figure>
// An empty data-art="" gives the fixed placeholder. Art is decorative: always aria-hidden.

const C = { paper: "#F5EEE1", card: "#FBFAF5", ink: "#1C1B20", red: "#C42821", blue: "#0A3AA6", yellow: "#E2C21A", green: "#22A866", line: "#D9CFBD" };
const ACC = [C.red, C.blue, C.yellow, C.green];
export const STYLES = ["chips", "stripes", "grille"];

// FNV-1a hash of the slug seeds a small PRNG (mulberry32).
const seed = (s) => { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = (s) => { let a = seed(s); return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
const n = (v) => Math.round(v * 100) / 100;
const svg = (w, h, body, bg = C.card) =>
  `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" focusable="false"><rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;

// Paint chips: a loose grid of rounded swatches, a few in accent colours.
const chips = (r) => {
  const cols = 6, rows = 4, g = 10, w = 600, h = 400, cw = (w - g * (cols + 1)) / cols, ch = (h - g * (rows + 1)) / rows;
  let out = "";
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const v = r();
    const fill = v < 0.18 ? pick(r, ACC) : v < 0.3 ? C.ink : v < 0.55 ? C.line : C.paper;
    const span = r() < 0.12 && x < cols - 1 ? 2 : 1;
    out += `<rect x="${n(g + x * (cw + g))}" y="${n(g + y * (ch + g))}" width="${n(cw * span + g * (span - 1))}" height="${n(ch)}" rx="8" fill="${fill}"/>`;
    if (span === 2) x++;
  }
  return svg(w, h, out);
};

// Stripes: a band of parallel colour stripes, angled, like a brochure graphic.
const stripes = (r) => {
  const w = 600, h = 400, count = 3 + Math.floor(r() * 3), angle = pick(r, [-12, -6, 0, 8]), y0 = 120 + r() * 120;
  const cols = [...ACC].sort(() => r() - 0.5).slice(0, count);
  let out = `<g transform="rotate(${angle} 300 200)">`;
  let y = y0;
  cols.forEach((c, i) => { const t = 18 + Math.floor(r() * 26); out += `<rect x="-100" y="${n(y)}" width="800" height="${t}" fill="${c}"/>`; y += t + (i % 2 ? 6 : 0); });
  out += `</g><circle cx="${n(80 + r() * 440)}" cy="${n(60 + r() * 60)}" r="${n(16 + r() * 20)}" fill="${C.ink}"/>`;
  return svg(w, h, out, C.paper);
};

// Grille: black slats with one coloured line (the GTI stripe idea, our own drawing).
const grille = (r) => {
  const w = 600, h = 400, slats = 7 + Math.floor(r() * 5), top = 90, bottom = 310, step = (bottom - top) / slats;
  let out = `<rect x="40" y="${top - 14}" width="520" height="${bottom - top + 28}" rx="18" fill="${C.ink}"/>`;
  for (let i = 0; i < slats; i++) out += `<rect x="58" y="${n(top + i * step + step * 0.3)}" width="484" height="${n(step * 0.45)}" rx="3" fill="#34333A"/>`;
  const k = Math.floor(r() * slats);
  out += `<rect x="40" y="${n(top + k * step + step * 0.38)}" width="520" height="${n(Math.max(5, step * 0.22))}" fill="${pick(r, [C.red, C.red, C.yellow, C.green])}"/>`;
  return svg(w, h, out, C.paper);
};

// Placeholder: used when a post has no art of its own. Fixed design, never random.
const placeholder = () => {
  let dots = "";
  for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) dots += `<circle cx="${452 + x * 14 + (y % 2) * 7}" cy="${142 + y * 13}" r="3.2" fill="${C.ink}" fill-opacity=".18"/>`;
  return svg(600, 400,
    `<rect x="0" y="150" width="600" height="100" fill="${C.ink}"/>` +
    [0, 1, 2, 3, 4].map((i) => `<rect x="0" y="${158 + i * 18}" width="600" height="8" fill="#34333A"/>`).join("") +
    `<rect x="0" y="196" width="600" height="8" fill="${C.red}"/>` +
    `<circle cx="488" cy="170" r="52" fill="${C.card}" stroke="${C.ink}" stroke-width="3"/>` + dots, C.paper);
};

const DRAW = { chips, stripes, grille };

// A post that doesn't name a style gets one picked from its slug, so it never changes.
export const styleFor = (slug, style) => (DRAW[style] ? style : STYLES[seed(slug || "") % STYLES.length]);

export function artSvg(slug, style) {
  if (!slug) return placeholder();
  return DRAW[styleFor(slug, style)](rng(slug));
}

// Build-time transform: fill every empty art figure in a page with its SVG.
const EMPTY_ART = /<(figure|div)((?:\s[^>]*?)?)\sdata-art="([^"]*)"([^>]*)><\/\1>/g;
export function fillArt(html) {
  return html.replace(EMPTY_ART, (_, tag, before, slug, after) => {
    const style = (/\sdata-style="([^"]*)"/.exec(before + after) || [])[1];
    return `<${tag}${before} data-art="${slug}"${after}>${artSvg(slug, style)}</${tag}>`;
  });
}
