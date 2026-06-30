# Decisions (ADR)

## ADR-001: Provide two presets first

- **Decision**: implement `frontend` and `fullstack` presets.
- **Reason**: covers primary requested use cases while keeping template maintenance lean.

## ADR-002: Use plain Node.js ESM for generator runtime

- **Decision**: implement CLI in `.mjs` without compile step.
- **Reason**: reduces bootstrap complexity and improves reliability for `npm create` and `bun create`.

## ADR-003: Standardize on pnpm

- **Decision**: generated templates declare `packageManager: pnpm@10`.
- **Reason**: deterministic workspace support and fast install behavior.

## ADR-004: Quality stack

- **Decision**: enforce Biome + Stylelint + Jest + Playwright.
- **Reason**: fast local quality checks across formatting, code quality, unit tests, and e2e.
