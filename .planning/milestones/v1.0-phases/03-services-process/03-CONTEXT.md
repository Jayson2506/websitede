# Phase 3: Services & Process - Context

**Gathered:** 2026-03-23
**Status:** Ready for planning

<domain>
## Phase Boundary

Build two new sections — **Services** (three service cards for Workflow Automation, AI Chatbots & Agents, and Data & Reporting Automation) and **How It Works** (four-step horizontal process showing how Velqor delivers automation). Deliverables include scroll-triggered reveals, staggered card entry animations, and card hover lift effects. This phase makes the site's value proposition scannable and demonstrates Velqor's process.

Requirements covered: SECT-02, SECT-03, ANIM-02, ANIM-03, ANIM-04

</domain>

<decisions>
## Implementation Decisions

### Service Card Design
- **D-01:** Layout — 3-column equal grid. All three cards same width in a row. Symmetrical, clean.
- **D-02:** Each card contains: a simple SVG icon (top), title, and a short description (2–3 sentences). No feature bullets, no CTA link per card.
- **D-03:** Icons — one minimal inline SVG per service. Gear/cog for Workflow Automation, chat bubble for AI Chatbots & Agents, bar chart for Data & Reporting. Inline SVG only — no icon library dependency.
- **D-04:** Card background — slightly elevated dark (`#1a1a1a`), thin `--color-border` border at rest. On hover: border transitions to `--color-accent` (violet), card translates up ~4–6px, subtle drop-shadow. No card-level CTA button.

### How It Works Section
- **D-05:** Layout — horizontal 4-step row with subtle connector lines between steps. Step numbers displayed (01, 02, 03, 04).
- **D-06:** Stage names (action verbs): **Discover → Design → Build → Launch**.
- **D-07:** Each step: step number (accent color), step name (bold), short description (1–2 sentences explaining what happens at that stage). Claude writes all copy.
- **D-08:** Section background — slightly lighter than the main background (~`#111111` to `#141414`) to visually band it from the Services section above. Stays within the dark theme.

### Animations
- **D-09:** Scroll-triggered reveals — use existing `AnimatedSection` (`whileInView`, `once: true`) for both sections. No new animation primitives.
- **D-10:** Staggered entry — service cards animate in sequentially using `AnimatedSection` `delay` prop (e.g., 0, 0.1, 0.2). Same for How It Works steps.
- **D-11:** Card hover lift — `translateY(-4px to -6px)` on hover via Tailwind `hover:-translate-y-1` or Framer Motion `whileHover`. Combined with accent border color transition. This is the primary hover affordance for cards — no per-card CTA button needed to satisfy ANIM-04.

### Button Glow (ANIM-04 clarification)
- **D-12:** The "buttons glow on hover" success criterion applies to the hero "Book a Call" CTA (already built) and future CTA buttons in Phase 4+. No per-card buttons are added in this phase.

### Claude's Discretion
- Exact copy for each service card description (must reflect Velqor's three service pillars)
- Exact copy for each How It Works step description (Discover / Design / Build / Launch)
- Connector line styling (dashed, solid, or gradient — whichever fits the dark theme best)
- Icon styling (stroke weight, size, color — use accent system)
- Exact card padding, border-radius, and shadow values

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Context
- `.planning/PROJECT.md` — Brand vision, core value (lead generation), aesthetic direction
- `.planning/REQUIREMENTS.md` — SECT-02, SECT-03, ANIM-02, ANIM-03, ANIM-04 acceptance criteria
- `.planning/ROADMAP.md` — Phase 3 success criteria (5 checkpoints to satisfy)

### Prior Phase Decisions
- `.planning/phases/01-project-foundation/01-CONTEXT.md` — Color palette, typography, AnimatedSection API (D-01 through D-09 from Phase 1)
- `.planning/phases/02-hero-navigation/02-CONTEXT.md` — CTA button glow pattern (hover:shadow-[0_0_24px_rgba(167,139,250,0.4)]), established dark card patterns, section ID conventions

### Existing Code
- `src/components/ui/AnimatedSection.tsx` — Animation wrapper to reuse for all scroll-triggered and staggered animations
- `src/app/globals.css` — All CSS tokens: `--color-background`, `--color-accent`, `--color-accent-light`, `--color-border`, `--color-muted`, `--color-foreground`
- `src/components/Hero.tsx` — Reference for AnimatedSection stagger pattern (delay 0, 0.15, 0.3, 0.45)
- `src/app/page.tsx` — Where new sections are wired in (Services and Process sections need `id="services"` and `id="process"` to match nav links)

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `AnimatedSection` (`src/components/ui/AnimatedSection.tsx`): Handles all scroll-triggered and staggered animations. Props: `delay`, `direction`, `className`. Use for all card reveals.
- `cn` utility (`src/lib/cn.ts`): className merge helper for conditional hover/border classes.
- CSS tokens (`src/app/globals.css`): `bg-background`, `text-foreground`, `text-accent`, `text-accent-light`, `text-muted`, `bg-accent`, `border-border` — all available as Tailwind classes.

### Established Patterns
- Framer Motion `whileInView` via `AnimatedSection` — scroll animations only; `viewport={{ once: true }}`
- Tailwind v4 CSS-first config — new tokens go in `@theme` block in `globals.css`
- Hover glow: `hover:shadow-[0_0_24px_rgba(167,139,250,0.4)] transition-shadow duration-300` (from Hero CTA)
- Dark card: `#1a1a1a` background, `--color-border` border (adapt for service cards)

### Integration Points
- `src/app/page.tsx` — Services section (`id="services"`) and How It Works section (`id="process"`) must be added here to match Nav smooth-scroll links
- Nav already has `Services` and `Process` links pointing to `#services` and `#process` — these IDs must be present in this phase

</code_context>

<specifics>
## Specific Ideas

- Card hover: `hover:-translate-y-1 hover:border-accent transition-all duration-300` — combines lift and border color change cleanly
- How It Works connector: a thin horizontal line (`border-t border-border` or gradient line) between step number circles — keep subtle so it doesn't compete with content
- Section separator: `background-color: #111111` on the How It Works `<section>` element — barely visible but enough to band the page
- Icon accent: icons in `text-accent-light` (`#a78bfa`) against the dark card background — adds visual hierarchy without new colors

</specifics>

<deferred>
## Deferred Ideas

- Per-card "Learn more" or service detail links — out of scope for Phase 3 (no destination pages yet); Phase 4+ territory
- Animated connector lines (drawing effect on scroll) — would require custom animation beyond AnimatedSection; deferred to polish phase
- Featured/hero card treatment for one service — user chose equal grid; this idea is parked

</deferred>

---

*Phase: 03-services-process*
*Context gathered: 2026-03-23*
