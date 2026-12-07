# scripts

Executable helper scripts (build, deploy, provision). Make each one executable (`chmod +x`) and document it in `docs/runbooks/`.

| Script | What it does | Runbook |
| --- | --- | --- |
| `mount-content.sh` | Links `src/blog/posts` and `src/library/books` to `$CONTENT_DIR/finalized` and `$CONTENT_DIR/library` (default `content-sample/`). Run automatically by `npm start` / `npm run build`. | [local-dev](../docs/runbooks/local-dev.md) |
