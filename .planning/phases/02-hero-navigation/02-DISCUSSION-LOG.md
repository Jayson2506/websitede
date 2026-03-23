# Phase 2: Hero & Navigation - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-03-23
**Phase:** 02-hero-navigation
**Areas discussed:** Hero copy & layout, Navigation design, CTA destination, Hero background treatment

---

## Hero Copy & Layout

| Option | Description | Selected |
|--------|-------------|----------|
| The outcome | "Automate the Work. Scale the Business." — leads with what client gets | ✓ |
| The service | "AI Workflow Automation for Modern Businesses" — descriptive but less punchy | |
| The brand promise | "Your Business, Minus the Busywork" — tagline style | |

| Option | Description | Selected |
|--------|-------------|----------|
| Centered, full-viewport | Headline + subheadline + CTA stacked in center of full-height section | ✓ |
| Left-aligned with graphic | Copy left, abstract graphic right | |
| Centered with stat or badge | Centered + small trust badge above headline | |

| Option | Description | Selected |
|--------|-------------|----------|
| Short & punchy | 3–6 words, bold, could be two lines | ✓ |
| Medium — headline + clarifier | One punchy line + short phrase clarifying who it's for | |
| You decide | Claude picks copy | |

| Option | Description | Selected |
|--------|-------------|----------|
| Yes — subtle service label | "AI Automation Agency" in small caps above headline | ✓ |
| No — just headline, clean | Straight to headline, bolder and minimal | |
| You decide | Claude picks based on layout | |

**User's choice summary:** Outcome-focused, short & punchy headline. Centered full-viewport layout. Eyebrow label "AI Automation Agency" above headline.

---

## Navigation Design

| Option | Description | Selected |
|--------|-------------|----------|
| Services, Process, About, Contact | 4 links — standard agency nav | ✓ |
| Services, About, Contact | 3 links — tighter | |
| Just the CTA button | No section links | |

| Option | Description | Selected |
|--------|-------------|----------|
| Text wordmark — 'Velqor' | Geist font, accent color treatment, no icon asset | ✓ |
| Text + icon | Small geometric icon beside wordmark | |
| You decide | Claude picks | |

| Option | Description | Selected |
|--------|-------------|----------|
| Yes — small CTA button in nav | Wordmark left, links center, 'Book a Call' right | ✓ |
| No — section links only | CTA only in hero | |

| Option | Description | Selected |
|--------|-------------|----------|
| Frosted glass / subtle blur | Translucent dark + backdrop-blur on scroll | ✓ |
| Solid dark fill | Opaque bar on scroll | |
| Transparent always | No change on scroll | |

**User's choice summary:** 4-link nav (Services, Process, About, Contact) + "Book a Call" button on right. Velqor wordmark left. Frosted glass when scrolled, transparent at top.

---

## CTA Destination

| Option | Description | Selected |
|--------|-------------|----------|
| Scroll to Contact section | Smooth-scrolls to #contact on page | ✓ |
| External Calendly URL | Opens Calendly in new tab | |
| Placeholder href | Links to # for now | |

| Option | Description | Selected |
|--------|-------------|----------|
| No — single primary CTA | One button only, no distraction | ✓ |
| Yes — secondary 'See our services' link | Small text link below button | |
| You decide | Claude picks | |

**User's choice summary:** Single "Book a Call" CTA scrolls to #contact. No secondary link.

---

## Hero Background Treatment

| Option | Description | Selected |
|--------|-------------|----------|
| Radial purple glow | Soft radial gradient (violet/purple) fading into dark background | ✓ |
| Subtle dot or grid pattern | Faint repeating CSS pattern for texture | |
| Clean dark — no effects | Pure dark background, no gradients | |

| Option | Description | Selected |
|--------|-------------|----------|
| Yes — subtle animated arrow or chevron | Animated scroll indicator at bottom of hero | ✓ |
| No — let the CTA do the work | No indicator | |
| You decide | Claude picks | |

**User's choice summary:** Radial purple glow behind headline (uses existing accent colors). Animated scroll chevron at bottom of hero.

---

## Claude's Discretion

- Exact headline and subheadline copy (constraints: outcome-focused, short & punchy, Velqor brand)
- Animation easing/timing (AnimatedSection defaults are fine)
- Button styling details (padding, border-radius, hover glow)
- Mobile nav behavior (hamburger menu vs. collapsed links)

## Deferred Ideas

- Hamburger / mobile menu animation — deferred to Claude's discretion
- Secondary "See our services" link — explicitly declined
- Calendly integration — v2 requirement (BOOK-01)
