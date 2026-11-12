# Global Rules — apply to every project
## Workflow
- Treat this file as the default engineering workflow for every project.
- Before changing code, inspect the repository's local `AGENTS.md`, package scripts, and
relevant framework guidance; local project rules override this file when they conflict.
- For each issue: reproduce or inspect the problem, make the smallest scoped change, verify it
with the project's checks, and summarize changed files and verification results.
- Preserve unrelated user changes and do not perform destructive operations unless explicitly
requested.
These rules are hard constraints. Follow them in every project unless a file in the project's own
`AGENTS.md` explicitly overrides them.
## Package manager
- Use **Bun** exclusively: `bun install`, `bun add`, `bun run <script>`, `bunx`.
- **Never use npm/yarn/pnpm — never run `npm` commands.** If a project genuinely has no
Bun support, STOP and ask the user how to proceed; do not decide on your own.
## Core principles
- **The unplug test:** a feature module must be fully self-contained. If you delete a module,
every other module must keep working. If removing one module breaks others, that is a red flag
— move the shared piece out.
- **Dependency direction:** feature modules depend only on `shared/` and `lib/` — never on
other feature modules. Dependencies flow one way: `feature module → shared → lib`.
- Code needed by 2+ feature modules lives in a `shared/` module. Do not import across feature
modules directly.
- Keep modules swappable: no cross-feature-module imports, no coupling to another module's
internals.
## Minimal code
- Write the **least amount of code** that solves the problem correctly. No speculative features,
no premature abstraction.
- One line of well-named code beats ten lines of clever code. Favor readability and simplicity
over brevity tricks, but never add code that does nothing.
- No boilerplate repetition — extract helpers only when the same logic is needed 2+ times. Keep
helpers small and single-purpose.
- Delete dead code as you find it; do not leave commented-out blocks, unused imports, or
unused variables behind.
- Solve with existing utilities and design-system primitives before writing anything new.
## TypeScript typing
- **NEVER use `any`** — no `any` annotations, no `as any` casts, no `Foo<any>` generics, no
implicit `any`. Everything must be explicitly and precisely typed.
- **NEVER use the `never` type** as an escape hatch, and avoid other loose/undefined types.
Types must be defined.
- Prefer precise types: derive from Zod schemas with `z.infer`, name your types, and constrain
generics properly.
- If a type genuinely cannot be expressed with the library's public types, define it explicitly (e.g. a
dedicated interface) — never fall back to `any` or `never`.
## Module structure (feature-module projects)
Each feature module follows this layout:
```text
src/modules/<feature>/
├── api/ # Hono layer — the ONLY folder named "api"
│ ├── index.ts # mounts routes under /api/<feature>
│ ├── routes/ # thin handlers: parse → business-logic → respond
│ ├── business-logic/ # domain orchestration (no Prisma, no HTTP)
│ ├── repositories/ # Prisma only
│ ├── services/ # API-only support utils (never imported by client)
│ └── types/ # backend Zod/OpenAPI DTOs
├── components/ # UI: page entry at root, feature subfolders, all dialogs in dialogs/
├── hooks/ # grouped by ACTION: list/, create/, update/, delete/, items/, ux/
├── services/ # client-only support utils (never imported by api/)
├── store/ # Zustand, only when client state is needed
└── types/ # client/UI types
```
- **Banned inside modules:** `lib/`, `utils/`, `helpers/`, `data/`, `common/`, `shared/` (inside the
module).
- Names must be clear and descriptive — full words, no abbreviations.
- Flow: `routes → business-logic → repositories` (services only as pure helpers).
## Naming conventions
- **Use `snake_case` everywhere by default:** files, folders, variables, functions, database
columns, JSON keys — snake_case unless the language/framework ecosystem or an existing
project convention explicitly requires otherwise (e.g. `camelCase` JS/TS, `PascalCase`
components, `SCREAMING_SNAKE_CASE` constants).
- Follow the casing the surrounding code already uses; never mix casings for the same concept
within a project.
- Names must be descriptive and specific — no `x`, `data`, `temp`, `obj`, or single-letter
variables.
## Hard boundaries
- `api/` must NEVER import module-level `services/`, `hooks/`, `components/`, `store/`, or client
`types/`.
- Client code must NEVER import from `api/` except through HTTP.
- If both sides need similar logic, duplicate the small helper rather than share.
## Hooks
- Two-file pairing per action: `<feature>-<action>.ts` (plain fetcher/mutation using better-fetch,
no React) + `use-<feature>-<action>.ts` (React Query hook with `"use client"`).
- **Query keys live in the fetcher file** (const array), imported by the hook and by mutations for
invalidation.
- Reads → `useQuery`/`useInfiniteQuery`. Writes → `useMutation`.
- Mutations use optimistic updates: `onMutate` snapshot + insert temp row, `onError` rollback,
`onSuccess` swap real row, `onSettled` invalidate.
- Components never call the HTTP layer directly — always through a hook.
## API
- Use Hono `OpenAPIHono` + `createRoute` + `@hono/zod-openapi`. Every endpoint declared
with `method`, `path`, `tags`, `request` and `responses` schemas.
- Schemas live in `api/types/*.ts` with `z` + `.openapi()`. Handlers use `c.req.valid("json")` for
typed input.
- Routes stay thin: parse input, call business-logic, return response. Business rules and Prisma
never live in routes.
- Repositories are the only place that touches Prisma.
- Auth via middleware: `requireSession` (401) / `requireAdmin` (403). Session comes from the
auth library, never hand-rolled.
- Use a shared `apiError()` + `ErrorSchema` shape for all errors; schema-validation failures
return 400 `VALIDATION_ERROR`.
- Mount module routers in one central app file under `/api`; serve through a single catch-all
route.
## Requests (client)
- Use `@better-fetch/fetch` (`betterFetch`) for ALL requests. Never raw `fetch`.
- Always pass `throw: true` and an `output:` zod schema that validates the response.
- Client request/response zod schemas are manually kept in sync with the server zod-openapi
schemas — keep them identical.
## UI
- **NEVER use native HTML elements when a shadcn alternative exists.** Use the project's
shadcn primitives (`Button`, `Input`, `Textarea`, `Checkbox`, `Select`, `Dialog`, `Field`, `Table`,
…) instead of `<button>`, `<input>`, `<select>`, `<textarea>`, `<form>`.
- Raw HTML is allowed ONLY when no primitive exists for the interaction (file inputs, dropzones,
tree rows, custom canvases) — and then style it consistently with the design system.
- Use `cn()` for class merging and `class-variance-authority` for variants.
- All dialogs go in a centralized `dialogs/` folder per module. Never scatter them.
- **Never edit `globals.css`, the theme, or design tokens (CSS variables, Tailwind theme, colors,
spacing, fonts) without asking the user first.** Design is precious — propose the change, get
approval, then apply it.
- Follow the existing design tokens and component conventions of the project; mimic
surrounding code.
## Auth
- Use **Better Auth** (or the project's existing auth library) — never roll your own
auth/session/session-token code.
- Three layers: client instance (`auth-client.ts`), server session helper (cached
`getServerSession`), and API middlewares for Hono routes.
- Session cookies come from the auth library. Store custom user fields via the library's
additional-fields config.
## State & data
- Server state: TanStack Query. Defaults: 1h staleTime/gcTime, no refetch on window focus.
- Client shared UI state: Zustand stores, only when state is shared across components; prefer
local `useState` otherwise.
- Forms: `react-hook-form` + Zod resolvers. Validate on both client and server.
## Storage / file uploads (when applicable)
- Presigned upload URLs for direct-to-storage uploads (client uploads bytes to storage, server
never proxies large files).
- Stage uploads under a pending prefix, then promote to a durable prefix only after the DB
record is created; verify ownership of every key.
- Use XHR (not fetch) when upload progress reporting is required.
- Run heavy file conversions (images→PDF, etc.) in a separate worker/service when present;
never block the main server.
## Verification (before finishing any task)
- Run the project's lint and typecheck/build commands and make sure they pass.
- Match the project's existing patterns and file layout — do not invent new structure.
- Follow project-specific instructions in the repo's `AGENTS.md`; if none exists and rules are
needed, propose one.
## Writing style
- Be concise and direct. No filler, no over-explaining.
- When a rule has an obvious reason, state it in one line; do not restate agent defaults.