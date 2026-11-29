# Firstlight — Campus careers

A student career platform built with TanStack Start + React 19, Tailwind v4 and shadcn/Radix. Firstlight connects students with verified internship and graduate opportunities once listings are confirmed. Current listings are clearly labeled educational demonstrations.

This project is built with [Lovable](https://lovable.dev).

## Development

You need Node.js ≥ 20 and npm.

```sh
git clone <this-repository-url>
cd <repository-name>
npm install
npm run dev
```

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint check |
| `npm run test` | Vitest test suite |

## Configuration

| Setting | Location |
|---|---|
| Brand name, tagline | `src/lib/brand.ts` — `BRAND` constant |
| Contact email | `src/lib/brand.ts` — `CONTACT_EMAIL` (set to `null` until confirmed) |
| Theme storage key | `firstlight-theme` in `localStorage` |
| Design tokens | `src/styles.css` — all in oklch, registered in `@theme inline` |

## Continue developing in Lovable

[Open in Lovable editor](https://lovable.dev/projects/fca4ea95-be11-4b9c-87dd-692559a1bb15)

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.
