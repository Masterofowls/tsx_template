# Contributing

## Development flow

1. Create a branch from `main`.
2. Make focused changes.
3. Validate generated templates and CLI behavior.
4. Open PR with clear reasoning and test notes.

## Standards

- Use conventional commit messages (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`).
- Keep files below 1000 lines and split large logic into modules.
- Do not commit secrets or local `.env` values.
- Keep `docs/ACTIVITY_LOG.md` updated with timestamped entries.

## Local checks

- `pnpm lint` (inside generated project)
- `pnpm quality` (inside generated project)
- `pnpm test:e2e` (inside generated project)
