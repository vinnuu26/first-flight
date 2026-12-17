# Firstlight implementation roadmap

Implementation basis: the Firstlight product brief supplied for this task. Live accounts and institutional data require a real approved backend; no fake auth or persistence will be shipped.

## Delivery phases

| Phase | Scope | Status |
|---|---|---|
| 0 | Repository audit, baseline, implementation map | Complete; validation tools unavailable |
| 1 | Firstlight brand system and shared shell | Implemented; lint/test/build and browser checks blocked by unavailable local toolchain |
| 2 | Landing page, public information architecture and route shells | Implemented; lint/test/build and browser checks blocked by unavailable local toolchain |
| 3 | Domain contracts, validation, sample fixtures and backend schema request | Implemented; test/build execution blocked by unavailable local toolchain |
| 4 | Company directory and historical company intelligence | Search/filter UI implemented; verified company/drive content awaits approved institutional records |
| 5 | Eligibility matching and recruitment process explorer | Read-only missing-data explorer implemented; live matching requires approved drive criteria and trusted student profiles |
| 6 | Transparent placement insights | Validated URL filters and definitions implemented; metrics/charts await approved aggregate data |
| 7 | Moderated interview experiences and preparation hub | Safe read-only subset committed; phase blocked until backend/auth enables submissions, moderation, reports, and private progress |
| 8 | Verified opportunities and recruiter review | Lifecycle, expiry, and application guards implemented; recruiter/admin review and live listings blocked until backend is configured |
| 9 | Authentication and student profiles | Blocked; provider, institution policies, and test accounts required ([auth blocker](docs/operations/auth-setup.md)) |
| 10 | Admin verification, moderation, and audit trail | Blocked; backend, admin provisioning, evidence policy, and server-side authorization required ([admin blocker](docs/operations/admin-workflow.md)) |
| 11 | Integration, accessibility, security, and release QA | Blocked; lint/test/build tools and browser are unavailable ([QA status](docs/operations/qa-status.md)) |
| 12 | Setup, operations, and pilot handover documentation | Docs updated; pilot remains blocked on dependencies, backend, and institution decisions |

## Phase 0 record

- Active app root confirmed as this repository root; nested `pocket-glow-navigation-main/` is a reference copy and is not being overwritten.
- Current root, stack, duplicate-tree blocker, package contract, cleanup evidence, and risks are recorded in [the repository audit](docs/engineering/repository-audit.md). The initial product snapshot is archived under `docs/engineering/archive/`.
- Baseline lint/test/build were attempted with `npm.cmd`; scripts could not locate `eslint`, `vitest`, and `vite` in the local install. PowerShell `npm` itself is blocked by execution policy. No baseline pass is claimed.
- At the original baseline, project rules protected managed metadata and generated files. In standalone cleanup step 3, the user explicitly authorized removing Lovable metadata and instructions; generated `src/routeTree.gen.ts` remains plugin-owned.
- Phase 0 commit: `56713a0` (`docs: audit existing codebase and map Firstlight implementation`).
- Phase 1 commit: `b9c43b6` (`feat(ui): establish Firstlight design system and responsive app shell`).
- Phase 2 commit: `8838802` (`feat(product): build Firstlight landing page and information architecture`).
- Phase 3 adds the typed logical model, null-safe eligibility/metric helpers, Zod input schemas, dedicated sample fixtures and a provider-independent backend schema request. No schema/migration files were edited.
- Phase 3 commit: `5ada525` (`feat(data): define Firstlight domain models and trusted data contracts`).
- Phase 4 commit: `26288f7` (`feat(company): add institution-aware company directory and intelligence profiles`).
- Phase 5 commit: `97fff52` (`feat(placement): add eligibility matching and recruitment process explorer`).
- Phase 6 commit: `8d04fb6` (`feat(analytics): add transparent campus placement insights dashboard`).
- Phase 7 commit: `9907c9f` (`chore(preparation): add read-only experience filters and document backend blocker`).
- Phase 8 commit: `c373f5e` (`chore(opportunities): guard publication and application access`).
- Phase 9 commit: `e695f1a` (`chore(auth): document backend setup blocker for Firstlight authentication`).
- Phase 10 commit: `3565ec7` (`chore(admin): document verification and moderation backend blocker`).
- Phase 11 commit: `7ddfabb` (`chore(qa): document release validation blockers`).
- The task-supplied PRD is intentionally not included in the repository.

## Blockers and owner inputs

- Restore/install the project dependency toolchain in the active root to run lint, tests, build, and UI checks.
- Supply institution identity and approved data sources/publishing policy.
- Choose and configure an approved backend/auth/storage provider; provide server-side authorization requirements, role provisioning, privacy/retention decisions, and contact/recruiter verification policies.

## Commit tracking

Phase 0 commit: `56713a0`.
Phase 1 commit: `b9c43b6`.
Phase 2 commit: `8838802`.
Phase 3 commit: `5ada525`.
Phase 4 commit: `26288f7`.
Phase 5 commit: `97fff52`.
Phase 6 commit: `8d04fb6`.
Phase 7 commit: `9907c9f`.
Phase 8 commit: `c373f5e`.
Phase 9 commit: `e695f1a`.
Phase 10 commit: `3565ec7`.
Phase 11 commit: `7ddfabb`.
Phase 12 commit: `424839c`.

## Engineering quality follow-up

| Phase | Scope | Status |
|---|---|---|
| 0 | Live repository audit and preservation baseline | Complete; see `docs/engineering/repository-audit.md`; lint/test/build blocked by missing local tools |
| 1 | Canonical app consolidation and package-manager contract | Complete: duplicate app removed in standalone cleanup step 2; package-manager consolidation is in progress |
| 2 | Remove unimplemented AI feature residue | Active root had none; nested copy containing stale AI-related copy was removed with the duplicate tree |
| 3 | Architecture review and domain boundary cleanup | Review documented in `docs/engineering/architecture.md`; no source refactor justified by the available evidence; server error-capture concurrency risk recorded for follow-up testing |
| 4 | TypeScript, lint, formatting and code-quality hardening | Partial: strict unused checks, generated/reference-tree exclusions, typecheck and non-writing format check added. Lint/typecheck/format/test/build remain blocked because dependencies are unavailable; see [QA status](docs/operations/qa-status.md) |
| 5 | Dead code, asset and dependency hygiene | Partial: removed verified nested npm install log; root tracked cache was removed in Phase 1. No source/UI assets or dependencies removed without runtime/plugin proof. Duplicate app remains owner-blocked; see audit |
| 6 | Documentation system and source-of-truth alignment | Docs moved into engineering, data, backend, and operations sections; README shortened, links updated, and owner decisions consolidated |
| 7 | Security, privacy and data-trust boundary review | Source review complete; theme-only browser storage, sample/verified guards, unknown-safe metrics, and CSRF integration retained. Backend access-control validation remains blocked; chart-style and error-capture follow-ups are documented |
| 8 | Test coverage and CI/release verification | Partial: route matching tests cover routes currently in generated tree. Build, typecheck, lint, tests, formatter, and all newer route smoke tests are blocked by missing Bun/dependencies; regenerate route tree before release. No CI provider configured |
| 9 | Final repository hygiene and handover | Handover exists and will be refreshed after standalone build and QA steps; the user-supplied local PRD remains untracked user work |

## Standalone repository cleanup

| Step | Scope | Status |
|---|---|---|
| 1 | Live Git audit and preservation baseline | Complete for HEAD `52e5bf2`; current user route-tree/npm-lock changes and local PRD are recorded in the re-audit section and preserved |
| 2 | Compare both trees, migrate unique code, remove duplicate | Complete: 123 tracked nested files reviewed; no unique behavior was safe/useful to port; duplicate app and metadata removed. See migration table in repository audit |
| 3 | Remove Lovable metadata, packages, telemetry, instructions and build integration | Partial: root metadata, telemetry, and platform instructions removed; standalone build wrapper and dependency are replaced in step 4 |
