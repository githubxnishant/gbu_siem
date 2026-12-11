# AGENTS.md

Project guide for AI agents working in this repo (GBU ID Card Portal — `D:\Projects\lms`).

## Repo layout

```
docs/            # all project docs (read these first)
  frontend/      #   project-overview, architecture, trd, design, roadmap
  backend/       #   project-overview, architecture, trd, roadmap
  changes.md     #   running changelog — append an entry after every meaningful edit
backend/         # Node + Express 5 + Postgres + Drizzle (ESM, plain JS)
frontend/        # Vite + React 19 + Tailwind v4 + shadcn tokens + React Router 7
```

## Ground rules

1. **Read the docs first.** `docs/<area>/project-overview.md` + `architecture.md` before touching code; `trd.md` is the contract.
2. **Log every edit.** Append to `docs/changes.md` (date · area · change · files) before considering work done.
3. **Server owns the state machine.** Approval chain `PENDING_LIBRARIAN → PENDING_HOD → PENDING_DEAN → APPROVED` (or terminal `REJECTED`) lives only in `backend/src/lib/workflow.js`. Never encode transitions in routes or frontend.
4. **Auth is backend-enforced.** Clerk on both sides; frontend guards are UX only. Roles come from the DB `users` table (seeded/promoted manually in v1) — never from client input.
5. **No secrets.** `.env` stays local; `.env.example` holds placeholders only. No PII in logs.
6. **Photos are PII.** Stored on disk under random names; served only via authenticated endpoint; never a public static mount.
7. **Match the stack on disk.** Frontend: Tailwind v4 tokens from `src/index.css`, shadcn pattern, `lucide-react`, `axios`. Backend: plain JS/ESM, Express 5, Drizzle. Don't introduce new deps without a note in `docs/changes.md`.
8. **Keep it lazy.** Smallest correct diff; reuse existing helpers; no speculative abstractions.

## Common tasks

- Add a route → update `docs/backend/trd.md` API table + `docs/changes.md`.
- Add a page → update `docs/frontend/architecture.md` route map + `docs/changes.md`.
- Schema change → `db:push` locally, commit migration, note in `docs/changes.md`.

## Verification

See `docs/backend/trd.md#acceptance` and `docs/frontend/trd.md#acceptance` for the manual end-to-end script (auth, chain order, reject-reason, photo authz, 401/403/409 paths).
