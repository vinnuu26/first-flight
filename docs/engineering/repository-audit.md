# Repository audit

**Audit date:** 2026-12-17  
**Scope:** Live checkout at the Git root; no source files changed during Phase 0.

## Re-audit before standalone build cleanup

- Branch/HEAD at this task's baseline: `main` at `52e5bf2`, tracking `origin/main`; remote remains `https://github.com/vinnuu26/first-flight.git`.
- Initial status for this task: user changes `M src/routeTree.gen.ts`, `?? package-lock.json`, and the previously protected `?? FIRSTLIGHT_PRD.md`. The route tree already contains the newer route modules and appears regenerated. These changes were inspected and preserved; the PRD remains untracked.
- Node `v24.14.0`, npm `11.9.0`, and root `node_modules/.bin` executables are now available; Bun remains unavailable. The root npm lock was supplied untracked and is the usable lockfile for this checkout. The standalone cleanup will adopt npm and preserve that lock in the requested repo cleanup.
- Baseline `npm.cmd run lint` failed with 5,490 findings, overwhelmingly Prettier CRLF complaints because the config used Prettier's default LF. `npm.cmd run typecheck` failed on the company-directory helper/type import, broad Zod validator narrowing, missing archived opportunity lifecycle status, one unused route import, and exact optional search parameters.
- Baseline `npm.cmd run test` ran 38 tests: 37 passed and the company directory filter test failed because the helper references an undefined `record` variable.
- Baseline `npm.cmd run format:check` failed on 116 files. `npm.cmd run build` passed under the Lovable wrapper, but emitted a Vite tsconfig-paths warning and generated Nitro/Cloudflare-specific output. This does not verify the requested standalone configuration.
- The user-generated route tree is not staged or overwritten. It registers the newer route sources. Browser QA and route-by-route checks remain to be performed after replacing the wrapper.

## Baseline and preservation

- `git rev-parse --show-toplevel`: `C:/FIRST FLIGHT/CAMPUS-CAREER-CONNECT-`.
- Branch: `main`, tracking `origin/main` (`https://github.com/vinnuu26/first-flight.git`); HEAD at audit start: `424839c`.
- Initial status: only `?? FIRSTLIGHT_PRD.md`. This user-supplied, untracked file is protected and excluded from cleanup commits.
- Initial staged and unstaged diffs were empty.
- Root `AGENTS.md` applies. Its Lovable-managed block and the root `.lovable/` files are managed and untouched. No additional root AGENTS file was found.
- No secrets were printed or copied. Secret scan remains a required review before release; this audit did not inspect Git object history for secret values.

## Canonical root and stack

The actual Git root, root `package.json`, `vite.config.ts`, `src/router.tsx`, `src/start.ts`, `src/server.ts`, generated `src/routeTree.gen.ts`, and root README all identify the repository root as the active app. The root manifest confirms React 19, TanStack Start/Router, TypeScript, Vite 8, Tailwind CSS v4, shadcn/Radix, TanStack Query, Recharts, Zod, and Vitest. The Lovable TanStack/Vite config is a declared development dependency and part of the configured build path.

There is no tracked deployment manifest or CI workflow in the checkout. Deployment target therefore cannot be independently confirmed from repository configuration.

## Package manager and baseline checks

- Root has one tracked lockfile: `bun.lock`; `bunfig.toml` is present. This is evidence of a Bun contract, but `bun` is not installed in the current environment.
- Root README initially instructed npm despite the tracked Bun lockfile. Phase 1 aligns setup/scripts to Bun; the current machine still lacks Bun to execute the locked install.
- Nested `pocket-glow-navigation-main/` has both `bun.lock` and `package-lock.json`; these do not govern the root app.
- Runtime available: Node `v24.14.0`, npm `11.9.0`; no Bun executable.
- `npm.cmd run lint`, `npm.cmd run test`, and `npm.cmd run build` each fail to start because `eslint`, `vitest`, and `vite` are unavailable. The corresponding `node_modules/.bin` commands do not exist. A frozen Bun install/typecheck could not be attempted because Bun is unavailable. No baseline validation pass is claimed.
- No source changes were made before recording this baseline.

## Duplicate application review

`pocket-glow-navigation-main/` is nested under the Git root and is not a second Git repository. The root app already contains the current company, drive, insights, experiences, preparation, domain, and safety work. The nested copy is older and includes login/register placeholders and a separate interview-prep page; those are not migrated because they do not provide a configured backend capability.

The nested copy also contains tracked `.lovable/project.json`, `.lovable/reviews/phase-1.md`, and `.lovable/reviews/revamp.md`, plus `.kiro/steering/firstlight-identity.md` and `project-rules.md`. Its Lovable project metadata has the same template revision as the root, but it remains managed metadata in a separately tracked nested project tree. Under the supplied safety rule, the duplicate tree must not be deleted until the owner disconnects/resolves that nested Lovable project. Phase 1 consolidation is blocked on that owner action.

| Nested content                                         | Root equivalent / use                                                                         | Decision                                                                     |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Login/register placeholders and `interview-prep` route | Root uses explicit backend-blocked dashboard/recruiter/admin boundaries and preparation route | Do not port: would imply unsupported product behavior                        |
| Older company/opportunity pages and shared shell       | Root has newer Firstlight shell and richer route set                                          | Keep root implementation                                                     |
| Home feature components and homepage tests             | Root homepage already implements the current product entry point                              | No port without a demonstrated missing behavior                              |
| Shared UI primitives and basic utilities               | Root contains equivalent primitives and utilities                                             | No duplicate port                                                            |
| `.lovable/` project/reviews                            | No safe source-code equivalent; managed project metadata                                      | Preserve; owner resolution required before deleting nested tree              |
| `.kiro/steering/` identity/rules                       | Root `AGENTS.md`, product docs, and brand module carry active rules/identity                  | Preserve nested copy until tree disposition is approved; no metadata rewrite |
| `bun.lock`, `package-lock.json`, `install-log.txt`     | Root has `bun.lock`; no npm lock                                                              | Nested locks/log are isolated with the blocked duplicate tree                |

## Artifact and repository hygiene findings

- `node_modules/.vite/vitest/.../results.json` was tracked even though root `.gitignore` ignores `node_modules`. Phase 1 removes this committed generated cache; no other cache directories were found in the targeted tracked path scan.
- No tracked root `dist`, `.output`, `.vinxi`, coverage, or test-results artifacts were found in the targeted path scan.
- Root is already on `main` and connected to Lovable. Preserve published history; do not amend, rebase, squash, force-push, or reset.

## AI/product-scope search

- No active root route, component, model client, API, prompt, or AI dependency reference was found by the source/docs search, excluding the protected user-supplied PRD and generated route tree.
- Root `AGENTS.md` references Lovable's managed AI gateway, and `bunfig.toml` lists optional Lovable package names in its release-age allowlist. These are platform instructions/configuration, not Firstlight product features; preserve them.
- The nested marketing copy and roadmap contain unimplemented CareerMate, resume-analysis, or skill-gap-analysis ideas. The nested tree cannot yet be removed because it contains managed Lovable project metadata. No such feature claims were found in the active root app.
- `src/lib/lovable-error-reporting.ts` is connected to the active TanStack/Lovable error path. It is error telemetry, not a model integration; preserve unless the current plugin contract proves it unnecessary.

## Phase 2 disposition

The active root contains no unimplemented AI product claims or integrations to remove. No AI-related package, client, route, prompt, feature card, or environment variable was found. The stale nested copy had unapproved feature ideas; it was removed in standalone cleanup step 2.

## Standalone cleanup step 2 — duplicate-tree comparison and disposition

Immediately before removal, the nested tree had 123 tracked files: 62 were identical to root counterparts, 37 shared a path but differed, and 24 had no root counterpart. There were no ignored or untracked nested files. The root app, current generated route tree, root router/configuration, and prior implementation audit confirmed the root as canonical. The user explicitly authorized removal of the duplicate and its Lovable metadata in this cleanup request.

| Nested-only files                                                                                                                                       | Purpose and root comparison                                                                                                                                                                                                   | Decision                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `.kiro/steering/firstlight-identity.md`, `.kiro/steering/project-rules.md`                                                                              | Brand colors/type, sample trust, generated route, and URL filter rules; the active root already has those tokens, policies, routes, and contracts                                                                             | No code to port; retain only applicable operational guidance in root docs                                  |
| `.lovable/reviews/revamp.md` (plus nested project/review metadata at shared paths)                                                                      | Lovable project/review bookkeeping, not product code                                                                                                                                                                          | Removed with the obsolete nested app under explicit user authorization                                     |
| `src/components/home/{categories,companies-teaser,final-cta,hero,honesty-strip,how-it-works,latest-opportunities,prep-band,reveal,toolkit-preview}.tsx` | Older alternate homepage composition; root `src/routes/index.tsx` already presents companies, insights, approved experiences, preparation, sample-only listings, and trust boundaries                                         | Not ported: superseded presentation and no missing domain behavior                                         |
| `src/components/layout/page-header.tsx`                                                                                                                 | Generic page wrapper; current root shell/routes already provide their page layout                                                                                                                                             | Not ported: no root use case requires this duplicate                                                       |
| `src/components/opportunities/{active-filters,mobile-filter-sheet,opportunities.test,opportunity-card-skeleton,opportunity-monogram}.tsx`               | Older filter UI and tests around the old opportunity surface. The mobile sheet models “Any type” with an empty-string item and uses its own navigation/search contract; root has URL filters, search, cards, and empty states | Not ported: stale behavior/test contract; no safe unique domain logic                                      |
| `src/lib/hero-form.test.ts`, `src/routes/-pages.test.ts`                                                                                                | Tests for nested hero/account pages not present in the root                                                                                                                                                                   | Not ported: they do not test active root behavior                                                          |
| `src/routes/login.tsx`, `register.tsx`                                                                                                                  | Placeholder account forms without a backend                                                                                                                                                                                   | Not ported: would undermine the root's explicit unavailable-auth boundary                                  |
| `src/routes/interview-prep.tsx`                                                                                                                         | Older standalone prep screen                                                                                                                                                                                                  | Not ported: root `src/routes/preparation.tsx` already has validated filters and evidence-based empty state |

The nested app has now been removed. Its stale AI-related copy, duplicate lockfiles, app code, metadata, steering, and install artifacts are no longer in the repository. No unrelated root implementation was overwritten.

## Standalone cleanup step 3 — platform integration removal

The user explicitly authorized removing the root's managed project metadata and platform hooks. This step removes root `.lovable/` metadata, the Lovable error telemetry module/call, the Lovable instruction block from root `AGENTS.md`, and platform-specific guidance from current setup/backend docs. The official build wrapper and its package dependency remain temporarily until standalone Vite configuration is committed in step 4; no commit is made with the wrapper removed but its replacement absent.

The production build still passed at this checkpoint with the old wrapper, confirming the telemetry removal did not break compilation. Its output still selected Nitro's Cloudflare module preset and warned that `vite-tsconfig-paths` is redundant; those platform/plugin paths are removed in step 4.

## Phase 5 deletion report

- Removed `pocket-glow-navigation-main/install-log.txt` after inspection confirmed it was an npm install command log with machine-local paths; a credential-pattern scan detected no token/password/secret/authorization values. It is not Lovable metadata or source content.
- The root tracked Vite/Vitest result cache was removed in Phase 1. Ignore checks confirm `node_modules`, `.env.local`, and `dist` paths are covered by the existing root ignore file.
- No route, product component, shadcn primitive, image, or font was removed. Shared UI primitives are generator/template content; their absence from current page imports alone is insufficient evidence for deletion.
- `@hookform/resolvers`, `date-fns`, and `vite-tsconfig-paths` had no direct source/config import match in this scan. No package was removed: plugin, generator, peer, and lockfile implications cannot be checked without the installed Bun toolchain. The root `bun.lock` remains authoritative.
- The about page imports a tracked Lovable asset descriptor that points to a Lovable asset URL; it is not a local image. The file is retained because the app uses it and Lovable manages the asset integration.
- No root build output, cache, coverage, test-result, or local environment file remains tracked in the reviewed paths. The nested app remains preserved because of its managed project metadata.

## Phase 7 security and trust review

- The only production `localStorage` use found is the appearance preference (with a legacy theme-key migration). No `sessionStorage`, cookie-based user state, resume storage, or business-record persistence is present.
- No environment file is tracked. A history search for common OpenAI/GitHub/AWS credential signatures returned no path matches; no credential values were printed. This pattern search does not prove the complete absence of secrets in every possible format.
- Opportunity fixtures remain isolated and `status: "sample"`; lifecycle/application guards require published + verified + valid official URL + non-expired deadline. Eligibility treats missing inputs as unknown. Outcome metrics require matching drive/role/comparison key and preserve nulls.
- Start's server-function CSRF middleware remains installed. No active auth/provider middleware is configured. Server failure responses render a generic page; diagnostics are logged server-side.
- No external application links or `target="_blank"` anchors exist in active route content. The external links found are Google Fonts preconnect/style URLs, with anonymous cross-origin on the font host. The about route uses the tracked Lovable asset descriptor.
- The shared chart primitive uses `dangerouslySetInnerHTML` to emit style declarations from its `ChartConfig`. Current routes do not render live/configurable charts and no untrusted data reaches it; validate/escape chart keys and values before connecting external chart configuration or rendering user-controlled values.
- Error capture retains the previously recorded request-concurrency risk. No backend, auth, CSRF, schema, or product behavior was changed in this review.

## High-priority risks and next actions

1. **Blocker — nested managed project:** owner must disconnect/remove the nested Lovable project through its supported workflow or explicitly retain it as a separate workspace. Do not delete the tree before resolution.
2. **Blocker — toolchain:** install/use Bun from the root lockfile in an environment with the required package access; then run lint, tests, typecheck (if added), and production build.
3. **High — package instructions:** README says npm despite the root Bun lock. Align instructions with the selected package manager after validating the locked install.
4. **High — generated cache tracked:** remove the tracked `node_modules/.vite` test result and verify ignore rules prevent recurrence.
5. **Product/data blockers:** backend/auth provider, institutional identity/data, private storage, and moderation/admin authorization remain unconfigured as described in existing blocker docs.
6. **AI residue:** no root feature cleanup is currently evidenced; preserve managed Lovable references. Remove nested unapproved marketing only after the nested project disposition is safe.

## Evidence and commands

Evidence gathered from `git rev-parse`, `git status`, `git branch`, `git remote`, `git log`, `git diff --stat`, `git diff --cached --stat`, `git ls-files`, root/nested manifests and lockfiles, `vite.config.ts`, route files, `AGENTS.md`, root and nested `.lovable/project.json`, and targeted `rg` searches. Baseline commands: `npm.cmd run lint`, `npm.cmd run test`, `npm.cmd run build`; all unavailable as detailed above. `git diff --check` is required at commit boundaries.

## Final standalone cleanup update (2026-12-17)

The sections above preserve the original repository audit as it was written before the user explicitly authorized the standalone cleanup. Their blockers and toolchain statements are historical and are superseded by this update.

- `main` uses npm with `package-lock.json`; Bun configuration/lock and the Lovable Vite wrapper/dependencies were removed. `vite.config.ts` now uses the official TanStack Start Vite plugin, Tailwind Vite plugin, and React plugin. Production output is `dist/client` and `dist/server`.
- Compared 123 tracked nested files: 62 were identical to same-path root copies, 37 had same-path differences, and 24 were unique paths. No unique runtime capability was safe to migrate. The duplicate app was removed at the user's explicit direction; per-group decisions are recorded in the standalone cleanup history above.
- Removed active Lovable metadata, error telemetry, platform instructions, a remote-only About image descriptor, and unused direct dependencies. No schema/migration or secret files were touched. The user's untracked `FIRSTLIGHT_PRD.md` remains preserved.
- Vite regenerated the route tree from the current file routes. Tests match all 16 route patterns; 49 tests pass across 11 files.
- Final checks: typecheck passed; lint passed with 0 errors and 7 Fast Refresh warnings; format check passed; tests passed; production build passed. Browser QA could not connect to the local preview from the isolated browser, so responsive/keyboard/console checks are still pending.
- Remaining product risks are the lack of an approved backend/auth provider, institution data, private storage, role authorization, and moderation workflow. The app is not pilot-ready until these owner decisions are completed.
