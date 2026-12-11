# Architecture — Frontend

Last updated: 2026-11-15. Stack pinned to what is actually installed; anything not installed is marked **planned**.

## Shape

SPA in the browser, same-origin with the API in dev via Vite proxy, split origins (still token-based) behind a static host in prod.

```
browser ──clerk.js session──► Clerk (session token)
   │
   │  axios (Authorization: Bearer <token>)
   ▼
/e-?/api ──dev──► Vite proxy ──► localhost:5000 (Express)
```

- **Routing**: `react-router-dom` v7, `BrowserRouter`. Route table in `main.jsx` / `App.jsx`.
- **Styling**: Tailwind v4 utility classes; design tokens are the shadcn oklch variables in `src/index.css` (`--background`, `--primary`, `--muted-foreground`, …) with a `.dark` variant (`@custom-variant dark (&:is(.dark *))`). Follow those tokens; do not hardcode raw colors.
- **Icons**: `lucide-react`.
- **HTTP**: `axios` (installed). One instance, one token interceptor. No per-call token plumbing.
- **UI primitives**: shadcn pattern — components live in `src/components/ui/*` once generated (**planned**); until then, write plain Tailwind components, no extra UI framework.
- **Auth**: `@clerk/clerk-react` (**planned**) wrapping `ClerkProvider` in `main.jsx`; `<SignedIn>/<SignedOut>/<UserButton>` conventions.

## Directory layout (target)

```
src/
  main.jsx               # ClerkProvider > BrowserRouter > Routes
  index.css              # tokens (exists)
  api.js                 # axios instance + Bearer injection
  auth/                  # RequireAuth, RequireRole, useMe() (from GET /api/me)
  components/            # StatusBadge, ApprovalTimeline, Layout, EmptyState, ...
  pages/
    Home.jsx             # / public
    SignIn/SignUp.jsx    # clerk hosted appearance urls
    student/ApplyPage.jsx
    student/MyApplications.jsx
    student/ApplicationDetail.jsx
    admin/QueuePage.jsx
    admin/HistoryPage.jsx
    admin/ApplicationDetail.jsx   # shared detail w/ Approve/Reject panel
    Unauthorized.jsx
```

## Route map

| Path | Guard | Purpose |
|---|---|---|
| `/` | none (public) | Landing page, sign-in/up entry |
| `/sign-in`, `/sign-up` | none | Clerk components |
| `/student` | auth + role=student | Dashboard summary |
| `/student/apply` | auth + role=student | Multipart apply form |
| `/student/applications` | auth + role=student | Own applications + badges |
| `/student/applications/:id` | auth + owner or staff | Detail, audit trail, photo |
| `/admin` | auth + staff | Role-filtered approval queue |
| `/admin/history` | auth + staff | All applications + decisions |
| `/unauthorized` | auth | Role denied / wrong role |

Client guards are UX only. The backend re-checks role on every request; a mis-hidden route is never a security boundary.

## Data flow (apply → decision)

1. `POST /api/applications` (FormData: fields + `photo`) → server sets `PENDING_LIBRARIAN`.
2. Staff queue (`GET /api/queue`) shows only rows at caller's step.
3. `POST /api/applications/:id/decision` `{ action, reason? }` → new status returned → UI updates badge/timeline.
4. Audit trail rendered from `approvals[]` on the detail endpoint.
5. Photo `<img>` cannot send `Authorization: Bearer`; preview = `axios.get(url, { responseType: 'blob' })` → `URL.createObjectURL`. (TRD constraint.)

## State handling

Small app — no Redux/Zustand. Local component state + one `useMe()` hook (fetch `/api/me` once per session, React context) for role. Everything else fetched per page with axios.

## Decisions & their why

- **Tailwind + shadcn tokens over CSS modules/styled-components**: matches what is already wired on disk; fastest path, consistent light/dark.
- **No component library (MUI/Chakra)**: one visual language, nothing to fight; shadcn pattern is copy-in source you own.
- **Token injection in one axios interceptor** over `fetch` wrappers: one place to attach/refresh tokens.
- **No client-side state machine**: server is source of truth for status; the UI only renders it.
- **JS/JSX, not TS (for now)**: repo is JS; adding TS later is a separate decision — note in roadmap, don't mix mid-build.

## Failure modes & UX

- 401 → redirect to `/sign-in`. 403 → `/unauthorized`. 409/400 → inline form error (never a raw alert).
- Network error → toast/inline error with retry; queue actions disable while pending.
- Photo preview object URLs revoked on unmount.
