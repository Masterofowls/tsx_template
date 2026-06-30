# Architecture

## Goal

Provide a reusable `create-*` style initializer that scaffolds advanced minimal React + TypeScript
projects with strong quality tooling and scalable structure.

## Components

- `bin/create-adaptive-react-template.mjs`
  - CLI parsing
  - input validation
  - template selection
  - project generation
  - optional dependency install
- `templates/frontend`
  - single-app React + TypeScript preset
- `templates/fullstack`
  - pnpm workspace preset (`apps/web`, `apps/api`)

## Design principles

- Minimal baseline that is production-expandable.
- Consistent quality gates: lint, stylelint, typecheck, jest, playwright.
- Dependency lifecycle support via `depcheck` and `npm-check-updates`.
- Security baseline via XSS sanitization helper.
- Environment baseline via `dotenv` + `dotenvx`.
- SEO verification baseline via `seo-analyzer`.

## Scalability notes

- Fullstack preset uses workspace layout for clear domain separation.
- Ports follow 9000+ default convention (web: 9000, api: 9001).
- Template token replacement (`__PROJECT_NAME__`) keeps generated projects personalized.
