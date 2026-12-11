# Changelog

All notable edits to this project are recorded here. Format: date · area · change · files.

## 2026-11-15 — Initial documentation set

- **docs**: Created the full documentation scaffold for both halves of the project.
  - `docs/frontend/project-overview.md` — what the app is, users, scope, current on-disk state (Vite + React 19 + Tailwind v4 + shadcn tokens + React Router 7; Clerk/axios guards not yet wired).
  - `docs/frontend/architecture.md` — SPA shape, route map, data flow, state handling, design decisions.
  - `docs/frontend/trd.md` — FR/NFR for the frontend, API surface consumed, acceptance criteria.
  - `docs/frontend/design.md` — design direction grounded in the verified gbu.ac.in reference; gbu-academics.vercel.app marked unverified (fetch returned title only).
  - `docs/frontend/roadmap.md` — phases 0–4 + later items.
  - `docs/backend/project-overview.md` — API purpose, roles, state machine, current scaffold state (Express 5 stub, Drizzle wired, no schema/routes/auth; drizzle.config.js points at a nonexistent `.ts`).
  - `docs/backend/architecture.md` — layered request lifecycle, approval state machine, transaction rules, authZ matrix, module layout, known tech debt.
  - `docs/backend/trd.md` — FR/NFR for the backend, data model, acceptance criteria.
  - `docs/backend/roadmap.md` — phases 0–4 + later items.
- **repo**: This `docs/changes.md` file created as the running log; `AGENTS.md` and `CLAUDE.md` created at repo root pointing here.

*No source code was changed in this pass — documentation only.*

## 2026-11-15 — Docs follow-up

- **docs/backend/architecture.md**: fixed stale pointer in the header (root `CHANGES.md` → `docs/changes.md`); no content changes.
- Noted during write-up: the file had been edited on disk outside this session; current content was read and preserved.

## 2026-11-16 — Color theme redesign

- **frontend**: Redesigned color theme to match GBU institutional palette. Updated `src/index.css`:
  - Changed `--primary` from oklch(0.21 0.006 285.885) to oklch(0.55 0.15 260) — a deep institutional navy matching gbu.ac.in branding.
  - Updated `--secondary` from oklch(0.967 0.001 286.375) to oklch(0.488 0.243 264.376) for institutional consistency.
  - Added secondary/foreground tokens to dark mode variant.
  - Updated `:root` and `.dark` variants accordingly.
- **frontend**: Created `src/globals.css` with global resets, focus-visible accessibility, link styling, and dark mode support using the new token palette.
