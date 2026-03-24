---
status: partial
phase: 03-services-process
source: [03-VERIFICATION.md]
started: 2026-03-23T00:00:00Z
updated: 2026-03-23T00:00:00Z
---

## Current Test

[awaiting human testing]

## Tests

### 1. Card hover effects
expected: Translate-up, accent border, and violet shadow fire correctly on service cards; process steps correctly have no hover effects.
result: [pending]

### 2. Scroll-triggered animation fires once
expected: `viewport={{ once: true }}` prevents re-animation on scroll-back; cards/steps animate in once as user scrolls down, do not replay when scrolling back up.
result: [pending]

### 3. Mobile vertical connector rendering
expected: Vertical connector divs between process steps display with correct spacing; `-mt-8 mb-8` margins and AnimatedSection wrapper do not break visual alignment on mobile.
result: [pending]

### 4. Desktop horizontal connector alignment
expected: `top-[1.75rem]` absolute positioning aligns the horizontal line correctly behind step number circles at actual rendered heights on desktop (lg+).
result: [pending]

## Summary

total: 4
passed: 0
issues: 0
pending: 4
skipped: 0
blocked: 0

## Gaps
