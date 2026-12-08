# Publishing

Writing lives in the private `arulpraveent/essays` repo. The site pulls its
`finalized/` and `library/` folders at build time ([ADR 0003](../decisions/0003-content-source.md)).

```
essays: push to main (finalized/ or library/ changed)
  → essays workflow "Publish site" (.github/workflows/publish-site.yml)
  → personal-page workflow "Deploy site" (deploy.yml): pull, build, publish
  → live at https://arulpraveent.com in about a minute
```

## Publish a new essay

1. Put it in `finalized/<NNN>-<slug>/<slug>.md`, starting with `# Title`.
   Optional: `cover.jpg` (or any `cover.*` image) and a one-line `cover.txt` credit.
2. Commit and push the essays repo.

It goes live at `/blog/<slug>/`, dated the day the file was first committed.

## Update a published essay

Edit the file, commit, push. The page, the blog list, the home page and the
feed all rebuild.

- **The date stays** the original publish date (first commit of the file).
  To show "updated" on the page and in the feed, add front matter:
  `updated: 2026-12-20`.
- **Don't rename the file or its folder's slug.** The URL comes from the file
  name; GitHub Pages can't redirect, so the old link would break. The `<NNN>-`
  prefix can change, the slug can't.
- **Cover:** replacing `cover.jpg` shows at once on the site. Link previews
  (WhatsApp, LinkedIn) cache the old image for a while.

## Unpublish

Move the folder out of `finalized/` (or delete it), commit, push. The page,
its card and its feed entry disappear on the next deploy. (Anyone who saved
the page or the feed keeps their copy.)

## Library

Add or edit `library/<slug>.md` (front matter: `content-sample/README.md`),
commit, push. Finishing a book: `status: finished` (optionally
`finished: YYYY-MM`). Linking a book and an essay: `writing: [<post slug>]`.

## By hand

- Redeploy now: `gh workflow run deploy.yml -R arulpraveent/personal-page`
  (or Actions → Deploy site → Run workflow).
- Check a run: https://github.com/arulpraveent/personal-page/actions

## Keys

| Where | Name | What | Expires |
| --- | --- | --- | --- |
| essays → Deploy keys | personal-page site build (read-only) | lets the site build read essays | never |
| personal-page → Secrets | `WRITING_DEPLOY_KEY` | private half of that key | never |
| personal-page → Variables | `WRITING_REPO` | `arulpraveent/essays` | never |
| essays → Secrets | `SITE_DEPLOY_TOKEN` | fine-grained token: personal-page only, Actions read/write | when set at creation |

When `SITE_DEPLOY_TOKEN` expires, pushes to essays stop publishing and the
"Publish site" run fails (GitHub emails you). Make a new token the same way and
replace the secret.
