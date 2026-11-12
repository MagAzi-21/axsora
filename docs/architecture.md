# Axsora.et — Architecture Document
**Version:** 0.1 | **Date:** 2026-11-12 | **Companion:** `docs/prd.md`

---

## 1. System Overview

Single Next.js (App Router) application. All UI and the entire API ship as one deployable.
Hono runs inside Next.js via a single catch-all route and owns every `/api/*` endpoint.

```
┌──────────────────────────────────────────────────────────┐
│                     Next.js App                          │
│                                                          │
│  Public pages          Dashboard          API            │
│  /:slug  (no auth)     /dashboard/*       /api/* ──► Hono│
│       │                    │                    │        │
│       │ HTTP               │ HTTP               ▼        │
│       └──────────► betterFetch + zod ──► routes ──►      │
│                                          business-logic  │
│                                          repositories  │
│                                              │           │
│                                              ▼           │
│                                    PostgreSQL (Prisma)   │
│                                                          │
│  Storage: S3-compatible object store (presigned uploads) │
└──────────────────────────────────────────────────────────┘
```

**Core rule (from AGENTS.md):** client code never imports `api/` except through HTTP.
Even the public server components fetch via HTTP — no direct Prisma imports in `app/`.

## 2. Tech Stack & Rationale

| Layer | Choice | Why |
|---|---|---|
| Runtime / package manager | **Bun** | AGENTS.md hard requirement — never npm/yarn/pnpm |
| Framework | Next.js (App Router) | Public pages need SSR/OG tags; dashboard needs interactivity; one deployable |
| API | Hono `OpenAPIHono` + `@hono/zod-openapi` | Typed routes, auto OpenAPI, zod validation at the edge |
| DB / ORM | PostgreSQL + Prisma | AGENTS.md repositories pattern; Decimal money type |
| Auth | Better Auth | AGENTS.md requirement; email+password MVP |
| Server state | TanStack Query | AGENTS.md defaults: 1h staleTime/gcTime, no window-focus refetch |
| Client state | local `useState` (Zustand only if a real cross-component need appears) | AGENTS.md |
| Requests | `@better-fetch/fetch`, always `throw: true` + `output:` zod schema | AGENTS.md |
| Forms | react-hook-form + zodResolver | AGENTS.md |
| UI | shadcn primitives + `cn()` + CVA | AGENTS.md |
| QR | `qrcode` lib, generated client-side from slug | Slug never changes → QR never needs storage |
| Storage | S3-compatible (Cloudflare R2 or Supabase Storage) + presigned URLs | AGENTS.md: server never proxies large files |
| i18n (public page) | Manual EN/AM dictionary | Two languages only — no i18n framework needed |

## 3. Repository Structure

```
src/
├── app/                          # Next.js App Router — NO business logic here
│   ├── [slug]/page.tsx           # public menu page (server component)
│   ├── dashboard/                # protected dashboard pages
│   ├── login/  signup/           # auth pages
│   └── api/[...route]/route.ts   # single Hono catch-all
├── modules/
│   ├── auth/                     # Better Auth wiring + auth pages/components
│   ├── restaurants/              # restaurant profile, settings, QR, onboarding
│   ├── menu/                     # categories + items (CRUD) AND public read endpoint
│   ├── public_menu/              # public menu page UI (components + fetcher only)
│   └── uploads/                  # presigned URL issuance
├── shared/
│   ├── ui/                       # shadcn primitives (button, input, dialog, table...)
│   ├── api/                      # betterFetch instance, apiError(), ErrorSchema
│   └── types/                    # cross-module DTOs (ErrorSchema, IDs, enums)
└── lib/
    ├── prisma.ts                 # singleton Prisma client
    ├── auth-server.ts            # cached getServerSession()
    └── storage.ts                # S3 presign client (server only)
```

**Banned inside modules** (AGENTS.md): `lib/`, `utils/`, `helpers/`, `data/`, `common/`, `shared/`.

## 4. Module Map & Boundaries

| Module | Owns | Exposes |
|---|---|---|
| `auth` | Better Auth client/server instances, login/signup pages | `auth-client.ts`, `getServerSession()` |
| `restaurants` | Profile CRUD, slug logic + redirects, settings page, onboarding wizard, QR page | `/api/restaurants/*`, dashboard settings UI |
| `menu` | Categories + items CRUD; **public read endpoint** `GET /api/public/:slug` | `/api/menu/*`, `/api/public/*`, menu editor UI |
| `public_menu` | Public menu page components, EN/AM toggle UI, PWA shell | nothing backend — fetches via HTTP only |
| `uploads` | Presigned URL issuance, key convention (`pending/` → promote on save) | `/api/uploads/presigned-url` |
| `shared` | shadcn UI, fetch instance, error shape | imported by all modules |
| `lib` | Prisma, server session, storage client | imported by api layers only |

Boundary notes:
- `public_menu` never imports `menu/` internals — it has its own fetcher with a zod
  schema **manually kept in sync** with the server's public payload schema (AGENTS.md rule).
- Only `shared/` and `lib/` are shared. Code needed by 2+ modules goes there.
- Feature modules never import each other.

## 5. Request Flows

### 5.1 Dashboard write (e.g., update item price)
```
Component → use-menu-update-item.ts → menu-update-item.ts (betterFetch, zod-validated)
→ PATCH /api/menu/items/:id → requireSession → route (parse, c.req.valid)
→ business-logic (owns restaurant via session; enforces rules)
→ repository (Prisma update) → response
→ onSuccess: swap row, onSettled: invalidate query keys + revalidate public page
```
Optimistic update per AGENTS.md: `onMutate` snapshot + temp row, `onError` rollback.

### 5.2 Public read (the hot path)
```
Customer scans QR → GET /:slug (server component)
→ public_menu fetcher (betterFetch server-side, zod parse)
→ GET /api/public/:slug (no auth) → business-logic (slug lookup, published fields only)
→ repository (Prisma, single include query) → denormalized payload
Cache stack (in order):
  1. TanStack Query (client nav) — staleTime 1h per AGENTS.md defaults
  2. Next.js fetch cache — revalidate tag `menu:<slug>`
  3. CDN — `s-maxage=60, stale-while-revalidate=300` on the API response
  4. PWA service worker — repeat visits work fully offline
Invalidation: any menu mutation calls revalidateTag(`menu:<slug>`)
```

## 6. Data Architecture

- **Multi-tenant from day one:** every repository query is scoped by `restaurantId`
  taken from the session (writes) or slug (public read). No global queries.
- **Money:** `Decimal` in Prisma, zod `z.number()` at API edges; format ETB only at
  render time. Never float, never string arithmetic.
- **Slug → old-slug redirect:** `SlugRedirect` table `{ slug, restaurantId, expiresAt }`;
  public route checks exact slug, then redirect table (30-day window), then 404.
- **Soft-delete:** none in MVP. Deletes are hard deletes with confirm dialogs.
- **Availability:** `available` boolean toggle — the single most-used write; one tap,
  no modal, optimistic.

## 7. Auth Architecture (three layers, Better Auth)

1. **Client instance** — `auth-client.ts` (Better Auth client).
2. **Server session** — cached `getServerSession()` in `lib/auth-server.ts`, reused by
   Hono middleware.
3. **API middleware** — `requireSession` (401) / `requireOwner` (403, checks
   `restaurant.ownerId === session.user.id`) as Hono middleware on protected routes.

Session cookies come from Better Auth — nothing hand-rolled.

## 8. Storage & Uploads

- Client requests presigned URL → uploads bytes directly to S3-compatible storage (XHR
  if progress needed) → client-side image compression to ≤800px WebP before upload.
- Key convention: `pending/<restaurantId>/<uuid>.webp` on upload; promoted to
  `menus/<restaurantId>/<uuid>.webp` only after the DB save succeeds. Ownership checked
  on every key.
- Public menu lazy-loads images (`<Image>` with placeholder) — text menu must render
  under 100KB.

## 9. Public Menu Page (`/:slug`)

- **Server component** for first load (SEO + OG tags + fast TTFB); client components for
  language toggle and category nav.
- **i18n:** dictionary object `{ en: {...}, am: {...} }`; item names use `name` / `nameAm`
  fields; choice persisted in `localStorage`.
- **PWA:** minimal service worker caching the menu payload by slug + shell assets;
  repeat scans work offline. (next-pwa or hand-rolled — decide in Slice 3.)
- **Route conflict rule:** static segments (`/dashboard`, `/login`, ...) win over the
  `[slug]` dynamic segment in Next.js; the reserved-slug list (PRD FR-13) is a second
  layer of defense.
- **Never a blank page:** empty restaurant → "Menu coming soon" state.

## 10. API Conventions

- Every endpoint declared with `createRoute`: `method`, `path`, `tags`, `request`,
  `responses` zod schemas.
- Schemas in `modules/*/api/types/*.ts` with `z` + `.openapi()`; handlers use
  `c.req.valid("json")`.
- All errors via shared `apiError()` + `ErrorSchema`; validation failures → 400
  `VALIDATION_ERROR`; public read → 404 `NOT_FOUND`.
- Rate limit: 60 req/min/IP on `/api/public/*` (middleware; in-memory for MVP,
  Upstash when multi-instance).
- Client zod schemas manually mirror server schemas — keep identical, diff on review.

## 11. Naming (resolve the AGENTS.md ambiguity once)

- Files/folders/DB columns/JSON keys: **snake_case** (`menu_item.ts`, `brand_color`).
- TS variables/functions/hooks: **camelCase** per ecosystem (`useMenuUpdateItem`).
- Components: **PascalCase** (`MenuItemRow.tsx`).
- State this in the repo's `AGENTS.md` so the AI coder stops mixing.

## 12. Deployment

| Piece | MVP choice | Notes |
|---|---|---|
| App | Vercel | zero-ops; revisit if Ethiopia latency hurts (see PRD §13.3) |
| DB | Neon Postgres (or Supabase) | connection pooling via Prisma Accelerate or `pgbouncer` string |
| Storage | Cloudflare R2 | no egress fees — matters for menu images |
| Env vars | `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `S3_*` | never committed; `.env.example` checked in |

If real-user measurements (Slice 3, throttled 3G in Addis) show >3s TTI, the
migration path is a single-region VPS (Hetzner/Fly.io) — the app has no Vercel-specific
lock-in beyond the fetch cache, which is swappable.

## 13. Verification (per slice, before moving on)

```bash
bun run lint        # zero warnings
bun run typecheck   # strict, no any / never
bun run build       # production build green
```

Plus manual gate: slice verified on a real phone over throttled 3G (public path) and
in a mobile viewport (dashboard).

## 14. What This Architecture Deliberately Excludes (MVP)

- No microservices, no separate API package, no monorepo tooling.
- No WebSocket/realtime (TanStack Query + revalidate is enough for menu edits).
- No background workers (image conversion is client-side).
- No feature flags, no A/B framework.
- No billing code — `restaurant.plan` column is the only seam for later.
