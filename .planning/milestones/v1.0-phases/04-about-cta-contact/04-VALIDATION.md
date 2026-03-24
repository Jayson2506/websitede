---
phase: 4
slug: about-cta-contact
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-23
---

# Phase 4 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | None installed — build check as automated gate |
| **Config file** | none — no test framework for this phase |
| **Quick run command** | `npx next build` |
| **Full suite command** | `npx next build` |
| **Estimated runtime** | ~30 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx next build`
- **After every plan wave:** Run `npx next build` + visual inspection in dev server
- **Before `/gsd:verify-work`:** Full suite must be green + manual UAT of all sections and form states
- **Max feedback latency:** ~30 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 4-01-xx | 01 | 1 | SECT-04 | manual + build | `npx next build` | ❌ W0 | ⬜ pending |
| 4-02-xx | 02 | 1 | SECT-05, SECT-06 | manual + build | `npx next build` | ❌ W0 | ⬜ pending |
| 4-03-xx | 03 | 2 | CONV-01, CONV-02 | manual + build | `npx next build` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- No test framework installation required — `npx next build` is the automated gate for all tasks.

*Existing infrastructure covers all phase requirements (build check covers TypeScript compilation and module resolution; manual UAT covers UI/UX behaviors).*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| About section renders with correct content and structure | SECT-04 | UI rendering | Open dev server, scroll to #about, verify eyebrow + heading + 2-3 paragraphs centered |
| Final CTA renders with radial glow and "Book a Call" button | SECT-05 | Visual/CSS effect | Open dev server, scroll to final CTA section, verify glow treatment and button |
| Footer renders with wordmark, nav links, copyright | SECT-06 | UI rendering | Open dev server, scroll to footer, verify Velqor wordmark + 4 nav links + copyright |
| Contact form has name, email, message fields with inline validation | CONV-01 | Form interaction | Open dev server, submit empty form, verify inline error states per field |
| Form submits to Formspree and shows success/error states | CONV-02 | Async behavior | Submit form with valid data, verify success state replaces form (no redirect) |
| "Book a Call" CTA in all three placements scrolls to #contact | CONV-02 | Link behavior | Click each CTA, verify smooth scroll to contact section |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 30s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
