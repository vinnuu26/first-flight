# Firstlight repository handover

**Date:** 2026-12-17
**State:** Source cleanup is partially complete; the app is not verified buildable or ready for pilot.

## Canonical runtime and repository layout

- Git root and active app: `C:/FIRST FLIGHT/CAMPUS-CAREER-CONNECT-`, branch `main`, remote `https://github.com/vinnuu26/first-flight.git`.
- Root stack: React 19, TanStack Start/Router, TypeScript, Vite, Tailwind CSS v4, shadcn/Radix, TanStack Query, Recharts, Zod, and Vitest.
- Root package manager: Bun, based on tracked `bun.lock` and `bunfig.toml`. Install from the root with `bun install --frozen-lockfile`.
- Source layout: `src/routes/` for file routes, `src/components/` for shared/product UI, `src/lib/` for pure domain/search/validation helpers, and `src/lib/sample-data/` for fictional opportunity fixtures. Architecture is described in [the architecture guide](../engineering/architecture.md).
- Docs are grouped in `docs/engineering/`, `docs/data/`, `docs/backend/`, and `docs/operations/`; `README.md` is the entry point and `roadmap.md` tracks product and cleanup phases.

## Consolidation and cleanup disposition

- The root is confirmed as the active runtime by Git root, root package/build configuration, router, and docs.
- `pocket-glow-navigation-main/` remains in the repository. It contains its own tracked `.lovable/` project metadata/reviews and `.kiro/` steering, so deleting the tree would remove separately managed project content. Owner must disconnect/resolve that nested Lovable project or explicitly retain it before canonical one-app consolidation can finish.
- Root tracked Vite/Vitest cache and nested generated npm install log were removed. No product source, route, shared shadcn primitive, dependency, or image was removed without sufficient proof.
- Root setup docs now agree with Bun. The nested project still has its own Bun and npm lockfiles because its disposition is unresolved.
- Root has no CI workflow or deployment manifest. Deployment target is not confirmed by tracked configuration.

## Architecture and AI scope

- Route pages depend on shared UI and pure domain helpers; domain helpers do not import routes or React. No speculative service layer or backend was added.
- No unimplemented AI feature, model client, prompt, AI API, or AI dependency was found in the active root. Lovable's managed gateway instructions, TanStack/Vite integration, and error telemetry were retained as platform infrastructure.
- The preserved nested reference still contains unapproved AI-related copy. It is not the active root app; remove or archive it only after its nested Lovable metadata is safely resolved.
- `src/lib/error-capture.ts` uses a process-global last-error shim for h3 SSR failures; concurrent failing requests may associate a log with the wrong error. `src/components/ui/chart.tsx` emits inline style text from chart config; validate config values before rendering untrusted chart data.

## Validation evidence

- `git diff --check` passed at phase boundaries. `package.json` and `tsconfig.json` parsed, and `node --check eslint.config.js` passed.
- `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run format:check`, `npm.cmd run test`, and `npm.cmd run build` were attempted after adding the scripts. Each is blocked because `eslint`, `tsc`, `prettier`, `vitest`, and `vite` are unavailable. Bun is not installed, so the frozen lockfile install could not be run. No lint, typecheck, format, test, or build pass is claimed.
- The checked-in generated `src/routeTree.gen.ts` only registers the original home/about/companies/contact/opportunities routes, while source now includes newer routes. The plugin could not regenerate it; it must be regenerated before typecheck/build and route smoke tests.
- Route match tests now cover the paths present in the current generated tree, but Vitest could not run. New routes have not been smoke-tested. No browser, responsive, keyboard, or accessibility run was performed.
- No backend authorization or auth-provider test was possible. See [QA status](qa-status.md).

## Trust and security

- Browser storage contains only the theme preference. Sample opportunities remain isolated and application-ineligible; unknown eligibility/metrics stay unknown/null. Start server-function CSRF middleware remains present.
- No environment file is tracked. A history scan for common OpenAI, GitHub, and AWS credential formats found no matching paths; this is not a proof for all possible secret formats. No secret values were printed.
- `.lovable/`, `src/routeTree.gen.ts`, schema/migration paths, and secrets were not edited.
- The local, user-supplied untracked `FIRSTLIGHT_PRD.md` remains preserved and is not part of the cleanup commits.

## Owner actions before release

1. Resolve the nested Lovable project metadata before deleting or consolidating the duplicate tree.
2. Install Bun and run lint, typecheck, format check, tests, and a production build from a clean dependency install.
3. Allow the TanStack plugin to regenerate the route tree, then smoke-test every current route.
4. Perform browser checks at 390px, 768px, and 1440px in light/dark mode; check keyboard/focus, reduced motion, accessibility labels, overflow, and console errors.
5. Select the approved backend/auth provider; request schema and policies through Lovable; provision test roles and verify cross-role/private-data restrictions.
6. Approve institution identity/data sources, privacy and retention, cohort suppression, contribution/recruiter policies, and public contact details. The [owner checklist](owner-decisions.md) and [pilot readiness](pilot-readiness.md) track these gates.

## Cleanup commits

The phase commits are on `main` and pushed to the configured remote. Recent cleanup work: `ccf881c` audit baseline, `9468e32` safe repository cleanup plus consolidation blocker, `1a6ffa8` AI scope audit, `1e6f688` architecture review, `02b8869` quality gates, `12c5210` artifact cleanup, `b9dc58d` docs reorganization, `6c2c91e` security review, and `53fcf04` route-match tests and QA blocker record.
