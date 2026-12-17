# Firstlight pilot readiness

**Decision:** Not ready for an institutional pilot. The interface and safe domain groundwork are present, but live operations depend on a configured backend, approved institutional source data, and a runnable local toolchain.

## Delivered

- Firstlight OKLCH brand system, shared responsive shell, theme preference migration, visible focus styling, and reduced-motion support.
- Public landing page and route shells for companies, historical drive detail, insights, opportunities, interview experiences, preparation, student workspace, admin, and recruiter boundaries.
- Explicit domain/provenance/status types, input schemas, sample-only opportunity repository, eligibility evaluator, unknown-safe metric helpers, and unit tests.
- Validated, shareable search filters for opportunities, companies, placement insights, interview experiences, and preparation.
- Guard rules requiring verified publication and safe official URLs before an application action could be enabled.
- Backend, auth, and admin action requirements in [the schema request](../backend/schema-request.md), [the auth blocker](auth-setup.md), and [the admin blocker](admin-workflow.md).

## Not live

- Institution identity and approved campus history, company visits, drives, roles, criteria, stages, outcomes, experiences, opportunities, or resources.
- Authentication, student profiles, private resumes, bookmarks, notifications, or cross-device checklist progress.
- Recruiter identity/submissions, admin moderation queues, verification actions, audit storage, and live analytics.
- Application links or real vacancies. The current opportunity cards are educational samples only.

## Verification results

- `git diff --check` passed at the Phase 11 checkpoint.
- `npm.cmd run lint`, `npm.cmd run test`, and `npm.cmd run build` were attempted repeatedly. They cannot start because `eslint`, `vitest`, and `vite` are not available in the local dependency install. `tsc`, Bun, and `node_modules/.bin` are also unavailable.
- No browser could be started, so the 390px/768px/1440px, light/dark, keyboard, overflow, and console checks were not performed.
- Domain tests are present but were not executed. No test, lint, or build pass is claimed.
- No backend authorization checks or real-provider flows could be performed.

## Required before pilot

1. Restore/install dependencies in the active root and pass lint, tests, and build.
2. Let the TanStack plugin regenerate `src/routeTree.gen.ts`, then smoke-test all routes.
3. Check 390px, 768px, and 1440px in light and dark, including keyboard/focus/reduced motion, screen-reader labels, and console errors.
4. Select and configure an approved backend/auth provider and implement the requested schema/policies through Lovable. Provision role-specific test accounts and verify cross-role/private-data restrictions.
5. Obtain the institution identity, approved historical records and evidence, privacy/retention rules, cohort suppression threshold, public contact email, recruiter verification policy, and moderator process.
6. Load records only after source review; run student, contributor, recruiter, and admin journeys with approved test data.

## Owner decisions

See the [owner decisions checklist](owner-decisions.md) for the consolidated institution and platform choices.

## Current repository state

The source branch is `main`. [QA status](qa-status.md) records the detailed validation limits. The task-supplied product brief is not included in the repository.
