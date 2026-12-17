# Firstlight

Firstlight is a campus placement intelligence and career-readiness frontend. The current app provides public route shells, validated search contracts, domain rules, and explicitly labelled educational opportunity samples. It has no configured institution, verified records, backend, authentication, private storage, or moderation workflow; it is not ready for an institutional pilot.

## Stack and setup

React 19, TypeScript, TanStack Start/Router, Vite, Tailwind CSS v4, shadcn/Radix UI, TanStack Query, Recharts, Zod, and Vitest. Bun is the root package manager (`bun.lock`). With Bun installed:

```sh
bun install --frozen-lockfile
bun run dev
```

Run checks with `bun run lint`, `bun run typecheck`, `bun run format:check`, `bun run test`, and `bun run build`. `bun run format` writes formatting changes. Current outcomes and blockers are in [QA status](docs/operations/qa-status.md).

## Routes

- `/` — product overview.
- `/companies` and `/companies/$companyId` — company search and empty historical-record states.
- `/companies/$companyId/drives/$driveId` — eligibility and recruitment-process explorer; missing facts remain “Cannot determine.”
- `/placement-insights` — validated filters and metric definitions; no metrics render without approved data.
- `/opportunities` and `/opportunities/$id` — sample-only opportunities without application actions.
- `/interview-experiences`, `/preparation` — moderated-data and preparation empty states.
- `/dashboard`, `/admin`, `/recruiter` — explicit unavailable states until secure services exist.

## Trust boundaries

Opportunity examples in `src/lib/sample-data/` are fictional demonstrations. Never present them as verified records or publish real institutional data without source review. Unknown metrics stay unknown. Browser storage is limited to appearance preference; do not store student or placement records locally. Schema changes require an approved backend owner and process. The generated `src/routeTree.gen.ts` and secrets are protected.

## Engineering docs

- [Architecture and module boundaries](docs/engineering/architecture.md)
- [Repository audit and cleanup findings](docs/engineering/repository-audit.md)
- [Contributing and checks](docs/engineering/contributing.md)
- [Logical data model](docs/data/domain-model.md)
- [Backend schema request](docs/backend/schema-request.md)
- [Authentication blocker](docs/operations/auth-setup.md)
- [Admin workflow blocker](docs/operations/admin-workflow.md)
- [Unresolved owner decisions](docs/operations/owner-decisions.md)
- [Pilot readiness](docs/operations/pilot-readiness.md)
- [Repository handover](docs/operations/repository-handover.md)
- [Roadmap](roadmap.md)
