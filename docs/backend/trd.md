# TRD Backend — Technical Requirements

Last updated: 2026-11-15. Status legend: ✅ done (on disk) · ⬜ planned.

## Functional requirements

- **FR-1** ⬜ `GET /api/me` — authenticated user summary (`{id, clerkUserId, fullName, email, role}`) for frontend bootstrapping.
- **FR-2** ⬜ `POST /api/applications` (multipart) — creates application with status `PENDING_LIBRARIAN`. Fields validated server-side: `fullName`, `rollNo`, `department`, `programYear`, `phone`, `photo` (required file). Reject (409) if student already holds an open (non-terminal) application, or an APPROVED one (one card per student in v1). Photo stored under `uploads/<uuid><ext>`; only allowed types `jpeg|png|webp`, ≤5 MB.
- **FR-3** ⬜ `GET /api/applications/mine` — student's own applications, newest first.
- **FR-4** ⬜ `GET /api/applications/:id` — owner or staff; includes `approvals[]` audit trail (join users for actor name/role).
- **FR-5** ⬜ `GET /api/applications/:id/photo` — authenticated owner or staff only; `res.sendFile` from `uploads/` (never static mount).
- **FR-6** ⬜ `GET /api/queue` — staff; rows where `status` maps to caller's role step (librarian→`PENDING_LIBRARIAN`, etc.). Ordered `created_at ASC` (or `updated_at DESC` — pick one, document it).
- **FR-7** ⬜ `GET /api/history` — staff; all applications with latest decision.
- **FR-8** ⬜ `POST /api/applications/:id/decision` — `{ action: "approve"|"reject", reason? }`. Transaction: lock row (`SELECT … FOR UPDATE`) → if terminal → 409; if `STEP[status] !== actor.role` → 403; if reject and no reason → 400; insert `approvals` row; set status via state machine (`APPROVED`/next pending/`REJECTED`).
- **FR-9** ⬜ User bootstrap: first authenticated request inserts `users(clerk_user_id, email, full_name, role='student')`.
- **FR-10** ⬜ Admin role promotion — v1 is manual SQL (`UPDATE users SET role=… WHERE email=…`), documented; no endpoint.

## State machine (source of truth: `src/lib/workflow.js`)

```
PENDING_LIBRARIAN --approve--> PENDING_HOD --approve--> PENDING_DEAN --approve--> APPROVED
any PENDING_*     --reject-->  REJECTED  (terminal, reason stored on application)
APPROVED/REJECTED              → 409 on any decision
STEP[status] !== actor.role    → 403
```

## Data model (Drizzle, Postgres)

- `users(id, clerk_user_id UNIQUE, email, full_name, role ENUM(student,librarian,hod,dean), created_at)`
- `applications(id, user_id FK, full_name, roll_no, department, program_year, phone, photo_filename, status ENUM(PENDING_LIBRARIAN,PENDING_HOD,PENDING_DEAN,APPROVED,REJECTED), rejection_reason NULL, created_at, updated_at)`
- `approvals(id, application_id FK CASCADE, role, actor_id FK, action ENUM(approved,rejected), reason NULL, created_at)`
- Indexes: `applications(user_id)`, `applications(status)`. Partial unique index for "one open application per student" (status NOT IN (REJECTED, APPROVED) over user_id) if Postgres version supports; otherwise create-transaction check.

## Non-functional requirements

- **NFR-1** Auth: `@clerk/express` `clerkMiddleware` + `getAuth`; every `/api` route except none (homepage is frontend-only) requires auth. `requireRole` 403s on mismatch.
- **NFR-2** Security: no static serving of `uploads/`; no `SELECT *` leaks (pick columns); parameterized via drizzle; no secrets in logs; central error handler returns `{error}` without stack in prod.
- **NFR-3** Integrity: every decision is a single transaction with row lock; idempotency for accidental double-submit handled by terminal-status check (409).
- **NFR-4** Validation at the boundary: required fields, types, photo constraints; 400 with field-level message; 409/403 as above.
- **NFR-5** Operability: `PORT` env; `/` health route; structured `console.error` on 5xx; `uploads/` auto-created; `.env` via dotenv.
- **NFR-6** Migrations: `drizzle-kit` — push for local, generate+migrate for committed SQL; `drizzle.config.js` must point at `src/db/schema.js` (currently broken `.ts` — fix in first edit).
- **NFR-7** No CORS in dev (Vite proxy); explicit origin allowlist if cross-origin deployment.
- **NFR-8** No new runtime deps beyond `@clerk/express`, `multer` (both planned).

## AuthZ matrix (re-stated from architecture; this is the contract)

| Route | student | librarian | hod | dean |
|---|---|---|---|---|
| POST /api/applications | ✅ | ❌ | ❌ | ❌ |
| GET /api/applications/mine | ✅ own | ❌ | ❌ | ❌ |
| GET /api/applications/:id | ✅ own | ✅ | ✅ | ✅ |
| GET /api/applications/:id/photo | ✅ own | ✅ | ✅ | ✅ |
| GET /api/queue | ❌ | step-filtered | step-filtered | step-filtered |
| GET /api/history | ❌ | ✅ | ✅ | ✅ |
| POST /api/applications/:id/decision | ❌ | at step only | at step only | at step only |
| GET /api/me | ✅ | ✅ | ✅ | ✅ |

## Acceptance (backend-only)

- 401 on every `/api/*` without token.
- Student create → 201, status `PENDING_LIBRARIAN`; duplicate → 409.
- Reject without reason → 400; reject with reason → terminal + audit row.
- HOD deciding a `PENDING_LIBRARIAN` row → 403; HOD deciding `PENDING_HOD` → 200, `PENDING_DEAN`.
- Dean approve → `APPROVED`; audit has 3 rows (librarian, hod, dean).
- Photo endpoint: no auth → 401; other student → 403; owner/staff → 200; file exists on disk under random name.

## Explicitly not required (v1)

- PDF ID card generation/download ("later")
- Clerk webhooks (role sync), email notifications, realtime, S3/R2, rate limiting
- Tests beyond manual verification in this doc (add minimal supertest when routes land if time allows)
