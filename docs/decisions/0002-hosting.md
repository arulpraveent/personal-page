# 0002: Hosting and deploy

**Status:** Accepted (2026-12-03). GitHub Pages for now; a VPS later.

## Context

- The build ([ADR 0001](0001-tech-stack.md)) produces plain static files in
  `dist/`. Any host that serves files will do.
- The long-term plan was a self-managed VPS with a custom domain (Hostinger
  was looked at: VPS KVM 1, Ubuntu 24.04, Mumbai). The owner chose to start
  simpler: "for now lets use github pages i think thats the best starting point."
- This repo (`arulpraveent/personal-page`) is public, so Pages is free.

## Options

- **A. GitHub Pages, deployed by GitHub Actions** ← chosen for now.
  + No server to run, patch or secure. HTTPS is automatic.
  + Same repo, same Actions workflow as the build.
  + Custom domain supported whenever one is bought.
  − No custom HTTP headers (CSP, cache rules) and no server-side redirects.
  − No server logs.
  − Soft limits: 1 GB site and 100 GB of traffic a month. Far above what this site needs.
- **B. VPS (e.g. Hostinger KVM 1) + Caddy, rsync from Actions.** Full control,
  but a server to look after. Deferred, not dropped.

## Decision

**A. GitHub Pages**, published by an Actions workflow:

```
push to main (or manual run, or a ping from the writing repo, ADR 0003)
  → checkout → npm ci → Eleventy build → upload dist/ as the Pages artifact
  → deploy to Pages
```

- Pages source: **GitHub Actions** (`actions/upload-pages-artifact` +
  `actions/deploy-pages`). No `gh-pages` branch, so built files never land in git.
- Address: **`arulpraveent.com`** (settled 2026-12-03; the owner already owns it
  at Cloudflare). A custom domain serves the site at the root, so the repo
  keeps its name and the build needs no path prefix. `www` redirects to the bare
  domain; `arulpraveent.github.io/personal-page/` redirects there too.
- DNS at Cloudflare, records set to **DNS only** (not proxied) so GitHub can
  issue the HTTPS certificate. The domain is verified in the owner's GitHub
  account first, to prevent takeover.

## Consequences

- Nothing to provision now. The VPS setup (hardening, Caddy, deploy user) is
  parked until the move.
- Output stays host-agnostic (ground rule 3). Moving to a VPS later changes
  only the workflow's last step and the DNS records.
- Headers we'd have set on a VPS (CSP, long cache on fonts) aren't available.
  A `<meta>` CSP can cover part of it if needed.
