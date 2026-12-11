# TRD Frontend — Technical Requirements

Last updated: 2026-11-15. Status legend: ✅ done (on disk) · 🟡 partial/wired · ⬜ planned.

## Functional requirements

- **FR-1** ⬜ Public homepage at `/` with university info, CTA to apply/sign up. No auth.
- **FR-2** ⬜ Sign in/up via Clerk (`<SignIn>`/`<SignUp>` or hosted). After auth: student → `/student`, staff (role≠student) → `/admin`.
- **FR-3** ⬜ Apply form (`/student/apply`): full name, roll number, department, program/year, phone, passport photo upload. Client-side checks: required fields, image type (`jpeg|png|webp`), ≤ 5 MB. Submits `multipart/form-data`.
- **FR-4** ⬜ "One open application per student" UX: form disabled/preemptively redirected if the student already has a non-terminal application (server is the real gate — expect 409 and render it).
- **FR-5** ⬜ My applications list (`/student/applications`): columns — submitted at, status badge (color per status), current step, rejection reason (if any), link to detail.
- **FR-6** ⬜ Application detail (`/student/applications/:id` and staff equivalent): fields, photo preview, full Approvals timeline (role, actor, time, action, reason).
- **FR-7** ⬜ Staff queue (`/admin/queue`): table of applications at caller's step; Approve / Reject (mandatory reason textarea); optimistic removal from list with rollback on error.
- **FR-8** ⬜ History (`/admin/history`): all applications, filterable by status; same detail rendering.
- **FR-9** ⬜ Role guard: `/student/*` requires `student`; `/admin/*` requires any staff role. Wrong role → `/unauthorized`.
- **FR-10** ⬜ `/api/me` hydrates a `MeContext` (id/name/email/role); used for guards + queue label.

## Non-functional requirements

- **NFR-1** Auth tokens must never be written to localStorage manually — Clerk owns session storage. Axios interceptor calls `getToken()` fresh per request.
- **NFR-2** Photo previews are fetched as blobs (`axios` `responseType:'blob'`) because `<img>` cannot carry `Authorization`; object URLs revoked after use.
- **NFR-3** Responsive: 360 px → 1200+; tables scroll horizontally on mobile; forms single-column on mobile, two-column ≥ 768px.
- **NFR-4** Accessibility: labels bound to inputs; buttons ≥ 44px; focus-visible rings; `aria-live="polite"` on submit-status banners; color not sole status signal (badges carry text).
- **NFR-5** Loading/empty/error states for every list: skeleton or spinner while loading, "No applications yet" empty state, error banner with retry.
- **NFR-6** Reserved layout container: shadcn `--background/--foreground/--border` tokens; no hardcoded hexes; `.dark` variant must not visually break content.
- **NFR-7** No PII in `console.*`; no secrets in `VITE_*` beyond the Clerk publishable key.
- **NFR-8** `npm run lint` clean on changed files before hand-off.

## API surface consumed (base path `/api` in dev; absolute with reverse proxy in prod)

| Method | Path | Used by | Notes |
|---|---|---|---|
| GET | `/api/me` | all authed pages | `{id, fullName, email, role}` |
| POST | `/api/applications` | apply form | multipart (fields + `photo`) → 201 `{application}`; 409 if open app exists |
| GET | `/api/applications/mine` | list | newest first |
| GET | `/api/applications/:id` | detail | `{ application, approvals[] }` |
| GET | `/api/applications/:id/photo` | detail | returns bytes w/ auth; owner or staff |
| GET | `/api/queue` | admin queue | rows at caller's step |
| GET | `/api/history` | admin history | all rows |
| POST | `/api/applications/:id/decision` | detail/queue | `{action:"approve"\|"reject", reason?}` |

## Required code artifacts (checklist for implementation)

- `src/api.js` — axios instance: `baseURL: import.meta.env.VITE_API_URL ?? '/api'`, `request` interceptor injecting Bearer from Clerk's `useAuth`; response interceptor mapping 401→sign-in redirect.
- `src/auth/RequireAuth.jsx`, `src/auth/RequireRole.jsx`, `src/auth/MeContext.jsx`.
- `src/components/StatusBadge.jsx`, `src/components/ApprovalTimeline.jsx`, `src/components/ApplicationForm.jsx` (shared shape for apply).
- `vite.config.js` — add `server.proxy = { '/api': 'http://localhost:5000' }` (needed once real routes exist).
- `index.html` — title "GBU ID Card Portal", favicon.
- Env: `.env` with `VITE_CLERK_PUBLISHABLE_KEY`, `VITE_API_URL` (or proxy default). Document in `.env.example`.

## Acceptance (v1)

- Fresh student can sign up, apply with a photo, see `PENDING_LIBRARIAN`.
- Librarian signs in, sees the row, rejects without reason (→400), then with reason → row becomes `REJECTED`, timeline shows reason.
- New application, three approvals in order, final state `APPROVED`.
- Logged-out `/` works; `/student`, `/admin` redirect; direct API hits without token → 401; wrong role → 403.

## Explicitly not required (v1)

- ID card PDF render/download ("later")
- Offline support / service worker
- i18n (content is English)
- Analytics
