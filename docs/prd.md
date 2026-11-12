# Axsora.et — Product Requirements Document
**Version:** 0.1 (MVP) | **Date:** 2026-11-12 | **Status:** Draft — approved scope below

---

## 1. Problem Statement

Restaurants and hotels in Ethiopia print physical menus. When prices or items change, they cannot reprint — they paste white tape over the old price and overwrite it by hand. This destroys the perceived quality of the establishment and frustrates customers.

**Insight:** the printed QR code never needs to change. Only the digital menu behind it does.

## 2. Solution

A platform where restaurants:
1. Sign up and enter their menu (categories, items, prices).
2. Get a professionally designed digital menu page at `axsora.et/<slug>` with their logo and brand color.
3. Download a QR code that links to that page.
4. Print the QR **once**, place it on tables.
5. Edit any price/item from their dashboard — changes go live instantly. No reprinting, ever.

## 3. Goals & Non-Goals

### 3.1 Goals (MVP)
- A restaurant can sign up and publish a live digital menu in under 20 minutes.
- A customer can open the menu in under ~3 seconds on slow 3G by scanning a QR code, with zero login.
- Editing a price takes under 30 seconds from a phone.
- The menu supports Amharic and English.

### 3.2 Non-Goals (explicitly out of MVP)
- ❌ Online ordering, cart, payments (Telebirr/CBE)
- ❌ Table-specific QR codes
- ❌ Multiple branches per restaurant
- ❌ Multiple design templates (one excellent default only)
- ❌ Customer accounts, reviews, ratings
- ❌ Analytics dashboards (collect data, ship UI later)
- ❌ Mobile app (PWA covers it)

## 4. Personas

| Persona | Description | Primary device |
|---|---|---|
| **Restaurant IT admin** | Owner, manager, or designated staff who controls the restaurant's IT. Non-technical. | Phone or PC — dashboard must be fully usable on both |
| **Customer** | Guest at a table who scans the QR. No account, no patience for loading screens. | Any smartphone, poor connectivity |

## 5. Functional Requirements

### 5.1 Authentication & Onboarding
- **FR-1:** Sign up with email + password (Better Auth). Email verification.
- **FR-2:** Onboarding wizard after signup (3 steps):
  1. Restaurant details: name, slug, logo upload, brand color picker
  2. First category + first items (skippable — can add later)
  3. QR download screen with "print it once" instructions
- **FR-3:** Login / logout / password reset.

### 5.2 Dashboard (`axsora.et/dashboard`, auth required)
- **FR-4:** Dashboard is a single-place management UI, fully responsive (mobile + desktop).
- **FR-5:** Menu editor:
  - Create / rename / reorder / delete categories.
  - Create / edit / delete items: name, Amharic name (optional), description, price (ETB), availability toggle, photo (optional).
  - Availability toggle ("86'd item") must be one tap from the item list — no modal.
- **FR-6:** Restaurant settings: name, slug (changeable with old-slug redirect for 30 days), logo, brand color, description, phone, address, opening hours.
- **FR-7:** QR code page: large QR preview, download PNG (print resolution ~1000px), copy public link button.

### 5.3 Public Menu Page (`axsora.et/<slug>`, no auth)
- **FR-8:** Public page requirements:
  - Mobile-first, looks like a designed menu, not a spreadsheet.
  - Header: logo, restaurant name, description, phone, hours.
  - Language toggle: English / አማርኛ (persisted in localStorage, default English).
  - Categories as tabs or sticky anchor nav; items listed under categories.
  - Items show: name (both languages, if provided), description, price in ETB.
  - Unavailable items: visually dimmed with "Unavailable" badge, **not** hidden (keeps customer trust).
  - Brand color applied to accents (header background, category tabs, price text).
  - **FR-9:** PWA: menu data cached on first load; repeat opens work offline.
  - **FR-10:** Footer: "Powered by Axsora" (removed on Pro plan).
  - **FR-11:** Empty state: if restaurant has no items yet, show tasteful "Menu coming soon" page — never a blank page or error.

### 5.4 Slug rules
- **FR-12:** Slug format: lowercase letters, numbers, hyphens; 3–30 chars; unique; editable.
- **FR-13:** Reserved slugs (blocked at creation): `dashboard`, `app`, `api`, `login`, `signup`, `admin`, `www`, `axsora`.
- **FR-14:** On slug change, old slug 301-redirects for 30 days.

## 6. Data Model (Prisma)

```prisma
model User {
  id            String   @id @default(cuid())
  email         String   @unique
  name          String
  restaurants   Restaurant[]
}

model Restaurant {
  id            String   @id @default(cuid())
  slug          String   @unique
  name          String
  description   String?
  logoUrl       String?
  brandColor    String   @default("#1B4332") // hex
  phone         String?
  address       String?
  openingHours  String?
  plan          String   @default("free")    // free | pro
  ownerId       String
  owner         User     @relation(...)
  categories    Category[]
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

model Category {
  id            String   @id @default(cuid())
  restaurantId  String
  restaurant    Restaurant @relation(...)
  name          String
  nameAm        String?  // Amharic
  sortOrder     Int      @default(0)
  items         MenuItem[]
}

model MenuItem {
  id            String   @id @default(cuid())
  categoryId    String
  category      Category @relation(...)
  name          String
  nameAm        String?
  description   String?
  price         Decimal  // ETB
  photoUrl      String?
  available     Boolean  @default(true)
  sortOrder     Int      @default(0)
}
```

## 7. API (Hono, OpenAPI, zod)

All under `/api`, mounted in one central app file. Auth via `requireSession` middleware.

| Method | Endpoint | Auth | Notes |
|---|---|---|---|
| POST | `/api/auth/*` | — | Better Auth handlers |
| GET | `/api/restaurants/me` | session | Dashboard home data |
| PATCH | `/api/restaurants/me` | session | Settings incl. slug, brand color |
| GET | `/api/menu/categories` | session | |
| POST | `/api/menu/categories` | session | |
| PATCH | `/api/menu/categories/:id` | session | rename / reorder |
| DELETE | `/api/menu/categories/:id` | session | cascade-delete items (confirm in UI) |
| POST | `/api/menu/items` | session | |
| PATCH | `/api/menu/items/:id` | session | incl. `available` toggle |
| DELETE | `/api/menu/items/:id` | session | |
| POST | `/api/uploads/presigned-url` | session | Direct-to-storage upload |
| GET | `/api/public/:slug` | **none** | Public menu payload (cached, rate-limited) |

Public payload is a single denormalized shape: restaurant + categories + items, so the menu page needs exactly one request.

## 8. Design System

- **One default template.** The differentiator is that it looks premium out of the box — dark-green default (`#1B4332`), cream background, generous spacing, nice serif display font for restaurant name, clean sans for items.
- Restaurant-customizable: logo, brand color, cover photo (optional). Everything else is fixed.
- shadcn primitives for dashboard; public menu page is a custom layout (not dashboard UI).
- **Never edit global design tokens without explicit user approval.**

## 9. Non-Functional Requirements

| Requirement | Target |
|---|---|
| Public menu TTI on slow 3G | < 3s |
| Public menu payload | < 100KB (text menu, lazy images) |
| Image handling | Client-side compress to ≤ 800px WebP before upload |
| Uptime | Public menu pages are the product — prioritize read path |
| i18n | Full EN/AM for public page; dashboard EN only in MVP |
| SEO/social | OG tags on public page (name, logo) for link sharing |
| QR | Generated client-side from slug (no DB storage needed MVP) |

## 10. Monetization (build-ready, not built)

- **Free:** Axsora footer branding, ≤ 30 items, 1 category depth.
- **Pro (later):** no branding, unlimited items, extra customization.
- DB field `plan` already exists — no other billing work in MVP.

## 11. Build Order (vertical slices — each must run end-to-end before the next)

1. **Slice 0 — Skeleton:** repo init, Hono mounted at `/api`, Prisma + schema, Better Auth, shadcn, `bun run dev/lint/typecheck` all green.
2. **Slice 1 — Auth:** signup/login/onboarding wizard (restaurant created at the end).
3. **Slice 2 — Menu CRUD:** dashboard menu editor, categories + items, mobile-usable.
4. **Slice 3 — Public page:** `/axsora.et/<slug>` renders live menu, EN/AM toggle, PWA caching.
5. **Slice 4 — Identity + QR:** logo/brand color applied to public page, QR download, slug rules + redirects.
6. **Slice 5 — Polish:** empty states, OG tags, loading states, error pages (`apiError()` everywhere), slow-network QA.

**Verification gate per slice:** lint + typecheck + build pass; slice manually verified on a real phone over throttled 3G.

## 12. Edge Cases & Acceptance Criteria

- Slug collision → inline error suggesting alternatives.
- Deleting a category with items → confirmation dialog listing item count.
- Price = 0 → allowed ("Free"); negative price → blocked.
- Unavailable item → dimmed on public page, owner sees toggle state in editor.
- Restaurant with 0 items → "Menu coming soon" public page.
- Logo upload > 5MB → client-side rejection with message.
- Session expiry mid-edit → save attempt redirects to login, draft preserved in localStorage.
- Public API rate limit: 60 req/min/IP on `/api/public/*`.

## 13. Open Questions (non-blocking)

1. Free-tier item limit: 30 items reasonable for Ethiopian restaurants?
2. Should customers see photos prominently (gallery layout) or a compact text list? Decide in Slice 3 with a real restaurant's menu.
3. Ethiopia-hosted or cloud (Vercel + Supabase)? Latency vs. cost — validate in Slice 3.
