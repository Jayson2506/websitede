# Phase 1: Project Foundation - Research

**Researched:** 2026-03-23
**Domain:** Next.js 15 + Tailwind CSS v4 + Motion (Framer Motion) + TypeScript project scaffolding
**Confidence:** HIGH

## Summary

Phase 1 scaffolds a greenfield Next.js 15 project with TypeScript, Tailwind CSS v4 (CSS-first config), Motion for React (formerly Framer Motion), and the Geist font. The deliverable is a running dev server with dark theme tokens applied and a reusable `AnimatedSection` component that triggers fade-up animations on scroll.

The key technical nuances are: (1) `create-next-app` defaults to Tailwind v3, so Tailwind v4 requires manual upgrade after scaffolding, (2) `framer-motion` has been rebranded to `motion` with imports from `motion/react`, (3) Tailwind v4 uses `@theme` blocks in CSS instead of `tailwind.config.js`, and (4) `create-next-app` already includes the Geist font in its default template.

**Primary recommendation:** Scaffold with `create-next-app`, then upgrade Tailwind from v3 to v4 by swapping packages and converting config to CSS-first `@theme` block. Use the `motion` package (not `framer-motion`) with `motion/react` imports.

<user_constraints>

## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** Background -- near-black, approximately `#0d0d0d` (between `#0a0a0a` and `#111111`). Not pure black -- slightly softer for extended reading comfort while still feeling premium.
- **D-02:** Primary accent -- violet/purple range: `#7c3aed` (600) for interactive elements, `#a78bfa` (400) for glows and highlights. This distinguishes Velqor from the typical blue AI brand.
- **D-03:** Colors defined as CSS custom properties on `:root` (Tailwind v4 `@theme` block) -- not hardcoded in component classes.
- **D-04:** Font family -- Geist (Vercel's typeface). Use `next/font/google` or `next/font/local` to self-host. Clean, modern, built for dark interfaces and technical brands.
- **D-05:** Font applied at root layout level -- all sections inherit it without per-component imports.
- **D-06:** Default animation -- fade up: opacity `0 -> 1`, translateY `40px -> 0`. Clean and modern without being distracting.
- **D-07:** Triggers once (not on every scroll-back) via `viewport={{ once: true }}`.
- **D-08:** Props to expose: `delay` (stagger), `direction` (up/down/left/right for flexibility in later phases), `className` for layout overrides.
- **D-09:** Uses Framer Motion `whileInView` pattern -- not a custom scroll listener.

### Claude's Discretion
- Specific easing curve for animations (spring vs tween, exact duration) -- standard approach is fine
- Exact CSS variable naming convention (e.g., `--color-background` vs `--bg`) -- use clear, readable names
- Whether to include a `globals.css` reset or rely on Tailwind's preflight

### Deferred Ideas (OUT OF SCOPE)
- Secondary accent color (e.g., a warm or cyan complement) -- not needed for Phase 1 tokens, can be added when a specific section calls for it
- Dark mode toggle -- site is dark-only for v1

</user_constraints>

<phase_requirements>

## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| FOUND-01 | Next.js 15 project scaffolded with TypeScript and App Router | `create-next-app` with `--typescript --app` flags; verified Node v22.22.1 and npm v11.11.1 available |
| FOUND-02 | Tailwind CSS v4 configured with dark theme CSS variables (palette, typography scale) | Tailwind v4.2.2 available; uses CSS-first `@theme` block in globals.css; hex values supported |
| FOUND-03 | Framer Motion installed and configured for scroll animations | `motion` v12.38.0 (rebranded from framer-motion); imports from `motion/react`; `whileInView` + `viewport={{ once: true }}` pattern |

</phase_requirements>

## Standard Stack

### Core

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| `next` | 16.2.1 | React framework with App Router, SSG, SSR | Industry standard for React sites; includes font optimization, metadata API |
| `react` | 19.2.4 | UI library | Required by Next.js 16; concurrent features |
| `react-dom` | 19.2.4 | React DOM renderer | Required by Next.js |
| `typescript` | 5.9.3 | Type safety | Included by `create-next-app --typescript` |
| `tailwindcss` | 4.2.2 | Utility-first CSS with CSS-first config | CSS-first `@theme` block replaces JS config; automatic content detection |
| `@tailwindcss/postcss` | 4.2.2 | PostCSS plugin for Tailwind v4 | Required for Tailwind v4 integration with Next.js |
| `postcss` | latest | CSS processing | Required by `@tailwindcss/postcss` |
| `motion` | 12.38.0 | Scroll animations, transitions | Rebranded from framer-motion; `whileInView`, spring physics, GPU-accelerated |

### Supporting

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `clsx` | 2.1.1 | Conditional class joining | When building components with variant classes |
| `tailwind-merge` | 3.5.0 | Smart Tailwind class merging | When component props override default classes |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| `motion` | `framer-motion` | Same library, `framer-motion` still works but `motion` is the current name with smaller bundle via `motion/react` imports |
| `@theme` block | `tailwind.config.js` | JS config still works in v4 but is legacy; CSS-first is the recommended path |
| Geist via `next/font/google` | `geist` npm package | `next/font/google` is simpler; `create-next-app` already sets it up |

**Installation (after create-next-app scaffolding):**

Step 1 -- Scaffold:
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --no-import-alias
```

Step 2 -- Upgrade Tailwind v3 to v4:
```bash
npm uninstall tailwindcss postcss autoprefixer
npm install tailwindcss@latest @tailwindcss/postcss@latest postcss@latest
```

Step 3 -- Install Motion:
```bash
npm install motion
```

Step 4 -- Install utilities:
```bash
npm install clsx tailwind-merge
```

**Version verification:** All versions confirmed against npm registry on 2026-03-23.

## Architecture Patterns

### Recommended Project Structure
```
src/
├── app/
│   ├── layout.tsx          # Root layout: Geist font, metadata, globals.css import
│   ├── page.tsx            # Main page (placeholder for Phase 1)
│   ├── globals.css         # @import "tailwindcss" + @theme block with design tokens
│   └── favicon.ico
├── components/
│   └── ui/
│       └── AnimatedSection.tsx  # Reusable scroll-reveal wrapper
└── lib/
    └── cn.ts               # clsx + tailwind-merge utility
```

### Pattern 1: Tailwind v4 CSS-First Theme Configuration

**What:** Define all design tokens in a `@theme` block inside `globals.css` instead of `tailwind.config.js`.
**When to use:** Always in Tailwind v4 projects.
**Example:**
```css
/* Source: https://tailwindcss.com/blog/tailwindcss-v4 */
@import "tailwindcss";

@theme {
  --color-background: #0d0d0d;
  --color-foreground: #e5e5e5;
  --color-muted: #a3a3a3;
  --color-accent: #7c3aed;
  --color-accent-light: #a78bfa;
  --font-sans: var(--font-geist-sans);
}
```

**Key detail:** Variables defined in `@theme` automatically generate Tailwind utility classes. `--color-background` creates `bg-background`, `text-background`, etc. They are also exposed as CSS custom properties on `:root`.

### Pattern 2: AnimatedSection with Motion whileInView

**What:** Reusable wrapper component using Motion's `whileInView` prop for scroll-triggered animations.
**When to use:** Wrap any section or content block that should animate on scroll.
**Example:**
```tsx
// Source: https://motion.dev/docs/react-scroll-animations
"use client";

import { motion, type Variants } from "motion/react";
import { type ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right";

interface AnimatedSectionProps {
  children: ReactNode;
  delay?: number;
  direction?: Direction;
  className?: string;
}

const directionOffset: Record<Direction, { x: number; y: number }> = {
  up:    { x: 0,   y: 40  },
  down:  { x: 0,   y: -40 },
  left:  { x: 40,  y: 0   },
  right: { x: -40, y: 0   },
};

export function AnimatedSection({
  children,
  delay = 0,
  direction = "up",
  className,
}: AnimatedSectionProps) {
  const offset = directionOffset[direction];

  const variants: Variants = {
    hidden: { opacity: 0, x: offset.x, y: offset.y },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.6, delay, ease: "easeOut" },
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

### Pattern 3: Geist Font in Root Layout

**What:** `create-next-app` scaffolds Geist font via `next/font/google` in `layout.tsx`. The font CSS variable `--font-geist-sans` is set on the `<html>` element.
**When to use:** Already configured by default in `create-next-app` template.
**Example:**
```tsx
// Source: create-next-app default template
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

### Pattern 4: cn() Utility for Class Merging

**What:** Combine `clsx` and `tailwind-merge` into a single `cn()` utility.
**When to use:** Any component that accepts className props or has conditional styling.
**Example:**
```ts
// src/lib/cn.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### Anti-Patterns to Avoid

- **Creating `tailwind.config.js` for Tailwind v4:** The CSS-first `@theme` block replaces it. A JS config file is only needed for v3-style plugins.
- **Importing from `framer-motion`:** The package is now `motion`; import from `motion/react`. Using `framer-motion` adds unnecessary indirection.
- **Hardcoding colors in className:** Use CSS variables via `@theme` block. `bg-[#0d0d0d]` is wrong; `bg-background` (referencing `--color-background`) is correct.
- **Omitting `"use client"` on animated components:** Motion components use browser APIs and must be client components in Next.js App Router.
- **Animating layout properties:** Never animate `height`, `width`, `top`, `left`. Stick to `opacity` and `transform` (translate/scale/rotate) for GPU compositing.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Scroll-triggered animations | Custom IntersectionObserver + state | Motion `whileInView` | Handles edge cases (SSR, cleanup, threshold), GPU-accelerated |
| Conditional class merging | String concatenation with ternaries | `cn()` with clsx + tailwind-merge | Handles conflicting Tailwind classes correctly |
| Font loading | Manual `@font-face` declarations | `next/font/google` (Geist) | Zero layout shift, automatic self-hosting, already in template |
| CSS reset / normalization | Custom reset.css | Tailwind's preflight (included by default) | Battle-tested, consistent cross-browser baseline |
| PostCSS configuration | Custom PostCSS pipeline | `@tailwindcss/postcss` plugin | Single plugin handles everything for Tailwind v4 |

**Key insight:** This phase is all infrastructure -- every tool here has a "just use the standard" answer. Custom solutions would only introduce fragility.

## Common Pitfalls

### Pitfall 1: create-next-app Scaffolds Tailwind v3, Not v4
**What goes wrong:** Running `create-next-app --tailwind` installs Tailwind v3.4.x with a `tailwind.config.ts` file. The `@theme` block syntax will not work.
**Why it happens:** As of March 2026, the `create-next-app` template still defaults to Tailwind v3.
**How to avoid:** After scaffolding, immediately uninstall Tailwind v3 packages (`tailwindcss`, `postcss`, `autoprefixer`) and install v4 packages (`tailwindcss@latest`, `@tailwindcss/postcss@latest`, `postcss@latest`). Then delete `tailwind.config.ts` and convert `globals.css` to use `@import "tailwindcss"` + `@theme`.
**Warning signs:** Presence of `tailwind.config.ts` file, `@tailwind base/components/utilities` directives in CSS.

### Pitfall 2: Motion Hydration Errors in Next.js App Router
**What goes wrong:** React hydration mismatch errors when Motion components render differently on server vs client.
**Why it happens:** Motion components rely on browser APIs not available during SSR.
**How to avoid:** Always add `"use client"` directive to files containing Motion components. For the AnimatedSection component, this is mandatory. Avoid reading `window` or `document` in animation logic.
**Warning signs:** Console errors about hydration mismatch, animations flashing on first load.

### Pitfall 3: Tailwind v4 @theme Variables Don't Generate Utilities
**What goes wrong:** Custom colors defined in CSS but Tailwind utility classes like `bg-background` don't work.
**Why it happens:** Variables must be inside a `@theme` block (not just `:root`) for Tailwind to generate corresponding utility classes. Regular CSS custom properties on `:root` are accessible via `var()` but won't create utilities.
**How to avoid:** Put all design tokens inside `@theme { }`. They'll automatically be available as both Tailwind utilities AND CSS custom properties.
**Warning signs:** `bg-background` not applying, but `background-color: var(--color-background)` working.

### Pitfall 4: PostCSS Config Format
**What goes wrong:** Tailwind v4 styles not processing at all.
**Why it happens:** Using wrong PostCSS plugin name or config format. Tailwind v4 uses `@tailwindcss/postcss`, not `tailwindcss` as the PostCSS plugin.
**How to avoid:** Create `postcss.config.mjs` (not `.js`) with `{ plugins: { "@tailwindcss/postcss": {} } }`.
**Warning signs:** Tailwind classes having no effect, build warnings about missing PostCSS plugins.

### Pitfall 5: Dark Theme Contrast Issues
**What goes wrong:** Text illegible on dark background, fails WCAG AA.
**Why it happens:** Using mid-gray text on near-black background.
**How to avoid:** Use minimum `#e5e5e5` (gray-200) for body text on `#0d0d0d` background. The accent `#7c3aed` has low contrast on dark -- use it only for decorative elements, not readable text. Use `#a78bfa` (lighter variant) for text that needs the accent color.
**Warning signs:** Contrast ratio below 4.5:1 for body text.

### Pitfall 6: Forgetting to Remove v3 Artifacts
**What goes wrong:** Conflicting configuration between v3 and v4.
**Why it happens:** `create-next-app` generates `tailwind.config.ts`, `postcss.config.mjs` with v3 plugins, and `globals.css` with `@tailwind` directives. If not fully cleaned up, v4 may partially work or fail silently.
**How to avoid:** After upgrade, verify: (1) `tailwind.config.ts` is deleted, (2) `postcss.config.mjs` uses `@tailwindcss/postcss`, (3) `globals.css` uses `@import "tailwindcss"` not `@tailwind base/components/utilities`.
**Warning signs:** Both `tailwind.config.ts` and `@theme` block existing simultaneously.

## Code Examples

### globals.css -- Complete Phase 1 Setup
```css
/* Source: https://tailwindcss.com/docs/guides/nextjs + CONTEXT.md decisions */
@import "tailwindcss";

@theme {
  /* Colors -- D-01, D-02, D-03 */
  --color-background: #0d0d0d;
  --color-foreground: #e5e5e5;
  --color-muted: #a3a3a3;
  --color-accent: #7c3aed;
  --color-accent-light: #a78bfa;
  --color-border: #262626;

  /* Typography -- D-04 */
  --font-sans: var(--font-geist-sans);
}

/* Apply dark background globally */
body {
  background-color: var(--color-background);
  color: var(--color-foreground);
}
```

### postcss.config.mjs -- Tailwind v4
```js
/* Source: https://tailwindcss.com/docs/guides/nextjs */
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

### Test Page with Animation Verification
```tsx
// src/app/page.tsx -- Phase 1 verification page
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="flex items-center justify-center h-screen">
        <h1 className="text-4xl font-bold text-accent-light">
          Velqor Solutions
        </h1>
      </div>
      <AnimatedSection className="flex items-center justify-center h-screen">
        <p className="text-2xl text-muted">
          This section fades up on scroll.
        </p>
      </AnimatedSection>
    </main>
  );
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `tailwind.config.js` | `@theme` block in CSS | Tailwind v4, Jan 2025 | No JS config file needed; tokens in CSS |
| `import from "framer-motion"` | `import from "motion/react"` | Late 2024 | Smaller bundle, same API, new package name `motion` |
| `@tailwind base/components/utilities` | `@import "tailwindcss"` | Tailwind v4, Jan 2025 | Single import replaces three directives |
| Manual content paths in config | Automatic content detection | Tailwind v4, Jan 2025 | No `content: [...]` config needed |
| `postcss` + `autoprefixer` + `tailwindcss` | `@tailwindcss/postcss` only | Tailwind v4, Jan 2025 | Single PostCSS plugin, autoprefixer built-in |

**Deprecated/outdated:**
- `tailwind.config.js` / `tailwind.config.ts`: Replaced by CSS-first `@theme` block in v4
- `framer-motion` package name: Still works but `motion` is the current package
- `@tailwind base; @tailwind components; @tailwind utilities;`: Replaced by `@import "tailwindcss"`

## Validation Architecture

### Test Framework

| Property | Value |
|----------|-------|
| Framework | Vitest (recommended for Next.js 15+ in 2026) |
| Config file | None -- see Wave 0 |
| Quick run command | `npx vitest run --reporter=verbose` |
| Full suite command | `npx vitest run` |

### Phase Requirements -> Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| FOUND-01 | Next.js dev server starts successfully | smoke | `npm run build` (verifies no build errors) | N/A -- build script |
| FOUND-02 | Tailwind CSS variables render on page | manual | Visual check: dark background applied | N/A -- manual |
| FOUND-02 | @theme variables generate utility classes | unit | `npx vitest run src/__tests__/theme.test.ts -t "theme"` | Wave 0 |
| FOUND-03 | AnimatedSection renders without hydration errors | unit | `npx vitest run src/__tests__/AnimatedSection.test.tsx` | Wave 0 |
| FOUND-03 | AnimatedSection accepts delay/direction/className props | unit | `npx vitest run src/__tests__/AnimatedSection.test.tsx` | Wave 0 |

### Sampling Rate
- **Per task commit:** `npm run build` (catches type errors, import issues)
- **Per wave merge:** `npx vitest run` (full test suite)
- **Phase gate:** `npm run build` green + manual visual check of dark theme + animation

### Wave 0 Gaps
- [ ] Install vitest + @testing-library/react: `npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom`
- [ ] `vitest.config.ts` -- framework config with jsdom environment
- [ ] `src/__tests__/AnimatedSection.test.tsx` -- covers FOUND-03 (renders, accepts props, no hydration errors)

Note: For Phase 1 (foundation), `npm run build` succeeding is the primary automated validation. Full Vitest setup is optional for this phase but recommended as Wave 0 to benefit all subsequent phases.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Next.js runtime | Yes | v22.22.1 | -- |
| npm | Package management | Yes | v11.11.1 | -- |
| npx | create-next-app scaffolding | Yes | (bundled with npm) | -- |

No missing dependencies. All required tooling is available.

## Open Questions

1. **`create-next-app` version and its default Next.js version**
   - What we know: `npm view next version` returns 16.2.1. The `create-next-app@latest` will install whatever is current.
   - What's unclear: Whether `create-next-app` latest installs Next.js 15 or 16. The STACK.md specifies Next.js 15.x.
   - Recommendation: Run `npx create-next-app@latest --typescript --tailwind --app` and check the installed version. If it installs Next.js 16, that is fine -- it is a superset of 15 features. The requirement says "Next.js 15" but the latest stable is likely acceptable.

2. **Vitest setup in Wave 0 vs deferral**
   - What we know: Vitest is the recommended test framework for Next.js in 2026.
   - What's unclear: Whether to invest in test setup during Phase 1 (foundation) or defer to a later phase.
   - Recommendation: Include minimal Vitest setup as a task but mark it optional. The primary validation for Phase 1 is `npm run build` + manual visual check.

## Sources

### Primary (HIGH confidence)
- [Tailwind CSS v4 official installation guide for Next.js](https://tailwindcss.com/docs/guides/nextjs) -- installation steps, PostCSS config, `@import` syntax
- [Tailwind CSS v4 announcement](https://tailwindcss.com/blog/tailwindcss-v4) -- `@theme` block syntax, CSS-first configuration
- [Motion for React docs](https://motion.dev/docs/react) -- installation, import syntax
- [Motion scroll animations](https://www.framer.com/motion/scroll-animations/) -- `whileInView`, `viewport` options
- [Next.js font optimization](https://nextjs.org/docs/app/getting-started/fonts) -- Geist font setup
- [Next.js testing with Vitest](https://nextjs.org/docs/app/guides/testing/vitest) -- recommended test framework
- npm registry -- all package versions verified 2026-03-23

### Secondary (MEDIUM confidence)
- [create-next-app default template (GitHub)](https://github.com/vercel/next.js/blob/canary/packages/create-next-app/templates/app/ts/app/layout.tsx) -- confirms Geist font included by default
- [Motion upgrade guide](https://motion.dev/docs/react-upgrade-guide) -- `framer-motion` to `motion` migration
- [Tailwind v4 theme variables docs](https://tailwindcss.com/docs/theme) -- custom theme variable naming

### Tertiary (LOW confidence)
- WebSearch results on create-next-app defaulting to Tailwind v3 -- multiple sources agree but worth verifying at execution time

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- all versions verified against npm registry, official docs consulted
- Architecture: HIGH -- patterns derived from official docs and CONTEXT.md locked decisions
- Pitfalls: HIGH -- documented from official migration guides and known v3->v4 differences

**Research date:** 2026-03-23
**Valid until:** 2026-04-23 (stable ecosystem, 30-day validity)
