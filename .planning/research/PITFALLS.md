# Pitfalls Research — Next.js + Framer Motion Marketing Site

## Pitfall 1: Animation performance tanks on mobile

**Warning signs:** Janky scroll on mid-range Android phones; GPU memory warnings in DevTools

**Prevention:**
- Only animate `opacity` and `transform` (GPU-composited) — never `height`, `width`, `top`, `left`
- Use `will-change: transform` sparingly
- Wrap Framer Motion components in `LazyMotion` with `domAnimation` features only (smaller bundle)

**Phase:** Phase 1 (scaffold) — set up correctly from the start

---

## Pitfall 2: Framer Motion causes hydration mismatches

**Warning signs:** React hydration errors in console; animations flash on first load

**Prevention:**
- Add `suppressHydrationWarning` where needed on animated elements
- Use `AnimatePresence` correctly for conditionally rendered components
- Avoid reading `window` / `document` in animation logic without guards

**Phase:** Phase 2 (components) — test SSR output early

---

## Pitfall 3: Dark theme with poor contrast ratio

**Warning signs:** Text hard to read on mobile, fails WCAG AA contrast check

**Prevention:**
- Define colors as CSS variables with explicit contrast ratios documented
- Use minimum `#d1d5db` (gray-300) for body text on `#0a0a0a` background
- Neon accents (e.g., `#6366f1` or `#38bdf8`) should only be used for highlights, not body copy

**Phase:** Phase 1 (tokens) — establish palette before any UI work

---

## Pitfall 4: Hero copy too vague / generic AI buzzwords

**Warning signs:** Headline says "Leverage AI to transform your business" — could be anyone

**Prevention:**
- Be specific: name the outcome ("Save 20 hours/week on manual tasks") over the mechanism ("AI automation")
- Lead with the customer's pain, not the technology
- Velqor's copy should call out a specific type of business owner

**Phase:** Phase 3 (hero) — review copy critically before polishing

---

## Pitfall 5: "Book a Call" CTA has no urgency or friction reduction

**Warning signs:** CTA button exists but conversion rate is low; visitors leave without clicking

**Prevention:**
- Reduce friction: "Free 30-min Discovery Call" beats "Get in Touch"
- Show what happens after clicking (e.g., "You'll get a custom automation plan")
- Place CTA in hero, after services section, and at page bottom

**Phase:** Phase 3-4 (hero + CTA section)

---

## Pitfall 6: Tailwind 4 config differences caught late

**Warning signs:** Styles not applying, `tailwind.config.js` ignored

**Prevention:**
- Tailwind v4 uses CSS-first config: `@import "tailwindcss"` in `globals.css`
- Custom colors/tokens go in CSS via `@theme { --color-brand: ... }`
- No `tailwind.config.js` needed unless extending with plugins

**Phase:** Phase 1 (scaffold) — verify config works before building components

---

## Pitfall 7: Calendly embed breaks site aesthetics

**Warning signs:** White Calendly widget in dark site; jarring visual break

**Prevention:**
- Use Calendly's dark mode / custom color options in embed settings
- Or: link to Calendly in a new tab from the CTA button (simpler, avoids embed issues)
- v1 recommendation: external link is cleaner, embed in v2 if desired

**Phase:** Phase 4 (CTA section)
