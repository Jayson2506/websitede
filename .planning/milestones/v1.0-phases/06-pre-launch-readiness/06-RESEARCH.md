# Phase 6: Pre-Launch Readiness - Research

**Researched:** 2026-03-24
**Domain:** Next.js environment variables, Formspree integration, responsive verification, Lighthouse performance auditing
**Confidence:** HIGH

## Summary

Phase 6 is a gap-closure phase with a small code change, one new file, and two manual verification steps. The code change is surgical: replace a hardcoded Formspree URL on line 43 of `ContactForm.tsx` with a `NEXT_PUBLIC_FORMSPREE_ID` environment variable read. A new `.env.local.example` file documents the required setup. The remaining work is manual: browser-verify responsive layout at three breakpoints and measure Lighthouse performance score against the production build.

The technical risk is low. The `NEXT_PUBLIC_` prefix mechanism in Next.js 16 is well-documented and unchanged from earlier versions. The env var is inlined at build time, which means it works in client components ("use client") without any special runtime handling. Lighthouse CLI v13.0.3 is already available in the environment.

**Primary recommendation:** Make the one-line env var change in ContactForm.tsx, create .env.local.example at project root, then run production build + Lighthouse CLI for the performance measurement. Responsive check is a human visual verification step.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** `ContactForm.tsx` line 43 replaces the hardcoded `https://formspree.io/f/YOUR_FORM_ID` URL with `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}`. The env var name is `NEXT_PUBLIC_FORMSPREE_ID`.
- **D-02:** `.env.local.example` content is minimal -- just the env var with a one-line comment pointing to formspree.io. No multi-step setup instructions in the file.
- **D-03:** Run Lighthouse against the production build (`npm run build && npm run start`) -- not the dev server. Use CLI (`npx lighthouse http://localhost:3000 --output json`) or Chrome DevTools.
- **D-04:** Record the score in the plan's SUMMARY.md as part of phase verification. No dedicated LIGHTHOUSE.md file.
- **D-05:** Target remains 90+ (carried from Phase 5 D-08). If score is below 90, investigate and fix blocking issues.
- **D-06:** CONV-03 (inline "after services" CTA) stays post-launch. Nav CTA satisfies the intent for v1. Not in Phase 6 scope.

### Claude's Discretion
- Exact `.env.local.example` comment wording (one-liner pointing to formspree.io)
- How to handle a missing `NEXT_PUBLIC_FORMSPREE_ID` at runtime (graceful degradation vs. error)
- Specific Lighthouse flags to pass (e.g., `--only-categories=performance`)
- Whether to add `.env.local` to `.gitignore` if not already present

### Deferred Ideas (OUT OF SCOPE)
- CONV-03 inline CTA after Services -- Post-launch / v1.1 conversion enhancement
- Calendly embedded widget -- v2
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| CONV-02 | Form submission sends inquiry (email via mailto or simple form service) | Env var wiring pattern verified in Next.js 16 docs; `NEXT_PUBLIC_` prefix inlines at build time into client component; ContactForm.tsx line 43 is the single change point |
</phase_requirements>

## Project Constraints (from CLAUDE.md)

- **AGENTS.md mandate:** "This is NOT the Next.js you know. This version has breaking changes. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code."
- Next.js 16.2.1 is installed -- env var handling verified against bundled docs at `node_modules/next/dist/docs/01-app/02-guides/environment-variables.md`
- No build system beyond Next.js itself -- `npm run build` and `npm run start` are the only build/serve commands

## Architecture Patterns

### Env Var in Client Component

ContactForm.tsx is a `"use client"` component. `NEXT_PUBLIC_` prefixed env vars are inlined at build time by Next.js, replacing `process.env.NEXT_PUBLIC_FORMSPREE_ID` with the literal string value in the JS bundle. This means:

1. The env var MUST be set before `npm run build` -- changing it after build has no effect
2. Direct property access (`process.env.NEXT_PUBLIC_FORMSPREE_ID`) works -- dynamic lookups do not
3. Template literals with direct access work: `` `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}` ``

**Source:** `node_modules/next/dist/docs/01-app/02-guides/environment-variables.md` lines 154-192

### .env File Placement

Per Next.js docs (line 282): "If you are using a `/src` directory, `.env.*` files should remain in the root of your project." This project uses `/src`, so `.env.local.example` goes at project root (`/home/jayson/website/.env.local.example`).

### Existing .gitignore Coverage

The `.gitignore` already contains `.env*` which covers `.env.local`. The `.env.local.example` file will NOT be gitignored because the glob `.env*` matches `.env.local` but `.env.local.example` also matches -- however, checking more carefully, `.env*` does match `.env.local.example`. This means `.env.local.example` needs to be explicitly un-ignored or the pattern needs adjustment.

**CRITICAL FINDING:** The `.gitignore` contains `.env*` which will match `.env.local.example`. To commit the example file, add `!.env.local.example` to `.gitignore` or use a different filename like `env.example`. Recommendation: add `!.env.local.example` after the `.env*` line -- this is the standard Next.js convention.

### Anti-Patterns to Avoid
- **Dynamic env var lookup:** Do NOT destructure `process.env` or use bracket notation -- the value will be `undefined` in the client bundle
- **Hardcoding the form ID:** The whole point is to externalize it -- never put a real Formspree ID in source code

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Form submission service | Custom email backend | Formspree (already integrated) | Handles spam filtering, email routing, CORS, rate limiting |
| Performance auditing | Manual network tab inspection | Lighthouse CLI (`npx lighthouse`) | Standardized scoring, reproducible, JSON output |
| Env var management | Custom config loader | Next.js built-in `.env` support | Already handles load order, NEXT_PUBLIC_ prefix, build-time inlining |

## Common Pitfalls

### Pitfall 1: .env.local.example Gitignored by .env* Glob
**What goes wrong:** `.env*` in `.gitignore` matches `.env.local.example`, so `git add .env.local.example` silently ignores it or requires `--force`.
**Why it happens:** The glob `.env*` is intentionally broad to catch all env files.
**How to avoid:** Add `!.env.local.example` negation rule to `.gitignore` immediately after the `.env*` line.
**Warning signs:** `git status` does not show `.env.local.example` as untracked after creation.

### Pitfall 2: Env Var Undefined at Build Time
**What goes wrong:** `NEXT_PUBLIC_FORMSPREE_ID` is undefined during build, resulting in the URL `https://formspree.io/f/undefined` baked into the bundle.
**Why it happens:** No `.env.local` file exists or the var is misspelled.
**How to avoid:** Add graceful degradation -- check if the env var is defined and either disable the form or show a setup message. Alternatively, accept that the form will error (it already has error handling) and document the setup step clearly.
**Warning signs:** Form submissions returning 404 or network errors in production.

### Pitfall 3: Lighthouse on Dev Server
**What goes wrong:** Dev server Lighthouse scores are artificially low (unminified JS, no tree-shaking, HMR overhead).
**Why it happens:** Running `npx lighthouse http://localhost:3000` while `npm run dev` is active.
**How to avoid:** Per D-03, always test against production build: `npm run build && npm run start`.
**Warning signs:** Performance score below 50 suggests dev server, not production build.

### Pitfall 4: Lighthouse Requires Headed Chrome
**What goes wrong:** `npx lighthouse` fails in headless environments without Chrome/Chromium.
**Why it happens:** Lighthouse needs a Chrome instance to render pages.
**How to avoid:** Use `--chrome-flags="--headless=new"` flag. Verify Chrome/Chromium is available: `google-chrome --version` or `chromium-browser --version`.
**Warning signs:** "No Chrome installations found" error from Lighthouse CLI.

## Discretion Recommendations

### Missing Env Var Handling
**Recommendation:** Accept the existing error handling. When `NEXT_PUBLIC_FORMSPREE_ID` is undefined, the fetch URL becomes `https://formspree.io/f/undefined` which returns an error. The existing `catch` block in ContactForm.tsx already shows "Something went wrong. Please try again or email us directly." This is adequate -- adding a build-time check or compile-time validation would add complexity for a problem that only occurs during initial setup (before the user configures their Formspree ID). The `.env.local.example` file plus a TODO comment in the code is sufficient documentation.

### Lighthouse CLI Flags
**Recommendation:** Use `--only-categories=performance --output=json --output-path=stdout` to focus on the metric that matters (performance score) and get machine-readable output. The full command:
```bash
npx lighthouse http://localhost:3000 --only-categories=performance --output=json --chrome-flags="--headless=new"
```

### .gitignore Update
**Recommendation:** Add `!.env.local.example` to `.gitignore`. The current `.env*` glob already covers `.env.local`. Verified: `.env.local` is gitignored. The negation rule is the standard pattern used in Next.js projects.

## Code Examples

### ContactForm.tsx Line 43 Change
```typescript
// BEFORE (current):
const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {

// AFTER (with env var):
const response = await fetch(`https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}`, {
```
Source: Decision D-01 from CONTEXT.md, verified against Next.js 16 env var docs

### .env.local.example Content
```bash
# Get your form ID from https://formspree.io
NEXT_PUBLIC_FORMSPREE_ID=YOUR_FORM_ID
```
Source: Decision D-02 from CONTEXT.md, user-provided specific content

### .gitignore Negation Pattern
```gitignore
# env files (can opt-in for committing if needed)
.env*
!.env.local.example
next-env.d.ts
```

### Lighthouse CLI Command
```bash
npm run build && npm run start &
# Wait for server to be ready
npx lighthouse http://localhost:3000 --only-categories=performance --output=json --chrome-flags="--headless=new"
```

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Build + serve | Yes | 22.22.1 | -- |
| Next.js | Build + serve | Yes | 16.2.1 | -- |
| Lighthouse CLI | Performance audit | Yes | 13.0.3 | Chrome DevTools manual audit |
| Chrome/Chromium | Lighthouse rendering | Needs verification | -- | `--chrome-flags="--headless=new"` if available; otherwise use Chrome DevTools |

**Missing dependencies with no fallback:** None identified.

**Missing dependencies with fallback:**
- Chrome availability for headless Lighthouse needs runtime verification. If not available, Lighthouse audit becomes a manual Chrome DevTools step (human verification).

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None (UI-only project, no test suite configured) |
| Config file | None |
| Quick run command | `npm run build` (build verification) |
| Full suite command | `npm run build && npm run lint` |

### Phase Requirements to Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| CONV-02 | Contact form submits to Formspree via env var | build + manual | `npm run build` (verifies env var inlining) | N/A -- no test infra |

### Sampling Rate
- **Per task commit:** `npm run build` (must pass)
- **Per wave merge:** `npm run build && npm run lint`
- **Phase gate:** Build green + Lighthouse measured + responsive visual check

### Wave 0 Gaps
None -- this phase has no testable behavior beyond build success and manual verification. No test infrastructure to create.

## Open Questions

1. **Chrome/Chromium availability for headless Lighthouse**
   - What we know: `npx lighthouse` v13.0.3 is available; Chrome availability not yet confirmed
   - What's unclear: Whether headless Chrome can run in the current environment
   - Recommendation: Attempt `npx lighthouse` with headless flags during execution. If it fails, fall back to documenting "Lighthouse measurement requires manual Chrome DevTools audit" and record the score from a manual run.

## Sources

### Primary (HIGH confidence)
- `node_modules/next/dist/docs/01-app/02-guides/environment-variables.md` -- Next.js 16 env var handling, NEXT_PUBLIC_ prefix behavior, build-time inlining rules
- `src/components/ContactForm.tsx` -- Current implementation, line 43 hardcoded URL confirmed
- `.gitignore` -- `.env*` glob confirmed, `.env.local` coverage verified

### Secondary (MEDIUM confidence)
- Lighthouse CLI v13.0.3 installed -- version confirmed via `npx lighthouse --version`

### Tertiary (LOW confidence)
- None

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- No new libraries needed; all tools already installed and verified
- Architecture: HIGH -- Env var pattern verified against bundled Next.js 16 docs; single-line code change
- Pitfalls: HIGH -- .gitignore glob conflict verified by reading actual file; env var inlining rules confirmed in official docs

**Research date:** 2026-03-24
**Valid until:** 2026-04-24 (stable -- no moving parts)
