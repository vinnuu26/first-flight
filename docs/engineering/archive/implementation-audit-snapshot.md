# Archived Firstlight implementation audit snapshot

This is the initial product implementation snapshot from before the subsequent feature and cleanup commits. Its route list, dependency state, and gap summary are historical and superseded by [the live repository audit](../repository-audit.md), [the architecture guide](../architecture.md), and [the current roadmap](../../../roadmap.md). Keep this file only as a record of the earlier checkpoint.

## Confirmed project root

- Active Git root and working directory: `C:\FIRST FLIGHT\CAMPUS-CAREER-CONNECT-`.
- Current branch: `main`, tracking `origin/main` at audit time. The initial status was clean apart from the user-supplied, untracked `FIRSTLIGHT_PRD.md`.
- `pocket-glow-navigation-main/` is a nested, separate frontend reference copy, not a second Git root. Its identity guide and brand module are useful references; its newer homepage and additional routes have not been merged into the active root.
- The active build entry uses Vite and TanStack Start (`vite.config.ts`, `src/start.ts`, `src/router.tsx`). Generated `src/routeTree.gen.ts` must be left to the router plugin.

## Stack and routes

- React 19, TanStack Start/Router, TypeScript, Vite, Tailwind CSS v4, shadcn/Radix, TanStack Query, Recharts, and Vitest. Zod is present in the package manifest.
- Scripts are defined in the root `package.json`; run them from this directory.
- Current route files: `/`, `/about`, `/contact`, `/companies`, `/opportunities`, and `/opportunities/$id` (with `/opportunities` as the layout route).
- Shared root route provides the app shell, theme provider, metadata, and error handling. Existing UI primitives are in `src/components/ui/`.

## Existing functionality and gaps

- Landing page and public information pages are implemented. Opportunity search, type/location/keyword filters, detail screens, and URL validation use the existing demonstration fixtures in `src/lib/opportunities.ts`.
- Opportunity records are expressly educational demonstrations and are not verified or application-ready.
- Companies currently has a no-verified-records empty state; there are no historical drives, roles, eligibility, process stages, experiences, preparation hub, insights dashboard, admin console, or recruiter workflow.
- The current public shell contains legacy Campus Career Connect brand copy. The nested reference has a Firstlight identity system and brand work, but its login/register links and several screens are not evidence of configured authentication or persistence.

## Backend, auth, and data

- No root `supabase/`, `drizzle/`, migration, auth, API, environment example, or database schema files were found. `.lovable/` exists and is managed; do not edit it. The repository `AGENTS.md` prohibits direct schema/migration edits.
- No configured auth provider, production persistence, or backend credentials were found in the checked-in root. Authentication, student records, private files, moderation, and institutional records remain blocked on approved backend setup.
- Do not use local storage for records. Keep the public app read-only and label demonstration content.
- Owner/institution decisions include institution identity and domain, approved historical data sources and publishable fields, admin provisioning, backend/auth provider, privacy and retention policies, contribution attribution policy, recruiter verification, approved support email, compensation policy, and small-cohort reporting thresholds.

## Baseline validation

- `npm run lint`, `npm run test`, and `npm run build` were attempted from the confirmed root.
- All three scripts could not start because the local `eslint`, `vitest`, and `vite` executables are unavailable in `node_modules/.bin`. PowerShell's `npm` shim is also blocked by its execution policy; invoking `npm.cmd` reaches the scripts but confirms the missing executables.
- These are environment/dependency-install blockers; no baseline test, lint, or build result can be claimed. No install was attempted because network access is restricted and dependency installation was not requested.

## Protected files and implementation risks

- Do not edit `supabase/`, `drizzle/`, `.lovable/`, generated files (especially `src/routeTree.gen.ts`), or secrets. Keep the existing URL search validation contract and demonstration fixtures separate from UI.
- Main risks are absent backend/auth and real institutional source data, plus unavailable local build tools. Never infer current eligibility or partnerships from past/demo records; preserve unknown metrics as unknown.
- Phase 1 will selectively adapt the nested identity reference into the active root. UI/browser checks and command-based validation remain constrained until the local toolchain is available.

