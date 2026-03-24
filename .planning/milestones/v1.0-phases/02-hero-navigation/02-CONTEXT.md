# Phase 2: Hero & Navigation - Context

**Gathered:** 2026-03-23
**Status:** Ready for planning

<domain>
## Phase Boundary

Build the sticky navigation bar and hero section — the first thing every visitor sees. Deliverables: (1) a sticky nav with smooth scroll to page sections, (2) a full-viewport hero with animated headline, subheadline, eyebrow label, and a single "Book a Call" CTA button, (3) a subtle scroll indicator at the bottom of the hero. This phase establishes the site's visual first impression and primary conversion entry point.

Requirements covered: FOUND-04, SECT-01, ANIM-01, ANIM-05, CONV-03

</domain>

<decisions>
## Implementation Decisions

### Hero Copy & Layout
- **D-01:** Layout — centered, full-viewport-height hero section. Headline + subheadline + CTA stacked in the middle. Cinematic and premium.
- **D-02:** Headline tone — outcome-focused. Short and punchy (3–6 words). E.g. "Automate the Work. Scale the Business." Claude writes the final copy but must keep it outcome-led and punchy.
- **D-03:** Eyebrow — a small, subtle label above the headline in small caps or muted text. E.g. "AI Automation Agency". Gives context fast before the headline hits.
- **D-04:** Subheadline — one or two lines that expand on the headline. Should clarify who it's for (business owners) and what they get (eliminate repetitive work through AI).
- **D-05:** Single primary CTA only — "Book a Call" button. No secondary link or distraction below it.

### Navigation
- **D-06:** Nav links: Services, Process, About, Contact — four links. These sections are built in later phases; nav links smooth-scroll to them by ID.
- **D-07:** Brand — text wordmark "Velqor" on the left in Geist font. No icon or logo asset required.
- **D-08:** Nav layout — wordmark left, section links center, "Book a Call" button right.
- **D-09:** Scroll behavior — nav becomes sticky and gains a frosted glass effect (dark translucent background + `backdrop-blur`) when the page is scrolled past the top. Transparent at the very top of the page.
- **D-10:** Smooth scroll — clicking any nav link or the CTA glides to the target section using CSS `scroll-behavior: smooth` or Framer Motion scroll utilities.

### CTA Behavior
- **D-11:** "Book a Call" scrolls to the Contact section (`#contact`). The contact section will be built in Phase 4; for now the link should point to `#contact` so it works when that section exists.
- **D-12:** No external Calendly URL in Phase 2 — the CTA stays on-page.

### Hero Background Treatment
- **D-13:** Radial purple glow behind the headline — a `radial-gradient` centered in the hero using the existing `--color-accent` (`#7c3aed`) / `--color-accent-light` (`#a78bfa`) values, fading to transparent. Creates depth and visual hierarchy without adding any new assets or libraries.
- **D-14:** Subtle animated scroll indicator at the bottom of the hero — a small chevron or arrow that bounces gently (Framer Motion `animate` loop). Helps visitors know to scroll.

### Animations (ANIM-01)
- **D-15:** Hero entrance uses AnimatedSection with staggered delays: eyebrow first (delay 0), headline next (delay 0.15), subheadline (delay 0.3), CTA button (delay 0.45). Reuses the existing AnimatedSection component — no new animation primitives needed.

### Claude's Discretion
- Exact headline copy (must be outcome-focused, 3–6 words, punchy)
- Exact subheadline copy (who it's for + what they get)
- Specific animation easing and duration (AnimatedSection defaults are fine)
- Button styling details (padding, border-radius, glow on hover) — use accent color system
- Mobile nav behavior (hamburger menu vs. collapsed links) — standard mobile approach

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Context
- `.planning/PROJECT.md` — Brand vision, core value (lead generation), aesthetic direction
- `.planning/REQUIREMENTS.md` — FOUND-04, SECT-01, ANIM-01, ANIM-05, CONV-03 acceptance criteria
- `.planning/ROADMAP.md` — Phase 2 success criteria (4 checkpoints to satisfy)

### Phase 1 Decisions (established patterns)
- `.planning/phases/01-project-foundation/01-CONTEXT.md` — Color palette, typography, AnimatedSection API decisions locked in Phase 1

### Existing Code
- `src/components/ui/AnimatedSection.tsx` — The animation component to reuse for hero entrance (delay, direction props)
- `src/app/globals.css` — All CSS tokens: `--color-background`, `--color-accent`, `--color-accent-light`, `--color-border`, `--color-muted`, `--color-foreground`

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `AnimatedSection` (`src/components/ui/AnimatedSection.tsx`): Wraps any children with fade-up animation. Props: `delay` (number), `direction` (up/down/left/right), `className`. Use this for hero entrance stagger.
- `cn` utility (`src/lib/cn.ts`): className merge helper — use for conditional nav classes (transparent vs. frosted).
- CSS tokens (`src/app/globals.css`): `bg-background`, `text-foreground`, `text-accent`, `text-accent-light`, `text-muted`, `bg-accent` — all available as Tailwind classes via `@theme` block.

### Established Patterns
- Framer Motion for all animations — `whileInView` for scroll-triggered, `animate` for on-load/loop animations
- Tailwind v4 CSS-first config — add new tokens to `@theme` block in `globals.css`, not `tailwind.config.js`
- `viewport={{ once: true }}` on AnimatedSection — animations trigger only once, not on scroll-back

### Integration Points
- `src/app/page.tsx` — current test page; will be replaced with the real Hero section markup in this phase
- Nav component needs to be created and imported into `src/app/layout.tsx` (or `page.tsx`) so it appears on every page
- Section IDs (`#services`, `#process`, `#about`, `#contact`) need to be reserved now for future phases to hook into

</code_context>

<specifics>
## Specific Ideas

- Radial glow: use `background: radial-gradient(ellipse at 50% 40%, #7c3aed33 0%, transparent 70%)` behind the hero text — leverages existing accent color, no new values needed
- Nav frosted glass: `bg-background/80 backdrop-blur-md` when scrolled (Tailwind + `useScrollY` or a simple scroll listener)
- Scroll indicator: small animated chevron at `bottom-8` of the hero — bouncing loop using Framer Motion `animate={{ y: [0, 8, 0] }}` with `repeat: Infinity`
- Eyebrow label: `text-accent-light text-sm tracking-widest uppercase` — uses existing muted accent color

</specifics>

<deferred>
## Deferred Ideas

- Hamburger / mobile menu animation — standard approach deferred to Claude's discretion; full mobile polish is Phase 5
- Secondary "See our services" link in hero — explicitly not included (D-05)
- Calendly integration in the CTA — Phase 4+ (BOOK-01 is a v2 requirement)

</deferred>

---

*Phase: 02-hero-navigation*
*Context gathered: 2026-03-23*
