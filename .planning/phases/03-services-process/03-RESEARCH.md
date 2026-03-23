# Phase 3: Services & Process - Research

**Researched:** 2026-03-23
**Domain:** Next.js 16 / React 19 component composition, Framer Motion scroll animations, Tailwind v4 responsive grid layout
**Confidence:** HIGH

## Summary

Phase 3 adds two new sections (Services and How It Works) to the existing single-page site. The codebase already has all foundational infrastructure: `AnimatedSection` for scroll-triggered staggered reveals, CSS design tokens in `globals.css`, and section stub placeholders in `page.tsx` with the correct `id` attributes (`services`, `process`) that the Nav already links to.

The work is primarily component composition -- building two new client components (`Services.tsx`, `Process.tsx`), writing compelling copy, creating three inline SVG icons, and wiring everything into `page.tsx`. No new libraries are needed. The existing `AnimatedSection` component handles all animation requirements (ANIM-02, ANIM-03) and card hover effects use pure Tailwind classes (ANIM-04).

**Primary recommendation:** Build two self-contained client components that compose `AnimatedSection` for all animations, use Tailwind utility classes for hover effects, and replace the existing section stubs in `page.tsx`. No new dependencies, no new animation primitives.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** 3-column equal grid for service cards. Symmetrical, clean.
- **D-02:** Each card: simple SVG icon (top), title, short description (2-3 sentences). No feature bullets, no CTA link per card.
- **D-03:** Icons -- inline SVG only. Gear/cog for Workflow Automation, chat bubble for AI Chatbots & Agents, bar chart for Data & Reporting. No icon library dependency.
- **D-04:** Card background #1a1a1a, thin --color-border border. Hover: border to --color-accent, translate up 4-6px, subtle drop-shadow. No card-level CTA button.
- **D-05:** How It Works -- horizontal 4-step row with connector lines. Step numbers 01-04.
- **D-06:** Stage names: Discover, Design, Build, Launch.
- **D-07:** Each step: step number (accent), step name (bold), short description (1-2 sentences). Claude writes copy.
- **D-08:** How It Works background slightly lighter (#111111 to #141414) to band sections.
- **D-09:** Scroll reveals use existing AnimatedSection (whileInView, once: true). No new animation primitives.
- **D-10:** Staggered entry via AnimatedSection delay prop. Cards: 0, 0.1, 0.2. Steps: 0, 0.1, 0.2, 0.3.
- **D-11:** Card hover lift via translateY(-4px to -6px) + accent border transition. Primary hover affordance.
- **D-12:** "Buttons glow on hover" applies to hero CTA (already built) and future CTAs. No per-card buttons added in this phase.

### Claude's Discretion
- Exact copy for service card descriptions (must reflect Velqor's three service pillars)
- Exact copy for How It Works step descriptions (Discover / Design / Build / Launch)
- Connector line styling (dashed, solid, or gradient)
- Icon styling (stroke weight, size, color -- use accent system)
- Exact card padding, border-radius, and shadow values

### Deferred Ideas (OUT OF SCOPE)
- Per-card "Learn more" links -- no destination pages yet
- Animated connector lines (drawing effect on scroll) -- deferred to polish
- Featured/hero card treatment for one service -- equal grid chosen
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| SECT-02 | Services section -- three cards: Workflow Automation, AI Chatbots & Agents, Data & Reporting | D-01 through D-04 define card layout, content, icons, and hover. UI-SPEC defines exact spacing and responsive breakpoints. |
| SECT-03 | How It Works section -- step-by-step process | D-05 through D-08 define layout, step names, copy structure, and background banding. UI-SPEC defines connector lines and responsive behavior. |
| ANIM-02 | Scroll-triggered reveals -- elements animate in as user scrolls | D-09: Reuse existing AnimatedSection with whileInView + once:true. Already proven in Hero.tsx. |
| ANIM-03 | Staggered card animations -- service/process cards appear sequentially | D-10: AnimatedSection delay prop. Cards: 0/0.1/0.2s. Steps: 0/0.1/0.2/0.3s. Pattern established in Hero.tsx. |
| ANIM-04 | Hover effects -- cards lift, buttons glow | D-11: translateY + accent border on service cards. D-12: button glow already exists on hero CTA; no new buttons this phase. |
</phase_requirements>

## Project Constraints (from CLAUDE.md)

- **AGENTS.md mandate:** "This is NOT the Next.js you know" -- read `node_modules/next/dist/docs/` before writing code. Next.js 16 is installed (not 15). Heed deprecation notices.
- **No new dependencies:** Phase context explicitly says no icon library, no new animation primitives.
- **Server/client component boundary:** `page.tsx` is a server component; new section components must be `"use client"` since they use Framer Motion (via AnimatedSection).

## Standard Stack

### Core (already installed -- no additions needed)

| Library | Installed | Registry Latest | Purpose | Why Standard |
|---------|-----------|-----------------|---------|--------------|
| next | 16.2.1 | 16.2.1 | Framework | App Router, server components |
| react | 19.2.4 | 19.2.4 | UI library | Component composition |
| motion | 12.38.0 | 12.38.0 | Animations | whileInView scroll triggers, whileHover |
| tailwindcss | 4.x (dev) | 4.2.2 | Styling | Utility-first CSS, responsive grid |
| clsx + tailwind-merge | installed | -- | Class merging | cn() utility for conditional classes |

### Supporting
No additional libraries needed for this phase.

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Inline SVG icons | lucide-react, heroicons | D-03 explicitly locks inline SVG -- no icon library |
| Tailwind hover classes | Framer Motion whileHover | Either works for card lift; Tailwind is simpler for translateY + border. Framer Motion whileHover adds spring physics if desired. D-11 suggests either. |

**Installation:**
```bash
# No installation needed -- all dependencies already present
```

## Architecture Patterns

### Recommended Project Structure
```
src/
  components/
    Hero.tsx            # (exists) Hero section
    Nav.tsx             # (exists) Navigation
    Services.tsx        # NEW -- Services section with 3 cards
    Process.tsx         # NEW -- How It Works section with 4 steps
    ui/
      AnimatedSection.tsx  # (exists) Scroll animation wrapper
  lib/
    cn.ts               # (exists) Class merge utility
  app/
    page.tsx            # UPDATE -- replace stubs with component imports
    globals.css         # (exists) Design tokens -- no changes needed
```

### Pattern 1: Section Component with Staggered Children
**What:** Each section is a self-contained client component that wraps its children in AnimatedSection with incremental delays.
**When to use:** Every new section in this project.
**Example:**
```typescript
// Established pattern from Hero.tsx
"use client";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const CARDS = [/* data array */];

export function Services() {
  return (
    <section id="services" className="py-24 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section heading -- no delay */}
        <AnimatedSection delay={0} direction="up">
          <h2>...</h2>
        </AnimatedSection>

        {/* Cards with staggered delay */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CARDS.map((card, i) => (
            <AnimatedSection key={card.title} delay={i * 0.1} direction="up">
              {/* card content */}
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
```

### Pattern 2: Data-Driven Card Rendering
**What:** Define card/step content as a typed array constant, then map over it. Keeps JSX clean and data co-located.
**When to use:** When rendering multiple similar items (service cards, process steps).
**Example:**
```typescript
interface ServiceCard {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const services: ServiceCard[] = [
  { icon: <GearIcon />, title: "Workflow Automation", description: "..." },
  // ...
];
```

### Pattern 3: Tailwind-Only Hover Effects
**What:** Use Tailwind utility classes for hover lift + border + shadow transitions instead of Framer Motion whileHover.
**When to use:** Simple CSS transitions (translateY, border-color, box-shadow).
**Example:**
```typescript
// From UI-SPEC: card hover contract
<div className={cn(
  "bg-[#1a1a1a] border border-border rounded-xl p-6",
  "hover:-translate-y-1 hover:border-accent",
  "hover:shadow-[0_8px_24px_rgba(124,58,237,0.15)]",
  "transition-all duration-300"
)}>
```

### Pattern 4: Responsive Grid Breakpoints
**What:** Single column mobile, adapt at md (768px) and lg (1024px).
**When to use:** Card grids throughout the site.
**Example:**
```typescript
// Services: 1 col -> 2 col -> 3 col
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

// Process: 1 col -> 2x2 -> 4 col
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
```

### Anti-Patterns to Avoid
- **Adding "use client" to page.tsx:** page.tsx is a server component that imports client components. Keep it that way.
- **Creating new animation components:** D-09 explicitly says use existing AnimatedSection. Do not create AnimatedCard, AnimatedStep, etc.
- **Hardcoding colors:** Use CSS tokens (`text-accent-light`, `border-border`, `bg-background`) not hex values in class names. Exception: `bg-[#1a1a1a]` and `bg-[#111111]` for card/section surfaces that are not tokenized.
- **Using min-h-screen on new sections:** The stubs use min-h-screen for scroll testing. Real sections should use `py-24` (or similar) and let content determine height.
- **Icon library imports:** D-03 locks inline SVG. Do not install lucide-react, heroicons, or any icon package.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Scroll-triggered animations | Custom IntersectionObserver | AnimatedSection (Framer Motion whileInView) | Already built, tested, handles once-only and reduced-motion |
| Class merging | String concatenation | cn() from src/lib/cn.ts | Handles Tailwind class conflicts correctly |
| Responsive layout | Custom media query hooks | Tailwind responsive prefixes (md:, lg:) | Zero JS, built into the framework |

**Key insight:** This phase needs zero new utilities or abstractions. Every building block exists. The work is composition and copy.

## Common Pitfalls

### Pitfall 1: Section IDs Must Match Nav Links
**What goes wrong:** Services or Process section does not have the correct `id` attribute, breaking smooth scroll from Nav.
**Why it happens:** Nav.tsx already links to `#services` and `#process`. The stubs in page.tsx have these IDs.
**How to avoid:** When replacing stubs, ensure `<section id="services">` and `<section id="process">` are preserved exactly.
**Warning signs:** Clicking nav links does not scroll to the section.

### Pitfall 2: Scroll-Margin-Top for Fixed Nav
**What goes wrong:** Sections scroll behind the 64px fixed nav bar.
**Why it happens:** Fixed positioning removes the nav from document flow.
**How to avoid:** Already handled -- `globals.css` has `section[id] { scroll-margin-top: 64px; }`. Just ensure new sections use `<section id="...">`.
**Warning signs:** Section heading hidden under the nav when navigated to.

### Pitfall 3: AnimatedSection Wrapping Grid Children
**What goes wrong:** Wrapping each card in AnimatedSection creates extra `<div>` wrappers that break the CSS grid layout.
**Why it happens:** AnimatedSection renders a `motion.div`. If this div is a grid child, it works fine. But if styling expects direct children to be the cards, the extra wrapper can interfere.
**How to avoid:** Each AnimatedSection becomes a direct grid child. The card content goes inside it. The grid gap applies between AnimatedSection divs, which is correct.
**Warning signs:** Cards not aligning in the expected grid columns.

### Pitfall 4: How It Works Connector Lines on Mobile
**What goes wrong:** Horizontal connector lines between steps look broken on mobile single-column layout.
**Why it happens:** Connector lines are between horizontally adjacent steps. On mobile, steps stack vertically.
**How to avoid:** Use responsive visibility: hide horizontal connectors on mobile (`hidden lg:block`), show vertical connectors only on mobile (`block lg:hidden`), or use a CSS approach that adapts.
**Warning signs:** Lines pointing in the wrong direction or overlapping content on narrow screens.

### Pitfall 5: Background Color Not Tokenized
**What goes wrong:** The How It Works section background (`#111111`) is not a CSS token and could be forgotten during future theme changes.
**Why it happens:** D-08 specifies a one-off lighter background for visual banding. It was not added to the token system.
**How to avoid:** Use `bg-[#111111]` as an arbitrary Tailwind value. This is acceptable for a one-off visual band. If the pattern repeats, add a token.
**Warning signs:** N/A -- this is a conscious trade-off per the UI-SPEC.

### Pitfall 6: Tablet Breakpoint for Services Grid
**What goes wrong:** At tablet width (md, 768px), a 3-column grid is too tight. A 2-column grid leaves one card orphaned and off-center.
**Why it happens:** 3 items in a 2-column grid = 2 + 1, with the third card left-aligned.
**How to avoid:** UI-SPEC says tablet: "2 columns + 1 centered". Use `md:grid-cols-2` and let the third card auto-place. To center it, the third card can span with `last:md:col-span-2 last:md:max-w-[calc(50%-1rem)] last:md:mx-auto` or just accept left-alignment (simpler). Claude's discretion applies here.
**Warning signs:** Third service card awkwardly left-aligned at tablet width.

## Code Examples

### Inline SVG Icons (D-03)
```typescript
// Gear/Cog icon for Workflow Automation
function GearIcon() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="text-accent-light"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}
```

### Service Card Component Pattern
```typescript
// Follows UI-SPEC: ServiceCard component inventory
<div className={cn(
  "bg-[#1a1a1a] border border-border rounded-xl p-6",
  "hover:-translate-y-1 hover:border-accent",
  "hover:shadow-[0_8px_24px_rgba(124,58,237,0.15)]",
  "transition-all duration-300"
)}>
  <GearIcon />
  <h3 className="text-xl font-bold text-foreground mt-4">Workflow Automation</h3>
  <p className="text-base text-muted mt-2">
    {/* Claude writes compelling copy */}
  </p>
</div>
```

### Section Background Banding (D-08)
```typescript
// How It Works section with lighter background band
<section id="process" className="py-24 px-6 md:px-8 bg-[#111111]">
  <div className="max-w-7xl mx-auto">
    {/* content */}
  </div>
</section>
```

### Connector Lines Between Process Steps
```typescript
// Horizontal connector on desktop, hidden on mobile
// Placed between step items using CSS pseudo-elements or explicit elements
<div className="hidden lg:block absolute top-6 left-full w-full border-t border-border" />

// Alternative: use a flex row with connectors between items
<div className="flex items-start">
  <StepItem />
  <div className="hidden lg:block flex-1 border-t border-border mt-3" />
  <StepItem />
  {/* ... */}
</div>
```

### Replacing Page Stubs
```typescript
// page.tsx -- replace stubs with real components
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Process />
      {/* Phase 4 stubs remain */}
      <section id="about" className="min-h-screen flex items-center justify-center">
        <p className="text-muted text-lg">About section -- Phase 4</p>
      </section>
      <section id="contact" className="min-h-screen flex items-center justify-center">
        <p className="text-muted text-lg">Contact section -- Phase 4</p>
      </section>
    </main>
  );
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Framer Motion `framer-motion` package | `motion` package (v12+) | 2024 | Import from `motion/react` not `framer-motion` -- already correct in codebase |
| Tailwind v3 config file | Tailwind v4 CSS-first `@theme` block | 2024 | Tokens in globals.css, not tailwind.config.js -- already correct |
| Next.js 15 | Next.js 16.2.1 | 2025-2026 | Read node_modules/next/dist/docs/ per AGENTS.md. page.tsx is server component. |

**Deprecated/outdated:**
- `framer-motion` package name: Use `motion` (already correct)
- Tailwind `tailwind.config.js`: Use CSS `@theme` block (already correct)

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None installed |
| Config file | none -- see Wave 0 |
| Quick run command | `npx next build` (type check + build validation) |
| Full suite command | `npx next build` |

### Phase Requirements to Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| SECT-02 | Three service cards render with correct titles | manual | Visual inspection in dev server | N/A |
| SECT-03 | Four process steps render with correct names | manual | Visual inspection in dev server | N/A |
| ANIM-02 | Scroll-triggered reveals fire once | manual | Visual inspection (scroll in browser) | N/A |
| ANIM-03 | Staggered card entry animations | manual | Visual inspection (scroll in browser) | N/A |
| ANIM-04 | Card lift on hover | manual | Visual inspection (hover in browser) | N/A |

### Sampling Rate
- **Per task commit:** `npx next build` (ensures no type errors or build failures)
- **Per wave merge:** `npx next build` + visual dev server inspection
- **Phase gate:** Build succeeds + all 5 success criteria verified visually

### Wave 0 Gaps
- No test framework installed -- all requirements for this phase are visual/interactive and best verified by build success + visual inspection
- Automated visual testing (Playwright, Cypress) would be ideal but is out of scope for v1

## Open Questions

1. **Tablet grid for 3 service cards**
   - What we know: UI-SPEC says "2 columns + 1 centered" at tablet
   - What's unclear: Best CSS approach to center the orphaned third card in a 2-col grid
   - Recommendation: Use `md:grid-cols-2` with the third card left-placed. Centering a single grid item in a 2-col grid requires workarounds. Simplest: accept left-alignment at tablet, or use `justify-items-center` on the grid with `last:col-span-2` to center the last item. Claude's discretion per UI-SPEC.

2. **Connector line implementation approach**
   - What we know: Thin horizontal lines between How It Works steps on desktop, vertical on mobile
   - What's unclear: Whether to use CSS pseudo-elements, explicit divs, or border tricks
   - Recommendation: Explicit connector divs between grid items are most maintainable and responsive-friendly. Use `hidden lg:block` / `block lg:hidden` for directional switching.

## Sources

### Primary (HIGH confidence)
- Existing codebase: `AnimatedSection.tsx`, `Hero.tsx`, `Nav.tsx`, `page.tsx`, `globals.css` -- verified API surface and established patterns
- `03-CONTEXT.md` -- 12 locked decisions (D-01 through D-12)
- `03-UI-SPEC.md` -- Full component inventory, spacing, typography, color, and interaction contracts
- `package.json` -- Verified installed versions: next 16.2.1, motion 12.38.0, tailwindcss 4.x

### Secondary (MEDIUM confidence)
- npm registry version check -- confirmed all packages at latest versions (2026-03-23)

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- all dependencies already installed and verified working in Phases 1-2
- Architecture: HIGH -- pattern directly extends established Hero.tsx pattern with AnimatedSection
- Pitfalls: HIGH -- identified from code inspection of existing components and UI-SPEC responsive requirements

**Research date:** 2026-03-23
**Valid until:** 2026-04-23 (stable -- no fast-moving dependencies)
