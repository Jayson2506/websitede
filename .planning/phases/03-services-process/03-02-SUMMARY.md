---
phase: 03-services-process
plan: 02
subsystem: ui
tags: [react, tailwind, framer-motion, animated-section, connector-lines]

# Dependency graph
requires:
  - phase: 03-01
    provides: Services component, AnimatedSection stagger pattern, card grid conventions
  - phase: 02-hero-navigation
    provides: AnimatedSection component, dark section patterns, section ID conventions
  - phase: 01-project-foundation
    provides: CSS tokens (color-background, color-accent, color-border), cn utility, globals.css theme
provides:
  - Process (How It Works) section component (src/components/Services.tsx) with id="process"
  - Four animated process steps (Discover, Design, Build, Launch) with connector lines
  - Wired page.tsx rendering Hero, Services, and Process with correct nav scroll targets
affects: [04-cta-contact, page.tsx integration]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - ProcessStep data array with number/name/description fields
    - Absolutely positioned horizontal connector line behind step number circles on desktop
    - Step number circles with bg-[#111111] + z-10 to visually break the connector line
    - AnimatedSection stagger pattern at i * 0.1 delay (0, 0.1, 0.2, 0.3) for 4 steps

key-files:
  created:
    - src/components/Process.tsx
  modified:
    - src/app/page.tsx

key-decisions:
  - "Horizontal connector line implemented as absolutely positioned div at top-[1.75rem] behind step number circles — simpler and more reliable than CSS pseudo-elements or interleaved grid items"
  - "Step numbers rendered as inline-flex circle with bg-[#111111] and z-10 so they appear to sit on top of the connector line, creating a visual break per UI-SPEC"
  - "page.tsx remains a server component importing client components (Services, Process) — established pattern from Phase 2 Hero import"

patterns-established:
  - "Pattern: Process section background banding — bg-[#111111] on section vs default bg-background (#0d0d0d) creates subtle visual separation between Services and Process sections"
  - "Pattern: Horizontal connector behind step numbers — relative container with absolute border-t div at fixed top offset; step number circles use matching bg color + z-10 to break the line visually"

requirements-completed: [SECT-03, ANIM-02, ANIM-03]

# Metrics
duration: 3min
completed: 2026-03-23
---

# Phase 03 Plan 02: Process Section and Page Wiring Summary

**Process (How It Works) section with four animated steps, desktop horizontal connector line, and both Services and Process wired into page.tsx replacing Phase 3 stubs**

## Performance

- **Duration:** ~3 min
- **Started:** 2026-03-23T16:59:54Z
- **Completed:** 2026-03-23T17:02:00Z
- **Tasks:** 2 of 2
- **Files modified:** 2

## Accomplishments

- Created Process.tsx with `id="process"`, `bg-[#111111]` background banding, and responsive 1/2/4 column grid
- Built four process steps: Discover, Design, Build, Launch with step numbers 01-04
- Implemented staggered AnimatedSection reveals with delays 0, 0.1, 0.2, 0.3 for sequential step entry
- Added horizontal connector line on desktop (lg+) using absolutely positioned div behind step number circles
- Step number circles use bg-[#111111] and z-10 to visually break the connector line
- Wrote real copy for all four process steps — no placeholders
- Updated page.tsx: imported Services and Process, replaced Phase 3 stubs, preserved Phase 4 stubs
- Nav links #services and #process now target real rendered sections

## Task Commits

1. **Task 1: Create Process (How It Works) section component** - `8bc3aca` (feat)
2. **Task 2: Wire Services and Process components into page.tsx** - `46a0a2d` (feat)

## Files Created/Modified

- `/home/jayson/website/src/components/Process.tsx` — "use client" component exporting Process; ProcessStep interface, steps data array, section with bg-[#111111], eyebrow/heading/subheading wrapped in AnimatedSection, 4-col desktop grid with absolute connector line and staggered step entries
- `/home/jayson/website/src/app/page.tsx` — Server component updated to import Services and Process, replacing Phase 3 section stubs; Phase 4 about/contact stubs preserved

## Decisions Made

- Horizontal connector line as absolutely positioned `border-t border-border` div at `top-[1.75rem]` — simpler than CSS pseudo-elements or interleaved connector grid items; reliable across all viewport widths at lg+ breakpoint
- Step number circles rendered as `inline-flex w-10 h-10 rounded-full bg-[#111111] z-10` so they sit above the connector line and create visual breaks, matching the UI-SPEC layering intent
- page.tsx remains a server component; no "use client" needed since it only imports/renders client components — consistent with the Phase 2 Hero pattern

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

None.

## Known Stubs

None — all content is wired and real. Phase 4 section stubs (about, contact) are intentional placeholders for Phase 4 plans, not stubs in the sense of missing functionality for this plan's goal.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- Process.tsx complete with id="process" anchor satisfying Nav smooth-scroll link from Phase 2
- Services.tsx and Process.tsx both rendered in page.tsx — full Phase 3 integration complete
- Phase 4 (about, contact sections) can proceed — stubs are in place with correct IDs

---
*Phase: 03-services-process*
*Completed: 2026-03-23*
