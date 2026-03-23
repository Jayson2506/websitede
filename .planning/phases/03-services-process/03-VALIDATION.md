---
phase: 3
slug: services-process
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-23
---

# Phase 3 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | None installed — build validation only |
| **Config file** | none — Wave 0 not required |
| **Quick run command** | `npx next build` |
| **Full suite command** | `npx next build` |
| **Estimated runtime** | ~30 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx next build`
- **After every plan wave:** Run `npx next build` + visual dev server inspection
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 30 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 03-01-01 | 01 | 1 | SECT-02 | build | `npx next build` | ✅ | ⬜ pending |
| 03-01-02 | 01 | 1 | SECT-02 | build | `npx next build` | ✅ | ⬜ pending |
| 03-02-01 | 02 | 2 | SECT-03 | build | `npx next build` | ✅ | ⬜ pending |
| 03-02-02 | 02 | 2 | ANIM-02 | manual | Visual inspection (scroll in browser) | N/A | ⬜ pending |
| 03-02-03 | 02 | 2 | ANIM-03 | manual | Visual inspection (scroll in browser) | N/A | ⬜ pending |
| 03-02-04 | 02 | 2 | ANIM-04 | manual | Visual inspection (hover in browser) | N/A | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

*Existing infrastructure covers all phase requirements. No test framework installation needed — all phase behaviors are visual/interactive, validated by `npx next build` (type safety) + visual inspection.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Three service cards render with correct titles | SECT-02 | UI rendering — no test framework | Dev server: confirm "Workflow Automation", "AI Chatbots & Agents", "Data & Reporting" cards visible |
| Four process steps render with correct names | SECT-03 | UI rendering — no test framework | Dev server: confirm "Discover", "Design", "Build", "Launch" steps visible |
| Scroll-triggered reveals fire once | ANIM-02 | Animation behavior — no test framework | Dev server: scroll past sections, confirm elements animate in once |
| Staggered card entry animations | ANIM-03 | Animation timing — no test framework | Dev server: scroll into Services and Process sections, confirm sequential stagger |
| Card lift on hover | ANIM-04 | Hover interaction — no test framework | Dev server: hover each service card, confirm translateY lift + accent border |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 30s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
