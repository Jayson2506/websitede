# Roadmap: Velqor Solutions Website

## Overview

This roadmap delivers a cinematic, dark-themed Next.js 15 marketing site for Velqor Solutions. The journey moves from project scaffolding and design tokens, through building each major section with its animations, to final copy polish and performance optimization. Every phase delivers a verifiable, visual increment — the site grows from empty scaffold to conversion-ready marketing page across 5 phases.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [ ] **Phase 1: Project Foundation** - Next.js 15 scaffold with Tailwind dark theme and Framer Motion configured
- [x] **Phase 2: Hero & Navigation** - Hero section with entrance animation, sticky nav, smooth scrolling, and primary CTA
- [x] **Phase 3: Services & Process** - Services cards and How It Works section with scroll-triggered and staggered animations (completed 2026-03-23)
- [ ] **Phase 4: About, CTA & Contact** - About section, final CTA, footer, and working contact form
- [ ] **Phase 5: Copy, Responsiveness & Performance** - Production-quality copy, full responsiveness, SEO meta, and performance optimization

## Phase Details

### Phase 1: Project Foundation
**Goal**: A running Next.js 15 dev server with dark theme tokens, Tailwind v4, and Framer Motion ready for component development
**Depends on**: Nothing (first phase)
**Requirements**: FOUND-01, FOUND-02, FOUND-03
**Success Criteria** (what must be TRUE):
  1. Running `npm run dev` serves a Next.js page with the dark background color applied
  2. Tailwind utility classes render correctly using CSS-first config with custom dark palette variables
  3. A test Framer Motion animation (fade-in on load) works without hydration errors
  4. AnimatedSection reusable wrapper component exists and triggers animation on scroll into view
**Plans**: 3 plans

Plans:
- [x] 01-01-PLAN.md — Scaffold Next.js, upgrade Tailwind v4, dark theme tokens, cn() utility
- [x] 01-02-PLAN.md — AnimatedSection component and verification test page
- [x] 01-03-PLAN.md — Visual verification of all 4 success criteria

### Phase 2: Hero & Navigation
**Goal**: Visitors land on a compelling hero section with animated headline, working navigation, and a clear "Book a Call" CTA
**Depends on**: Phase 1
**Requirements**: FOUND-04, SECT-01, ANIM-01, ANIM-05, CONV-03
**Success Criteria** (what must be TRUE):
  1. Hero section displays a bold headline, subheadline, and primary "Book a Call" button above the fold
  2. Headline and CTA animate in on page load (entrance animation)
  3. Sticky navigation bar remains visible while scrolling and clicking a nav link smooth-scrolls to the target section
  4. "Book a Call" CTA button is visually prominent and appears in the hero section
**Plans**: 2 plans
**UI hint**: yes

Plans:
- [x] 02-01-PLAN.md — Create Nav and Hero components (sticky nav, animated hero entrance, CTA)
- [x] 02-02-PLAN.md — Wire components into page shell with smooth scrolling and visual verification

### Phase 3: Services & Process
**Goal**: Visitors can browse Velqor's three service offerings and understand the engagement process through animated, visually distinct sections
**Depends on**: Phase 2
**Requirements**: SECT-02, SECT-03, ANIM-02, ANIM-03, ANIM-04
**Success Criteria** (what must be TRUE):
  1. Three service cards display for Workflow Automation, AI Chatbots & Agents, and Data & Reporting with distinct content per card
  2. How It Works section shows a step-by-step process for how Velqor delivers automation
  3. Service and process cards animate in sequentially (staggered) as user scrolls into view
  4. Cards lift on hover and buttons glow on hover
  5. All scroll-triggered reveal animations fire once when elements enter the viewport
**Plans**: 2 plans
**UI hint**: yes

Plans:
- [x] 03-01-PLAN.md — Services section with 3 animated cards, inline SVG icons, and hover effects
- [x] 03-02-PLAN.md — How It Works section with 4 process steps, connectors, and page wiring

### Phase 4: About, CTA & Contact
**Goal**: Visitors can learn about Velqor, reach a final conversion prompt, and submit an inquiry through a working contact form
**Depends on**: Phase 3
**Requirements**: SECT-04, SECT-05, SECT-06, CONV-01, CONV-02
**Success Criteria** (what must be TRUE):
  1. About section tells Velqor's story, mission, and why AI automation matters
  2. Final CTA section at the bottom of the page presents a clear "Book a Call" prompt
  3. Footer displays company name, navigation links, and copyright
  4. Contact form with name, email, and message fields validates input and submits successfully
  5. "Book a Call" CTA appears in hero, after services, and in the final CTA section (three placements)
**Plans**: 2 plans
**UI hint**: yes

Plans:
- [ ] 04-01-PLAN.md — About section and Final CTA banner components with scroll animations
- [ ] 04-02-PLAN.md — Contact form with Formspree submission, Footer, and page wiring

### Phase 5: Copy, Responsiveness & Performance
**Goal**: The site is production-ready with compelling copy, responsive layout across devices, proper SEO metadata, and fast load times
**Depends on**: Phase 4
**Requirements**: POLS-01, POLS-02, POLS-03, POLS-04
**Success Criteria** (what must be TRUE):
  1. All sections contain compelling, specific copy — no placeholder or lorem ipsum text anywhere
  2. Site renders cleanly on mobile (375px), tablet (768px), and desktop (1440px) viewports
  3. Page has proper title, meta description, and OG image tags for social sharing
  4. Lighthouse performance score is 90+ with lazy-loaded images and lightweight animation bundle
**Plans**: 3 plans

Plans:
- [ ] 05-01-PLAN.md — SEO metadata (OG, Twitter, canonical, robots.txt, sitemap.xml) and AnimatedSection reduced motion fix
- [x] 05-02-PLAN.md — Responsive audit and fixes across all components at 375px, 768px, 1440px
- [ ] 05-03-PLAN.md — Section-by-section copy review with user approval and final build verification

### Phase 6: Pre-Launch Readiness
**Goal**: The site is shippable — contact form routes to a real Formspree endpoint, responsive layout is browser-verified at all breakpoints, and Lighthouse performance score is measured
**Depends on**: Phase 5
**Requirements**: CONV-02
**Gap Closure**: Closes gaps from v1.0-MILESTONE-AUDIT.md (CONV-02 partial, form submission flow broken, pre-launch verification items)
**Success Criteria** (what must be TRUE):
  1. ContactForm.tsx reads Formspree form ID from `NEXT_PUBLIC_FORMSPREE_ID` env var — no hardcoded placeholder
  2. `.env.local.example` exists with `NEXT_PUBLIC_FORMSPREE_ID=YOUR_FORM_ID` and setup instructions
  3. Browser visual check at 375px, 768px, and 1440px passes (no layout breaks, overflow, or clipping)
  4. Lighthouse performance score measured and documented (target: 90+)
**Plans**: 2 plans

Plans:
- [x] 06-01-PLAN.md — Wire Formspree env var into ContactForm.tsx, create .env.local.example, update .gitignore
- [x] 06-02-PLAN.md — Lighthouse performance audit and responsive visual verification checkpoint

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3 -> 4 -> 5 -> 6

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Project Foundation | 3/3 | Complete | - |
| 2. Hero & Navigation | 2/2 | Complete | 2026-03-23 |
| 3. Services & Process | 2/2 | Complete   | 2026-03-23 |
| 4. About, CTA & Contact | 0/2 | Planned    |  |
| 5. Copy, Responsiveness & Performance | 1/3 | In Progress|  |
| 6. Pre-Launch Readiness | 2/2 | Complete | 2026-03-24 |
