# Sample content

Placeholder content so the site builds and previews before the real writing
is connected. It has the same shape as the owner's private writing repo
(`arulpraveent/essays`), which is mounted in at build time instead
(`scripts/mount-content.sh`, [ADR 0003](../docs/decisions/0003-content-source.md)).

```
finalized/<NNN>-<slug>/<slug>.md   → /blog/<slug>/   (the essay)
finalized/<NNN>-<slug>/cover.jpg   → its cover image (optional)
finalized/<NNN>-<slug>/cover.txt   → one line crediting the cover (optional)
finalized/<NNN>-<slug>/README.md   → never published (nor any other .md there)
library/<slug>.md                  → an entry on /library/ (and the home page)
```

## Posts

An essay needs nothing but Markdown that starts with its title:

```markdown
# Am I Me

First paragraph…
```

| Comes from | Used for |
| --- | --- |
| the first `# ` line | title (taken out of the body) |
| the day the file was first committed | date |
| the first paragraph (whole sentences, ≤ 200 characters) | summary: cards, feed, page description |
| `cover.*` in the folder | cover image and share image; otherwise generated art |
| `cover.txt` in the folder | credit line under the cover; `*italics*` and `[links](https://…)` work |

### Optional front matter

Any of these, when present, wins:

| Field | Notes |
| --- | --- |
| `title` | Instead of the `# ` line. |
| `date` | `YYYY-MM-DD`, instead of the first-commit day. |
| `summary` | One sentence, instead of the first paragraph. |
| `art` | `chips`, `stripes` or `grille` (no cover). Left out: picked from the slug. |
| `book` | The library file name (e.g. `accelerando`). Links the post and the book both ways. (Or set `writing:` on the library entry instead.) |
| `topics` | List of words, for search engines. |
| `updated` | `YYYY-MM-DD`, when a post is revised. |
| `draft` | `true` keeps it out of real builds (it still shows in local preview). |

The body is plain Markdown (HTML allowed). No template code runs inside it.
Images in the essay's folder are copied next to its page, so `![…](figure.png)` works.

## Library front matter

| Field | Required | Notes |
| --- | --- | --- |
| `title`, `author` | yes | |
| `status` | yes | `reading` or `finished` |
| `started` | no | `YYYY-MM` |
| `finished` | no | `YYYY-MM`; groups it by year. Left out: listed under "Earlier". |
| `kind` | no | `comic` or `manga`; left out, it's a book |
| `writing` | no | Post slugs it led to, e.g. `[am-i-me]`. Links the book and the post both ways, same as a post's `book:`. |
| `colour` | no | `red`, `blue`, `yellow` or `green` for its cover block |

The body is the note: a small thought on the book. Optional; an entry without one shows just the title and author.
