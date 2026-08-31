# AI Hub Gratuito

A free, searchable hub of AI tools, built with [Next.js](https://nextjs.org) (App Router) and TypeScript.

## Getting started

```bash
npm ci        # install exact dependencies from package-lock.json
npm run dev   # start the dev server on http://localhost:3000
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server on port 3000. |
| `npm run build` | Create an optimized production build. |
| `npm run start` | Serve the production build. |
| `npm run lint` | Run ESLint (`next lint`). |
| `npm run typecheck` | Type-check the project with `tsc --noEmit`. |

## API

`GET /api/tools?q=<query>&category=<category>` returns the filtered tool catalog as JSON.

## Project layout

- `app/` — App Router pages, layout, and the `/api/tools` route handler.
- `lib/tools.ts` — the tool catalog and filtering logic (shared by UI and API).
