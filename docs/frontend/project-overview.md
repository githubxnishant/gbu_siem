# Project Overview — Frontend

**GBU ID Card Portal (LMS repo) — frontend**
Last updated: 2026-11-15. Describes the codebase as observed on disk, not a wish list.

## What this is

The public-facing web app for a university ID card portal. Students apply for a college ID card online, track the approval chain (librarian → hod → dean), and view/download their card details. Staff at each role act on the applications queue from an admin area.

- Single-page app (Vite + React 19), no SSR.
- Talks to the Express/Postgres backend in `../backend` over `/api` (dev: Vite proxy).
- Auth is delegated to Clerk — the frontend never stores or decides roles itself.

## Users

| Actor | Access | Key screens |
|---|---|---|
| Public visitor | Home page only | `/` |
| Student | Protected | Dashboard, apply, own applications, detail |
| Librarian / HOD / Dean | Protected (role-gated) | Staff queue, application detail, history |

## Scope

**In scope (v1):** public homepage; student apply flow with photo; application status tracking; staff approval queue UI with reject-reason; audit trail display; role-based routing.
**Out of scope (v1):** ID card PDF generation/download ("later function"); push notifications; realtime updates (polling/refresh is fine).

## Current state (as observed, 2026-11-15)

Done:
- Vite + React 19 scaffold, `type: "module"`.
- Tailwind CSS v4 wired (`@tailwindcss/vite` in `vite.config.js`, `@import "tailwindcss"` in `src/index.css`).
- shadcn-style theme tokens in place: `src/index.css` imports `shadcn/tailwind.css` + `tw-animate-css`, defines `@theme inline` `--color-*` mappings and light/dark variables via `.dark` variant (oklch values).
- React Router 7 with `BrowserRouter`; only route defined: `/` → `src/pages/Home.jsx` (placeholder).
- `axios`, `lucide-react`, `react-router-dom`, `shadcn` installed.

Not yet wired:
- Clerk (`@clerk/clerk-react` not installed), `.env` for `VITE_CLERK_PUBLISHABLE_KEY` absent.
- No API client / axios interceptors; no auth guards; no dashboard pages.
- `index.html` title still `frontend`; template leftovers (`App.css`, `assets/`) may remain — treat as deletable.

## Repo layout (frontend)

```
frontend/
  vite.config.js        # react + tailwindcss plugins (proxy /api: pending)
  src/index.css         # Tailwind v4 + shadcn tokens, .dark variant
  src/main.jsx          # StrictMode + BrowserRouter, route table
  src/pages/Home.jsx    # public home (placeholder)
  index.html
```

## Glossary

- **Application** — one submitted ID-card request; has exactly one status at a time.
- **Status** — `PENDING_LIBRARIAN | PENDING_HOD | PENDING_DEAN | APPROVED | REJECTED`.
- **Chain step** — the role currently responsible for an application.
- **Audit trail** — row list from the backend `approvals` table; who did what, when, with what reason.

## Related docs

- `architecture.md` — how it's built and routed
- `trd.md` — technical requirements (functional/non-functional)
- `design.md` — design direction inspired by gbu.ac.in
- `roadmap.md` — build phases
