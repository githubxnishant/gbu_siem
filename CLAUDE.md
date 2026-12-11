# CLAUDE.md

Project instructions for Claude Code (GBU ID Card Portal — `D:\Projects\lms`).

## Read first

- `docs/frontend/` and `docs/backend/` — `project-overview.md` → `architecture.md` → `trd.md` → `roadmap.md` (and `design.md` on the frontend).
- `docs/changes.md` — the running changelog. **Append an entry after every meaningful edit** (date · area · change · files).
- `AGENTS.md` — shared ground rules (applies to any agent, including Claude).

## Non-negotiables

1. Backend owns the approval state machine (`workflow.js` only). Frontend renders status; it never computes it.
2. All authorization enforced in the backend. Frontend route guards are convenience only.
3. Roles live in the DB `users` table; the client never decides roles.
4. Photos: authenticated endpoint only, no public static mount, no PII in logs.
5. No new runtime deps without a `docs/changes.md` note.
6. Keep the diff small; reuse what's on disk; match existing stack (Tailwind v4 tokens / Express 5 + Drizzle, plain JS/ESM).

## Current state (2026-11-15)

Greenfield. Frontend: Vite + React 19 + Tailwind v4 + shadcn tokens + Router 7 wired, home placeholder only, Clerk not yet installed. Backend: Express 5 stub + Drizzle/Postgres wired, no schema/routes/auth; `drizzle.config.js` points at a nonexistent `schema.ts` (fix to `schema.js`). Roadmaps in `docs/*/roadmap.md` list the phases.
