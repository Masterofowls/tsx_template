# __PROJECT_NAME__

Generated with `create-adaptive-react-template` using the `fullstack` preset.

## Structure

- `apps/web` - React + TypeScript + Vite frontend
- `apps/api` - Express + TypeScript backend
- root quality tools and workspace scripts

## Included stack

- pnpm workspace
- Biome formatter + linter
- Jest (web + api)
- Playwright e2e
- Stylelint (web styles)
- `depcheck`, `npm-check-updates`
- `xss` sanitization helpers
- `dotenv` + `dotenvx`
- `seo-analyzer`

## Commands

- `pnpm dev` - run web (9000) + api (9001)
- `pnpm quality` - lint + stylelint + typecheck + jest
- `pnpm test:e2e` - playwright tests
- `pnpm deps:check` - dependency hygiene
- `pnpm deps:update` - update package versions
- `pnpm seo:analyze` - SEO scan for frontend
