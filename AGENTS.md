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

For current setup, module boundaries, and release blockers, see `README.md`, `docs/engineering/architecture.md`, `docs/engineering/contributing.md`, and `docs/operations/pilot-readiness.md`.
