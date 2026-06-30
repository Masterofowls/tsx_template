# create-adaptive-react-template

Scaffolds advanced, minimal, structured, reusable React + TypeScript projects through:

- `npm create adaptive-react-template@latest`
- `bun create adaptive-react-template`

It is designed for scalable use cases, including frontend-only and fullstack setups.

## Quick start

### npm create

```bash
npm create adaptive-react-template@latest my-app -- --template frontend --install
```

```bash
npm create adaptive-react-template@latest my-app -- --template fullstack --install
```

### bun create

```bash
bun create adaptive-react-template my-app --template frontend --install
```

```bash
bun create adaptive-react-template my-app --template fullstack --install
```

## Features in generated projects

- `pnpm` package manager (enforced through `packageManager` field)
- React + TypeScript + React DOM
- Biome (formatter + linter)
- Jest + Playwright test suite
- Stylelint for CSS/style checks
- `npm-check-updates` (`ncu`) for version upgrades
- `depcheck` for dependency auditing
- XSS sanitization (`xss`)
- `dotenv` and `dotenvx`
- `seo-analyzer` CLI command

## CLI options

- `--template` or `-t`: `frontend` | `fullstack`
- `--install` or `-i`: runs `pnpm install` after scaffold
- `--yes` or `-y`: skips prompts
- `--help` or `-h`: prints usage help

## Local development of this generator

```bash
node ./bin/create-adaptive-react-template.mjs demo-frontend --template frontend
node ./bin/create-adaptive-react-template.mjs demo-fullstack --template fullstack
```
