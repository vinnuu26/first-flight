# Firstlight

Firstlight is an institution-specific campus placement intelligence and student career-readiness frontend. It is designed to connect verified company visits, historical drives, roles, eligibility, selection stages, approved interview experiences, and preparation resources.

The active app is currently a **read-only frontend with clearly labelled educational opportunity samples**. There is no configured institution, backend, database, auth provider, student profile service, resume storage, moderation workflow, or verified opportunity feed. Do not treat the UI or the bundled samples as live institutional records. See `PILOT_READINESS.md` for the current launch state and owner actions.

## Stack

- React 19 and TypeScript
- TanStack Start and file-based TanStack Router
- Vite
- Tailwind CSS v4 and shadcn/Radix UI
- TanStack Query, Recharts, and Vitest
- Zod for runtime input validation

## Local setup

Use Node.js and Bun, which is the package manager recorded by the root `bun.lock`. From the repository root:

```sh
bun install --frozen-lockfile
bun run dev
```

The `dev` script starts Vite. The TanStack router plugin discovers route files and generates `src/routeTree.gen.ts`; do not edit that generated file by hand.

## Scripts

| Script | Purpose |
|---|---|
| `bun run dev` | Start the local development server |
| `bun run lint` | Run ESLint |
| `bun run test` | Run Vitest once |
| `bun run test:watch` | Run Vitest in watch mode |
| `bun run typecheck` | Run the TypeScript compiler without emitting files |
| `bun run format:check` | Check formatting without modifying files |
| `bun run format` | Format canonical, non-generated files |
| `bun run build` | Build the production app |
| `bun run preview` | Preview the production build |

Run these commands from this root directory. The current checkout’s QA state is documented in `QA_STATUS.md`.

## Routes

### Public

- `/` — Firstlight overview and product entry point.
- `/companies` — validated company, sector, and academic-year search. No verified company data is loaded yet.
- `/companies/$companyId` — company history and role/process empty states.
- `/companies/$companyId/drives/$driveId` — eligibility and process explorer. Missing data produces “Cannot determine.”
- `/placement-insights` — validated shareable filters and metric definitions. No metrics or charts render without approved records.
- `/opportunities` and `/opportunities/$id` — URL-filtered educational sample listings only.
- `/interview-experiences` and `/interview-experiences/$experienceId` — moderated experience discovery states. Contributions are not accepted yet.
- `/preparation` — company/role/year filters and evidence-grounded preparation empty state.
- `/about`, `/contact` — product and contact information. The public email is intentionally unset.

### Backend-dependent boundaries

- `/dashboard` — student workspace unavailable until real authentication and private data services exist.
- `/admin` — placement administration unavailable until server-side permissions, records, moderation, and audit storage exist.
- `/recruiter` — recruiter workspace unavailable until identity verification and administrator review exist.

These pages do not create fake sessions or accept unsaved submissions.

## Architecture and trust boundaries

See [the architecture guide](docs/engineering/architecture.md) for module direction and the server error-handling boundary.

- `src/routes/` contains leaf route screens; `src/routes/__root.tsx` owns the shared shell, theme, metadata, and error boundary.
- `src/styles.css` defines the shared OKLCH roles, typography, responsive shell, reduced-motion behavior, and focus styling.
- `src/components/ui/` contains shadcn/Radix primitives.
- `src/lib/domain.ts` defines logical institutional records and explicit verification/moderation states.
- `src/lib/validation.ts`, `eligibility.ts`, and `metrics.ts` contain input validation and pure domain helpers.
- `src/lib/sample-data/opportunities.ts` contains fictional examples with a literal `sample` status. `sampleOpportunityRepository` is read-only and is not a persistence layer.
- Company, experience, preparation, and insight routes have empty adapters/states because no approved institutional data service is configured.
- Browser storage is used only for the appearance preference. Do not put user, company, recruiter, moderation, or placement records in local storage.
- Public search filters are validated in route search parameters. Preserve those contracts when extending the pages.

## Environment and secrets

The current read-only frontend has no required environment variables. No `.env.example` is included because the backend/auth provider is unselected and inventing provider-specific variable names would imply a nonexistent integration.

After the institution selects a provider, document each required variable by **name and purpose only**. Put real values in the approved secrets manager. Any Lovable-managed secret such as `LOVABLE_API_KEY` must remain server-side and must never enter browser bundles or commits. See `AUTH_SETUP_BLOCKER.md` and `BACKEND_SCHEMA_REQUEST.md` before implementing backend work.

## Roles and access model

The logical roles are student, contributor, placement administrator, recruiter, and platform administrator. They are not currently provisioned or enforced because no provider is configured. In a live system, authorization must be enforced in server actions and data policies:

- Students can read/update only their own private profile, resume, bookmarks, and notification state.
- Contributors can manage only their own pending contributions; only authorized staff can approve them.
- Recruiters can submit details for review but cannot publish or change institutional history.
- Placement administrators act only within an approved institution membership; critical actions are audited.
- Platform administrators have separately provisioned, audited exceptional access.

Do not expose role assignment as a client-controlled value. Read `ADMIN_WORKFLOW_BLOCKER.md` for the permissions and audit work required before enabling the admin route.

## Safe data onboarding

1. Obtain institutional approval for sources, fields, privacy thresholds, retention, and publication policy.
2. Verify company identity and retain source/evidence provenance.
3. Create drives by institution, company, and academic year; preserve historical eligibility rather than overwriting it.
4. Add roles, criteria, process stages, and outcome definitions. Keep unknown values null; never substitute zero.
5. Suppress candidate-level details and small cohorts where a person could be identified.
6. Review recruiter listings and contributor experiences before publication. Samples cannot be promoted by ordinary UI actions.

There is no admin data-entry screen yet. Do not add real institutional records to the frontend fixture module. The backend schema and policies must be implemented through the approved Lovable-managed workflow.

## Sample data policy

Every bundled opportunity is fictional, labelled Sample/Demonstration, has no official application link, and cannot accept applications. Never invent companies, alumni, partners, salaries, placement counts, interview questions, or verified vacancies. A past campus visit does not establish a current partnership. See `DOMAIN_MODEL.md` and `BACKEND_SCHEMA_REQUEST.md` for record semantics and seed requirements.
