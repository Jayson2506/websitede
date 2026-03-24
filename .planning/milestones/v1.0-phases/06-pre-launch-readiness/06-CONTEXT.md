# Phase 6: Pre-Launch Readiness - Context

**Gathered:** 2026-03-24
**Status:** Ready for planning

<domain>
## Phase Boundary

Wire the Formspree env var so the contact form routes to a real endpoint, create `.env.local.example` with the env var and a minimal comment, browser-verify responsive layout at 375px/768px/1440px, and measure + document the Lighthouse performance score.

Requirements covered: CONV-02

</domain>

<decisions>
## Implementation Decisions

### Formspree Env Var
- **D-01:** `ContactForm.tsx` line 43 replaces the hardcoded `https://formspree.io/f/YOUR_FORM_ID` URL with `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}`. The env var name is `NEXT_PUBLIC_FORMSPREE_ID`.
- **D-02:** `.env.local.example` content is minimal — just the env var with a one-line comment pointing to formspree.io. No multi-step setup instructions in the file.

### Lighthouse Measurement
- **D-03:** Run Lighthouse against the production build (`npm run build && npm run start`) — not the dev server. Use CLI (`npx lighthouse http://localhost:3000 --output json`) or Chrome DevTools.
- **D-04:** Record the score in the plan's SUMMARY.md as part of phase verification. No dedicated LIGHTHOUSE.md file.
- **D-05:** Target remains 90+ (carried from Phase 5 D-08). If score is below 90, investigate and fix blocking issues.

### CONV-03
- **D-06:** CONV-03 (inline "after services" CTA) stays post-launch. Nav CTA satisfies the intent for v1. Not in Phase 6 scope.

### Claude's Discretion
- Exact `.env.local.example` comment wording (one-liner pointing to formspree.io)
- How to handle a missing `NEXT_PUBLIC_FORMSPREE_ID` at runtime (graceful degradation vs. error)
- Specific Lighthouse flags to pass (e.g., `--only-categories=performance`)
- Whether to add `.env.local` to `.gitignore` if not already present

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Context
- `.planning/ROADMAP.md` — Phase 6 success criteria (4 checkpoints)
- `.planning/REQUIREMENTS.md` — CONV-02 acceptance criteria
- `.planning/v1.0-MILESTONE-AUDIT.md` — Gap closure context: CONV-02 partial gap, Formspree placeholder, pre-launch items

### Existing Code
- `src/components/ContactForm.tsx` — Line 43: hardcoded `YOUR_FORM_ID` to be replaced with env var read
- `src/app/layout.tsx` — App Router entry point; reference for Next.js conventions used in project

No external specs beyond the above — requirements fully captured in decisions above.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `ContactForm.tsx`: Fully built — only line 43 (the fetch URL) needs updating. All validation, error/success states, and accessibility are complete.

### Established Patterns
- `NEXT_PUBLIC_*` prefix required for env vars accessible in browser/client components (Next.js convention)
- Static files in `src/app/` for App Router conventions (robots.txt and sitemap.xml went here in Phase 5)

### Integration Points
- `src/components/ContactForm.tsx` — Only file that needs a code change for CONV-02
- `.env.local.example` — New file at project root (standard Next.js convention)
- `.gitignore` — Verify `.env.local` is already excluded (standard create-next-app includes this)

</code_context>

<specifics>
## Specific Ideas

- `.env.local.example` content:
  ```
  # Get your form ID from https://formspree.io
  NEXT_PUBLIC_FORMSPREE_ID=YOUR_FORM_ID
  ```
- ContactForm.tsx change: `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}` (template literal, no other changes needed)
- Browser responsive check: Manual visual verification at 375px, 768px, 1440px — this is a human verification step, not automated

</specifics>

<deferred>
## Deferred Ideas

- **CONV-03 inline CTA after Services** — Post-launch / v1.1 conversion enhancement. Nav CTA satisfies v1 intent.
- **Calendly embedded widget** — v2 (carried from Phase 4 and Phase 5 deferrals)

</deferred>

---

*Phase: 06-pre-launch-readiness*
*Context gathered: 2026-03-24*
