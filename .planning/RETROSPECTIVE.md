# Project Retrospective

*A living document updated after each milestone. Lessons feed forward into future planning.*

## Milestone: v1.0 — MVP

**Shipped:** 2026-03-24
**Phases:** 6 | **Plans:** 14 | **Timeline:** 1 day

### What Was Built

- Next.js 16 single-page marketing site for Velqor Solutions with cinematic dark theme (deep blacks, violet accents)
- Reusable `AnimatedSection` scroll-reveal component with configurable delay, direction, and stagger — used across all 8 sections
- Full page: Hero + Nav, Services (3 cards), How It Works (4 steps), About, Final CTA, Contact form, Footer
- Formspree-wired contact form with validation, error/success states, and accessibility (`noValidate` + custom inline errors)
- SEO metadata (OG, Twitter, canonical), `robots.txt`, `sitemap.xml` via Next.js App Router conventions
- Responsive at 375px/768px/1440px — only Nav.tsx required fixes (all other components were mobile-first from the start)
- `.env.local.example` documenting `NEXT_PUBLIC_FORMSPREE_ID` setup for deployment

### What Worked

- **Wave-based parallel execution** — independent plans within a wave ran concurrently, cutting wall-clock time significantly
- **AnimatedSection abstraction** — a single wrapper handled all scroll animations; zero custom animation logic in section components
- **Tailwind v4 CSS-first** — custom tokens as CSS variables (`--color-violet-accent`, `--bg-base`) composed cleanly without a config.js; no migration friction
- **Build-as-gate** — running `npm run build` after every plan caught TypeScript and import errors immediately; zero silent failures
- **Interactive approval mode** — human checkpoints on copy and visual verification caught mismatches before they compounded
- **Checkpoint plan (06-02)** — human-verify type correctly paused the executor and surfaced clear browser testing instructions

### What Was Inefficient

- **REQUIREMENTS.md stale checkboxes** — 7 requirements were implemented and verified but checkboxes were never updated; required audit cleanup at milestone end
- **Phase 1 VERIFICATION.md gap** — no formal VERIFICATION.md was produced; 01-03-SUMMARY.md served as substitute, creating a documentation gap flagged by the milestone audit
- **Nyquist compliance not executed** — all VALIDATION.md files remained in `draft` state; practical mitigation was human visual checks, but formal test infrastructure was never stood up
- **Worktree merge conflicts** — STATE.md and ROADMAP.md updated in both worktree and orchestrator context, requiring manual conflict resolution; sequential STATE.md updates would avoid this

### Patterns Established

- `NEXT_PUBLIC_` prefix + `.env.local.example` for client-side service config (Formspree pattern; reusable for analytics, maps, etc.)
- `process.env.NEXT_PUBLIC_X` direct property access (not destructured) for Next.js build-time inlining compatibility
- `robots.txt` and `sitemap.xml` in `src/app/` (App Router convention), not `/public/`
- `AnimatedSection` with `delay` + `direction` props as the standard scroll-reveal wrapper — avoids per-component animation boilerplate
- Step number circles with `bg-[#111111] + z-10` to visually "break" horizontal connector lines — creates layered depth without pseudo-elements

### Key Lessons

1. **Plan checkpoint tasks explicitly** — marking `autonomous: false` on verification plans surfaces them cleanly for human review; don't bury human-verify steps inside autonomous plans
2. **REQUIREMENTS.md needs checkbox discipline** — update checkboxes in the same commit as the work, not at milestone end; stale state creates audit noise
3. **Worktree STATE.md contention** — when orchestrator and executor both update STATE.md, prefer letting only the executor update it to avoid merge conflicts on every phase
4. **`npm run build` is the cheapest integration test** — for a UI project with no automated test suite, a clean build after each plan catches the most errors per token spent

### Cost Observations

- Model mix: ~80% opus (executor agents), ~20% sonnet (verifier agents)
- Sessions: 1 session (executed in a single day)
- Notable: Parallel wave execution with worktrees kept orchestrator context lean; each executor started fresh with full context

---

## Cross-Milestone Trends

### Process Evolution

| Milestone | Phases | Plans | Key Change |
|-----------|--------|-------|------------|
| v1.0 | 6 | 14 | Initial baseline — wave execution, checkpoint plans, worktree isolation established |

### Cumulative Quality

| Milestone | Automated Tests | Coverage | Zero-dep Additions |
|-----------|----------------|----------|-------------------|
| v1.0 | 0 (UI-only, build-as-gate) | — | 0 |

### Top Lessons (Verified Across Milestones)

1. Human checkpoints on copy and visual verification catch the most impactful issues — automate what you can, but gate visual quality on human eyes
2. A passing build is a meaningful quality signal for UI projects — make it the default acceptance criterion
