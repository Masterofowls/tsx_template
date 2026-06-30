# Activity Log

- 2026-06-30 03:20 - Initialized repository as a `create-*` scaffolder package.
- 2026-06-30 03:23 - Implemented CLI entrypoint with template selection and project token replacement.
- 2026-06-30 03:28 - Added `frontend` preset with React, TypeScript, Biome, Jest, Playwright, Stylelint, depcheck, ncu, dotenv/dotenvx, xss, and seo-analyzer workflows.
- 2026-06-30 03:34 - Added `fullstack` preset as pnpm workspace with `apps/web` and `apps/api`.
- 2026-06-30 03:37 - Added root docs (`README`, `ARCHITECTURE`, `DECISIONS`) and repository hygiene files (`.gitignore`, `LICENSE`).
- 2026-06-30 03:40 - Ran CLI smoke test for both presets (`demo-frontend`, `demo-fullstack`).
- 2026-06-30 03:44 - Hardened Jest config to CommonJS in both presets for loader-free execution.
- 2026-06-30 03:45 - Re-ran smoke test for updated presets (`demo-frontend-v2`, `demo-fullstack-v2`).
- 2026-06-30 03:49 - Ran npm publish preflight (`npm pack --dry-run`) and confirmed package name availability on npm.
- 2026-06-30 03:50 - Attempted publish; blocked by npm auth (`ENEEDAUTH`). Applied `npm pkg fix` metadata normalization.
