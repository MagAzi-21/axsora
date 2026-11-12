# Axsora.et — Database Document
**Version:** 0.1 | **Date:** 2026-11-12 | **Companion:** `docs/prd.md`, `docs/architecture.md`
**DB:** PostgreSQL via Prisma | **ORM access:** repositories only (AGENTS.md — Prisma never leaves the repository layer)

---

## 1. Entity Relationship Overview

```
User 1─────∞ Restaurant 1─────∞ Category 1─────∞ MenuItem
                      │
                      └─────∞ SlugRedirect

User 1─────∞ Session
User 1─────∞ Account          (Better Auth)
Verification                  (Better Auth)
```

Multi-tenant rule: every query is scoped by `restaurantId` (writes, via session) or
`slug` (public read). There are no cross-restaurant queries in the MVP.

---

## 2. Complete Prisma Schema

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ─────────────────────────────────────────────
// Better Auth tables (required — do not rename fields)
// ─────────────────────────────────────────────

model User {
  id            String    @id @default(cuid())
  name          String
  email         String    @unique
  emailVerified Boolean   @default(false)
  image         String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  sessions      Session[]
  accounts      Account[]
  restaurants   Restaurant[]
}

model Session {
  id        String   @id
  expiresAt DateTime
  token     String   @unique
  ipAddress String?
  userAgent String?
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Account {
  id                    String    @id
  accountId             String
  providerId            String
  userId                String
  user                  User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  accessToken           String?
  refreshToken          String?
  idToken               String?
  accessTokenExpiresAt  DateTime?
  refreshTokenExpiresAt DateTime?
  password              String?   // set for email+password accounts
  createdAt             DateTime  @default(now())
  updatedAt             DateTime  @updatedAt

  @@unique([providerId, accountId])
}

model Verification {
  id         String   @id
  identifier String
  value      String
  expiresAt  DateTime
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt

  @@unique([identifier, value])
}

// ─────────────────────────────────────────────
// Axsora domain tables
// ─────────────────────────────────────────────

model Restaurant {
  id            String   @id @default(cuid())
  slug          String   @unique
  name          String
  description   String?
  logoUrl       String?
  brandColor    String   @default("#1B4332")        // hex, validated at API edge
  coverPhotoUrl String?
  phone         String?
  address       String?
  openingHours  String?
  plan          String   @default("free")           // free | pro  (billing seam, MVP = free only)
  isPublished   Boolean  @default(false)            // true after onboarding completes
  ownerId       String
  owner         User     @relation(fields: [ownerId], references: [id], onDelete: Cascade)
  categories    Category[]
  slugHistory   SlugRedirect[]
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  @@index([ownerId])
}

model SlugRedirect {
  id           String    @id @default(cuid())
  slug         String    @unique                  // the OLD slug
  restaurantId String
  restaurant   Restaurant @relation(fields: [restaurantId], references: [id], onDelete: Cascade)
  expiresAt    DateTime                            // now + 30 days, written at slug change
  createdAt    DateTime  @default(now())

  @@index([restaurantId])
}

model Category {
  id            String   @id @default(cuid())
  restaurantId  String
  restaurant    Restaurant @relation(fields: [restaurantId], references: [id], onDelete: Cascade)
  name          String                                // e.g. "Main Dishes"
  nameAm        String?                               // e.g. "ዋና እንጀራ" (optional)
  sortOrder     Int      @default(0)
  items         MenuItem[]
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  @@unique([restaurantId, name])                    // no duplicate category names per restaurant
  @@index([restaurantId, sortOrder])
}

model MenuItem {
  id            String   @id @default(cuid())
  categoryId    String
  category      Category @relation(fields: [categoryId], references: [id], onDelete: Cascade)
  name          String
  nameAm        String?
  description   String?
  price         Decimal  @db.Decimal(10, 2)          // ETB, max 99,999,999.99
  photoUrl      String?
  available     Boolean  @default(true)             // one-tap "86'd" toggle
  sortOrder     Int      @default(0)
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  @@index([categoryId, sortOrder])
  @@index([categoryId, available])
}
```

---

## 3. Field Decisions (why, not just what)

| Decision | Rationale |
|---|---|
| `Decimal(10,2)` for price | Never float for money. ETB has 2 decimal places (birr/cents). Zod validates ≥ 0 at the API edge. |
| `nameAm` optional everywhere | Bilingual MVP without forcing restaurants to type Amharic. Public page falls back to `name` when `nameAm` is null. |
| `available` flag, not deleted/hidden | Trust: dimmed + badge beats silently removing items. Also the most frequent write — deserves an index and a one-tap UI. |
| `sortOrder` Int on Category and MenuItem | Drag-to-reorder without fragile array-over-wire updates. Reorder = rewrite sortOrders in one transaction. |
| Hard deletes (no `deletedAt`) | MVP simplicity. Confirm dialogs in UI. Revisit if restaurants complain about accidental deletions. |
| `SlugRedirect` as a table, not a column | A restaurant may change slugs more than once; each old slug needs its own 30-day TTL row. |
| `isPublished` gate | A half-filled menu must never go public. Onboarding completion flips it; public route 404s (`Menu coming soon` state per PRD FR-11 uses a separate flag path — see §6). |
| `plan` as a String, not enum | Billing is post-MVP; a plain column is the cheapest seam. Constrain at the zod/API layer for now. |
| No `menuId` level | MVP = exactly one menu per restaurant. If multi-menu ever ships (breakfast/dinner), Category gains a `menuId` — the shape already fits. |

---

## 4. Indexes & Constraints

| Index | Serves |
|---|---|
| `Restaurant.slug` @unique | Public route lookup — the hottest query in the system |
| `Restaurant.ownerId` | Dashboard: "my restaurant(s)" |
| `SlugRedirect.slug` @unique | Redirect resolution on public read |
| `Category(restaurantId, sortOrder)` | Public payload: categories in display order, one query |
| `Category @@unique(restaurantId, name)` | Data hygiene — no duplicate categories |
| `MenuItem(categoryId, sortOrder)` | Items in display order within a category |
| `MenuItem(categoryId, available)` | Owner dashboard "unavailable" filtering |

Deliberately **no** index on `MenuItem.price`, `name`, etc. — no search in MVP.

---

## 5. The Hot Query

Public menu read — one round trip, used by every customer scan:

```prisma
// repositories/menu.ts
const restaurant = await prisma.restaurant.findUnique({
  where: { slug },
  include: {
    categories: {
      orderBy: { sortOrder: "asc" },
      include: {
        items: { orderBy: { sortOrder: "asc" } },
      },
    },
  },
})
```

Business-logic layer then: checks `isPublished` → checks `SlugRedirect` if not found →
maps to the public DTO (published fields only — never `ownerId`, owner email, `plan`).

---

## 6. Workflow: Migrations & Seeding

```bash
# iterate locally
bunx prisma migrate dev --name add_menu_items      # creates + applies migration

# deploy (CI)
bunx prisma migrate deploy

# client regeneration (after any schema change)
bunx prisma generate

# seed a demo restaurant
bun run db:seed
```

`package.json` script: `"db:seed": "bun run prisma/seed.ts"`

### Seed content (`prisma/seed.ts`)
One demo restaurant: `slug: "demo-kitchen"`, 3 categories (Breakfast / Main Dishes /
Drinks), 8–10 items with both EN and AM names, realistic ETB prices (35–450), one
deliberately unavailable item, logo + brand color set. Seed is idempotent
(`upsert` on slug) so it can run on every fresh dev database.

### Demo credentials
`owner@axsora.et` / `Demo1234!` — created by seed, documented in README, **never** in prod.

---

## 7. Data Retention & Ops (MVP-appropriate)

| Concern | Policy |
|---|---|
| Backups | Neon/Vercel Postgres automated daily backups; PITR if the plan offers it |
| Slug redirects | `expiresAt` rows are simply ignored after expiry; a monthly cron (`bun run db:prune`) deletes expired rows — optional, harmless if skipped |
| Photo orphans | Object-store orphans (pending/ keys never promoted) cleaned by storage lifecycle rule: auto-delete `pending/` after 7 days |
| Session expiry | Handled by Better Auth (`expiresAt`); stale rows pruned by its own mechanism |

---

## 8. Scaling Notes (read now, act later)

- **First wall:** public-read QPS. Answer is more aggressive caching (architecture §5.2),
  not new tables. Payload is denormalized precisely so the read is one query.
- **Second wall:** photo volume. R2 has no egress fees; DB is untouched by image bytes.
- **Third wall:** multi-branch. `Restaurant` gains a `parentRestaurantId` self-relation;
  nothing else changes structurally.
- **If search ever ships:** add Postgres `pg_trgm` index on `MenuItem.name` before
  reaching for Elasticsearch. Almost certainly never needed at this scale.
