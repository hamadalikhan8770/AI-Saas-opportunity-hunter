# AI SaaS Opportunity Hunter

AI SaaS Opportunity Hunter is a recovered Vite and Express project snapshot. The current public repo did not include the original tracked client entry, so this pass restores a minimal working interface and health endpoint without inventing unverified product features.

## Status

- Previous status: blocked partial scaffold
- Current status: runnable recovery build verified on Windows
- Verified on 2026-06-18: `npm install`, `npm run build`, `npm run start`

## Tech stack

- React
- TypeScript
- Vite
- Express

## What works now

- Production build succeeds for both client and server bundles
- `GET /api/health` returns a healthy JSON response
- The root route serves a working opportunity-hunting dashboard-style page

## Interface preview

![AI SaaS Opportunity Hunter verification screenshot](./docs/images/verification-home.png)

## Run locally

```powershell
npm install
npm run build
$env:PORT=3031
npm run start
```

Open [http://127.0.0.1:3031](http://127.0.0.1:3031).

## Environment

Use placeholder values from [`.env.example`](./.env.example) if you extend the recovered scaffold with live services.

## Limitations

- The original richer feature implementation is not present in the current public snapshot
- Current UI is a minimal restored frontend for verification and portfolio review
- No AI provider integrations are verified from this checkout

## Repo docs

- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)
- [REAL_STATS.md](./REAL_STATS.md)
