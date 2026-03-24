# Phase 5: Copy, Responsiveness & Performance - Context

**Gathered:** 2026-03-23
**Status:** Ready for planning

<domain>
## Phase Boundary

Polish the fully built site to production-ready state: (1) Review and refine copy in every section for tone, clarity, and conversion impact; (2) Audit and fix responsive layout across 375px, 768px, and 1440px breakpoints; (3) Add SEO metadata — OG tags, Twitter/X card tags, canonical URL, robots.txt, and sitemap; (4) Hit Lighthouse 90+ performance score.

Requirements covered: POLS-01, POLS-02, POLS-03, POLS-04

</domain>

<decisions>
## Implementation Decisions

### Copy Review
- **D-01:** Copy review mode — Review & refine. Claude reads each section's copy and proposes improvements for tone, clarity, and conversion impact. User approves before changes are written.
- **D-02:** Delivery — Section-by-section proposals. Claude presents refined copy for one section at a time and waits for approval before moving to the next. Gives user full control per section.

### Responsive Layout
- **D-03:** Approach — Mobile-first audit. Systematically check every section at 375px, 768px, and 1440px. Fix all layout breaks — text overflow, card stacking, spacing, touch targets.
- **D-04:** Mobile nav behavior — Dropdown below the sticky nav bar. Links slide down below the bar when menu is open. The hamburger menu state (`mobileOpen`) already exists in Nav.tsx; just needs the dropdown UI and links closing the menu on tap.

### SEO & Metadata
- **D-05:** OG image strategy — Text-only OG tags for v1. Set `og:title`, `og:description`, `og:type`, `og:url`. No `og:image` — most social platforms handle text-only cards gracefully.
- **D-06:** Metadata scope — Add canonical URL tag, Twitter/X card tags (`twitter:card`, `twitter:title`, `twitter:description`), robots.txt, and sitemap.xml. Keep it minimal beyond this — no structured data or JSON-LD.
- **D-07:** All metadata goes in `layout.tsx` using Next.js `Metadata` export (already in use). robots.txt and sitemap.xml as static files in `/public` or via Next.js route handlers.

### Performance
- **D-08:** Target — Lighthouse 90+ score. Run Lighthouse and fix whatever blocks 90+. Likely areas: animation bundle, web font loading, code splitting.
- **D-09:** Fonts — Keep Geist and Geist Mono. Already using `next/font/google` with `subsets: ["latin"]`. No changes to the font stack.
- **D-10:** `useReducedMotion` is already implemented in Hero.tsx — check that all other animated components also respect it.

### Claude's Discretion
- Specific copy improvements per section (user approves each section before writing)
- Which Lighthouse findings warrant a fix vs. are acceptable to ignore
- robots.txt content (standard allow-all for v1)
- sitemap.xml structure (single-page site, one URL)

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Context
- `.planning/PROJECT.md` — Brand vision, core value (lead generation), tone preferences
- `.planning/REQUIREMENTS.md` — POLS-01 through POLS-04 acceptance criteria
- `.planning/ROADMAP.md` — Phase 5 success criteria (4 checkpoints)

### Prior Phase Decisions
- `.planning/phases/01-project-foundation/01-CONTEXT.md` — Color palette, typography, AnimatedSection API
- `.planning/phases/02-hero-navigation/02-CONTEXT.md` — CTA button pattern, smooth-scroll anchors
- `.planning/phases/03-services-process/03-CONTEXT.md` — Section structure, eyebrow/heading patterns
- `.planning/phases/04-about-cta-contact/04-CONTEXT.md` — About copy tone (mission-forward), Formspree placeholder note

### Existing Code
- `src/app/layout.tsx` — Current metadata (title + description set; expand for OG/Twitter/canonical)
- `src/components/Nav.tsx` — Mobile nav has `mobileOpen` state; needs dropdown UI wired
- `src/components/Hero.tsx` — Reference for `useReducedMotion` pattern (apply to all animated components)
- `src/app/globals.css` — CSS tokens for consistent styling in any new responsive utilities

No external specs — requirements fully captured in decisions above.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `AnimatedSection` (`src/components/ui/AnimatedSection.tsx`): All scroll animations already use this. Check that `useReducedMotion` is respected inside.
- `cn` utility (`src/lib/cn.ts`): Use for conditional responsive classes if needed.
- `next/font/google` (in `layout.tsx`): Already optimally configured with `subsets: ["latin"]`.

### Established Patterns
- Responsive breakpoints already in use: `md:py-24 md:px-8`, `lg:grid-cols-3`, `lg:grid-cols-4`
- Section structure: `py-16 px-6 md:py-24 md:px-8` — consistent padding pattern across all sections
- Mobile nav toggle state: `mobileOpen` / `setMobileOpen` in `Nav.tsx` — exists, not yet wired to a visible menu
- `useReducedMotion` from `motion/react`: Used in Hero only — apply pattern to all animated components

### Integration Points
- `src/app/layout.tsx` — All metadata lives here (Next.js `Metadata` export). Extend for OG, Twitter, canonical.
- `src/components/Nav.tsx` — Add dropdown menu markup controlled by `mobileOpen` state.
- All section components — Copy review pass, responsive fixes, and `useReducedMotion` audit.

</code_context>

<specifics>
## Specific Ideas

- Mobile nav: When `mobileOpen`, render links as a vertical stack below the nav bar using the same dark backdrop/border treatment as the scrolled nav state. Each link tap should call `setMobileOpen(false)`.
- SEO URL: Use `https://velqor.com` as the canonical/OG URL base (placeholder — user can update before deploy).
- sitemap.xml: Single entry for the homepage (`/`). Static file in `/public` is simplest for a one-page site.
- robots.txt: Standard allow-all (`User-agent: * / Allow: /`). Static file in `/public`.

</specifics>

<deferred>
## Deferred Ideas

- Calendly embedded widget — v2, already noted from Phase 4
- Structured data / JSON-LD — not needed for v1 marketing site
- Animated OG image via opengraph-image.tsx — nice-to-have for v2 when the brand is more established
- Display font swap (e.g., Cal Sans for headings) — out of scope; keep Geist for v1

</deferred>

---

*Phase: 05-copy-responsiveness-performance*
*Context gathered: 2026-03-23*
