---
phase: 6
slug: pre-launch-readiness
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-24
---

# Phase 6 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | none — verification is CLI + manual |
| **Config file** | none |
| **Quick run command** | `npx tsc --noEmit && npm run build` |
| **Full suite command** | `npm run build && npx lighthouse http://localhost:3000 --output json` |
| **Estimated runtime** | ~60–120 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx tsc --noEmit`
- **After every plan wave:** Run `npm run build`
- **Before `/gsd:verify-work`:** Full build must succeed; Lighthouse score documented
- **Max feedback latency:** 120 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 6-01-01 | 01 | 1 | CONV-02 | build | `npx tsc --noEmit` | ✅ | ⬜ pending |
| 6-01-02 | 01 | 1 | CONV-02 | file | `test -f .env.local.example` | ❌ W0 | ⬜ pending |
| 6-02-01 | 02 | 2 | CONV-02 | manual | Browser at 375px/768px/1440px | N/A | ⬜ pending |
| 6-02-02 | 02 | 2 | CONV-02 | CLI | `npx lighthouse ... --output json` | ✅ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `.env.local.example` — create with `NEXT_PUBLIC_FORMSPREE_ID=YOUR_FORM_ID` and setup instructions
- [ ] `.gitignore` — add `!.env.local.example` negation rule

*Existing infrastructure (Next.js build, Lighthouse CLI v13) covers the rest.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Responsive layout at 375px, 768px, 1440px | CONV-02 | Requires browser visual inspection | Open site in Chrome DevTools device toolbar at each breakpoint; confirm no overflow, clipping, or layout breaks |
| Formspree form submission end-to-end | CONV-02 | Requires real Formspree account + env var set | Set `NEXT_PUBLIC_FORMSPREE_ID`, run `npm run dev`, submit contact form, verify email receipt |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 120s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
