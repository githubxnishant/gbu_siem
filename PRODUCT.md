# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

College students applying for their official college ID card. They visit the
public homepage, sign in/sign up, and use the student dashboard to apply,
check application status, and download the issued card.

Other audiences exist in the product (administrative roles such as librarian,
HOD, dean, who approve applications in sequence) but are out of scope for the
current homepage work.

## Product Purpose

A university portal for managing college ID cards end to end: a student
submits an application and it passes through a defined approval sequence
before the card is issued and available for download. Success = a student can
apply once, see a clear status at every stage, and download the finished card.

## Positioning

Not a generic student-information system: the portal's core mechanism is a
strict, ordered, multi-role approval chain (each role approves or rejects with
a reason before the application advances) surfaced to the student as a single
legible status timeline.

## Operating Context

- Frontend: Vite, React 19, Tailwind CSS v4, axios, lucide-react, react-router-dom, Clerk for auth (planned, not yet integrated)
- Backend: Node, Express 5, Postgres, Drizzle ORM (`src/` scaffold only)
- JS/JSX only — no TypeScript anywhere (user decision, 2026-11-15)
- Homepage is public/unprotected; everything behind it requires Clerk auth
- Reference for tone/visual direction: gbu-sdms.vercel.app (Gautam Buddha University SDMS) — institutional, formal, maroon-on-off-white palette

## Capabilities and Constraints

Student-facing (confirmed goal, mostly unbuilt):
- Apply for college ID card
- View application status (stages: librarian → HOD → dean)
- Download the issued card

Constraints:
- Homepage unprotected; dashboard protected by Clerk
- All source in plain JavaScript/JSX
- Students-first bias for current work; admin side deliberately out of scope for homepage copy and design
- Student access model: OPEN DECISION — not decided yet (open sign-up vs college email domain vs provisioned accounts)

## Brand Commitments

- Institution: "My college/university" (user's own institution) — exact name NOT provided yet; must be supplied or placeholdered
- Desired feeling: college's official portal (formal, trustworthy, institutional)
- Reference: gbu-sdms.vercel.app (Gautam Buddha University SDMS), explicit user inspiration

## Evidence on Hand

- Working Vite + Tailwind v4 + shadcn `index.css` theme (newly set up, `src/index.css`)
- `src/pages/Home.jsx` placeholder (icon + "Home" + welcome line)
- No logo, no institution assets, no real copy provided yet — must not fabricate accreditation/affiliation claims
- Reference site gbu-sdms.vercel.app (CSS readable; SPA, markup not) — maroon `#7b3b5a` family on `#faf7f9`-ish off-whites, amber `yellow-200` accents, fadeInUp motion, system sans

## Product Principles

1. Official-first: it must feel like the college's real portal, not a marketing page.
2. One clear path: every visitor leaves understanding apply → track → download.
3. Students-first: copy, hierarchy, and affordances biased to the applicant; role/approval internals stay out of the public page.
4. Trust through structure: real process, real statuses, no invented testimonials or fake stats.
5. Jargon discipline: names of internal roles stay out of the homepage unless the user asks.

## Accessibility & Inclusion

No product-specific standard established yet. Default to accessible semantics, keyboard navigability, sufficient contrast for the dark maroon on light background (checked — fine), and visible focus states.
