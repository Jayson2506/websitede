---
phase: 2
slug: hero-navigation
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-23
---

# Phase 2 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | jest / react-testing-library (Next.js default) |
| **Config file** | jest.config.js / package.json |
| **Quick run command** | `npm test -- --testPathPattern="hero\|nav"` |
| **Full suite command** | `npm test` |
| **Estimated runtime** | ~15 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm test -- --testPathPattern="hero\|nav"`
- **After every plan wave:** Run `npm test`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 30 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 02-01-01 | 01 | 1 | SECT-01 | visual | `npm run build && npm run dev` | ❌ W0 | ⬜ pending |
| 02-01-02 | 01 | 1 | ANIM-01 | unit | `npm test -- --testPathPattern="hero"` | ❌ W0 | ⬜ pending |
| 02-02-01 | 02 | 1 | FOUND-04 | unit | `npm test -- --testPathPattern="nav"` | ❌ W0 | ⬜ pending |
| 02-02-02 | 02 | 1 | ANIM-05 | unit | `npm test -- --testPathPattern="nav"` | ❌ W0 | ⬜ pending |
| 02-03-01 | 03 | 2 | CONV-03 | visual | `npm run build` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `__tests__/hero.test.tsx` — stubs for SECT-01, ANIM-01
- [ ] `__tests__/nav.test.tsx` — stubs for FOUND-04, ANIM-05
- [ ] `jest.config.js` — if not already present from Phase 1

*Wave 0 establishes test stubs before implementation begins.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Sticky nav stays visible on scroll | ANIM-05 | Requires browser scroll interaction | Open dev server, scroll page, confirm nav stays fixed at top |
| Smooth-scroll to section on nav click | FOUND-04 | Requires browser interaction | Click nav link, confirm smooth scroll to target section |
| "Book a Call" CTA visually prominent | CONV-03 | Visual prominence is subjective | Confirm button uses primary color, large size, visible above fold |
| Hero animations render on page load | ANIM-01 | Requires visual/timing check | Load page fresh, confirm headline and CTA animate in |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 30s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
