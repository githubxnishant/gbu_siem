# Roadmap — Frontend

Last updated: 2026-11-15. Deps on backend phases noted; each phase ends with a `docs/changes.md` entry.

## Phase 0 — Foundation (current state + small fixes)

- [x] Vite + React 19 + Tailwind v4 + shadcn tokens wired (`vite.config.js`, `src/index.css`).
- [x] React Router 7 in `main.jsx`; placeholder `Home.jsx`.
- [ ] Add `server.proxy = { '/api': 'http://localhost:5000' }` to `vite.config.js`.
- [ ] `index.html`: title "GBU ID Card Portal", favicon.
- [ ] Remove template leftovers (`App.css`, `assets/`, unused `index.css` blocks).
- [ ] `.env.example` with `VITE_CLERK_PUBLISHABLE_KEY`, `VITE_API_URL`.

## Phase 1 — Auth + skeleton (backend Phase 1 needed for `/api/me`)

- [ ] Install `@clerk/clerk-react`; wrap `ClerkProvider` in `main.jsx`.
- [ ] `src/api.js` axios instance + Bearer interceptor.
- [ ] `MeContext` + `useMe()` (fetch `/api/me`).
- [ ] `RequireAuth`, `RequireRole` guards; `/unauthorized` page.
- [ ] `Layout` (utility bar, header, nav, footer) + `AuthLayout`.
- [ ] Sign-in/sign-up routes.

## Phase 2 — Student flow (backend Phase 2)

- [ ] `/student` dashboard (status summary, quick links).
- [ ] `/student/apply` form + photo upload (FormData).
- [ ] `/student/applications` list + `StatusBadge`.
- [ ] `/student/applications/:id` detail + `ApprovalTimeline` + photo blob preview.

## Phase 3 — Staff flow (backend Phase 3)

- [ ] `/admin` queue (role-filtered), approve/reject with reason.
- [ ] `/admin/history` + shared detail view.
- [ ] Role-based nav (student vs staff) from `MeContext`.

## Phase 4 — Polish

- [ ] Empty/loading/error states everywhere; skeletons.
- [ ] Accessibility pass (contrast, focus, labels).
- [ ] `npm run lint` clean; production build check.

## Later (not v1)

- ID card PDF generation/download (deferred by user).
- Realtime status (polling is fine for v1).
- TypeScript migration (decide separately; do not mix mid-build).
- Component library generation via shadcn CLI once pages stabilize.

## Definition of done (per phase)

- Guarded route works end-to-end against the running backend.
- No raw colors / no PII in console / no secrets in `VITE_*`.
- `docs/changes.md` entry with date + files touched.
