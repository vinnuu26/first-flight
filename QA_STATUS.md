# Firstlight QA status

**Release state:** Not pilot-ready. This is a source-level checkpoint; a working build, browser run, backend, and institution data have not been verified.

## Validation attempts

| Check | Result | Detail |
|---|---|---|
| `git diff --check` | Passed | No whitespace errors in committed changes at this checkpoint. |
| `npm.cmd run lint` | Blocked | Script starts, but `eslint` is not available in the local install. |
| `npm.cmd run test` | Blocked | Script starts, but `vitest` is not available in the local install. |
| `npm.cmd run build` | Blocked | Script starts, but `vite` is not available in the local install. |
| TypeScript check | Blocked | `tsc` is not available. No TypeScript result is claimed. |
| Dev server / route smoke test | Blocked | Vite is unavailable; file-based routes have not been rendered in this environment. The router plugin must regenerate `src/routeTree.gen.ts`; it was not hand-edited. |
| Browser checks at 390/768/1440px, light/dark | Not performed | The app could not be started, so no screenshot, overflow, keyboard, or console result is claimed. |
| Auth, role authorization, privacy and admin workflow | Blocked | No backend/auth provider, private storage, institution membership, or test accounts are configured. See `AUTH_SETUP_BLOCKER.md`, `ADMIN_WORKFLOW_BLOCKER.md`, and `BACKEND_SCHEMA_REQUEST.md`. |

## Source-level review

- Sample opportunity fixtures are isolated in `src/lib/sample-data/opportunities.ts`, have a literal `sample` status, and have no application CTA.
- Company, insight, experience, and preparation filters validate their URL values. Pending experience records are excluded from the public filter helper.
- Eligibility and metric helpers preserve unknown as `null`/`Cannot determine`; stage comparison requires a matching cohort key.
- Application actions require a verified published record, valid official URL, and a non-expired deadline. These guards are unit-tested in source but the tests could not execute.
- Admin, recruiter, and student workspace routes clearly state the missing services and do not show live counts or claim a session.
- `.lovable/`, schema/migration files, and generated route tree were not changed.

## Worktree and next action

The connected branch is `main`. The only untracked file is the user-supplied `FIRSTLIGHT_PRD.md`; it has not been staged or committed. Restore the project dependencies in the active root, run the listed commands, allow the TanStack plugin to regenerate the route tree, then perform browser/accessibility checks and address any findings before pilot.
