// Eleventy build for arulpraveent.com. See docs/decisions/0001-tech-stack.md.
// src/ is the input, dist/ the output (plain static files, any host).
// Posts and library notes are mounted in from a content folder by
// scripts/mount-content.sh (see docs/decisions/0003-content-source.md).
import fs from "node:fs";
import path from "node:path";
import { fillArt } from "./src/_lib/art.js";
import * as ld from "./src/_lib/jsonld.js";
import * as essays from "./src/_lib/posts.js";

const isBuild = () => process.env.ELEVENTY_RUN_MODE === "build";

export default function (eleventyConfig) {
  // The content links are git-ignored on purpose, so don't let .gitignore hide them from Eleventy.
  eleventyConfig.setUseGitIgnore(false);
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // Drafts (draft: true) show in the local preview, never in a real build.
  eleventyConfig.addPreprocessor("drafts", "md", (data) => {
    if (data.draft && isBuild()) return false;
  });

  // Essays arrive as written (src/_lib/posts.js): the "# Title" line becomes the title,
  // the first paragraph the summary, and a cover.* image the cover. Front matter, when
  // there is any, wins. Anything that isn't the essay itself (README.md, notes) is skipped.
  eleventyConfig.addPreprocessor("essays", "md", function (data, content) {
    if (!essays.isPost(this.inputPath)) return;
    if (!essays.isEssay(this.inputPath)) return false;
    const { title, body } = essays.splitTitle(content);
    data.title ??= title;
    data.summary ??= essays.firstParagraph(body);
    const cover = essays.coverFile(this.inputPath);
    if (cover && !data.cover) data.cover = `/blog/${data.page.fileSlug}/${cover}`;
    if (cover) data.coverCredit ??= essays.coverCredit(this.inputPath);
    if (!data.title) throw new Error(`[site] ${this.inputPath} needs a "# Title" first line (or title: in front matter)`);
    return body || " ";
  });
  // blog.11tydata.js sets date: "first commit" unless the post gives its own.
  eleventyConfig.addDateParsing(function (value) {
    if (value === "first commit") return essays.firstCommitted(this.page.inputPath);
  });

  // Newest first. "books": what's being read first, then by finish date, then by author and title.
  eleventyConfig.addCollection("postsNewest", (api) => api.getFilteredByTag("posts").sort((a, b) => b.date - a.date));
  eleventyConfig.addCollection("books", (api) =>
    api.getFilteredByTag("books").sort((a, b) => {
      const rank = (x) => (x.data.status === "reading" ? 1 : 0);
      return rank(b) - rank(a) || String(b.data.finished || "").localeCompare(String(a.data.finished || "")) || String(a.data.author).localeCompare(String(b.data.author)) || String(a.data.title).localeCompare(String(b.data.title));
    }));

  // Dates. Front matter dates are UTC midnight, so format in UTC.
  const fmt = (d, opts) => new Date(d).toLocaleDateString("en-GB", { timeZone: "UTC", ...opts });
  eleventyConfig.addFilter("dateShort", (d) => fmt(d, { day: "numeric", month: "short", year: "numeric" }));
  eleventyConfig.addFilter("dateLong", (d) => fmt(d, { day: "numeric", month: "long", year: "numeric" }));
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("isoDateTime", (d) => new Date(d).toISOString());
  eleventyConfig.addFilter("year", (d) => String(d).slice(0, 4));
  // "2026-11" → "November 2026"
  eleventyConfig.addFilter("monthYear", (ym) => (ym ? fmt(`${String(ym).slice(0, 7)}-01`, { month: "long", year: "numeric" }) : ""));

  eleventyConfig.addFilter("readingTime", (html = "") => {
    const words = ld.plain(html).split(" ").filter(Boolean).length;
    return `${Math.max(1, Math.round(words / 220))} min`;
  });
  eleventyConfig.addFilter("plain", ld.plain);
  eleventyConfig.addFilter("absUrl", (p, base) => new URL(p, base).href);

  // Book ↔ post links, declared from either side: a post's `book: <library file name>`,
  // or a library entry's `writing: [<post slug>, …]` (so a finished essay stays untouched).
  const writingOf = (b) => [].concat(b?.data?.writing || []);
  const postsFor = (posts, b) => (posts || []).filter((p) => p.data.book === b.page.fileSlug || writingOf(b).includes(p.page.fileSlug));
  eleventyConfig.addFilter("postsForBook", postsFor);
  eleventyConfig.addFilter("bookForPost", (books, bookSlug, postSlug) =>
    (books || []).find((b) => b.page.fileSlug === bookSlug || writingOf(b).includes(postSlug)));
  eleventyConfig.addFilter("byStatus", (books, status) => (books || []).filter((b) => b.data.status === status));
  eleventyConfig.addFilter("finishedIn", (books, year) => (books || []).filter((b) => b.data.status !== "reading" && String(b.data.finished || "").startsWith(year)));
  eleventyConfig.addFilter("finishedUndated", (books) => (books || []).filter((b) => b.data.status !== "reading" && !b.data.finished));
  eleventyConfig.addFilter("finishedYears", (books) =>
    [...new Set((books || []).filter((b) => b.data.status !== "reading" && b.data.finished).map((b) => String(b.data.finished).slice(0, 4)))].sort().reverse());

  // Long words on narrow book covers: soft hyphens let them break with a visible hyphen.
  eleventyConfig.addFilter("softHyphens", (text = "") =>
    String(text).replace(/[A-Za-z]{9,}/g, (w) => w.replace(/(.{3})(?=.{3})/g, "$1\u00AD")));
  eleventyConfig.addFilter("take", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("withPosts", (books, posts) => (books || []).filter((b) => postsFor(posts, b).length));
  eleventyConfig.addFilter("byYear", (posts) => {
    const groups = new Map();
    for (const p of posts || []) {
      const y = String(new Date(p.date).getUTCFullYear());
      if (!groups.has(y)) groups.set(y, []);
      groups.get(y).push(p);
    }
    return [...groups].map(([year, items]) => ({ year, items }));
  });

  // Structured data
  eleventyConfig.addFilter("ldHome", (site, playlist) => ld.toScript(ld.home(site, playlist)));
  eleventyConfig.addFilter("ldPost", (site, data, book) => ld.toScript(ld.post(site, data, book)));
  eleventyConfig.addFilter("ldBlog", (site, posts) => ld.toScript(ld.blog(site, posts)));
  eleventyConfig.addFilter("ldLibrary", (site, books, posts) => ld.toScript(ld.library(site, books, (b) => postsFor(posts, b))));

  // Fill empty art figures with build-time SVG.
  eleventyConfig.addTransform("art", function (content) {
    return (this.page.outputPath || "").endsWith(".html") ? fillArt(content) : content;
  });

  // Yellow placeholders mark facts still to fill in. Fine in preview; flag them in a build.
  eleventyConfig.on("eleventy.after", ({ dir, results }) => {
    // Images in a published essay's folder (its cover, any figures) go next to its page.
    for (const r of results) {
      if (!essays.isPost(r.inputPath) || !r.outputPath) continue;
      for (const img of essays.images(r.inputPath)) fs.copyFileSync(img, path.join(path.dirname(r.outputPath), path.basename(img)));
    }
    if (!isBuild()) return;
    const left = results.filter((r) => r.outputPath?.endsWith(".html") && r.content.includes('class="todo"'))
      .map((r) => `${path.relative(dir.output, r.outputPath)} (${r.content.split('class="todo"').length - 1})`);
    if (left.length) console.warn(`[site] Placeholders still to fill: ${left.join(", ")}`);
    if (!fs.existsSync(path.join(dir.output, "index.html"))) throw new Error("[site] No home page was built");
  });

  return {
    dir: { input: "src", output: "dist", includes: "_includes", data: "_data" },
    templateFormats: ["njk", "md"],
    htmlTemplateEngine: "njk",
    // Writing is plain Markdown: no template code runs inside posts or notes.
    markdownTemplateEngine: false,
  };
}
