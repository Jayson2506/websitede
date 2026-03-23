# Architecture Research — Next.js Marketing Site

## Component Structure

```
app/
├── layout.tsx          # Root layout: font, metadata, global styles
├── page.tsx            # Main page — composes all sections
├── globals.css         # CSS variables, Tailwind base
└── components/
    ├── layout/
    │   ├── Navbar.tsx      # Sticky navigation
    │   └── Footer.tsx      # Footer with links/socials
    ├── sections/
    │   ├── Hero.tsx        # Opening section with CTA
    │   ├── Services.tsx    # Three service cards
    │   ├── About.tsx       # Company story / mission
    │   └── CallToAction.tsx# Final CTA section
    └── ui/
        ├── AnimatedSection.tsx  # Reusable scroll-reveal wrapper
        ├── Button.tsx           # CTA button variants
        └── ServiceCard.tsx      # Individual service card
```

## Data Flow

```
page.tsx
  └─ renders sections in order (Hero → Services → About → CTA)
       └─ each section uses AnimatedSection wrapper
            └─ Framer Motion whileInView triggers animation on scroll
```

No external data fetching needed for v1 — all content is static/hardcoded.

## Animation Architecture

```
AnimatedSection (wrapper component)
  props: delay?, direction?
  uses: framer-motion variants + whileInView + viewport={{ once: true }}

Pattern:
  const variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  }
  <motion.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
```

## Suggested Build Order

1. **Project scaffold** — Next.js 15, Tailwind 4, Framer Motion, TypeScript config
2. **Design tokens** — CSS variables for dark palette, typography scale
3. **Layout shell** — Navbar + Footer + page wrapper
4. **AnimatedSection component** — reusable wrapper, test it works
5. **Hero section** — most important, gets the most iteration
6. **Services section** — three cards with icons and copy
7. **About section** — text + visual treatment
8. **Final CTA section** — Calendly embed or contact form
9. **Polish** — spacing, transitions, mobile QA, performance audit

## Key Architectural Decisions

| Decision | Rationale |
|----------|-----------|
| Single `page.tsx` composing all sections | Marketing sites are one-pagers; simpler routing |
| Static content (no CMS) | v1 doesn't need it; copy is finalized before build |
| CSS variables for color tokens | Easy to tweak palette without hunting Tailwind classes |
| `whileInView` with `once: true` | Animations fire once on scroll — not on scroll-back |
| Calendly embed for booking | Fastest path to working "Book a Call" flow |
