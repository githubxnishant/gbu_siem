# Project Overview — Backend

**GBU ID Card Portal (LMS repo) — backend**
Last updated: 2026-11-15. Describes the codebase as observed on disk, not a wish list.

## What this is

The JSON API for the university ID card portal. Verifies Clerk session tokens, owns the application state machine (librarian → hod → dean), persists applications/approvals in Postgres via Drizzle, stores applicant photos, and serves them back behind auth.

- Plain Node.js + Express 5, ES modules (`"type": "module"`), no TypeScript (matches existing scaffold; revisit if the codebase grows).
- Drizzle ORM (`drizzle-orm/node-postgres`) over `pg` Pool; schema-first with `drizzle-kit`.
- `.env` holds local dev values only (local Postgres with placeholder credentials). Never commit real secrets; keep `.env.example` placeholder-only. A real `.gitignore` for `backend/` (excluding `.env`, `node_modules`, `uploads/`) must exist before the first commit.

## Users / roles

`role` enum: `student | librarian | hod | dean`. Stored in a `users` table keyed to `clerkUserId`; assigned/promoted manually in the DB (v1). Frontend reads role from `GET /api/me`; all authorization is enforced here.

## Core behavior

1. Student applies (multipart form + photo) → row created with status `PENDING_LIBRARIAN`.
2. Staff poll/list their role's queue; each decision is a transaction:
   lock row → verify status matches caller's role → record decision in `approvals` → advance status (or set `REJECTED` + reason).
3. `REJECTED` is terminal; a fresh application may be submitted afterwards.
4. Photo bytes live on disk under `uploads/` under random names; served only via an authenticated endpoint.

## Scope

**In scope (v1):** auth boundary, user bootstrap/upsert, application CRUD-lite (create/list/detail), queue + history reads, transactional decision endpoint, photo upload/serve, central error mapping.
**Out of scope (v1):** ID card PDF/print asset generation; email/SMS; webhooks (Clerk → DB sync); S3/R2 storage; rate limiting (add basic limiter if deployed publicly).

## Current state (as observed, 2026-11-15)

Done:
- `src/server.js` — `app.listen(PORT)` (default 5000).
- `src/app.js` — `express.json()` + `GET /` health route returning `{ message: "Backend is running!" }`.
- `src/config/db.js` — exports `pool`, `db` (drizzle) from `DATABASE_URL`.
- `drizzle.config.js` — present; **points at `./src/db/schema.ts`, which does not exist** (project is JS). Fix to `./src/db/schema.js` when the schema lands.
- `package.json` scripts include `db:generate|migrate|push|studio`; deps: `express@^5`, `drizzle-orm@^0.45`, `pg@^8`, `dotenv`. No Clerk, no multer yet.

Missing entirely:
- Schema, migrations (`src/db/`), any real routes, any middleware (auth, roles, error handler), CORS decision, uploads handling, `.gitignore`, tests (`npm test` is a stub that exits 1).

## Glossary / status values

- `PENDING_LIBRARIAN | PENDING_HOD | PENDING_DEAN | APPROVED | REJECTED`
- Approval chain order: librarian → hod → dean. Each step is mandatory; a step can only approve or reject with reason (reason mandatory on reject).
- `approvals` audit row: `{ applicationId, role, actorId, action: approved|rejected, reason, createdAt }`.

## Related docs

- `architecture.md` — layers, request lifecycle, state machine
- `trd.md` — endpoint contract, validation, authz matrix
- `roadmap.md` — build phases
