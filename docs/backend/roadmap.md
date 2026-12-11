# Roadmap — Backend

Last updated: 2026-11-15. Each phase ends with a `docs/changes.md` entry. Order matches `architecture.md`.

## Phase 0 — Housekeeping (do first)

- [ ] Add `backend/.gitignore`: `.env`, `node_modules/`, `uploads/`, `drizzle/` (keep migrations committed).
- [ ] Fix `drizzle.config.js`: `schema: "./src/db/schema.js"` (currently `.ts`, file absent).
- [ ] Fix `package.json` scripts: `build` → no-op or remove; `start` → `node src/server.js`.
- [ ] `.env.example`: `PORT`, `DATABASE_URL`, `CLERK_SECRET_KEY`, `CLERK_PUBLISHABLE_KEY`.
- [ ] Install: `@clerk/express`, `multer`.

## Phase 1 — Schema + auth boundary

- [ ] `src/db/schema.js`: enums + `users`, `applications`, `approvals` + indexes.
- [ ] `db:push` (local), verify tables.
- [ ] `src/middleware/auth.js`: `requireAuth`, `loadUser` (upsert via `clerkClient.users.getUser`), `requireRole`.
- [ ] `GET /api/me`; mount `clerkMiddleware` in `app.js`.
- [ ] Central error middleware + `lib/errors.js`.

## Phase 2 — Student API

- [ ] `middleware/upload.js` (multer: photo only, ≤5 MB, uuid name, allow-list).
- [ ] `POST /api/applications` (multipart; 409 on open/already-approved).
- [ ] `GET /api/applications/mine`; `GET /api/applications/:id` (owner/staff, with `approvals[]`).
- [ ] `GET /api/applications/:id/photo` (auth-protected `sendFile`).

## Phase 3 — Staff API + state machine

- [ ] `src/lib/workflow.js`: `STEP`, `NEXT`, `decide()` (transaction + `FOR UPDATE` + 403/409/400 rules).
- [ ] `GET /api/queue` (step-filtered), `GET /api/history`.
- [ ] `POST /api/applications/:id/decision`.
- [ ] Document role promotion SQL in `docs/backend/trd.md` (already noted).

## Phase 4 — Hardening

- [ ] Partial unique index for "one open application per student" (or verified create-transaction check).
- [ ] No-PII logging audit; 500 handler hides stack in prod.
- [ ] CORS origin allowlist **only if** cross-origin deployment.
- [ ] Basic rate limit on `/api/applications` + `/decision` if public exposure.

## Later (not v1)

- ID card PDF generation (user deferred).
- Clerk webhooks for role sync (manual SQL promotion is v1).
- S3/R2 photo storage (local disk now).
- supertest/integration tests (manual verification in TRD for now).

## Definition of done (per phase)

- `npm run dev` boots; TRD acceptance for that phase passes manually.
- No secrets in `.env.example`; `uploads/` gitignored.
- `docs/changes.md` entry with date + files touched.
