<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application architecture

- Keep the shared application shell and theme provider in the root route, with page content in leaf routes, so navigation and appearance remain consistent as approved phases are added.
- Define all visual roles in `src/styles.css` and use shadcn controls, so new screens inherit one accessible design system.
- Store only appearance preferences in browser storage; future user records and private files require a secured Cloud backend.
- Keep educational opportunity fixtures separate from UI and mark them as demonstrations; never treat fixtures as verified or application-ready records.
- Keep public search filters in validated URL parameters so homepage search, categories, and shareable results use one filtering contract.

## Visual system

The Firstlight design system lives entirely in `src/styles.css` and `src/lib/brand.ts`.

### Tokens (all in oklch — never hex or rgb)

| Token | Light | Dark | Purpose |
|---|---|---|---|
| `--background` | `oklch(0.985 0.008 85)` | `oklch(0.17 0.012 60)` | Page background |
| `--foreground` | `oklch(0.2 0.02 60)` | `oklch(0.955 0.012 85)` | Body text |
| `--primary` | `oklch(0.62 0.21 32)` | `oklch(0.66 0.19 35)` | Vermilion — buttons, links, accents |
| `--muted-foreground` | `oklch(0.52 0.028 65)` | `oklch(0.79 0.022 70)` | Secondary text (WCAG AA verified) |
| `--sun` | `oklch(0.95 0.06 95)` | `oklch(0.30 0.055 90)` | Sun-tint — chips, sample badges, highlights |
| `--peach` | `oklch(0.96 0.02 65)` | `oklch(0.26 0.03 55)` | Peach — section band backgrounds |
| `--ink` | `oklch(0.2 0.02 60)` | `oklch(0.955 0.012 85)` | Near-black — prep band, ink button |
| `--radius` | `1rem` | — | Card and control radius |
| `--shadow-soft` | two-layer | two-layer | Cards |
| `--shadow-lift` | two-layer heavier | two-layer heavier | Hover state |

### Type scale (@utility classes in styles.css)

| Class | Font | Size | Tracking |
|---|---|---|---|
| `text-display` | Inter Tight 600 | clamp(2.75–5.25rem) | −0.03em |
| `text-h1` | Inter Tight 600 | clamp(2–3.5rem) | −0.025em |
| `text-h2` | Inter Tight 600 | clamp(1.5–2.25rem) | −0.02em |
| `text-h3` | Inter Tight 600 | clamp(1.125–1.5rem) | −0.015em |
| `text-lead` | Inter | clamp(1–1.25rem) | 0 |
| `text-eyebrow` | Inter 600 | 0.6875rem | 0.08em, uppercase |
| `serif-accent` | Instrument Serif italic | inherited | 0 |

### Component variants

- **Button**: `default` (vermilion pill), `ink` (near-black pill), `outline` (pill), `secondary`, `ghost`, `link`, `destructive`
- **Badge**: `default`, `secondary`, `destructive`, `outline`, `sample` (sun-tint — always used for demonstration labels), `chip` (pill, muted border)
- **Card**: `rounded-[1rem]`, hairline border, `--shadow-soft`

### Sample-label rule

Every educational fixture, placeholder statistic, and illustrative element **must** carry a visible `<Badge variant="sample">` label or equivalent text. No invented numbers, company names, mentor names, salaries, placement rates or photos of people may appear without this label. The label is non-negotiable and must survive any redesign.
