# Firstlight QA status

**Release state:** Not pilot-ready. This is a source-level checkpoint; a working build, browser run, backend, and institution data have not been verified.

## Validation attempts

| Check | Result | Detail |
|---|---|---|
| `git diff --check` | Passed | No whitespace errors in committed changes at this checkpoint. |
| `npm.cmd run lint` | Blocked | Script starts, but `eslint` is not available in the local install. |
| `npm.cmd run typecheck` | Blocked | Script is now defined as `tsc --noEmit`, but `tsc` is not available. Strict unused checks were enabled and remain unverified. |
| `npm.cmd run format:check` | Blocked | Non-writing Prettier check is now defined, but `prettier` is not available. |
| `npm.cmd run test` | Blocked | Script starts, but `vitest` is not available in the local install. |
| `npm.cmd run build` | Blocked | Script starts, but `vite` is not available in the local install. |
| TanStack route generation | Blocked | The checked-in generated tree still registers only `/`, `/about`, `/companies`, `/contact`, and opportunity routes. New source route files are not registered yet. The plugin could not be run; do not hand-edit `src/routeTree.gen.ts`. |
| TypeScript check | Blocked | `tsc` is not available. No TypeScript result is claimed. |
| Dev server / route smoke test | Blocked | Vite is unavailable; file-based routes have not been rendered in this environment. The router plugin must regenerate `src/routeTree.gen.ts`; it was not hand-edited. |
| Browser checks at 390/768/1440px, light/dark | Not performed | The app could not be started, so no screenshot, overflow, keyboard, or console result is claimed. |
| Auth, role authorization, privacy and admin workflow | Blocked | No backend/auth provider, private storage, institution membership, or test accounts are configured. See [auth](auth-setup.md), [admin](admin-workflow.md), and the [schema request](../backend/schema-request.md). |

## Source-level review

- Sample opportunity fixtures are isolated in `src/lib/sample-data/opportunities.ts`, have a literal `sample` status, and have no application CTA.
- Company, insight, experience, and preparation filters validate their URL values. Pending experience records are excluded from the public filter helper.
- Eligibility and metric helpers preserve unknown as `null`/`Cannot determine`; stage comparison requires a matching cohort key.
- Application actions require a verified published record, valid official URL, and a non-expired deadline. These guards are unit-tested in source but the tests could not execute.
- Admin, recruiter, and student workspace routes clearly state the missing services and do not show live counts or claim a session.
- At this checkpoint, schema/migration files and the generated route tree were not hand-edited.
- Package and TypeScript config JSON parsed successfully, and `node --check eslint.config.js` passed. These syntax checks do not replace lint, typecheck, formatting, tests, or build.
- The lint config now ignores only the generated route tree and nested reference app; Prettier ignores the generated tree, nested reference, managed metadata, dependencies, and the protected user PRD.
- Phase 5 removed the inspected tracked nested npm install log. No dead product source, shared UI primitive, asset, or package was removed without a runtime and lockfile check.
- Phase 7 source review found browser storage only for theme preference, kept sample/verified and unknown/null boundaries intact, confirmed Start server-function CSRF middleware remains present, and found no tracked environment file or common credential-signature path in Git history. These are source reviews, not backend authorization tests; see the audit for the chart-style and error-capture follow-ups.
- Phase 8 expands route-match coverage for all page routes currently in the generated tree, including a parameterized opportunity detail. It does not cover the newer routes until the TanStack plugin regenerates the route tree. Vitest remains unexecuted.
- No CI configuration is present in the repository. No new CI provider was added.

## Worktree and next action

Restore Bun and the root dependencies, run the listed commands, allow the TanStack plugin to regenerate the route tree, then perform browser/accessibility checks and address any findings before pilot. The local user-supplied PRD is intentionally not part of the repository.
