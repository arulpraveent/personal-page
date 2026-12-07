// How an essay folder from the writing repo becomes a post.
// See docs/decisions/0003-content-source.md.
//
//   finalized/001-am-i-me/
//     am-i-me.md   the essay: "# Title" first, then the body. Front matter optional.
//     cover.jpg    optional: the post's cover image (any cover.* image)
//     cover.txt    optional: one line crediting the cover; *italics* and [links](url) work
//     README.md    the writing harness's notes: never published
//
// Only the file named after its folder (<slug>.md in <slug>/ or <NNN>-<slug>/)
// is an essay. Every other Markdown file in the folder stays private.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { plain } from "./jsonld.js";

export const POSTS_DIR = "./src/blog/posts/";
export const IMAGE = /\.(avif|gif|jpe?g|png|svg|webp)$/i;

export const isPost = (inputPath) => inputPath.startsWith(POSTS_DIR);

export function isEssay(inputPath) {
  const folder = path.basename(path.dirname(inputPath));
  const slug = path.basename(inputPath, path.extname(inputPath));
  return folder === slug || folder.replace(/^\d+-/, "") === slug;
}

// The essay's first "# Title" line, and the body without it.
export function splitTitle(markdown) {
  const m = markdown.match(/^\s*#[ \t]+(.+?)[ \t#]*(?:\r?\n|$)/);
  return m ? { title: m[1].trim(), body: markdown.slice(m[0].length) } : { title: undefined, body: markdown };
}

// First paragraph as plain text, cut to whole sentences (or words) within `max` characters.
export function firstParagraph(markdown, max = 200) {
  const para = markdown.split(/\r?\n\s*\r?\n/).map((p) => p.trim()).find((p) => p && !/^(#|<|!\[|>|[-*+] |\d+\. |```)/.test(p));
  if (!para) return undefined;
  const text = plain(para.replace(/[*_`]/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1"));
  if (text.length <= max) return text;
  const sentences = text.slice(0, max).match(/^.*[.!?](?=\s)/);
  return sentences ? sentences[0] : `${text.slice(0, max).replace(/\s+\S*$/, "")}…`;
}

// The cover image in the essay's folder, if there is one (file name only).
export function coverFile(inputPath) {
  const dir = path.dirname(inputPath);
  return fs.readdirSync(dir).find((f) => /^cover\./i.test(f) && IMAGE.test(f));
}

// The cover's credit line from cover.txt, as safe HTML: text is escaped, then
// *italics* and [text](https://…) links are the only markup allowed.
export function coverCredit(inputPath) {
  const file = path.join(path.dirname(inputPath), "cover.txt");
  if (!fs.existsSync(file)) return undefined;
  const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const line = esc(fs.readFileSync(file, "utf8").trim().split(/\r?\n/)[0] || "");
  return line
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*([^*]+)\*/g, "<i>$1</i>") || undefined;
}

export function images(inputPath) {
  const dir = path.dirname(inputPath);
  return fs.readdirSync(dir).filter((f) => IMAGE.test(f)).map((f) => path.join(dir, f));
}

// Publish date: the day the essay was first committed, from the writing repo's own
// git history (the folder is a symlink, so ask git from inside the real folder).
// Not committed yet (local preview): today.
export function firstCommitted(inputPath) {
  const real = fs.realpathSync(inputPath);
  try {
    const out = execFileSync("git", ["log", "--diff-filter=A", "--no-renames", "--format=%aI", "--", path.basename(real)], {
      cwd: path.dirname(real), encoding: "utf8", stdio: ["ignore", "pipe", "ignore"],
    }).trim().split("\n").pop();
    // Keep the author's calendar day, as front matter dates do (UTC midnight).
    if (out) return new Date(`${out.slice(0, 10)}T00:00:00Z`);
  } catch {
    // not a git checkout, or git missing
  }
  return new Date(`${new Date().toISOString().slice(0, 10)}T00:00:00Z`);
}
