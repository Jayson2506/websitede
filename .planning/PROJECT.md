# Velqor Solutions Website

## What This Is

A cinematic, dark-themed marketing website for Velqor Solutions — an AI automation agency helping businesses eliminate repetitive work through workflow automation, AI chatbots, and data/reporting automation. Built with Next.js and Framer Motion, the site uses scroll-triggered animations to create a premium, futuristic feel that positions Velqor as a high-end AI partner.

## Core Value

Drive qualified leads to book a discovery call — every design and copy decision serves this single goal.

## Requirements

### Validated

- [x] Hero section — bold headline, subheadline, and "Book a Call" CTA above the fold (Validated in Phase 2: Hero & Navigation)
- [x] Scroll-triggered animations — elements animate in as user scrolls (Framer Motion) (Validated in Phase 2: Hero & Navigation)
- [x] Dark & futuristic visual theme — deep blacks, neon accents, premium AI aesthetic (Validated in Phase 1: Project Foundation)
- [x] Next.js project setup — with Framer Motion and Tailwind CSS (Validated in Phase 1: Project Foundation)

### Active

- [ ] Hero section — bold headline, subheadline, and "Book a Call" CTA above the fold
- [x] Services section — three service pillars: Workflow Automation, AI Chatbots & Agents, Data & Reporting (Validated in Phase 3: Services & Process)
- [x] About section — Velqor's story, mission, and why AI automation matters for businesses (Validated in Phase 4: About, CTA, Contact & Footer)
- [ ] Scroll-triggered animations — elements animate in as user scrolls (Framer Motion)
- [ ] Dark & futuristic visual theme — deep blacks, neon accents, premium AI aesthetic
- [x] Compelling copy written throughout — no placeholder text, real copy for Velqor (Validated in Phase 5: Copy, Responsiveness & Performance)
- [x] Book a call CTA — clear, repeated call-to-action to schedule a discovery call (Validated in Phase 4: About, CTA, Contact & Footer)
- [x] Responsive design — works cleanly on mobile and desktop (Validated in Phase 5: Copy, Responsiveness & Performance)
- [ ] Next.js project setup — with Framer Motion and Tailwind CSS

### Out of Scope

- Social proof / testimonials — no client history yet; add in future milestone
- Blog or content section — keep focus on conversion, not content
- User accounts / login — not a SaaS product
- WebGL / Three.js 3D — scroll animations deliver the feel without the complexity

## Context

- Business: Velqor Solutions — AI automation agency, appears to be early-stage / new brand
- Brand name: "Velqor" — sounds tech-forward and distinctive
- Services: Workflow Automation, AI Chatbots & Agents, Data & Reporting Automation
- Target audience: Business owners and operators who want to save time through AI
- Copy: Generated from scratch — no existing content provided
- User preference: Interactive mode — wants to review and approve before things are locked in

## Constraints

- **Tech Stack**: Next.js + Framer Motion + Tailwind CSS — chosen for SEO, animation quality, and developer experience
- **Copy**: All written by Claude — user will refine if anything doesn't fit the tone
- **Scope**: v1 is a single-page marketing site focused on lead generation, not a full product

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Scroll animations over WebGL | Delivers premium feel without Three.js complexity | — Pending |
| Interactive approval mode | User wants to review/edit before anything is finalized | — Pending |
| Next.js over plain HTML | SEO benefits, component structure, easy to expand later | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd:transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd:complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-03-24 — Phase 6 complete (contact form wired to Formspree env var, .env.local.example created, responsive layout browser-verified at 375px/768px/1440px, Lighthouse measurement documented — milestone v1.0 complete)*
