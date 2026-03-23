---
phase: 5
slug: copy-responsiveness-performance
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-23
---

# Phase 5 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | None installed (static marketing site — no test framework) |
| **Config file** | none |
| **Quick run command** | `npx next build` |
| **Full suite command** | `npx next build && npx eslint .` |
| **Estimated runtime** | ~30 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx next build`
- **After every plan wave:** Run `npx next build && npx eslint .`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 30 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 05-copy | TBD | 1 | POLS-04 | manual | Visual review of all sections | N/A — manual | ⬜ pending |
| 05-seo | TBD | 1 | POLS-02 | smoke | `npx next build` (metadata validated at build) | ✅ | ⬜ pending |
| 05-responsive | TBD | 2 | POLS-01 | manual | Visual inspection in browser DevTools at 375px, 768px, 1440px | N/A — manual | ⬜ pending |
| 05-perf | TBD | 2 | POLS-03 | manual | `npx lighthouse http://localhost:3000 --output=json` (requires Chrome) | N/A — manual | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

No new test infrastructure needed — this phase uses build verification + manual visual checks.

*Existing infrastructure covers all automated phase requirements.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Responsive layout at 375px, 768px, 1440px | POLS-01 | Browser DevTools viewport simulation required | Open DevTools → Responsive mode → test each breakpoint, verify no overflow/layout breaks |
| Lighthouse 90+ performance score | POLS-03 | Requires Chrome/Chromium browser | Run `npx lighthouse http://localhost:3000 --output=json` after `npm run dev`; if Chrome not found, verify at deployment environment |
| No placeholder copy anywhere | POLS-04 | Requires content review of all sections | Visually review every section: Hero, Services, Process, About, CTA, Contact — confirm no "lorem ipsum", "TBD", or placeholder text |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 30s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
