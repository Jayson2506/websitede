# Phase 4: About, CTA & Contact - Research

**Researched:** 2026-03-23
**Domain:** React component implementation, form submission, Formspree integration
**Confidence:** HIGH

## Summary

Phase 4 completes the single-page site by adding four sections: About, Final CTA, Contact Form, and Footer. All decisions are locked in CONTEXT.md with a thorough UI-SPEC already produced. The technical work is straightforward: four new client components following established patterns (AnimatedSection, eyebrow/heading hierarchy, card styling, section banding), plus a contact form that submits to Formspree via fetch POST.

The only new technical concern is the contact form -- client-side validation, async fetch submission, success/error state management, and accessible error display. No new dependencies are needed. The existing stack (Next.js 16, React 19, Tailwind v4, motion/react) covers everything. Formspree submission is a simple JSON POST with no library required.

**Primary recommendation:** Build four components (About, FinalCTA, ContactForm, Footer) as "use client" modules, import them into page.tsx replacing the stubs, and use plain fetch for Formspree submission with React useState for form state management.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- D-01: Four separate sections in order: About -> Final CTA -> Contact Form -> Footer. Each has its own ID.
- D-02: `#about` stub in page.tsx becomes the real About section. Final CTA and contact form are NEW sections inserted before the footer.
- D-03: Page structure after this phase: Hero -> Services -> Process -> About -> Final CTA -> Contact -> Footer.
- D-04: About layout -- centered text block. Eyebrow + heading + 2-3 paragraphs, all centered.
- D-05: Tone -- mission-forward. Lead with Velqor's belief and purpose. Brand positioning, not a founder story.
- D-06: Section uses AnimatedSection for scroll-triggered reveal.
- D-07: Background -- #111111 band for About section (alternating band pattern).
- D-08: Bold cinematic banner -- full-width section with radial violet glow echoing hero.
- D-09: Content: punchy headline, short subline, single "Book a Call" CTA button centered.
- D-10: Glow treatment: `radial-gradient(ellipse at 50% 40%, #7c3aed33 0%, transparent 70%)`.
- D-11: "Book a Call" button scrolls to `#contact`.
- D-12: Fields: name, email, message (textarea). No subject or phone fields.
- D-13: Submission via Formspree. Action points to `https://formspree.io/f/YOUR_FORM_ID` (placeholder).
- D-14: Client-side validation: required fields, email format check. Inline error states per field. No external validation library -- HTML5 required + custom error display.
- D-15: Success state: replace form with confirmation message. No page redirect.
- D-16: Section ID: `id="contact"` -- anchor target for all "Book a Call" CTAs.
- D-17: Minimal footer: Velqor wordmark, navigation links (Services, Process, About, Contact), copyright. No social links.
- D-18: Navigation links in footer use same smooth-scroll anchors as nav bar.

### Claude's Discretion
- Exact About section copy (must be mission-forward, 2-3 paragraphs, no placeholder text)
- Exact Final CTA headline and subline copy
- Footer layout -- centered vs. split left/right
- Form field styling (border, focus state, error state colors -- use existing accent system)
- Contact section background treatment

### Deferred Ideas (OUT OF SCOPE)
- Calendly embedded widget (BOOK-01) -- v2 requirement
- Social media links in footer -- not requested for v1
- Form file attachments or project brief upload
- Animated success state (confetti, transition) -- plain confirmation message is sufficient
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| SECT-04 | About section -- Velqor story, mission, and who we are | About component with AnimatedSection, centered text block, #111111 band, mission-forward copy |
| SECT-05 | Final CTA section -- repeated call-to-action at bottom of page | FinalCTA component with radial glow, "Book a Call" button linking to #contact |
| SECT-06 | Footer -- company name, navigation links, copyright | Footer component with wordmark, nav links matching main nav anchors, copyright line |
| CONV-01 | Contact form with name, email, and message fields | ContactForm component with three fields, client-side validation, accessible error display |
| CONV-02 | Form submission sends inquiry (email via mailto or simple form service) | Formspree fetch POST with JSON body, success/error state handling |
</phase_requirements>

## Project Constraints (from CLAUDE.md)

- **AGENTS.md directive:** "This is NOT the Next.js you know. This version has breaking changes -- APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices."
- **Next.js version:** 16.2.1 (confirmed from package.json)
- **React version:** 19.2.4
- **Form guidance from Next.js 16 docs:** Server Actions with `useActionState` are the recommended approach for forms. However, since this form submits to an external service (Formspree) rather than a server action, a client-side fetch approach is more appropriate.

## Standard Stack

### Core (already installed -- no new dependencies)
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| next | 16.2.1 | Framework | Already installed, App Router |
| react | 19.2.4 | UI library | Already installed |
| motion | 12.38.0 | Scroll animations (AnimatedSection) | Already installed and used in all prior phases |
| tailwindcss | 4.x | Styling | Already installed with CSS variables |
| clsx + tailwind-merge | 2.1.1 / 3.5.0 | className merging via `cn()` | Already installed |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Formspree (external service) | N/A | Form submission endpoint | Contact form POST target -- no npm package needed |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Plain fetch to Formspree | @formspree/react library | Adds dependency for minimal benefit -- plain fetch is 10 lines of code |
| Client-side validation only | zod schema validation | Overkill for 3 required fields with one email check. D-14 explicitly says "no external validation library" |
| React Server Actions | Client fetch | Server Actions are for server-side mutations. Formspree is an external POST endpoint -- client fetch is correct |

**Installation:**
```bash
# No new packages needed. All dependencies are already installed.
```

## Architecture Patterns

### Recommended Project Structure
```
src/
  components/
    About.tsx           # NEW -- About section component
    FinalCTA.tsx        # NEW -- Final CTA banner component
    ContactForm.tsx     # NEW -- Contact form with validation + submission
    Footer.tsx          # NEW -- Footer component
    Hero.tsx            # existing
    Nav.tsx             # existing
    Services.tsx        # existing
    Process.tsx         # existing
    ui/
      AnimatedSection.tsx  # existing -- used by all new components
  lib/
    cn.ts              # existing -- className merge utility
  app/
    page.tsx           # MODIFIED -- replace stubs, add new imports
    globals.css        # existing -- no changes needed
```

### Pattern 1: Section Component Structure
**What:** Every section follows the same internal structure: section wrapper with ID, max-w-7xl container, AnimatedSection-wrapped eyebrow + heading, then content.
**When to use:** All four new components.
**Example:**
```typescript
// Source: Established pattern from Services.tsx and Process.tsx
"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function About() {
  return (
    <section id="about" className="py-16 px-6 md:py-24 md:px-8 bg-[#111111]">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection delay={0} direction="up">
          <p className="text-sm font-bold tracking-widest uppercase text-accent-light text-center">
            OUR MISSION
          </p>
        </AnimatedSection>
        <AnimatedSection delay={0} direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-center mt-4">
            {/* heading */}
          </h2>
        </AnimatedSection>
        {/* paragraphs with AnimatedSection stagger */}
      </div>
    </section>
  );
}
```

### Pattern 2: Radial Glow Background (Hero Echo)
**What:** Absolutely positioned div with radial-gradient overlay, pointer-events-none.
**When to use:** Final CTA section (D-08, D-10).
**Example:**
```typescript
// Source: Hero.tsx lines 15-21 -- exact same pattern
<div
  className="absolute inset-0 pointer-events-none"
  style={{
    background: "radial-gradient(ellipse at 50% 40%, #7c3aed33 0%, transparent 70%)",
  }}
  aria-hidden="true"
/>
```

### Pattern 3: Formspree Fetch Submission
**What:** Client-side form with useState for state management, fetch POST to Formspree with JSON body.
**When to use:** Contact form (D-13).
**Example:**
```typescript
// Source: Formspree documentation + standard fetch pattern
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setStatus("submitting");

  const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, message }),
  });

  if (response.ok) {
    setStatus("success");
  } else {
    setStatus("error");
  }
};
```

### Pattern 4: Client-Side Validation with Inline Errors
**What:** Validate on submit (and optionally on blur), display error messages per field using aria-describedby for accessibility.
**When to use:** Contact form fields (D-14).
**Example:**
```typescript
// Source: UI-SPEC accessibility contract + D-14
<div>
  <label htmlFor="email" className="text-sm font-bold text-foreground">
    Email
  </label>
  <input
    id="email"
    type="email"
    required
    aria-describedby={errors.email ? "email-error" : undefined}
    className={cn(
      "w-full bg-[#111111] border rounded-lg px-3 py-3 text-base text-foreground",
      errors.email ? "border-red-500" : "border-border",
      "focus:border-accent-light focus:outline-none focus:ring-1 focus:ring-accent-light/50"
    )}
  />
  {errors.email && (
    <p id="email-error" role="alert" className="text-sm text-red-500 mt-1">
      {errors.email}
    </p>
  )}
</div>
```

### Pattern 5: Page Integration (Replacing Stubs)
**What:** Import new components and replace the placeholder sections in page.tsx.
**When to use:** Final integration step.
**Example:**
```typescript
// Source: Current page.tsx structure
import { About } from "@/components/About";
import { FinalCTA } from "@/components/FinalCTA";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Process />
      <About />
      <FinalCTA />
      <ContactForm />
    </main>
    // Footer outside <main> for semantic HTML
  );
}
```

### Anti-Patterns to Avoid
- **Server Actions for Formspree:** Do NOT use Next.js Server Actions for the contact form. Formspree is an external POST endpoint -- a client-side fetch is the correct pattern. Server Actions would add unnecessary server-side complexity.
- **useActionState for external APIs:** The Next.js docs recommend useActionState for server action forms, but this form targets an external service. Use plain useState instead.
- **Form action attribute with Formspree URL:** Do NOT use `<form action="https://formspree.io/...">` as the HTML action attribute -- this causes a full page redirect on submit, violating D-15. Use onSubmit with fetch.
- **min-h-screen on content sections:** The current stubs use min-h-screen. Real sections must NOT use min-h-screen -- they should size to content with appropriate padding.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Scroll animations | Custom Intersection Observer | AnimatedSection (already built) | Handles viewport detection, stagger delays, reduced motion |
| className merging | String concatenation | cn() utility (already built) | Properly merges Tailwind classes, handles conditional states |
| Smooth scrolling | JavaScript scroll handlers | CSS scroll-behavior: smooth (already in globals.css) | Native browser behavior, no JS overhead |
| Scroll offset for fixed nav | Manual padding hacks | CSS scroll-margin-top (already in globals.css) | section[id] { scroll-margin-top: 64px } handles this |
| Email validation regex | Custom regex | HTML5 type="email" + simple regex fallback | Browser built-in validation is sufficient for client-side; Formspree validates server-side |

**Key insight:** The project already has all infrastructure utilities built in prior phases. This phase creates NO new utilities -- only section-level components that compose existing tools.

## Common Pitfalls

### Pitfall 1: Form Action Redirect
**What goes wrong:** Using `<form action="https://formspree.io/...">` causes the browser to navigate to Formspree's thank-you page.
**Why it happens:** Native HTML form submission performs a full page redirect.
**How to avoid:** Use onSubmit handler with e.preventDefault() and fetch() for AJAX submission.
**Warning signs:** Page navigates away after form submit, or form replaces with Formspree branding.

### Pitfall 2: Missing "use client" Directive
**What goes wrong:** Components using useState, useEffect, or event handlers fail to compile without "use client".
**Why it happens:** Next.js 16 App Router defaults to Server Components.
**How to avoid:** All four new components need "use client" because they either use AnimatedSection (which uses motion) or have interactive state (ContactForm).
**Warning signs:** Build error: "useState is not a function" or "Event handlers cannot be passed to Client Component props."

### Pitfall 3: Footer Outside Semantic Structure
**What goes wrong:** Footer placed inside `<main>` is semantically incorrect. Footer placed outside but not imported in page.tsx layout.
**Why it happens:** Confusion about where footer belongs in Next.js App Router.
**How to avoid:** Footer can go inside the page.tsx return but as a `<footer>` element after `</main>` close, OR place it inside main as the last element. Since this is a single-page site and page.tsx directly renders all sections, placing `<Footer />` after `</main>` in the same return fragment is cleanest.
**Warning signs:** Footer not visible, or HTML validators warn about footer inside main.

### Pitfall 4: Scroll Target ID Mismatch
**What goes wrong:** CTA "Book a Call" buttons don't scroll to the contact form because the id doesn't match.
**Why it happens:** Nav.tsx already uses `#contact` and `#about` anchors. If new components use different IDs, links break.
**How to avoid:** The About section MUST have `id="about"` and the Contact section MUST have `id="contact"`. These IDs are already referenced by Nav.tsx and Hero.tsx.
**Warning signs:** Clicking nav links or CTA buttons doesn't scroll to the expected section.

### Pitfall 5: Formspree CORS or Content-Type Issues
**What goes wrong:** Fetch request to Formspree returns 422 or CORS error.
**Why it happens:** Missing Accept header or wrong Content-Type.
**How to avoid:** Include both headers: `"Content-Type": "application/json"` and `"Accept": "application/json"`. The Accept header tells Formspree to return JSON instead of redirecting.
**Warning signs:** Network tab shows 422 response or CORS preflight failure.

### Pitfall 6: Form Validation Accessibility
**What goes wrong:** Screen readers don't announce validation errors.
**Why it happens:** Error messages rendered without aria association.
**How to avoid:** Use `aria-describedby` on the input pointing to the error message's id, and `role="alert"` on the error message container. Success message needs `aria-live="polite"` or `role="status"`.
**Warning signs:** Lighthouse accessibility audit flags missing labels or unlabeled errors.

## Code Examples

### Contact Form State Machine
```typescript
// Source: Standard React form pattern for external API submission
type FormStatus = "idle" | "submitting" | "success" | "error";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validateForm(name: string, email: string, message: string): FormErrors {
  const errors: FormErrors = {};
  if (!name.trim()) errors.name = "Please enter your name.";
  if (!email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!message.trim()) errors.message = "Please enter a message.";
  return errors;
}
```

### CTA Button (Reusable Pattern)
```typescript
// Source: Hero.tsx line 52-55 -- exact same button pattern, anchor to #contact
<a
  href="#contact"
  className="inline-block bg-accent text-foreground font-bold px-8 py-4 rounded-lg hover:shadow-[0_0_24px_rgba(167,139,250,0.4)] transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light active:scale-[0.98]"
>
  Book a Call
</a>
```

### Footer Nav Links
```typescript
// Source: Nav.tsx lines 6-11 -- same link targets
const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Form action to external URL | fetch() with onSubmit | Standard since SPA era | No page redirect, inline success state |
| useFormState (React 18) | useActionState (React 19) | React 19.0 | Renamed hook -- but not applicable here since we use client fetch, not server actions |
| @formspree/react library | Plain fetch POST | Always valid | Library is optional; plain fetch is simpler for a single form |

**Deprecated/outdated:**
- `useFormState` from react-dom: Renamed to `useActionState` in React 19. Not applicable to this phase (external submission).

## Open Questions

1. **Formspree Form ID**
   - What we know: D-13 specifies using placeholder `YOUR_FORM_ID` that gets replaced before going live.
   - What's unclear: Nothing -- this is intentional. The placeholder approach is correct.
   - Recommendation: Use the placeholder as-is. Add a code comment noting where to replace it.

2. **Footer Semantic Placement**
   - What we know: Footer should be a `<footer>` element for semantic HTML. Currently page.tsx wraps everything in `<main>`.
   - What's unclear: Whether to put Footer inside or outside main.
   - Recommendation: Render Footer inside `<main>` is acceptable for a single-page site. Alternatively, use a React fragment in page.tsx to render `<main>...</main><Footer />`. Either is valid. The simpler approach (inside main) avoids restructuring page.tsx.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None currently installed |
| Config file | none -- see Wave 0 |
| Quick run command | `npx next build` (type checking + build validation) |
| Full suite command | `npx next build` |

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| SECT-04 | About section renders with correct content and structure | manual | `npx next build` (compile check) | N/A |
| SECT-05 | Final CTA renders with glow and "Book a Call" button | manual | `npx next build` (compile check) | N/A |
| SECT-06 | Footer renders with wordmark, nav links, copyright | manual | `npx next build` (compile check) | N/A |
| CONV-01 | Contact form has name, email, message fields with validation | manual | `npx next build` (compile check) | N/A |
| CONV-02 | Form submits to Formspree and shows success/error states | manual | `npx next build` (compile check) | N/A |

### Sampling Rate
- **Per task commit:** `npx next build` (ensures TypeScript compiles and no build errors)
- **Per wave merge:** `npx next build` + visual inspection in dev server
- **Phase gate:** Build green + manual UAT of all sections and form states

### Wave 0 Gaps
- No test framework is installed (no jest, vitest, or testing-library). For this UI-heavy phase, the build check (`npx next build`) serves as the automated gate, and manual visual/functional testing covers the rest. Installing a test framework is out of scope for Phase 4.

## Sources

### Primary (HIGH confidence)
- `node_modules/next/dist/docs/01-app/02-guides/forms.md` -- Next.js 16 form handling patterns
- Existing codebase: Hero.tsx, Services.tsx, Process.tsx, Nav.tsx -- established component patterns
- `04-UI-SPEC.md` -- Complete visual and interaction contract for all four sections
- `04-CONTEXT.md` -- All locked decisions (D-01 through D-18)

### Secondary (MEDIUM confidence)
- [Formspree React documentation](https://formspree.io/library/react/) -- fetch POST pattern, React 19 support confirmed Feb 2025
- [Formspree Help: Form Submissions API](https://help.formspree.io/hc/en-us/articles/360015233153-Form-Submissions-API) -- JSON submission format

### Tertiary (LOW confidence)
- None -- all findings verified against primary sources

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- no new dependencies, all already installed and proven in phases 1-3
- Architecture: HIGH -- all patterns directly replicate established codebase patterns (Hero, Services, Process)
- Pitfalls: HIGH -- Formspree fetch pattern and React form handling are well-documented; all other patterns proven in prior phases

**Research date:** 2026-03-23
**Valid until:** 2026-04-23 (stable -- no fast-moving dependencies)
