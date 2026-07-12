# Wood & Co — Frontend (wood-client)

Next.js (App Router, TypeScript, Tailwind v4) public site + admin CMS for Wood & Co.

## Setup

```bash
npm install
cp .env.example .env.local   # point at your running backend
npm run dev                   # http://localhost:3000
```

Requires the backend (`wood-server`) running — see its README for setup. Demo login: whatever `ADMIN_EMAIL` / `ADMIN_PASSWORD` were seeded on the backend (defaults in its `.env.example`).

## Environment variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Base URL of the backend API, including its `/api` prefix, e.g. `http://localhost:4000/api` |

This is the only env var the frontend needs — it's public (`NEXT_PUBLIC_`) because both server components and the browser use it directly.

## Database

No database on the frontend — all content is fetched from the backend API. See `wood-server`'s README for schema/migrations/seed.

## Architecture

**Layered, UI never calls `fetch` directly:**

- `lib/http/client.ts` — the single fetch wrapper (`httpClient`). Injects the in-memory access token as a Bearer header, retries once on a 401 by calling `/auth/refresh` (cookie-based, deduped so concurrent 401s share one refresh call), and throws a typed `ApiError` on failure.
- `lib/api/*.api.ts` — one module per resource (`auth`, `homepage`, `services`, `products`, `product-images`, `uploads`). Only these files import `httpClient`.
- `lib/types/*.ts` — shared interfaces mirroring the backend's response DTOs.
- `lib/validation/validators.ts` — plain functions (`isEmail`, `minLength`, `isUrl`) reused across `react-hook-form` forms. No zod.
- `hooks/*.ts` — client-side data/mutation hooks (`useServices`, `useUpdateHero`, ...) owning loading/error state as a `{ status: 'idle'|'loading'|'success'|'error' }` union. Built on a small shared `useMutation` helper.
- `components/ui/` — presentational primitives (`Button`, `Input`, `TextArea`, `ImageUploader`, `ConfirmDialog`, `Toast`) composed everywhere else, never restyled ad hoc.
- `components/public/` and `components/dashboard/*/` — feature components, feature-first foldered (e.g. `app/dashboard/services/page.tsx` pairs with `components/dashboard/services/`).

**Public homepage** (`app/(public)/page.tsx`) is a Server Component: it calls `homepageApi.get()`, `servicesApi.list()`, `productsApi.list()` in one `Promise.all` and passes plain data down as props. Fetches use `next: { revalidate: 60 }` — a deliberate tradeoff of up-to-60s-stale content in exchange for shared caching, instead of `cache: 'no-store'` which would hit the DB on every request (see the comment in `lib/api/homepage.api.ts`).

**Auth flow:**

1. `/login` — `react-hook-form` with built-in rules (`required`, plus `validators.isEmail`/`minLength(8)`), inline field errors, and a top-level banner surfacing `ApiError.message` on a failed login.
2. On success the access token + user are kept in a module-scoped variable (`lib/auth/session.ts`) — deliberately never in `localStorage`, so it's invisible to XSS and is simply gone on a hard refresh (traded for the refresh-cookie flow below).
3. `src/proxy.ts` (Next.js 16 renamed `middleware.ts` → `proxy.ts`) guards `/dashboard/:path*` by checking whether the refresh cookie exists, redirecting to `/login` if not.
4. The dashboard layout eagerly calls `/auth/refresh` on mount if there's no in-memory session yet (e.g. after a hard reload), so the access token and current user populate immediately instead of waiting for the first authenticated request to lazily trigger it.
5. Any authenticated request that gets a 401 (expired access token) is silently retried once after a refresh — the user never sees it.

**Image reorder:** `hooks/useProductImages.ts` reorders the local list optimistically, calls the reorder endpoint, and rolls back to the previous order (with a toast) if the request fails — built for `@dnd-kit/sortable`'s drag grid in `components/dashboard/products/ProductImagesGrid.tsx`.

## Deployment

- Deploy as-is to Vercel (zero-config for Next.js App Router).
- Set `NEXT_PUBLIC_API_URL` to the deployed backend's public URL (including `/api`) in the Vercel project's environment variables.
- The backend's `images.remotePatterns` allowance and `dangerouslyAllowLocalIP` dev-only flag (see `next.config.ts`) mean uploaded-image previews only need extra config if the deployed API is itself on a non-standard host — update `remotePatterns` to match.

## AI tools used

Built with Claude Code (Claude Sonnet 5), driving the full frontend from the implementation spec: scaffolding, the `httpClient`/API/hooks/types layers, the public homepage, login + `proxy.ts` guard, and the dashboard CRUD + drag-and-drop image reorder — including catching and fixing two real bugs found via live browser testing (an `httpClient` empty-response-body parsing bug that broke DELETE, and edit forms leaking entity `id`/extra fields past the backend's DTO whitelist).

## Time spent

~1 session, agent-driven end-to-end implementation with iterative live testing in a real browser against the running backend.
