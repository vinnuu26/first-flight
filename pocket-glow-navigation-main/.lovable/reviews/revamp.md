# Frontend revamp — completion report

## Implemented

**Phase 0 — Steering**
Created `.kiro/steering/firstlight-identity.md` and `.kiro/steering/project-rules.md` with `inclusion: always`. Identity covers palette (all oklch), typography, shape, motion, voice and sample-labeling rules. Rules cover stack, git discipline, route tree, design tokens, opportunity fixtures, search contract and definition of done.

**Phase 1 — Design system**
- Brand renamed to Firstlight via `src/lib/brand.ts` (`BRAND` + `CONTACT_EMAIL` constants).
- Fonts: Inter Tight 600 (display), Instrument Serif italic (accent), Inter (body) — loaded via `<link>` with `display=swap`.
- Palette: full oklch token set with `--sun`, `--peach`, `--ink`, `--shadow-soft`, `--shadow-lift`. `--radius: 1rem`.
- Type scale: `text-display/h1/h2/h3/lead/eyebrow` + `serif-accent` as `@utility` classes.
- Components: button (vermilion pill, `ink` variant), badge (`sample`, `chip`), card (1rem radius, shadow-soft), input (2px ring).
- No-flash dark mode: inline script + `firstlight-theme` storage key with legacy key migration.
- ThemeProvider updated; 3 theme tests pass.

**Phase 2 — Public pages (original)**
App shell, navigation, all public routes, 13 fixture opportunities across 8 types, login/register UI, dashboard gate, interview prep with 6 categories.

**Phase 3 — Homepage**
Split into 9 section components in `src/components/home/`. SVG sunrise hero with working three-field search form (navigates to `/opportunities` with validated params). Campus image removed from homepage bundle. Reveal wrapper with IntersectionObserver (SSR-safe, reduced-motion aware).

**Phase 4 — Opportunities**
Rebuilt card: stretched-link, monogram tile (sun/peach variant), single focusable element. List page: sticky filter bar, desktop type pills, active-filter chip removal, mobile Sheet filter with active badge, shadcn Alert demo notice, `pendingComponent` skeletons, sun-arc empty state. Detail page: breadcrumb, monogram header, two-column layout, sticky "At a glance" card, "Other samples" row, calm no-apply panel.

**Phase 5 — Secondary pages**
Shared `PageHeader` component. Companies: editorial empty state + sample card. About: two-column editorial, three-principle section with serif numerals, campus image (`loading="lazy" decoding="async" fetchPriority="low"`). Contact: form removed, `CONTACT_EMAIL` null/set branching (mailto button activates on a single constant change).

**Phase 6 — Polish and handover**
- `design.tsx` deleted.
- WCAG AA contrast fixed: dark `--muted-foreground` raised to `oklch(0.79 0.022 70)` (5.12:1); dark `--primary` lowered to `oklch(0.66 0.19 35)` (4.68:1 for button text).
- `prefers-reduced-motion` coverage extended to all transitions.
- SVG favicon (`public/favicon.svg`) + `dns-prefetch` added.
- README, roadmap and AGENTS updated.

## Files changed (Phases 0–6, representative list)

| File | Change |
|---|---|
| `src/lib/brand.ts` | BRAND + CONTACT_EMAIL constants |
| `src/lib/public-metadata.ts` | Uses BRAND.name |
| `src/styles.css` | Full design system: tokens, type scale, component CSS; 102.9 KB → 90.7 KB compiled |
| `src/routes/__root.tsx` | Fonts, no-flash script, SVG favicon, dns-prefetch |
| `src/routes/index.tsx` | Renders 9 home section components only |
| `src/components/home/` | 10 section components + reveal.tsx |
| `src/components/opportunity-card.tsx` | Rebuilt with stretched-link + monogram |
| `src/components/opportunity-search.tsx` | CSS class names updated |
| `src/components/opportunities/` | 4 new components + test |
| `src/components/layout/page-header.tsx` | Shared PageHeader |
| `src/routes/companies.tsx` | Editorial empty state |
| `src/routes/about.tsx` | Full editorial layout |
| `src/routes/contact.tsx` | Form removed, mailto pattern |
| `src/routes/opportunities.index.tsx` | Full list redesign |
| `src/routes/opportunities.$id.tsx` | Full detail redesign |
| `src/routes/design.tsx` | **Deleted** |
| `public/favicon.svg` | SVG Firstlight mark |
| `README.md` | Updated |
| `roadmap.md` | Updated with revamp phases |
| `AGENTS.md` | Visual system section added |
| `.kiro/steering/firstlight-identity.md` | Created |
| `.kiro/steering/project-rules.md` | Created |

## Verification

- **Lint**: 0 errors, 7 pre-existing warnings in unmodified shadcn files.
- **Tests**: 28/28 pass across 6 test files.
- **Build**: client + SSR + Nitro all pass. CSS bundle 90.7 KB.
- **Contrast**: all text/UI pairs pass WCAG AA in both themes (see AGENTS.md token table for corrected dark values).
- **Motion**: all transitions and animations off under `prefers-reduced-motion`.
- **No-flash**: dark mode set before first paint via inline script.

## Known issues and open items

1. **Campus image (2.8 MB PNG)**: cannot be compressed from this environment — requires a Lovable asset upload. Mitigated with `loading="lazy" decoding="async" fetchPriority="low"`. Image absent from homepage bundle.
2. **Contact email**: `CONTACT_EMAIL = null` in `brand.ts`. Set to a verified address when available — no other code change required.
3. **Authentication**: not yet connected (Phase 3 product). Login/register forms validate client-side only.
4. **Lighthouse**: not runnable from this environment (no headless Chrome). Target ≥90 for performance, accessibility, best practices, SEO.
5. **routeTree.gen.ts**: auto-generated by the router plugin on build; `design.tsx` deletion is reflected on the next build.
