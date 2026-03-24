# Velqor Solutions Website

## What This Is

A cinematic, dark-themed marketing website for Velqor Solutions — an AI automation agency helping businesses eliminate repetitive work through workflow automation, AI chatbots, and data/reporting automation. Built with Next.js 16 and Framer Motion, the site uses scroll-triggered animations to create a premium, futuristic feel that positions Velqor as a high-end AI partner.

**Current State:** v1.0 shipped. Full single-page marketing site is live-ready — all sections built, responsive at 375px/768px/1440px, SEO metadata in place, contact form wired to Formspree env var.

## Core Value

Drive qualified leads to book a discovery call — every design and copy decision serves this single goal.

## Requirements

### Validated

- ✓ Next.js project setup — with Framer Motion and Tailwind CSS — v1.0
- ✓ Dark & futuristic visual theme — deep blacks, neon accents, premium AI aesthetic — v1.0
- ✓ Hero section — bold headline, subheadline, and "Book a Call" CTA above the fold — v1.0
- ✓ Scroll-triggered animations — elements animate in as user scrolls (Framer Motion) — v1.0
- ✓ Sticky navigation with smooth scroll to page sections — v1.0
- ✓ Services section — three cards: Workflow Automation, AI Chatbots & Agents, Data & Reporting — v1.0
- ✓ How It Works section — step-by-step process showing how Velqor delivers automation — v1.0
- ✓ About section — Velqor story, mission, and who we are — v1.0
- ✓ Final CTA section — repeated call-to-action at bottom of page — v1.0
- ✓ Footer — company name, navigation links, copyright — v1.0
- ✓ Contact form with name, email, and message fields — v1.0
- ✓ Form submission sends inquiry via Formspree (env-var driven, no hardcoded ID) — v1.0
- ✓ Book a Call CTA — visible in hero, nav, and final CTA section — v1.0
- ✓ Responsive design — works cleanly on mobile (375px), tablet (768px), and desktop (1440px) — v1.0
- ✓ SEO meta tags — page title, description, and OG image for social sharing — v1.0
- ✓ Performance optimization — fast load, lightweight animations, clean build — v1.0
- ✓ Compelling copy written throughout — no placeholder text — v1.0

### Active

*(None — fresh slate for v1.1)*

### Out of Scope

- Social proof / testimonials — no client history yet; candidate for v1.1 once Velqor gets early clients
- Blog or content section — keep focus on conversion, not content
- User accounts / login — not a SaaS product
- WebGL / Three.js 3D — scroll animations deliver the feel without the complexity
- Inline "after services" CTA — Nav CTA satisfies CONV-03 for v1.0; dedicated inline block is a v1.1 conversion enhancement

## Context

- Business: Velqor Solutions — AI automation agency, early-stage / new brand
- Brand name: "Velqor" — sounds tech-forward and distinctive
- Services: Workflow Automation, AI Chatbots & Agents, Data & Reporting Automation
- Target audience: Business owners and operators who want to save time through AI
- Codebase: ~958 LOC TypeScript/CSS, Next.js 16 App Router, Tailwind v4 CSS-first, Framer Motion
- Deployment: Requires `NEXT_PUBLIC_FORMSPREE_ID` env var set before contact form goes live

## Constraints

- **Tech Stack**: Next.js + Framer Motion + Tailwind CSS — chosen for SEO, animation quality, and developer experience
- **Copy**: All written by Claude — user will refine if anything doesn't fit the tone
- **Scope**: v1 is a single-page marketing site focused on lead generation, not a full product

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Scroll animations over WebGL | Delivers premium feel without Three.js complexity | ✓ Good — smooth, lightweight, no hydration issues |
| Interactive approval mode | User wants to review/edit before anything is finalized | ✓ Good — caught copy issues early |
| Next.js over plain HTML | SEO benefits, component structure, easy to expand later | ✓ Good — App Router, metadata API, static export all clean |
| Tailwind v4 CSS-first config | create-next-app shipped v4 by default — no migration needed | ✓ Good — custom tokens via CSS vars, no config.js |
| AnimatedSection reusable wrapper | Single component for all scroll reveals with delay/stagger | ✓ Good — used across all 8 sections |
| ServiceCard icon typed as ReactNode | Allows pre-rendered JSX icon with className at instantiation | ✓ Good — clean pattern, no prop drilling |
| Nav CTA as second "Book a Call" placement | Nav is always visible, satisfies CONV-03 "after services" intent | ✓ Acceptable for v1.0 — explicit inline post-services CTA is v1.1 |
| Formspree env var (not hardcoded) | Avoids credentials in code, works across environments | ✓ Good — .env.local.example documents setup |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each milestone** (via `/gsd:complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-03-24 after v1.0 milestone — full single-page marketing site shipped*
