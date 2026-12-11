# Design — Frontend

Last updated: 2026-11-15.
**Sources:** verified — https://www.gbu.ac.in/ (fetched; structure/tone extracted below).
**Unverified:** https://gbu-academics.vercel.app/ (fetch returned only the title "GBU Academics by Nishant"; no palette/components could be observed). Anything attributed to it below is a **proposal**, not an extraction — do not treat it as derived from that site.

## 1. Design intent

A university service portal, not a marketing site. The UI should read as **official, calm, and trustworthy** — the same register as gbu.ac.in — while staying fast to build with Tailwind v4 + shadcn tokens already wired in `src/index.css`.

Borrowed from the verified gbu.ac.in reference:
- Thin utility top bar → institutional header with logo/brand → primary nav.
- Densely informative modules (notices, quick links, services) over sparse storytelling.
- White cards, neutral borders, restrained accent from the institutional palette; no bright student-app colors.
- Link-rich, task-oriented hierarchy; footer with contact/address/quick links.
- Conservative motion; clarity over novelty.

## 2. Color system

Built on the existing shadcn tokens in `src/index.css` (`--background`, `--foreground`, `--primary`, `--muted`, `--border`, `--destructive`, `--accent`, …) — **do not introduce raw hexes**; map semantic roles to tokens:

| Role | Token | Use |
|---|---|---|
| Surface | `--background`, `--card` | page, cards |
| Text | `--foreground`, `--muted-foreground` | body, secondary |
| Brand/CTA | `--primary` (set to a deep institutional blue/navy in `:root`, e.g. oklch ~0.55 0.15 260) | buttons, links |
| Status | `--destructive` (reject), `--accent`/green token (approve), amber (pending) | badges |
| Border | `--border` | dividers, inputs |

Dark mode: tokens already have a `.dark` variant; keep both complete. Status colors must keep ≥ 4.5:1 contrast on both themes.

## 3. Typography

- System sans stack (matches the institutional site's utilitarian feel); `--font-sans` token.
- Scale: page title `text-3xl font-semibold tracking-tight`; section `text-xl font-semibold`; body `text-sm`/`text-base`; metadata `text-xs text-muted-foreground`.
- Numbers (roll no, dates) in tabular-nums where listed.

## 4. Layout

```
┌──────────────────────────────────────────────┐
│ utility bar (helpline, notices link)          │
├──────────────────────────────────────────────┤
│ logo  GBU ID Card Portal      [sign in/user]  │
├──────────────────────────────────────────────┤
│ nav: Home | Apply | My applications | (Admin) │
├──────────────────────────────────────────────┤
│ hero band (compact, one CTA)                  │
│ ┌──────────┬──────────┬──────────┐           │
│ │ service  │ service  │ service  │  cards     │
│ └──────────┴──────────┴──────────┘           │
│ content route outlet                          │
├──────────────────────────────────────────────┤
│ footer: address · links · maintainer credit   │
└──────────────────────────────────────────────┘
```

- Max width `max-w-6xl` centered, `px-4` gutters; dense modules use `gap-4` grids (`sm:grid-cols-2 lg:grid-cols-3`).
- Staff area adds a slim sidebar (`w-60`) with Queue / History / (Profile); student area keeps a top-tab layout.

## 5. Components (shadcn pattern, hand-written)

- `StatusBadge` — pill, token-colored, text label (never color alone).
- `ApprovalTimeline` — vertical list of `approvals[]`: role, actor, action icon (Check/X), reason, timestamp.
- `ApplicationForm` — labeled inputs, photo dropzone/preview, inline validation errors.
- `QueueTable` — sticky header, row click → detail, action column.
- `EmptyState` — icon + one line + CTA (e.g. "No applications yet — Apply now").
- `Layout` — utility bar + header + nav + footer; `AuthLayout` for sign-in pages.

## 6. Interaction & tone

- Motion: subtle (fade/slide on route change, `tw-animate-css` already imported); no parallax/hero splash.
- Buttons: primary `--primary` solid; destructive `--destructive` outline; disabled while submitting.
- Feedback: inline banners (`aria-live`) for success/error; toasts only for transient actions.
- Voice: official, brief, student-first ("Apply for your ID card", "Track your application") — no marketing flourish.

## 7. Accessibility & responsiveness

- Labels bound to inputs; focus-visible rings; keyboard-navigable tables/queues; `aria-live` on status banners.
- 360px → 1200px+; tables horizontal-scroll on mobile; forms single-column < 768px.
- Color contrast ≥ 4.5:1; status never color-only.

## 8. Open items (verify before sign-off)

- Exact institutional hex palette/logo lockup (sample from gbu.ac.in assets when available).
- Whether the main site's carousel/menu must be mirrored or the portal stays a simpler service subsite (current plan: simpler subsite).
- Bilingual needs (assume none for v1).
- `gbu-academics.vercel.app` visual reference — fetch returned only its title; provide a screenshot/HTML export if its look is required.

## 9. What we are NOT doing

- No custom design system from scratch (tokens already exist).
- No component library (MUI/Chakra) — shadcn pattern only.
- No PDF card rendering in v1 (deferred per scope).
