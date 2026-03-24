# Phase 4: About, CTA & Contact - Context

**Gathered:** 2026-03-23
**Status:** Ready for planning

<domain>
## Phase Boundary

Build the four remaining sections that complete the single-page site: (1) About section — Velqor's story, mission, and why AI automation matters; (2) Final CTA section — a bold "Book a Call" banner before the footer; (3) Contact form — name, email, message fields with Formspree submission; (4) Footer — company name, navigation links, copyright. This phase brings the site to a fully connected, conversion-ready state.

Requirements covered: SECT-04, SECT-05, SECT-06, CONV-01, CONV-02

</domain>

<decisions>
## Implementation Decisions

### Section Arrangement
- **D-01:** Four separate sections in this order: About → Final CTA → Contact Form → Footer. Each is its own distinct section with its own ID.
- **D-02:** `#about` stub in `page.tsx` becomes the real About section. The final CTA and contact form are NEW sections inserted before the footer.
- **D-03:** Page structure after this phase: Hero → Services → Process → About → Final CTA → Contact → Footer.

### About Section
- **D-04:** Layout — centered text block. Eyebrow + heading + 2–3 paragraphs, all centered. Consistent with how Services and Process sections open.
- **D-05:** Tone — mission-forward. Lead with Velqor's belief and purpose ("We exist to eliminate repetitive work.") Brand positioning, not a founder story. No named team or person required.
- **D-06:** Section uses `AnimatedSection` for scroll-triggered reveal — consistent with all prior sections.
- **D-07:** Background — slightly elevated from main (`#111111` band) to visually separate it from the Process section above, following the alternating band pattern established in Phase 3.

### Final CTA Section
- **D-08:** Bold cinematic banner — full-width section with a radial violet glow echoing the hero section. Creates a visual bookend: hero at top, CTA echo at bottom.
- **D-09:** Content: punchy headline (e.g., "Ready to Automate?"), short subline (1 sentence), single "Book a Call" CTA button centered. Claude writes the final copy.
- **D-10:** Glow treatment: `radial-gradient(ellipse at 50% 40%, #7c3aed33 0%, transparent 70%)` — same pattern as hero, reuses existing accent variables. No new visual primitives needed.
- **D-11:** "Book a Call" button scrolls to `#contact` (the contact form below it on the page). Consistent with Phase 2 D-11.

### Contact Form
- **D-12:** Fields: name, email, message (textarea). Standard inquiry form — no subject or phone fields.
- **D-13:** Submission via Formspree. Form `action` points to `https://formspree.io/f/YOUR_FORM_ID` (placeholder). User creates a free Formspree account and replaces the placeholder before going live.
- **D-14:** Client-side validation: required fields, email format check. Show inline error states per field. No external validation library — HTML5 `required` + custom error display.
- **D-15:** Success state: replace the form with a confirmation message after successful submission (e.g., "Thanks — we'll be in touch soon."). No page redirect.
- **D-16:** Section ID: `id="contact"` — this is the anchor target for all "Book a Call" CTAs throughout the site.

### Footer
- **D-17:** Minimal footer: Velqor wordmark (left or centered), navigation links (Services, Process, About, Contact), copyright line. No social links in v1.
- **D-18:** Navigation links in footer use the same smooth-scroll anchors as the nav bar — same IDs, consistent UX.

### Claude's Discretion
- Exact About section copy (must be mission-forward, 2–3 paragraphs, no placeholder text)
- Exact Final CTA headline and subline copy
- Footer layout — centered vs. split left/right
- Form field styling (border, focus state, error state colors — use existing accent system)
- Contact section background treatment

</decisions>

<specifics>
## Specific Ideas

- Final CTA glow: reuse hero's `radial-gradient(ellipse at 50% 40%, #7c3aed33 0%, transparent 70%)` — same accent variable, zero new code
- About eyebrow: "Our Mission" or "Who We Are" in the same `text-accent-light text-sm tracking-widest uppercase` style used by Services and Process eyebrows
- Contact section: dark card form container (`bg-[#1a1a1a]` with `border-border`) to visually separate the form from the section background — consistent with card pattern
- Formspree placeholder: `https://formspree.io/f/YOUR_FORM_ID` — comment in code noting where to swap

</specifics>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Context
- `.planning/PROJECT.md` — Brand vision, core value (lead generation), aesthetic direction
- `.planning/REQUIREMENTS.md` — SECT-04, SECT-05, SECT-06, CONV-01, CONV-02 acceptance criteria
- `.planning/ROADMAP.md` — Phase 4 success criteria (5 checkpoints to satisfy)

### Prior Phase Decisions
- `.planning/phases/01-project-foundation/01-CONTEXT.md` — Color palette, typography, AnimatedSection API
- `.planning/phases/02-hero-navigation/02-CONTEXT.md` — CTA button glow pattern, "Book a Call" scrolls to #contact (D-11), nav link conventions
- `.planning/phases/03-services-process/03-CONTEXT.md` — Card pattern (`bg-[#1a1a1a]`, hover lift + accent border), section banding pattern (`#111111`), eyebrow style

### Existing Code
- `src/components/ui/AnimatedSection.tsx` — Animation wrapper for all scroll-triggered reveals
- `src/app/globals.css` — All CSS tokens: `--color-background`, `--color-accent`, `--color-accent-light`, `--color-border`, `--color-muted`, `--color-foreground`
- `src/components/Hero.tsx` — Reference for radial glow implementation and AnimatedSection stagger pattern
- `src/components/Services.tsx` — Reference for section structure (eyebrow, heading, content), card styling
- `src/app/page.tsx` — Current section stubs; About and Contact stubs need to be replaced with real components

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `AnimatedSection` (`src/components/ui/AnimatedSection.tsx`): Handles all scroll-triggered animations. Use for About content, final CTA, and contact form reveal.
- `cn` utility (`src/lib/cn.ts`): className merge helper for conditional states (form error/focus).
- CSS tokens (`src/app/globals.css`): Full accent system available as Tailwind classes.

### Established Patterns
- Section eyebrow: `text-sm font-bold tracking-widest uppercase text-accent-light` (from Services, Process)
- Section heading: `text-4xl md:text-5xl font-bold text-foreground`
- Section banding: alternating `bg-background` and `#111111` backgrounds to separate sections visually
- Hero radial glow: `background: radial-gradient(ellipse at 50% 40%, #7c3aed33 0%, transparent 70%)` — reuse for CTA section
- Card container: `bg-[#1a1a1a] border border-border rounded-xl p-6` — reuse for contact form container
- Hover glow: `hover:shadow-[0_0_24px_rgba(167,139,250,0.4)] transition-shadow duration-300` — apply to CTA button

### Integration Points
- `src/app/page.tsx` — Replace the `#about` and `#contact` stubs with real components; add Final CTA and Footer sections
- Nav smooth-scroll already targets `#about` and `#contact` — these IDs must be preserved exactly

</code_context>

<deferred>
## Deferred Ideas

- Calendly embedded widget (BOOK-01) — v2 requirement, out of scope for Phase 4
- Social media links in footer — not requested for v1
- Form file attachments or project brief upload — not in scope
- Animated success state (confetti, transition) — plain confirmation message is sufficient for v1

</deferred>

---

*Phase: 04-about-cta-contact*
*Context gathered: 2026-03-23*
