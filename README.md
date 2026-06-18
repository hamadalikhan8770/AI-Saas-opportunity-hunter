# AI SaaS Opportunity Hunter

AI SaaS Opportunity Hunter is currently an incomplete Vite and Express scaffold. The repository contains configuration files, a root `index.html`, and planning notes, but the tracked frontend source entry referenced by `index.html` (`/client/App.tsx`) is not present in the checkout.

## Current status

- Repository state: partial scaffold
- Intended stack: Vite, TypeScript, Express
- Build status from this checkout: Not verified yet
- Screenshot status: Screenshots not captured because the tracked frontend entry file is missing

## Verified files

- `package.json`
- `vite.config.ts`
- `vite.config.server.ts`
- `tailwind.config.ts`
- `postcss.config.js`
- `index.html`
- planning docs: `BUILD_OVERVIEW.md`, `DEVELOPMENT_ROADMAP.md`

## Setup

```bash
npm install
npm run build
npm run start
```

These commands are defined in `package.json`, but successful runtime verification is Not verified yet because the UI source referenced by the HTML entry point is not tracked in the repository.

## Environment

Use the placeholder file below for local variables:

- [`.env.example`](./.env.example)

## Known limitations

- `index.html` points to `/client/App.tsx`, but that file is not present
- No tracked screenshots or runnable pages were available
- `.env` was removed from tracked content during repo cleanup and replaced with a placeholder example

## Roadmap

- Restore the missing client and server source files
- Re-run build and startup verification
- Add real screenshots after the runnable UI is restored

## Repo docs

- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)
- [REAL_STATS.md](./REAL_STATS.md)
