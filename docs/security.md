# Axsora.et — Security Document
**Version:** 0.1 | **Date:** 2026-11-12 | **Companion:** `docs/prd.md`, `docs/architecture.md`, `docs/database.md`
**Posture:** defense in depth on the write path, hardening on the public read path, honest MVP limits listed in §11.

---

## 1. Threat Model (who attacks what, and why)

| Asset | Threat | Likelihood | Impact |
|---|---|---|---|
| Restaurant menu data | Rival restaurant defaces/vandalizes another's menu | High (local competition is real) | Medium |
| Owner account | Credential takeover → menu hijack | Medium | High |
| Public API | Scraping / enumeration of slugs, price scraping at scale | Medium | Low |
| Uploads | Storage abuse: malware upload, key guessing, bandwidth burn | Medium | Medium |
| Customer data | — | — | **None collected: no customer accounts, no tracking in MVP** |
| Owner PII | Email + phone leak | Low | Medium |

The #1 rule that follows from this: **every write must prove restaurant ownership.** Not
"is logged in" — "owns *this* restaurant."

---

## 2. Authentication (Better Auth — nothing hand-rolled)

- Email + password only in MVP. Passwords hashed by Better Auth (scrypt) — we never
  see or store plaintext.
- `BETTER_AUTH_SECRET`: 32+ char random, in env only, rotated if ever exposed.
- Sessions: opaque tokens in httpOnly cookies — **never** in localStorage, never in URLs.
- Cookie flags: `httpOnly`, `sameSite=lax`, `secure` in production.
- Email verification required before onboarding completes (PRD FR-1) — blocks
  throwaway signups burning storage.
- Password reset tokens: Better Auth built-in, single-use, time-boxed. Do not customize.

## 3. Authorization — the core enforcement

Every protected route follows this exact chain (Hono middleware):

```
requireSession          → 401 if no valid session
requireOwner(restaurantId from body/params)
                        → 403 if session.user.id !== restaurant.ownerId
```

Rules:
- `requireOwner` loads the restaurant **by id from the request**, not by trusting a
  client-supplied `ownerId`. Clients never send `ownerId`; the server derives it.
- All queries scoped by `restaurantId` derived server-side (see database.md §1).
  No endpoint accepts an arbitrary `restaurantId` and operates on it.
- The public endpoint `GET /api/public/:slug` returns the **published-fields DTO only**
  (name, slug, menu, logo, colors, contact). Never: `ownerId`, owner email, `plan`,
  timestamps, internal ids beyond what's needed.

Enforced in code review by one question: *"where does this restaurantId come from?"*

## 4. Public Read Path Hardening

- Rate limit: 60 req/min/IP on `/api/public/*` (middleware; in-memory single-instance
  for MVP, Upstash Ratelist before going multi-instance).
- Slug enumeration is acceptable (menus are public by design) but:
  - 404 responses are uniform — no "slug exists but unpublished" signal. A draft
    restaurant and a nonexistent slug return the identical response.
  - No directory/listing endpoint exists. There is no `GET /api/public/restaurants`.
- `SlugRedirect` lookups respect `expiresAt` — expired slugs 404, no info leak about
  past slugs.

## 5. Input Validation & Injection

- **Every** API input validated by zod at the route (`c.req.valid("json")`). Unknown
  keys stripped (`z.strictObject()` where feasible).
- Prisma parameterized queries only — Prisma client is the only DB interface and it is
  never passed raw strings. No `$queryRaw` in MVP.
- Output validated too: every betterFetch call has an `output:` zod schema
  (`throw: true`), so a malformed server response fails loudly at the client, not
  silently in the UI.
- Slug validation: `^[a-z0-9][a-z0-9-]{2,29}$`, checked against the reserved list
  (PRD FR-13) at both create and rename.
- `brandColor`: strict `^#[0-9a-fA-F]{6}$` — a color value lands in inline styles, so
  it must be a literal hex string, never free text.

## 6. XSS / Content Injection

- React escapes rendered text by default — never use `dangerouslySetInnerHTML` for
  menu data. No exceptions; the linter flags it.
- Restaurant names/descriptions with `<script>` are stored fine and rendered as inert
  text.
- **CSP** (set in `next.config`): `default-src 'self'`; `img-src 'self' data: https:`
  (menu photos from R2 + QR data-URLs); `style-src 'self' 'unsafe-inline'` (brand color
  inline styles — the known, accepted looseness); no `script-src unsafe-inline` in prod.
- All other security headers via Next.js defaults: `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`
  (or frame-ancestors CSP equivalent).

## 7. CSRF

- Cookie-based auth + `sameSite=lax` cookies covers the realistic MVP vectors.
- Mutations are JSON (not form-encoded) and zod-validated; cross-origin simple
  requests can't set `Content-Type: application/json` without a CORS preflight, which
  we do not grant (`Access-Control-Allow-Origin` is same-origin only).
- Dashboard and API are same-site; no cross-origin CORS config in MVP.

## 8. File Upload Security

- Flow per architecture.md §8: presigned URL → direct-to-storage → promote key on save.
- Server validates at presign time: extension allowlist (`.webp` only after client-side
  conversion), max size 2MB, key prefix `pending/<restaurantId>/`, and the restaurant
  exists and belongs to the requester.
- Presign TTL: 10 minutes, unique key per request.
- Ownership: presigned PUTs are only for keys under the requester's `restaurantId`;
  the promote step re-verifies the key prefix before writing `photoUrl` to the DB.
- Storage bucket: **public read, no public list/write**. Random UUID keys are the only
  access path — no enumerable `/uploads/` directory.
- Client compresses/converts to WebP before upload; server treats all bytes as opaque
  (we never execute/transform server-side in MVP).

## 9. Secrets, Env & Dependencies

- Secrets only in env / platform secret store. `.env` gitignored; `.env.example`
  checked in with placeholder names only — no real values, ever.
- No secrets in client bundles: `NEXT_PUBLIC_*` only for truly public values
  (currently: none needed).
- Dependency hygiene: `bun install` only (AGENTS.md); review `bun add` diffs; run
  `bun audit` (or Dependabot) on the repo; lockfile committed.
- AI-coder guardrail: never let it paste API keys, Better Auth secrets, or database
  URLs into code, logs, tests, or seed files.

## 10. Error Handling & Logging

- All API errors use the shared `apiError()` + `ErrorSchema` shape. Production responses
  never include stack traces, Prisma error messages, or SQL.
- Log server-side: who (session user id), what (route, target restaurant/item id),
  when, result. **Never log** passwords, tokens, session cookies, or request bodies
  containing them.
- Client: errors surface via toast/inline message with generic text + a request id
  the owner can quote when asking for help.

## 11. Honest MVP Limits (known, accepted, listed)

1. **In-memory rate limiting** breaks under multi-instance deploy — fix is one env var
   away (Upstash) and listed in architecture.md §10.
2. **No WAF / bot management.** A determined scraper can read public menus — that's
   acceptable; they are public.
3. **No 2FA** for owner accounts. Acceptable at MVP scale; add before payments ship.
4. **No automated security scanning** in CI yet. Add `bun audit` to CI in Slice 5.
5. **No formal backup-restore drill.** Neon daily backups exist; do one manual
   restore test before charging customers (Pro launch).

## 12. Incident Response (one page, because it's small)

1. Revoke sessions for affected account(s) (Better Auth admin / DB delete sessions).
2. Rotate `BETTER_AUTH_SECRET` + any exposed env var; redeploy.
3. Restore data from backup if menu data was damaged; expired slug redirects make
   old QR links recoverable within 30 days.
4. Postmortem: what was reachable, what was exposed, which MVP limit above failed.

Contact: security@axsora.et (create the alias before launch).
