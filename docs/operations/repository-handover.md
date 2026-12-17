# Firstlight repository handover

**Date:** 2026-12-17
**State:** Standalone source tree passes automated checks and production build; backend and institution-specific launch gates remain open.

## Runtime

- Git root and canonical app: this repository, branch `main`, remote `https://github.com/vinnuu26/first-flight.git`.
- Stack: React 19, TanStack Start/Router, TypeScript, Vite 8, Tailwind CSS v4, shadcn/Radix, TanStack Query, Recharts, Zod, Vitest.
- Package manager: npm. Run `npm ci`, `npm run dev`, then the scripts listed in the README. The lock is `package-lock.json`.
- Vite's TanStack Start plugin generates routes from `src/routes/`; the checked-in `src/routeTree.gen.ts` is generated. Production output is standard `dist/client` and `dist/server`.
- The former nested `pocket-glow-navigation-main/` duplicate was compared and removed. No unique runtime code was safe to migrate; decisions are recorded in the [repository audit](../engineering/repository-audit.md).
- Root Lovable metadata, telemetry, platform instructions, and build integration have been removed. No deployment provider is configured in the repository.

## Validation

- `npm run typecheck`: passed.
- `npm run lint`: passed with 0 errors and 7 Fast Refresh warnings from theme/shadcn exports.
- `npm run format:check`: passed.
- `npm run test`: passed, 49 tests in 11 files; route tests cover all 16 current route patterns.
- `npm run build`: passed with the standalone Vite/TanStack configuration.
- Browser QA is still pending; see [QA status](qa-status.md).

## Product and security boundaries

- This app currently has no configured institution, authentication, backend, private storage, or moderation workflow. Dashboard/admin/recruiter routes are explicit unavailable states.
- Opportunity fixtures are fictional demonstrations. Public company, experience, and insight repositories contain no institution-approved records by default.
- Theme preference is the only browser-persisted state. Server-function CSRF middleware remains enabled. No environment file or secret is committed.
- The local, user-supplied `FIRSTLIGHT_PRD.md` remains untracked and was preserved outside cleanup commits.

## Before a pilot

Choose an approved backend/auth provider; implement schema, role authorization, private-file policies, moderation, and audit workflows through its supported process. Approve institution identity, sources, privacy/retention, suppression thresholds, and contributor/recruiter rules. Then run browser and authorization QA with test roles. Track decisions in [owner decisions](owner-decisions.md) and gates in [pilot readiness](pilot-readiness.md).
