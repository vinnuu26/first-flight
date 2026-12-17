# Contributing

## Toolchain

Use Bun from the repository root; `bun.lock` is the authoritative lockfile.

```sh
bun install --frozen-lockfile
bun run lint
bun run typecheck
bun run format:check
bun run test
bun run build
```

`bun run format` writes changes. Review its diff before committing. Do not format or edit the generated route tree, `.lovable/` metadata, or schema/migration files. Preserve unrelated user work.

## Code boundaries

- Route files compose pages and validate URL search input; let the TanStack plugin generate `src/routeTree.gen.ts`.
- Keep domain rules pure and typed in `src/lib/`; add focused tests beside them.
- Keep generic shadcn primitives separate from Firstlight-specific components.
- Use only approved source data. Keep fictional examples labelled `sample`; do not add production-like local persistence or fake authentication.
- Keep private values in the approved secrets manager. Do not add a provider-specific environment contract before the provider is selected.

## Review and Git

- Run relevant checks and `git diff --check`; report any toolchain limitation accurately.
- Stage only files in the focused change. Preserve unrelated and untracked user work.
- Do not rewrite published history. Avoid force pushes, rebases, amended commits, squashes, resets, or cleaning the worktree.
- Keep Lovable's connected branch buildable and use focused commits.
