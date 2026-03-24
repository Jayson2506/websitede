---
phase: 05-copy-responsiveness-performance
plan: "01"
subsystem: seo-accessibility
tags: [seo, metadata, reduced-motion, accessibility, robots, sitemap]
dependency_graph:
  requires: []
  provides: [seo-metadata, robots-txt, sitemap-xml, reduced-motion-animations]
  affects: [src/app/layout.tsx, src/components/ui/AnimatedSection.tsx]
tech_stack:
  added: []
  patterns: [Next.js Metadata export, useReducedMotion hook pattern]
key_files:
  created:
    - src/app/robots.txt
    - src/app/sitemap.xml
  modified:
    - src/app/layout.tsx
    - src/components/ui/AnimatedSection.tsx
decisions:
  - "robots.txt and sitemap.xml placed in src/app/ (App Router convention), not /public/"
  - "Twitter card type is summary (not summary_large_image) — no OG image per D-05"
  - "AnimatedSection useReducedMotion follows Hero.tsx pattern established in Phase 2"
metrics:
  duration: "1min"
  completed_date: "2026-03-23"
  tasks: 2
  files: 4
---

# Phase 5 Plan 01: SEO Metadata and Reduced Motion Summary

Full SEO metadata via Next.js Metadata export (OG tags, Twitter card, canonical, robots) plus AnimatedSection updated to respect OS reduced-motion preference via useReducedMotion hook.

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | Add SEO metadata to layout.tsx and create robots.txt + sitemap.xml | 98ded16 | src/app/layout.tsx, src/app/robots.txt, src/app/sitemap.xml |
| 2 | Add useReducedMotion to AnimatedSection | fd78ad3 | src/components/ui/AnimatedSection.tsx |

## What Was Built

### Task 1: SEO Metadata

Updated `src/app/layout.tsx` to replace the minimal metadata export with the full SEO metadata object:
- `metadataBase: new URL("https://velqor.com")` — resolves relative URLs for OG/Twitter tags
- `openGraph` block with title, description, url, siteName, locale, type
- `twitter` block with card type `"summary"`, title, description
- `alternates.canonical: "/"` — canonical link tag
- `robots: { index: true, follow: true }` — robots meta tag
- No `og:image` / `images:` field per D-05 (text-only OG tags for v1)

Created `src/app/robots.txt` (in app/ per App Router convention, NOT in /public/):
- User-Agent wildcard allow directive
- Sitemap reference to https://velqor.com/sitemap.xml

Created `src/app/sitemap.xml` (in app/ per App Router convention, NOT in /public/):
- Single URL entry for https://velqor.com with 2026-03-23 lastmod, monthly changefreq, priority 1

### Task 2: AnimatedSection Reduced Motion

Updated `src/components/ui/AnimatedSection.tsx`:
- Added `useReducedMotion` to import from `motion/react`
- Added `const shouldReduceMotion = useReducedMotion()` at function top
- Updated `hidden` variant: conditionally skips x/y translate offset when reduced motion preferred
- Updated `visible` transition: uses `duration: 0` (instant snap) when reduced motion preferred
- Follows the same pattern as Hero.tsx (established D-10)

## Decisions Made

| Decision | Rationale |
|----------|-----------|
| robots.txt / sitemap.xml in src/app/, not /public/ | App Router file convention — Next.js docs explicitly show these in app/ root |
| Twitter card: "summary" not "summary_large_image" | No OG image in v1 per D-05; large image card without an image would be incorrect |
| useReducedMotion in AnimatedSection follows Hero.tsx pattern | Consistency — Hero.tsx already established the pattern in Phase 2 |

## Deviations from Plan

None — plan executed exactly as written.

## Known Stubs

None — all metadata is real production content (Velqor Solutions domain, real copy).

## Self-Check: PASSED

- `src/app/layout.tsx` — FOUND, contains metadataBase, openGraph, twitter, alternates, robots
- `src/app/robots.txt` — FOUND, contains User-Agent: * and Sitemap directive
- `src/app/sitemap.xml` — FOUND, contains <loc>https://velqor.com</loc>
- `src/components/ui/AnimatedSection.tsx` — FOUND, contains useReducedMotion
- Commit 98ded16 — FOUND (feat(05-01): add full SEO metadata, robots.txt, and sitemap.xml)
- Commit fd78ad3 — FOUND (feat(05-01): add useReducedMotion to AnimatedSection)
- Build passes cleanly (verified twice, no TypeScript errors, no metadataBase warnings)
