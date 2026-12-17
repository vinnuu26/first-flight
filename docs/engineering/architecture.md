# Firstlight architecture

This describes the active repository root. The nested `pocket-glow-navigation-main/` tree is a separately managed reference copy and is not part of this runtime; see [repository audit](repository-audit.md).

## Runtime and module direction

```text
TanStack Start entrypoints (src/start.ts, src/server.ts)
                 |
        router and root route
                 |
        leaf route modules
          /             \
 shared UI components   pure feature/domain modules
                              |
                   domain types + Zod validation
```

- `src/start.ts`, `src/server.ts`, and the generated `src/routeTree.gen.ts` are the Start/server/router integration. Route files are filesystem-discovered; the TanStack plugin owns the generated tree.
- `src/routes/__root.tsx` provides global metadata, CSS, query/theme providers, error boundary, and the shared shell. Other `src/routes/*` files validate search input and compose route-specific content.
- `src/components/layout/`, `src/components/theme/`, and `src/components/ui/` hold shared shell, appearance, and shadcn/Radix primitives. Product-specific compositions remain outside the generic UI primitives.
- `src/lib/domain.ts` contains logical record types. `validation.ts` contains input schemas. `eligibility.ts`, `metrics.ts`, `opportunity-rules.ts`, and the search modules contain pure functions. These modules do not import React, routes, or UI.
- `src/lib/sample-data/` contains the explicitly marked demonstration fixture. `src/lib/opportunities.ts` exposes the read-only sample boundary. Other data modules currently provide validation or empty read-only boundaries, not a configured service or persistence layer.
- `src/**/*.test.ts(x)` tests pure rules, search contracts, providers, or route behavior. Keep tests near the module they cover.

Import direction is from routes/components toward domain helpers. Domain helpers may depend on domain types and validation; they must not depend on UI or route modules. There are no barrel files hiding these edges in the reviewed application modules, and no reverse imports from `src/lib/` into UI/routes were found.

## State and data flow

- Public filters are validated from URL search parameters so page state can be shared.
- TanStack Query is installed at the root; no live data service is configured.
- Browser storage is limited to the harmless appearance preference. Business records and private student data require the approved server/backend boundary.
- Opportunity examples are fixtures and cannot enter the verified publication/application path.

## Error handling and compatibility note

`src/start.ts` catches server middleware errors and returns a generic static 500 page while preserving framework errors carrying an HTTP status. `src/server.ts` dynamically imports the Start server entry and normalizes h3's generic swallowed SSR error response. The response body is generic; diagnostic detail is logged server-side.

`src/lib/error-capture.ts` is imported only by the server entry. It wraps process-level `console.error` and records the last captured error briefly because the current h3 response omits the original error. This is a compatibility shim, not product behavior. The single process-global capture can associate the wrong error with a concurrent failing request; replacing it requires a request-scoped hook supported by the installed Start/h3 versions and a regression test for concurrent SSR failures. No change is made until those framework behaviors can be verified.

`src/lib/lovable-error-reporting.ts` handles Lovable error telemetry in the root route and is not a model client. Keep the Lovable TanStack/Vite plugin and CSRF middleware; no backend/auth integration is currently active.

## Change rules

- Keep new route files thin and let TanStack generate the route tree.
- Add business rules as pure, typed functions with focused tests.
- Add service boundaries only when an actual second implementation or real backend exists.
- Keep server-only credentials and privileged work out of browser imports.
- Do not add student/admin/recruiter persistence until the approved backend, server authorization, and privacy policies are available.
