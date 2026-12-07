# 2026-12-02: Folder structure, tech stack

## Discussed

### Folder structure

- Set up the stack-agnostic skeleton: `CLAUDE.md`, `docs/` (decisions,
  discussions, reference, runbooks) and `scripts/` for executables.
- App folders (`src/`, `content/`, `public/`, `infra/`) wait for the stack decision.

### Tech stack

Options written up in [ADR 0001](../decisions/0001-tech-stack.md):

- A. Vite + vanilla TS + Three.js + own Markdown script
- B. Eleventy + Vite (recommended)
- C. Astro
- D. Next.js / SvelteKit static export (ruled out as too heavy)

Hosting direction (stack-independent): Caddy on the VPS, GitHub Actions builds
and rsyncs `dist/`, provisioning via shell script or Ansible.

### Theme

First theme questions were paused to clarify scope. Continued in
[2026-12-03](2026-12-03-scope-theme-config.md).

## Decided

- Folder skeleton as above.
- Keep a discussion log in `docs/discussions/`.

## Open

- Stack: A / B / C?
- Provisioning: shell scripts or Ansible?
