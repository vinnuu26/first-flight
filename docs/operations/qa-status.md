# Firstlight QA status

**Release state:** Source checks and production build pass. The app is not pilot-ready because there is no institution-approved backend, authentication, private storage, or verified institution data.

## Automated checks

| Check                     | Result               | Detail                                                                  |
| ------------------------- | -------------------- | ----------------------------------------------------------------------- |
| `npm run typecheck`       | Passed               | `tsc --noEmit`                                                          |
| `npm run lint`            | Passed with warnings | 0 errors; 7 Fast Refresh warnings in theme/shadcn modules               |
| `npm run format:check`    | Passed               | All formatter-managed files are clean                                   |
| `npm run test`            | Passed               | 49 tests across 11 files, including all generated route patterns        |
| `npm run build`           | Passed               | Standalone Vite/TanStack build; client and server emitted under `dist/` |
| TanStack route generation | Passed               | Vite plugin generated `src/routeTree.gen.ts` from 17 route source files |
| Browser QA                | Pending              | Responsive, theme, keyboard, and console inspection remains             |

## Security and product gates

- Client storage contains only the appearance preference. Sample opportunity fixtures are demonstrations and cannot be applied to; public repositories are empty without approved services.
- Server function CSRF middleware remains enabled. No environment file or secret value is committed.
- No backend authorization, authentication, private-file, moderation, or institution data workflow is configured or verifiable yet. Complete the provider and policy decisions in [owner decisions](owner-decisions.md) before a pilot.
- The local user-supplied `FIRSTLIGHT_PRD.md` is intentionally untracked and excluded from repository cleanup commits.
