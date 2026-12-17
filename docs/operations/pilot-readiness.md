# Firstlight pilot readiness

**Decision:** Not ready for an institutional pilot. Source checks and the standalone build pass, but live operations depend on a configured backend, approved institutional source data, and browser QA.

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

- `npm run typecheck`, `npm run format:check`, `npm run test` (49 tests), and `npm run build` pass. `npm run lint` reports 0 errors and 7 Fast Refresh warnings from theme/shadcn modules.
- The route matcher covers every current generated route pattern. The TanStack Vite plugin regenerated the route tree.
- The local production preview started, but the isolated browser could not reach localhost. Responsive, theme, keyboard, overflow, and console checks remain unverified.
- No backend authorization checks or real-provider flows could be performed.

## Required before pilot

1. Run browser QA at 390px, 768px, and 1440px in light and dark, including keyboard/focus/reduced motion, screen-reader labels, and console errors.
2. Select and configure an approved backend/auth provider, implement its schema/policies, provision role-specific test accounts, and verify cross-role/private-data restrictions.
3. Obtain the institution identity, approved historical records and evidence, privacy/retention rules, cohort suppression threshold, public contact email, recruiter verification policy, and moderator process.
4. Load records only after source review; run student, contributor, recruiter, and admin journeys with approved test data.

## Owner decisions

See the [owner decisions checklist](owner-decisions.md) for the consolidated institution and platform choices.

## Current repository state

The source branch is `main`. [QA status](qa-status.md) records the detailed validation limits. The task-supplied product brief is not included in the repository.
