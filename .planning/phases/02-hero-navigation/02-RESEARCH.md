# Phase 2: Hero & Navigation - Research

**Researched:** 2026-03-23
**Domain:** React component development (Next.js 16 + Tailwind v4 + Motion 12)
**Confidence:** HIGH

## Summary

Phase 2 builds two new components (Nav and Hero) on top of a well-established Phase 1 foundation. The existing codebase already has all the design tokens, the AnimatedSection component, the cn() utility, and the motion library installed. No new dependencies are needed. The work is purely component authoring with Tailwind classes, motion animations, and a scroll listener for the sticky nav.

The main technical considerations are: (1) Nav needs `"use client"` because it uses `useState` + `useEffect` for scroll detection and mobile menu toggle, (2) Hero needs `"use client"` because it wraps children in AnimatedSection (which uses motion) and includes a looping motion animation for the scroll indicator, (3) CSS `scroll-behavior: smooth` plus `scroll-margin-top` on section targets handles smooth scrolling without JS, and (4) the layout.tsx needs modification to include the Nav component and add `scroll-behavior: smooth` to the html element.

**Primary recommendation:** Build Nav.tsx and Hero.tsx as client components, add them to page.tsx (Nav can also go in layout.tsx), add `scroll-behavior: smooth` to the html element in globals.css, and stub section IDs for future phases.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** Layout -- centered, full-viewport-height hero section. Headline + subheadline + CTA stacked in the middle.
- **D-02:** Headline tone -- outcome-focused, short and punchy (3-6 words).
- **D-03:** Eyebrow -- small, subtle label above the headline in small caps or muted text.
- **D-04:** Subheadline -- one or two lines expanding on the headline. Clarify who it's for and what they get.
- **D-05:** Single primary CTA only -- "Book a Call" button. No secondary link.
- **D-06:** Nav links: Services, Process, About, Contact.
- **D-07:** Brand -- text wordmark "Velqor" on the left in Geist font. No icon or logo.
- **D-08:** Nav layout -- wordmark left, section links center, "Book a Call" button right.
- **D-09:** Scroll behavior -- nav becomes sticky with frosted glass effect when scrolled. Transparent at top.
- **D-10:** Smooth scroll -- CSS `scroll-behavior: smooth` or Framer Motion scroll utilities.
- **D-11:** "Book a Call" scrolls to `#contact`. Section built in Phase 4.
- **D-12:** No external Calendly URL in Phase 2.
- **D-13:** Radial purple glow behind headline using existing accent colors.
- **D-14:** Subtle animated scroll indicator at bottom of hero -- bouncing chevron via motion.
- **D-15:** Hero entrance uses AnimatedSection with staggered delays (0, 0.15, 0.3, 0.45).

### Claude's Discretion
- Exact headline copy (must be outcome-focused, 3-6 words, punchy)
- Exact subheadline copy (who it's for + what they get)
- Specific animation easing and duration (AnimatedSection defaults are fine)
- Button styling details (padding, border-radius, glow on hover) -- use accent color system
- Mobile nav behavior (hamburger menu vs. collapsed links) -- standard mobile approach

### Deferred Ideas (OUT OF SCOPE)
- Hamburger / mobile menu animation -- standard approach deferred; full mobile polish is Phase 5
- Secondary "See our services" link in hero -- explicitly excluded (D-05)
- Calendly integration in CTA -- Phase 4+ (BOOK-01 is v2)
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| FOUND-04 | Sticky navigation bar with smooth scroll to page sections | Nav.tsx with scroll listener for sticky state; CSS `scroll-behavior: smooth` + `scroll-margin-top: 64px` on section targets |
| SECT-01 | Hero section -- bold headline, subheadline, and primary "Book a Call" CTA | Hero.tsx with full-viewport layout, radial glow background, eyebrow/headline/sub/CTA stack |
| ANIM-01 | Hero entrance animation -- headline and CTA animate on page load | AnimatedSection wrappers with staggered delays (0, 0.15, 0.3, 0.45); whileInView fires immediately for above-fold content |
| ANIM-05 | Smooth scrolling -- clicking nav links glides to sections | CSS `scroll-behavior: smooth` on html element; `scroll-margin-top` on target sections to clear fixed nav |
| CONV-03 | Clear CTA handling -- primary "Book a Call" button visible in hero | CTA in hero section + smaller CTA in nav bar, both pointing to `#contact` |
</phase_requirements>

## Project Constraints (from CLAUDE.md)

- **AGENTS.md mandate:** "This is NOT the Next.js you know. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code." Verified: Next.js 16.2.1 docs checked. The `use client` directive, font module, and layout conventions are consistent with the project's existing patterns in layout.tsx and AnimatedSection.tsx.
- **Tailwind v4 CSS-first config:** New tokens go in `@theme` block in globals.css, not a tailwind.config.js file.
- **Motion library:** Imported as `motion/react` (not `framer-motion`). The existing AnimatedSection already uses this pattern.
- **Next.js 16 installed** (per STATE.md decision): all patterns are compatible with Next.js 15 docs since 16 is a superset.

## Standard Stack

### Core (already installed -- no new packages needed)

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| next | 16.2.1 | Framework, font optimization, App Router | Already installed |
| react | 19.2.4 | UI rendering | Already installed |
| motion | 12.38.0 | Animations (entrance stagger, scroll indicator bounce) | Already installed, used by AnimatedSection |
| tailwindcss | 4.x | Utility-first styling | Already installed |
| clsx + tailwind-merge | 2.1.1 / 3.5.0 | Conditional class merging via cn() | Already installed |

### Supporting
No additional packages needed. Everything required for this phase is already in the project.

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| CSS `scroll-behavior: smooth` | motion `useScroll` + `scrollTo` | CSS approach is simpler, works without JS, sufficient for this use case |
| `useEffect` scroll listener | Intersection Observer for nav | Scroll listener is simpler for a single threshold (scrollY > 0); IO is better for multiple elements |

**Installation:**
```bash
# No installation needed -- all dependencies are already present
```

## Architecture Patterns

### Recommended Project Structure
```
src/
  components/
    Nav.tsx           # NEW -- sticky navigation (client component)
    Hero.tsx          # NEW -- hero section (client component)
    ui/
      AnimatedSection.tsx  # EXISTING -- reuse for hero entrance
  lib/
    cn.ts             # EXISTING -- class merge utility
  app/
    layout.tsx        # MODIFY -- import Nav, add scroll-behavior
    page.tsx          # MODIFY -- replace test content with Hero + section stubs
    globals.css       # MODIFY -- add scroll-behavior: smooth on html
```

### Pattern 1: Client Component with Scroll Detection (Nav)
**What:** A `"use client"` component that uses `useState` + `useEffect` to detect scroll position and toggle CSS classes.
**When to use:** When a component needs browser APIs (window.scrollY, event listeners).
**Example:**
```typescript
// Source: Standard React pattern for scroll detection
"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/cn";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      )}
      aria-label="Main navigation"
    >
      {/* content */}
    </nav>
  );
}
```

### Pattern 2: Staggered Entrance Animation (Hero)
**What:** Wrapping each hero element in AnimatedSection with increasing delay values.
**When to use:** When multiple elements should appear sequentially on load.
**Example:**
```typescript
// Source: Existing AnimatedSection API from Phase 1
<AnimatedSection delay={0} direction="up">
  <p className="text-accent-light text-sm tracking-widest uppercase">
    AI AUTOMATION AGENCY
  </p>
</AnimatedSection>
<AnimatedSection delay={0.15} direction="up">
  <h1 className="text-5xl md:text-7xl font-bold">...</h1>
</AnimatedSection>
```

### Pattern 3: Looping Motion Animation (Scroll Indicator)
**What:** Using motion's `animate` prop with array keyframes and `repeat: Infinity` for a continuous bounce.
**When to use:** Decorative animations that loop indefinitely.
**Example:**
```typescript
// Source: motion/react animate API
import { motion } from "motion/react";

<motion.div
  animate={{ y: [0, 8, 0] }}
  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
  aria-hidden="true"
  className="absolute bottom-8 text-muted"
>
  {/* Chevron SVG */}
</motion.div>
```

### Pattern 4: CSS Smooth Scrolling with Fixed Nav Offset
**What:** Using CSS `scroll-behavior: smooth` on html and `scroll-margin-top` on target sections.
**When to use:** Single-page navigation with a fixed header.
**Example:**
```css
/* In globals.css */
html {
  scroll-behavior: smooth;
}

/* On each target section */
section[id] {
  scroll-margin-top: 64px; /* nav height */
}
```

### Anti-Patterns to Avoid
- **Putting Nav in a Server Component:** Nav uses useState/useEffect for scroll detection -- it MUST be a client component with `"use client"`.
- **Using JS for smooth scroll when CSS suffices:** CSS `scroll-behavior: smooth` is supported in all modern browsers and is simpler than programmatic scrolling for anchor links.
- **Hardcoding colors instead of using tokens:** Use `text-foreground`, `bg-accent`, `text-muted` etc. -- never raw hex values in component classes.
- **Creating a new animation wrapper:** AnimatedSection already handles the entrance pattern. Do not create a second animation utility.
- **Adding motion as a full-page wrapper:** Each AnimatedSection should wrap individual elements for stagger. Do not wrap the entire hero in one AnimatedSection.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Class merging | Custom classname concatenation | `cn()` from `@/lib/cn` | Handles Tailwind class conflicts correctly |
| Entrance animations | Custom intersection observer + CSS transitions | `AnimatedSection` component | Already built, tested, uses motion best practices |
| Font loading | Manual `@font-face` declarations | `next/font/google` Geist (already in layout.tsx) | Self-hosts, prevents layout shift, zero config |
| Scroll indicator bounce | CSS `@keyframes` animation | motion `animate` with `repeat: Infinity` | Consistent with the rest of the animation system |

**Key insight:** This phase requires zero new abstractions. Every building block (tokens, animation component, utility functions) was established in Phase 1. The work is purely composition.

## Common Pitfalls

### Pitfall 1: AnimatedSection whileInView Firing Timing
**What goes wrong:** Hero elements are above the fold, so `whileInView` fires immediately on page load. Some developers expect this to behave like a scroll-triggered animation and add unnecessary on-load logic.
**Why it happens:** Misunderstanding of `whileInView` -- it triggers when the element enters the viewport, which for above-fold content is immediately.
**How to avoid:** Trust the existing AnimatedSection behavior. The `viewport={{ once: true, amount: 0.2 }}` settings mean it fires once when 20% of the element is visible -- which is instant for hero content. No special handling needed.
**Warning signs:** Adding `useEffect` or `onLoad` handlers for hero animations.

### Pitfall 2: Fixed Nav Covering Content
**What goes wrong:** The fixed nav (64px) overlaps the top of sections when smooth-scrolling to anchors.
**Why it happens:** Browser scrolls the section's top edge to the viewport top, but the nav covers the first 64px.
**How to avoid:** Add `scroll-margin-top: 64px` to all section elements with an `id`. This tells the browser to account for the fixed header.
**Warning signs:** Clicking a nav link scrolls to a section but the section title is hidden behind the nav.

### Pitfall 3: Scroll Event Performance
**What goes wrong:** Scroll listeners fire on every frame, causing jank if the handler does expensive work.
**Why it happens:** Not using `{ passive: true }` or doing DOM reads/writes in the handler.
**How to avoid:** Keep the scroll handler minimal (just a boolean state check). Use `{ passive: true }` on the event listener. The handler should only call `setScrolled(window.scrollY > 0)`.
**Warning signs:** Laggy scroll behavior, especially on mobile.

### Pitfall 4: Mobile Menu State Leak
**What goes wrong:** Mobile menu stays open after clicking a nav link because the menu state is not reset.
**Why it happens:** Anchor click triggers smooth scroll but does not close the mobile menu.
**How to avoid:** Add an `onClick` handler to each mobile nav link that closes the menu (sets menu state to false).
**Warning signs:** Menu overlay remains visible after navigating to a section on mobile.

### Pitfall 5: Tailwind v4 Opacity Syntax
**What goes wrong:** Using Tailwind v3 opacity syntax like `bg-opacity-80` which does not exist in v4.
**Why it happens:** Training data or habits from v3.
**How to avoid:** Use the v4 slash syntax: `bg-background/80` for 80% opacity.
**Warning signs:** Build warnings about unknown utility classes.

### Pitfall 6: Reduced Motion Accessibility
**What goes wrong:** Animations play for users who have `prefers-reduced-motion: reduce` set.
**Why it happens:** Not checking the media query in the animation system.
**How to avoid:** AnimatedSection should respect reduced motion. The motion library has built-in support via its `useReducedMotion` hook, but the simpler approach is CSS: `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; } }`. For the scroll indicator bounce, wrap it in a reduced-motion check or use `motion`'s built-in `reducedMotion` prop.
**Warning signs:** Failing WCAG 2.3.3 (Animation from Interactions).

## Code Examples

### Nav Component Skeleton
```typescript
// src/components/Nav.tsx
"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/cn";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      )}
      aria-label="Main navigation"
    >
      <div className="max-w-6xl mx-auto h-full flex items-center justify-between px-6 md:px-8">
        {/* Wordmark */}
        <a href="#" className="text-xl font-bold text-foreground">Velqor</a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-base text-foreground hover:text-accent-light transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:inline-block bg-accent text-foreground text-sm font-bold px-4 py-2 rounded-lg hover:shadow-[0_0_24px_rgba(167,139,250,0.4)] transition-shadow duration-300"
        >
          Book a Call
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-foreground hover:text-accent-light"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {/* Hamburger/X icon */}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-b border-border px-6 py-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-3 text-foreground hover:text-accent-light"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="block mt-4 bg-accent text-foreground text-sm font-bold px-4 py-3 rounded-lg text-center"
            onClick={() => setMobileOpen(false)}
          >
            Book a Call
          </a>
        </div>
      )}
    </nav>
  );
}
```

### Hero Component Skeleton
```typescript
// src/components/Hero.tsx
"use client";

import { motion } from "motion/react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 md:px-8 pt-16"
      aria-label="Hero"
    >
      {/* Radial glow background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, #7c3aed33 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Content stack */}
      <div className="relative z-10 flex flex-col items-center gap-8 max-w-4xl">
        <AnimatedSection delay={0} direction="up">
          <p className="text-accent-light text-sm tracking-widest uppercase">
            AI AUTOMATION AGENCY
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.15} direction="up">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-foreground leading-tight">
            Automate the Work. Scale the Business.
          </h1>
        </AnimatedSection>

        <AnimatedSection delay={0.3} direction="up">
          <p className="text-base text-muted max-w-2xl">
            We help business owners eliminate repetitive tasks and unlock growth
            with custom AI workflows, chatbots, and reporting automation.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.45} direction="up">
          <a
            href="#contact"
            className="inline-block bg-accent text-foreground font-bold px-8 py-4 rounded-lg hover:shadow-[0_0_24px_rgba(167,139,250,0.4)] transition-shadow duration-300"
          >
            Book a Call
          </a>
        </AnimatedSection>
      </div>

      {/* Scroll indicator */}
      <AnimatedSection delay={0.6} direction="up" className="absolute bottom-8">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          aria-hidden="true"
          className="text-muted opacity-60"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </motion.div>
        <span className="sr-only">Scroll down</span>
      </AnimatedSection>
    </section>
  );
}
```

### globals.css Addition
```css
/* Add to globals.css */
html {
  scroll-behavior: smooth;
}

/* Offset for fixed nav on scroll targets */
section[id] {
  scroll-margin-top: 64px;
}
```

### Section ID Stubs (page.tsx)
```typescript
// Placeholder sections for nav links to target
<section id="services" className="min-h-screen" />
<section id="process" className="min-h-screen" />
<section id="about" className="min-h-screen" />
<section id="contact" className="min-h-screen" />
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `framer-motion` package | `motion` package (v12+) | 2024 | Import from `motion/react` not `framer-motion` |
| Tailwind v3 config file | Tailwind v4 CSS-first `@theme` | 2024 | Tokens in globals.css, not tailwind.config.js |
| `bg-opacity-80` utility | `bg-background/80` slash syntax | Tailwind v4 | Old opacity utilities removed |
| JS smooth scroll (`scrollIntoView`) | CSS `scroll-behavior: smooth` | Broadly supported | Simpler, no JS needed for basic anchor scrolling |

**Deprecated/outdated:**
- `framer-motion` package name: use `motion` instead (already correct in this project)
- Tailwind v3 `bg-opacity-*` utilities: use slash syntax in v4

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None currently installed |
| Config file | none -- see Wave 0 |
| Quick run command | `npx next build` (type-check + build) |
| Full suite command | `npx next build && npx eslint .` |

### Phase Requirements to Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| FOUND-04 | Sticky nav with smooth scroll | manual / smoke | `npx next build` (verifies component compiles) | N/A |
| SECT-01 | Hero section with headline, sub, CTA | manual / smoke | `npx next build` | N/A |
| ANIM-01 | Hero entrance animation | manual-only | Visual inspection in browser | N/A |
| ANIM-05 | Smooth scrolling to sections | manual-only | Visual inspection in browser | N/A |
| CONV-03 | CTA button visible in hero | manual / smoke | `npx next build` | N/A |

### Sampling Rate
- **Per task commit:** `npx next build` (type-checks all components)
- **Per wave merge:** `npx next build && npx eslint .`
- **Phase gate:** Build succeeds + visual inspection of hero and nav in dev server

### Wave 0 Gaps
- No test framework is installed. For this UI-heavy phase, the primary validation is `next build` (catches type errors and import issues) plus visual inspection. Installing a full test framework (Jest/Vitest + Testing Library) is recommended for later phases with logic-heavy components but is not blocking for Phase 2.
- Manual validation checklist should cover: (1) hero renders full viewport, (2) staggered animation plays on load, (3) nav becomes sticky on scroll, (4) nav links smooth-scroll, (5) CTA glow on hover, (6) mobile hamburger opens/closes.

## Sources

### Primary (HIGH confidence)
- `/home/jayson/website/src/components/ui/AnimatedSection.tsx` -- verified component API (delay, direction, className props)
- `/home/jayson/website/src/app/globals.css` -- verified CSS tokens and Tailwind v4 @theme pattern
- `/home/jayson/website/src/app/layout.tsx` -- verified Geist font setup and layout structure
- `/home/jayson/website/package.json` -- verified all dependency versions (motion 12.38.0, next 16.2.1, react 19.2.4)
- `/home/jayson/website/node_modules/next/dist/docs/` -- verified use-client directive and font module docs for Next.js 16
- motion/react runtime -- verified exports include `motion`, `useScroll`, `useReducedMotion`, `AnimatePresence`, `useInView`

### Secondary (MEDIUM confidence)
- CSS `scroll-behavior: smooth` + `scroll-margin-top` browser support -- broadly supported in all modern browsers (Chrome 61+, Firefox 36+, Safari 15.4+)

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- all packages verified installed, versions confirmed from package.json
- Architecture: HIGH -- patterns directly derived from existing codebase (AnimatedSection, cn utility, Tailwind v4 tokens)
- Pitfalls: HIGH -- based on direct code inspection and known React/Next.js patterns

**Research date:** 2026-03-23
**Valid until:** 2026-04-23 (stable foundation, no fast-moving dependencies)
