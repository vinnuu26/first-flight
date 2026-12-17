# Contributing

Use Node.js and npm from the repository root. Install the locked dependency graph with `npm ci`.

Before opening a change, run:

```sh
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run build
```

File route modules live in `src/routes/`. The TanStack Vite plugin regenerates `src/routeTree.gen.ts`; do not hand-edit that generated file. Keep search state validated in URL parameters, and keep appearance preferences as the only browser-persisted data. Opportunity fixtures are demonstrations, not verified records. Database schemas and private data workflows require an approved backend owner and provider process.
