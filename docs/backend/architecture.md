# Architecture — Backend

Last updated: 2026-11-15. Reflects current scaffold + the v1 design. Deviations must be followed by a `docs/changes.md` entry.

## Shape & stack

Strict layered Express service. No MVC ceremony — modules by responsibility, not by framework folders.

```
HTTP ──► clerkMiddleware ──► requireAuth ──► loadUser (upsert) ──► requireRole? ──► routes ──► lib/workflow ──► db (drizzle) ──► pg
                              (401 if none)     (attaches req.user)     (403)           │
                                                                                        ▼
                                                                    central error middleware (final)
```

- **Runtime**: Node ≥ 20 (ES modules everywhere).
- **HTTP**: Express 5.3. Wildcard/`async` behavior differs from v4 — async route errors propagate without extra wrappers.
- **Data**: Postgres (local dev: `DATABASE_URL` in `.env`). `drizzle-orm/node-postgres` + `pg` Pool from `src/config/db.js`.
- **Auth**: `@clerk/express` **planned** — `clerkMiddleware()` (verifies Bearer token automatically) + `getAuth(req)`. Session token comes from the frontend only; the backend never sets auth cookies.
- **Uploads**: `multer` **planned** — disk storage to `uploads/`, random `uuid` filename, mimetype/extension allow-list (`jpeg|png|webp`), ≤ 5 MB.
- **Migrations**: `drizzle-kit push` for local iteration, `generate`/`migrate` for committed migrations. Schema at `src/db/schema.js`.

## Request lifecycle

1. `app.use(express.json())` (photo route gets multer first).
2. `clerkMiddleware()` populates `req.auth` (no 401 here — routes choose).
3. `requireAuth` on the whole `/api` mount: 401 `{error: "Unauthenticated"}` when auth absent.
4. `loadUser`: `clerkUserId = getAuth(req).userId`. `SELECT users.* WHERE clerk_user_id = ?` — if none, call `clerkClient.users.getUser(id)` for name/email, `INSERT ... role='student'`. Attaches `req.user`. Unique index on `clerk_user_id` makes concurrent first-hits safe (one wins the insert; others read it).
5. `requireRole(...)` guard inline per route or mounted per router.
6. Handler → `lib/workflow.js` for decisions (single place for the state machine).
7. Errors bubble to the final middleware: known `HttpError(status, msg)` → shape; multer errors → 400/413; anything else → 500 `{error:"Internal server error"}` + `console.error`.

## Approval state machine (core domain rule)

```
PENDING_LIBRARIAN ──approve──▶ PENDING_HOD ──approve──▶ PENDING_DEAN ──approve──▶ APPROVED
       │                            │                          │
       └──reject(reason)──▶ REJECTED (terminal) ◀─────────────┘
```

Constants (single source — `src/lib/workflow.js`):

```js
STEP = { PENDING_LIBRARIAN: 'librarian', PENDING_HOD: 'hod', PENDING_DEAN: 'dean' }
NEXT = { librarian: 'PENDING_HOD', hod: 'PENDING_DEAN', dean: 'APPROVED' }
```

`decide({ applicationId, actor, action, reason })`:

1. `db.transaction`.
2. `SELECT ... FROM applications WHERE id = ? FOR UPDATE` — row lock prevents double decision races.
3. If status is `APPROVED`/`REJECTED` → **409** `Already decided`.
4. If `STEP[status] !== actor.role` → **403** `Not your step` (hod cannot approve while at librarian, etc.).
5. `reject` requires non-empty `reason` → **400** otherwise.
6. `INSERT approvals(actor, role, action, reason)`; `UPDATE applications SET status, rejection_reason, updated_at`.

Nothing else — neither routes nor frontend — encodes status transitions.

## Transaction & integrity rules

- Every decision = **one** transaction (read-lock → insert → update). Rollback on any failure.
- One student may hold **one open** application: unique partial index `applications(user_id) WHERE status IN (...open)` **or** the equivalent "app open?" check inside the create transaction (prefer partial unique index — DB is the source of truth).
- `approvals.application_id` FK with `ON DELETE CASCADE`.
- `applications.photo_filename`: never NULL after create; delete file only with the row (post-v1 maintenance path).

## AuthZ matrix

| Route | student | librarian | hod | dean |
|---|---|---|---|---|
| `POST /api/applications` | ✅ | ❌ | ❌ | ❌ |
| `GET /api/applications/mine` | ✅ (own) | ❌ | ❌ | ❌ |
| `GET /api/applications/:id` | ✅ own only | ✅ | ✅ | ✅ |
| `GET /api/applications/:id/photo` | ✅ own only | ✅ | ✅ | ✅ |
| `GET /api/queue` | ❌ | step=PENDING_LIBRARIAN | step=PENDING_HOD | step=PENDING_DEAN |
| `GET /api/history` | ❌ | ✅ | ✅ | ✅ |
| `POST /api/applications/:id/decision` | ❌ | only at PENDING_LIBRARIAN | only at PENDING_HOD | only at PENDING_DEAN |
| `GET /api/me` | ✅ | ✅ | ✅ | ✅ |

## Module layout

```
src/
  server.js                  # listen; reads PORT
  app.js                     # middleware order + route mounting + final error handler + 404
  config/db.js               # pool, db (exists)
  db/schema.js               # enums + tables (+ indexes)  — planned
  lib/workflow.js            # decide(), STEP/NEXT        — planned
  lib/errors.js              # HttpError helpers           — planned
  middleware/auth.js         # requireAuth, loadUser, requireRole — planned
  middleware/upload.js       # multer config               — planned
  routes/me.js               # GET /api/me                 — planned
  routes/applications.js     # POST/GET mine/detail/photo  — planned
  routes/queue.js            # GET /api/queue, /api/history — planned
  routes/decision.js         # POST .../decision           — planned
uploads/                     # gitignored                   — planned
```

## Operational notes

- **CORS**: not enabled by default (Vite proxy keeps dev same-origin). If backend/frontend deploy to different origins, add explicit `cors({ origin: [<frontend origin>] })` — never `*`.
- **Logging**: `console.error` for 5xx; no PII in logs (log application id, never photo filename + userName together).
- **Backups/retention**: defer to hosting provider; photo retention tied to application lifecycle until v2.
- `.gitignore` required before first commit: `.env`, `node_modules/`, `uploads/`, `drizzle/` only if snapshots shouldn't be committed (keep them committed).

## Known tech debt (pre-existing)

1. `drizzle.config.js` → `schema: "./src/db/schema.ts"` does not exist; JS project → fix to `src/db/schema.js`.
2. `app.js` re-declares `PORT` unused; `server.js` owns listen. Clean on first edit.
3. `package.json`: `build` runs the dev server; `start` points at missing `dist/server.js` (JS, no build step) → `"start": "node src/server.js"`.
