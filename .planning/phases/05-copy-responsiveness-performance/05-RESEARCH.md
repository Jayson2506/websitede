# Phase 5: Copy, Responsiveness & Performance - Research

**Researched:** 2026-03-23
**Domain:** Copy polish, responsive CSS, SEO metadata (Next.js), Lighthouse performance
**Confidence:** HIGH

## Summary

Phase 5 is a polish pass over a fully built single-page marketing site. The codebase is a Next.js 16.2.1 App Router project with Tailwind CSS v4, motion (Framer Motion) 12.38.0, and 9 components (Nav, Hero, Services, Process, About, FinalCTA, ContactForm, Footer, AnimatedSection). All sections exist with real copy already written -- this phase refines that copy, fixes responsive layout issues, adds SEO metadata, and optimizes for Lighthouse 90+.

The site currently builds cleanly as a fully static export (`next build` completes in ~5 seconds). The mobile nav dropdown already exists and works (renders links below the nav bar, closes on tap). Metadata in `layout.tsx` is minimal (title + description only). No robots.txt, sitemap.xml, or OG/Twitter tags exist yet. The `useReducedMotion` hook is only used in Hero.tsx -- other animated components (Services, Process, About, FinalCTA, ContactForm) use `AnimatedSection` which does NOT respect reduced motion at the component level (though a global CSS `prefers-reduced-motion` rule already exists in globals.css).

**Primary recommendation:** Structure this phase into three work streams: (1) SEO metadata + robots + sitemap (mechanical, well-defined), (2) responsive audit + fixes across all breakpoints, (3) copy review pass section-by-section with user approval. Performance optimization can be woven into each stream since the site is already lightweight.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** Copy review mode -- Review & refine. Claude reads each section's copy and proposes improvements for tone, clarity, and conversion impact. User approves before changes are written.
- **D-02:** Delivery -- Section-by-section proposals. Claude presents refined copy for one section at a time and waits for approval before moving to the next. Gives user full control per section.
- **D-03:** Approach -- Mobile-first audit. Systematically check every section at 375px, 768px, and 1440px. Fix all layout breaks -- text overflow, card stacking, spacing, touch targets.
- **D-04:** Mobile nav behavior -- Dropdown below the sticky nav bar. Links slide down below the bar when menu is open. The hamburger menu state (`mobileOpen`) already exists in Nav.tsx; just needs the dropdown UI and links closing the menu on tap.
- **D-05:** OG image strategy -- Text-only OG tags for v1. Set `og:title`, `og:description`, `og:type`, `og:url`. No `og:image`.
- **D-06:** Metadata scope -- Add canonical URL tag, Twitter/X card tags (`twitter:card`, `twitter:title`, `twitter:description`), robots.txt, and sitemap.xml. Keep it minimal beyond this -- no structured data or JSON-LD.
- **D-07:** All metadata goes in `layout.tsx` using Next.js `Metadata` export (already in use). robots.txt and sitemap.xml as static files in `/public` or via Next.js route handlers.
- **D-08:** Target -- Lighthouse 90+ score. Run Lighthouse and fix whatever blocks 90+. Likely areas: animation bundle, web font loading, code splitting.
- **D-09:** Fonts -- Keep Geist and Geist Mono. Already using `next/font/google` with `subsets: ["latin"]`. No changes to the font stack.
- **D-10:** `useReducedMotion` is already implemented in Hero.tsx -- check that all other animated components also respect it.

### Claude's Discretion
- Specific copy improvements per section (user approves each section before writing)
- Which Lighthouse findings warrant a fix vs. are acceptable to ignore
- robots.txt content (standard allow-all for v1)
- sitemap.xml structure (single-page site, one URL)

### Deferred Ideas (OUT OF SCOPE)
- Calendly embedded widget -- v2
- Structured data / JSON-LD -- not needed for v1
- Animated OG image via opengraph-image.tsx -- v2
- Display font swap (e.g., Cal Sans for headings) -- out of scope; keep Geist for v1
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| POLS-01 | Fully responsive layout -- mobile, tablet, and desktop | D-03 mobile-first audit; current breakpoints documented; Nav mobile menu already functional; responsive patterns identified for all 9 components |
| POLS-02 | SEO meta tags -- page title, description, and OG image for social sharing | D-05/D-06/D-07 metadata strategy; Next.js Metadata API documented from official docs; robots.txt and sitemap.xml patterns verified |
| POLS-03 | Performance optimization -- fast load, lazy-loaded images, lightweight animations | D-08 Lighthouse 90+ target; build already static; font optimization in place; AnimatedSection/useReducedMotion audit needed |
| POLS-04 | Compelling copy written throughout -- no placeholder text | D-01/D-02 section-by-section review; all current copy inventoried; conversion-focused tone per PROJECT.md |
</phase_requirements>

## Standard Stack

### Core (already installed -- no additions needed)

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| next | 16.2.1 | Framework, Metadata API, static export | Already installed; Metadata export handles all SEO tags |
| tailwindcss | 4.2.2 | Responsive utilities, breakpoints | Already installed; `md:` and `lg:` prefixes for responsive |
| motion | 12.38.0 | Scroll animations, `useReducedMotion` | Already installed; provides accessibility hook |
| react | 19.2.4 | UI library | Already installed |

### Supporting (no new packages)

This phase requires zero new npm dependencies. Everything needed is already in the stack:
- **Next.js Metadata API** -- handles OG, Twitter, canonical, robots meta tags
- **Tailwind CSS responsive prefixes** -- `sm:`, `md:`, `lg:` for breakpoint-specific styles
- **motion/react `useReducedMotion`** -- accessibility hook for animation control
- **next/font/google** -- already configured for Geist with `subsets: ["latin"]`

**Installation:** None required.

## Architecture Patterns

### Metadata Pattern (Next.js 16 -- verified from local docs)

All metadata goes in `layout.tsx` using the static `Metadata` export. Key fields needed:

```typescript
// Source: node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-metadata.md
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://velqor.com"),
  title: "Velqor Solutions",
  description: "AI automation agency -- workflow automation, chatbots, and reporting for business owners.",
  openGraph: {
    title: "Velqor Solutions",
    description: "AI automation agency -- workflow automation, chatbots, and reporting for business owners.",
    url: "https://velqor.com",
    siteName: "Velqor Solutions",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",  // "summary" for text-only (no image), not "summary_large_image"
    title: "Velqor Solutions",
    description: "AI automation agency -- workflow automation, chatbots, and reporting for business owners.",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};
```

**Key findings from Next.js 16 docs:**
- `metadataBase` is required for relative URL resolution in OG/canonical fields. Set to `new URL("https://velqor.com")`.
- `alternates.canonical` generates `<link rel="canonical">` tag.
- The `robots` field in metadata generates `<meta name="robots">` tag in `<head>`.
- `robots.txt` and `sitemap.xml` can be placed directly in the `app/` directory (not `/public`) as special file conventions in Next.js App Router.

### robots.txt Pattern (Next.js App Router)

```
// Source: node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/01-metadata/robots.md
// Option A: Static file at app/robots.txt
User-Agent: *
Allow: /

Sitemap: https://velqor.com/sitemap.xml
```

**Important:** Per Next.js docs, `robots.txt` goes in the `app/` directory, NOT `/public`. The framework serves it as a special file convention.

### sitemap.xml Pattern (Next.js App Router)

```xml
<!-- Source: node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/01-metadata/sitemap.md -->
<!-- Option A: Static file at app/sitemap.xml -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://velqor.com</loc>
    <lastmod>2026-03-23</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1</priority>
  </url>
</urlset>
```

**Important:** Like `robots.txt`, `sitemap.xml` goes in the `app/` directory as a special file convention.

### Responsive Breakpoint Pattern (existing in codebase)

The project already uses consistent responsive patterns:
- **Base (mobile-first):** `py-16 px-6` -- padding for 375px
- **Tablet (768px+):** `md:py-20 md:px-8` or `md:py-24 md:px-8`
- **Desktop (1440px+):** `lg:py-24`, `lg:grid-cols-3`, `lg:grid-cols-4`
- **Container:** `max-w-7xl mx-auto` (1280px max) or `max-w-6xl` for nav

### useReducedMotion Pattern (from Hero.tsx)

```typescript
// Source: src/components/Hero.tsx
import { motion, useReducedMotion } from "motion/react";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  // Use shouldReduceMotion to conditionally disable animations:
  animate={shouldReduceMotion ? {} : { y: [0, 8, 0] }}
}
```

### AnimatedSection Reduced Motion Consideration

The `AnimatedSection` component uses `motion.div` with `whileInView` animation. The global CSS in `globals.css` already handles reduced motion at the CSS level:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

However, this CSS rule does NOT affect JavaScript-driven animations from motion/react (Framer Motion). The `AnimatedSection` component uses JS-based `whileInView` animations which bypass CSS transition-duration overrides. The `useReducedMotion` hook should be added to `AnimatedSection` to skip the translate/fade animation when reduced motion is preferred.

### Anti-Patterns to Avoid
- **Adding og:image when decision says text-only:** D-05 explicitly says no `og:image` for v1. Do not add one.
- **Putting robots.txt in /public:** Next.js App Router expects it in the `app/` directory for proper handling.
- **Using `summary_large_image` twitter card without an image:** Use `summary` card type since there is no OG image.
- **Hard-coding breakpoint values in CSS:** Use Tailwind's responsive prefixes (`md:`, `lg:`) for consistency.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| SEO meta tags | Manual `<meta>` tags in `<head>` | Next.js `Metadata` export in `layout.tsx` | Framework handles all tag generation, deduplication, and proper placement |
| robots.txt | Manual route handler | Static `app/robots.txt` file | Single-page site; static file is simplest per D-07 |
| sitemap.xml | `generateSitemaps` function | Static `app/sitemap.xml` file | One URL; no dynamic generation needed |
| Responsive testing | Custom viewport detection | Tailwind responsive prefixes + browser DevTools | Battle-tested breakpoint system already in use |
| Reduced motion detection | Manual `matchMedia` listener | `useReducedMotion` from `motion/react` | Already available in the bundle, well-tested |

## Common Pitfalls

### Pitfall 1: robots.txt and sitemap.xml placement
**What goes wrong:** Files placed in `/public` instead of `app/` directory, causing Next.js to not properly serve them or conflicting with App Router conventions.
**Why it happens:** Older Next.js guides (Pages Router era) recommended `/public`. App Router changed this.
**How to avoid:** Place both files in `src/app/` directory (since the project uses `src/` directory structure).
**Warning signs:** Files not accessible at `/robots.txt` or `/sitemap.xml` after build.

### Pitfall 2: metadataBase missing causes build warnings
**What goes wrong:** OpenGraph and canonical URLs resolve as relative paths, causing social media crawlers to get broken URLs.
**Why it happens:** Next.js requires `metadataBase` when using relative URLs in metadata fields.
**How to avoid:** Always set `metadataBase: new URL("https://velqor.com")` in root layout.
**Warning signs:** Build warnings about metadata base URL.

### Pitfall 3: AnimatedSection motion animations ignore prefers-reduced-motion
**What goes wrong:** Users with reduced motion preferences still see slide-in animations from AnimatedSection.
**Why it happens:** The CSS `prefers-reduced-motion` rule in globals.css only affects CSS transitions, not JavaScript-driven motion/react animations. AnimatedSection uses `whileInView` with JS-controlled `opacity` and `x`/`y` transforms.
**How to avoid:** Add `useReducedMotion` to `AnimatedSection` and skip the translate offset when reduced motion is preferred (still show content, just without the slide).
**Warning signs:** Elements still animate when OS reduced motion setting is enabled.

### Pitfall 4: Mobile nav z-index conflicts
**What goes wrong:** Mobile dropdown menu appears behind other content or doesn't receive tap events.
**Why it happens:** The nav is `z-50` but the mobile dropdown needs to also be properly stacked.
**How to avoid:** The current implementation already handles this correctly -- the dropdown is inside the `<nav>` element which is `z-50`. Verify it works after any responsive changes.
**Warning signs:** Tapping links in mobile menu doesn't work or menu appears behind sections.

### Pitfall 5: Twitter card type mismatch
**What goes wrong:** Using `summary_large_image` card type without providing an image results in broken/empty social previews.
**Why it happens:** `summary_large_image` expects a prominent image. Without one, the card renders poorly.
**How to avoid:** Use `summary` card type for text-only cards (per D-05).
**Warning signs:** Social media preview shows broken image placeholder.

### Pitfall 6: Copy review requires user interaction -- cannot auto-approve
**What goes wrong:** Planner creates tasks that auto-write copy without user approval.
**Why it happens:** Ignoring D-01/D-02 which require section-by-section user approval.
**How to avoid:** Plan copy review as interactive tasks that PROPOSE changes and wait for approval. Each section is a separate approval cycle.
**Warning signs:** Copy changes committed without user sign-off.

## Code Examples

### Extending layout.tsx Metadata (verified from Next.js 16 docs)

```typescript
// Source: node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-metadata.md
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://velqor.com"),
  title: "Velqor Solutions",
  description: "AI automation agency...",
  openGraph: {
    title: "Velqor Solutions",
    description: "AI automation agency...",
    url: "https://velqor.com",
    siteName: "Velqor Solutions",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Velqor Solutions",
    description: "AI automation agency...",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};
```

### Adding useReducedMotion to AnimatedSection

```typescript
// Pattern from Hero.tsx, applied to AnimatedSection
import { motion, useReducedMotion, type Variants } from "motion/react";

export function AnimatedSection({ children, delay = 0, direction = "up", className }: AnimatedSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const offset = directionOffset[direction];

  const variants: Variants = {
    hidden: shouldReduceMotion
      ? { opacity: 0 }
      : { opacity: 0, x: offset.x, y: offset.y },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : { duration: 0.6, delay, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

### Static robots.txt in app/ directory

```txt
User-Agent: *
Allow: /

Sitemap: https://velqor.com/sitemap.xml
```

### Static sitemap.xml in app/ directory

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://velqor.com</loc>
    <lastmod>2026-03-23</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1</priority>
  </url>
</urlset>
```

## Current Copy Inventory

All sections already have real copy (not placeholder). The copy review pass will refine for tone, clarity, and conversion impact. Current copy by section:

| Section | Eyebrow | Heading | Body Summary |
|---------|---------|---------|--------------|
| Hero | "AI AUTOMATION AGENCY" | "Automate the Work. Scale the Business." | Subheadline about eliminating repetitive tasks |
| Services | "OUR SERVICES" | "What We Build" | 3 cards with multi-sentence descriptions |
| Process | "HOW IT WORKS" | "How We Deliver" | 4 steps: Discover, Design, Build, Launch |
| About | "OUR MISSION" | "Eliminating Repetitive Work Through Intelligent Automation" | 2 paragraphs about the problem and Velqor's approach |
| FinalCTA | (none) | "Ready to Automate?" | Short subline + Book a Call button |
| Contact | "GET IN TOUCH" | "Start a Conversation" | "Tell us about your project..." |
| Footer | (none) | "Velqor" wordmark | Copyright + nav links |
| Nav | (none) | "Velqor" wordmark | Services, Process, About, Contact links + Book a Call CTA |

## Current Responsive Analysis

Components already use responsive patterns. Known areas to audit:

| Component | Mobile Concern | Tablet Concern | Desktop |
|-----------|---------------|----------------|---------|
| Nav | Mobile dropdown exists and works | OK | OK |
| Hero | `text-4xl` may need review at 375px | `md:text-5xl` | `lg:text-7xl` -- verify |
| Services | Single column `grid-cols-1` | `md:grid-cols-2` | `lg:grid-cols-3` |
| Process | Single column with vertical connectors | `md:grid-cols-2` | `lg:grid-cols-4` with horizontal connector |
| About | Single column, max-w-3xl | OK | OK |
| FinalCTA | Single column | OK | OK |
| ContactForm | Single column, max-w-xl | OK | OK |
| Footer | flex-wrap, centered | OK | OK |

**Key responsive concern:** The horizontal connector line in Process uses `hidden lg:block absolute` -- verify it renders correctly at exactly 1024px breakpoint transition.

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `next/head` for meta tags | `Metadata` export from layout/page | Next.js 13+ (App Router) | All metadata is declarative, framework manages `<head>` |
| robots.txt in /public | robots.txt in app/ directory | Next.js 13.3+ | Framework handles serving and caching |
| Framer Motion package | `motion` package (renamed) | 2024 | Import from `motion/react` not `framer-motion` |
| Manual viewport meta tag | Next.js auto-includes viewport | Next.js 14+ | No need to add `<meta name="viewport">` manually |

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Build/dev server | Yes | (via next) | -- |
| Lighthouse (npx) | Performance auditing (D-08) | Yes | 13.0.3 | -- |
| Chrome/Chromium | Lighthouse execution | No | -- | Lighthouse CLI can use headless Chromium if installed; may need `--chrome-flags="--no-sandbox"` or skip Lighthouse in CI |
| next build | Build verification | Yes | 16.2.1 | -- |

**Missing dependencies with no fallback:**
- Chrome/Chromium browser not detected. Lighthouse requires Chrome to run. The planner should include a task to verify Lighthouse can actually execute, or treat Lighthouse scoring as a manual verification step.

**Missing dependencies with fallback:**
- None

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None installed (no test framework in project) |
| Config file | None |
| Quick run command | `npx next build` (type-check + build verification) |
| Full suite command | `npx next build && npx eslint .` |

### Phase Requirements to Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| POLS-01 | Responsive layout at 375px, 768px, 1440px | manual | Visual inspection in browser DevTools | N/A -- manual |
| POLS-02 | SEO meta tags present (OG, Twitter, canonical) | smoke | `npx next build` (metadata validated at build) + inspect built HTML | Wave 0: build check script |
| POLS-03 | Lighthouse 90+ performance | manual | `npx lighthouse http://localhost:3000 --output=json` (requires Chrome) | N/A -- manual |
| POLS-04 | No placeholder copy | manual | Visual review of all sections | N/A -- manual |

### Sampling Rate
- **Per task commit:** `npx next build` (ensures no type errors or build breaks)
- **Per wave merge:** `npx next build && npx eslint .`
- **Phase gate:** Full build green + manual Lighthouse check + visual responsive audit

### Wave 0 Gaps
- No test framework installed -- acceptable for this project (static marketing site)
- Lighthouse requires Chrome browser which is not detected -- performance verification may need to be manual or deferred to deployment environment
- Responsive testing is inherently manual (browser DevTools viewport simulation)

*(No automated test infrastructure gaps need fixing -- this phase is primarily manual verification with build checks)*

## Open Questions

1. **Chrome/Chromium availability for Lighthouse**
   - What we know: `npx lighthouse` (v13.0.3) is available, but no Chrome browser detected on the system
   - What's unclear: Whether Lighthouse can find a headless Chromium or if one needs to be installed
   - Recommendation: Try running `npx lighthouse` against `localhost:3000` and see if it works. If not, treat Lighthouse scoring as a deployment-environment check or install chromium.

2. **velqor.com domain finality**
   - What we know: CONTEXT.md says "use `https://velqor.com` as the canonical/OG URL base (placeholder -- user can update before deploy)"
   - What's unclear: Whether this is the final production domain
   - Recommendation: Use `https://velqor.com` as specified. It's easy to update in one place (`metadataBase` in layout.tsx) before deploy.

## Project Constraints (from CLAUDE.md)

- **AGENTS.md directive:** "This is NOT the Next.js you know. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code." -- Research has verified all Next.js patterns against the local docs in `node_modules/next/dist/docs/`.
- **Metadata API verified:** The `Metadata` export pattern, `metadataBase`, `openGraph`, `twitter`, `alternates.canonical`, and `robots` fields are all confirmed in the Next.js 16 local documentation.
- **robots.txt and sitemap.xml:** Confirmed as App Router file conventions (placed in `app/` directory, not `/public`).

## Sources

### Primary (HIGH confidence)
- `node_modules/next/dist/docs/01-app/01-getting-started/14-metadata-and-og-images.md` -- Metadata overview, file-based metadata conventions
- `node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-metadata.md` -- Full Metadata type reference including openGraph, twitter, alternates, robots, metadataBase
- `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/01-metadata/robots.md` -- robots.txt placement and format in App Router
- `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/01-metadata/sitemap.md` -- sitemap.xml placement and format in App Router
- Codebase inspection -- all 9 component files read directly, layout.tsx, globals.css, package.json

### Secondary (MEDIUM confidence)
- None needed -- all findings verified against local documentation and codebase

### Tertiary (LOW confidence)
- None

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- no new packages needed, everything verified against installed versions
- Architecture: HIGH -- all patterns verified against Next.js 16 local docs
- Pitfalls: HIGH -- based on direct codebase analysis and official documentation
- Copy inventory: HIGH -- read every component file directly
- Responsive analysis: MEDIUM -- based on code inspection, actual rendering may reveal issues not visible in code

**Research date:** 2026-03-23
**Valid until:** 2026-04-23 (stable -- no moving parts, all verified against installed versions)
