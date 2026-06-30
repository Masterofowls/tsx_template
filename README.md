# create-adaptive-react-template

Scaffolds advanced, minimal, structured, reusable React + TypeScript projects through:

- `npm create adaptive-react-template@latest`
- `bun create adaptive-react-template`

It is designed for scalable use cases, including frontend-only and fullstack setups.

## Reusable repository mode (no npm publish required)

If you cannot publish to npm yet, use this repository directly as your reusable template source.

### Option A: clone/fork and scaffold locally

```bash
git clone <your-repo-url> create-adaptive-react-template
cd create-adaptive-react-template
node ./bin/create-adaptive-react-template.mjs my-app --template frontend --install
```

Or for fullstack:

```bash
node ./bin/create-adaptive-react-template.mjs my-app --template fullstack --install
```

### Option B: helper scripts from this repo

Windows PowerShell:

```powershell
.\scripts\create-template.ps1 -ProjectName my-app -Template frontend -Install
```

Linux/macOS:

```bash
./scripts/create-template.sh my-app frontend --install
```

### Option C: package scripts

```bash
pnpm run template:init my-app --template frontend --install
pnpm run template:init my-app --template fullstack --install
```

### Option D: one-command git clone + create bootstrap

Direct Node command:

```bash
node ./scripts/bootstrap-from-git.mjs <repo-url> my-app frontend --install --branch main
```

PowerShell wrapper:

```powershell
.\scripts\bootstrap-from-git.ps1 -RepoUrl <repo-url> -ProjectName my-app -Template frontend -Install -Branch main
```

Shell wrapper:

```bash
./scripts/bootstrap-from-git.sh <repo-url> my-app frontend --install main
```

Batch wrapper:

```bat
scripts\bootstrap-from-git.bat <repo-url> my-app frontend --install --branch main
```

This bootstrap flow clones the template repository into a temporary folder, runs the generator in your
current working directory, then removes the temporary clone automatically.

## GitHub template repository setup

When you push this repo to GitHub, enable **Settings -> General -> Template repository**.
After that, you can generate new repos from this template and run the local scaffold command.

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
