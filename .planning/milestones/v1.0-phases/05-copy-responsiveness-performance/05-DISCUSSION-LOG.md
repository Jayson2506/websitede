# Phase 5: Copy, Responsiveness & Performance - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Session:** 2026-03-23
**Mode:** Interactive discuss

---

## Gray Areas Presented

All four areas selected by user.

1. Copy review scope
2. Responsive priorities
3. OG image & SEO
4. Performance scope

---

## Copy Review Scope

**Q:** The copy is already written in all components. How do you want to handle it in Phase 5?
- Review & refine ✓ (selected)
- Audit only — flag weak spots
- Accept as-is, ship it

**Q:** When Claude proposes copy refinements, how should they be delivered?
- Section-by-section proposals ✓ (selected)
- Full site copy draft first
- Claude decides

---

## Responsive Priorities

**Q:** The site has partial responsive breakpoints. What's the priority target for mobile?
- Mobile-first audit ✓ (selected)
- Hero + Nav focus
- Claude decides

**Q:** The mobile nav menu already has state (mobileOpen). How should it behave when open?
- Dropdown below the nav bar ✓ (selected)
- Full-screen overlay
- Current behavior is fine

---

## OG Image & SEO

**Q:** Layout.tsx has a title and description but no OG image. What's the strategy for the social sharing card?
- Text-only OG tags ✓ (selected)
- Static OG image placeholder
- Next.js opengraph-image.tsx

**Q:** Beyond OG tags, what other SEO metadata should Phase 5 include?
- Canonical URL tag ✓ (selected)
- Twitter/X card tags ✓ (selected)
- robots.txt / sitemap ✓ (selected)
- Keep it minimal ✓ (selected)

*Note: User selected both "robots.txt / sitemap" and "Keep it minimal" — interpreted as: include canonical + Twitter cards + robots.txt/sitemap, but no structured data or advanced SEO beyond this list.*

---

## Performance Scope

**Q:** The site has no images — Framer Motion is the main bundle concern. How deep does performance optimization go?
- Lighthouse 90+ target ✓ (selected)
- Minimal — just ship it
- Deep optimization

**Q:** For web fonts — the site uses Geist and Geist Mono via next/font/google. Any font preferences?
- Keep Geist, optimize loading ✓ (selected)
- Add a display font for headings
- Claude decides

---

## Outcome

User confirmed ready for context after all four areas covered.
