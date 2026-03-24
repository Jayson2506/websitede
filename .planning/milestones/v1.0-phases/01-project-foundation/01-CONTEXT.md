# Phase 1: Project Foundation - Context

**Gathered:** 2026-03-23
**Status:** Ready for planning

<domain>
## Phase Boundary

Scaffold the Next.js 15 project with Tailwind CSS v4, Framer Motion, TypeScript, and the core design token system — dark color palette, typography, and a reusable AnimatedSection component. This phase delivers nothing visible to end-users; it delivers the foundation every subsequent phase builds on.

Requirements covered: FOUND-01, FOUND-02, FOUND-03

</domain>

<decisions>
## Implementation Decisions

### Color Palette
- **D-01:** Background — near-black, approximately `#0d0d0d` (between `#0a0a0a` and `#111111`). Not pure black — slightly softer for extended reading comfort while still feeling premium.
- **D-02:** Primary accent — violet/purple range: `#7c3aed` (600) for interactive elements, `#a78bfa` (400) for glows and highlights. This distinguishes Velqor from the typical blue AI brand.
- **D-03:** Colors defined as CSS custom properties on `:root` (Tailwind v4 `@theme` block) — not hardcoded in component classes.

### Typography
- **D-04:** Font family — Geist (Vercel's typeface). Use `next/font/google` or `next/font/local` to self-host. Clean, modern, built for dark interfaces and technical brands.
- **D-05:** Font applied at root layout level — all sections inherit it without per-component imports.

### AnimatedSection Component
- **D-06:** Default animation — fade up: opacity `0 → 1`, translateY `40px → 0`. Clean and modern without being distracting.
- **D-07:** Triggers once (not on every scroll-back) via `viewport={{ once: true }}`.
- **D-08:** Props to expose: `delay` (stagger), `direction` (up/down/left/right for flexibility in later phases), `className` for layout overrides.
- **D-09:** Uses Framer Motion `whileInView` pattern — not a custom scroll listener.

### Claude's Discretion
- Specific easing curve for animations (spring vs tween, exact duration) — standard approach is fine
- Exact CSS variable naming convention (e.g., `--color-background` vs `--bg`) — use clear, readable names
- Whether to include a `globals.css` reset or rely on Tailwind's preflight

</decisions>

<specifics>
## Specific Ideas

- Violet accent: user confirmed `#7c3aed–#a78bfa` range — use the darker shade for solid elements (buttons, borders) and lighter shade for glows, gradients, text highlights
- Geist font chosen because it pairs well with Next.js App Router and gives a premium-tech feel consistent with the Velqor brand direction
- AnimatedSection should be generic enough to handle all 5 phases — invest in making the API clean now

</specifics>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Context
- `.planning/PROJECT.md` — Brand vision, aesthetic direction, core constraints
- `.planning/REQUIREMENTS.md` — FOUND-01, FOUND-02, FOUND-03 acceptance criteria
- `.planning/ROADMAP.md` — Phase 1 success criteria (4 checkpoints to satisfy)

### Research
- `.planning/research/STACK.md` — Recommended stack with versions (Next.js 15, Tailwind 4, Framer Motion 11, Geist)
- `.planning/research/ARCHITECTURE.md` — Component structure and suggested build order
- `.planning/research/PITFALLS.md` — Common mistakes for this stack (Tailwind v4 CSS-first config, hydration issues, animation-only-opacity-transform rule)

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- None yet — greenfield project

### Established Patterns
- None yet — this phase establishes them

### Integration Points
- All future phases will import from the component structure established here (`components/ui/AnimatedSection`, `app/globals.css` tokens)

</code_context>

<deferred>
## Deferred Ideas

- Secondary accent color (e.g., a warm or cyan complement) — not needed for Phase 1 tokens, can be added when a specific section calls for it
- Dark mode toggle — site is dark-only for v1

</deferred>
