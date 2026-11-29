# Firstlight — Roadmap

## Frontend revamp (complete)

- [x] Phase 0: Steering — `firstlight-identity.md` and `project-rules.md` created.
- [x] Phase 1: Design system — Firstlight palette (oklch), Inter Tight + Instrument Serif + Inter fonts, design tokens, type scale, button/badge/card/input reskin, no-flash dark mode, `BRAND` constant, `design.tsx` check page (deleted Phase 6).
- [x] Phase 2: Public pages — home, about, contact (with working form at the time), companies (empty state), opportunities (search, filter, detail), 13 demo entries across all 8 opportunity types, login/register UI, dashboard gate, interview prep.
- [x] Phase 3: Homepage — section components in `src/components/home/`, SVG sunrise hero with working three-field form, honesty strip, bento categories, latest opportunities, how-it-works, companies teaser, toolkit preview, prep band, final CTA, campus image removed from homepage bundle.
- [x] Phase 4: Opportunities — rebuilt card (stretched-link, monogram tile), sticky filter bar, type pills, active-filter chips, mobile Sheet filter, shadcn Alert demo notice, sun-arc empty state, detail page with breadcrumb + two-column layout + "Other samples".
- [x] Phase 5: Secondary pages — shared `PageHeader`, Companies editorial empty state + sample card, About two-column editorial + campus image (`loading="lazy"`, `decoding="async"`, `fetchPriority="low"`), Contact form removed — now `CONTACT_EMAIL` mailto/null pattern, CSS cleanup to ~90 KB.
- [x] Phase 6: Polish — design.tsx deleted, WCAG AA contrast fixed (dark muted-fg 0.65→0.79, dark primary 0.70→0.66), `prefers-reduced-motion` coverage extended, SVG favicon, SEO audit, docs updated.

**Pending contact email**: set `CONTACT_EMAIL` in `src/lib/brand.ts` once the address is confirmed (see Phase 3 notes in roadmap).

**Pending campus image compression**: replace `campus-welcome.png` (2.8 MB) with a WebP ≤200 KB via the Lovable asset uploader, then update `src/assets/campus-welcome.png.asset.json`.

---

## Product phases (not yet started)

- [ ] Phase 3 (product): Authentication — Supabase project connection, student registration/login, session management, protected routes, password reset.
- [ ] Phase 4 (product): Student profile — education, skills, resume upload (Supabase storage).
- [ ] Phase 5 (product): Student dashboard (live) — saved opportunities, application tracker, notifications, personalised matches.
- [ ] Phase 6 (product): Admin dashboard — manage students, companies, opportunities, announcements; real platform statistics.
- [ ] Phase 7: Verified opportunity listings — real companies, real application links, admin approval flow, RLS.
- [ ] Phase 8: AI features — resume analyzer, skill gap analyzer, CareerMate chatbot (using configured AI gateway).
- [ ] Phase 9: Interview prep (live) — full question banks, timers, company guides, performance tracking.

## Configuration notes

- Supabase: not yet connected. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env.local` to begin Phase 3 (product).
- AI gateway: requires `LOVABLE_API_KEY` (Lovable Cloud) or a user-provided key once a connector is chosen.
- Contact email: set `CONTACT_EMAIL` in `src/lib/brand.ts` — no other code change required.
