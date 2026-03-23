# Phase 3: Services & Process - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-03-23
**Phase:** 03-services-process
**Areas discussed:** Service card design, How It Works visual, How It Works steps, Card hover lift

---

## Service Card Design

### Icon

| Option | Description | Selected |
|--------|-------------|----------|
| Simple SVG icon | Minimal inline icon per service (gear, chat bubble, chart). No icon lib dependency. | ✓ |
| No icon | Text only — title and description. | |
| Accent glow shape | Abstract colored shape using accent color. | |

**User's choice:** Simple SVG icon

---

### Card layout

| Option | Description | Selected |
|--------|-------------|----------|
| 3-column equal grid | All three cards same width in a row. | ✓ |
| Featured + 2 smaller | One wider hero card, two smaller. | |
| Stacked vertical list | Full-width cards stacked. | |

**User's choice:** 3-column equal grid

---

### Card content

| Option | Description | Selected |
|--------|-------------|----------|
| Title + description only | Clean, 2–3 sentence description. No bullets or link. | ✓ |
| Title + desc + feature bullets | 3 bullet points per service. | |
| Title + desc + Learn more link | Subtle text link at card bottom. | |

**User's choice:** Title + description only

---

### Card border/background

| Option | Description | Selected |
|--------|-------------|----------|
| Dark card + accent border on hover | ~#1a1a1a bg, gray border at rest, violet on hover. | ✓ |
| Glassmorphism card | bg-white/5 backdrop-blur. | |
| No background, border only | Transparent bg, border outline only. | |

**User's choice:** Dark card + accent border on hover

---

## How It Works Visual

### Layout

| Option | Description | Selected |
|--------|-------------|----------|
| Horizontal steps + connector lines | Row with connecting lines between steps. | ✓ |
| Step cards matching Services | Same card style as Services with step numbers. | |
| Numbered vertical timeline | Steps in column with left-side number/line. | |

**User's choice:** Horizontal steps + connector lines

---

### Section background

| Option | Description | Selected |
|--------|-------------|----------|
| Slightly lighter dark bg | ~#111111–#141414 to band from Services section. | ✓ |
| Same background as rest | No visual separation — spacing only. | |
| Subtle gradient or radial glow | Faint accent-color gradient. | |

**User's choice:** Slightly lighter dark background

---

## How It Works Steps

### Step count

| Option | Description | Selected |
|--------|-------------|----------|
| 4 steps | Balanced for horizontal layout. | ✓ |
| 3 steps | More spacious, simpler story. | |
| 5 steps | More detail, can feel dense. | |

**User's choice:** 4 steps

---

### Stage naming

| Option | Description | Selected |
|--------|-------------|----------|
| Action verbs | Discover → Design → Build → Launch | ✓ |
| Outcome nouns | Discovery → Strategy → Implementation → Deployment | |
| You decide | Claude writes names to fit Velqor tone. | |

**User's choice:** Action verbs — Discover / Design / Build / Launch

---

## Card Hover Lift

### Hover effect

| Option | Description | Selected |
|--------|-------------|----------|
| Translate up + accent border glow | Card moves up ~4–6px + violet border + drop-shadow. | ✓ |
| Accent border glow only | Border lights up, card stays in place. | |
| Scale up slightly | Card scales to ~1.02 on hover. | |

**User's choice:** Translate up + accent border glow

---

### Button glow scope

| Option | Description | Selected |
|--------|-------------|----------|
| No button on cards | Button glow applies to hero CTA and Phase 4+ CTAs only. | ✓ |
| Add a subtle CTA per card | Each card gets a Learn more / Get started button. | |

**User's choice:** No per-card buttons — button glow is for hero CTA and future CTAs

---

## Claude's Discretion

- Exact copy for each service card description
- Exact copy for each How It Works step (Discover / Design / Build / Launch)
- Connector line styling (dashed, solid, or gradient)
- Icon styling (stroke weight, size, color)
- Exact card padding, border-radius, and shadow values

## Deferred Ideas

- Per-card "Learn more" links — no destination pages yet
- Animated connector line drawing effect on scroll — beyond AnimatedSection scope
- Featured/hero card treatment for one service — user chose equal grid
