# Requirements: Velqor Solutions Website

**Defined:** 2026-03-23
**Core Value:** Drive qualified leads to book a discovery call — every design and copy decision serves this single goal.

## v1 Requirements

### Foundation

- [x] **FOUND-01**: Next.js 15 project scaffolded with TypeScript and App Router
- [x] **FOUND-02**: Tailwind CSS v4 configured with dark theme CSS variables (palette, typography scale)
- [x] **FOUND-03**: Framer Motion installed and configured for scroll animations
- [ ] **FOUND-04**: Sticky navigation bar with smooth scroll to page sections

### Sections

- [ ] **SECT-01**: Hero section — bold headline, subheadline, and primary "Book a Call" CTA
- [x] **SECT-02**: Services section — three cards: Workflow Automation, AI Chatbots & Agents, Data & Reporting
- [x] **SECT-03**: How It Works section — step-by-step process showing how Velqor delivers automation
- [x] **SECT-04**: About section — Velqor story, mission, and who we are
- [x] **SECT-05**: Final CTA section — repeated call-to-action at bottom of page
- [x] **SECT-06**: Footer — company name, navigation links, copyright

### Animations

- [ ] **ANIM-01**: Hero entrance animation — headline and CTA animate on page load
- [x] **ANIM-02**: Scroll-triggered reveals — elements animate in as user scrolls down
- [x] **ANIM-03**: Staggered card animations — service/process cards appear sequentially
- [x] **ANIM-04**: Hover effects — cards lift, buttons glow on hover
- [ ] **ANIM-05**: Smooth scrolling — clicking nav links glides to sections

### Conversion

- [x] **CONV-01**: Contact form with name, email, and message fields
- [x] **CONV-02**: Form submission sends inquiry (email via mailto or simple form service)
- [ ] **CONV-03**: Clear CTA handling — primary "Book a Call" button visible in hero, after services, and in final CTA section

### Polish

- [ ] **POLS-01**: Fully responsive layout — mobile, tablet, and desktop
- [x] **POLS-02**: SEO meta tags — page title, description, and OG image for social sharing
- [x] **POLS-03**: Performance optimization — fast load, lazy-loaded images, lightweight animations
- [ ] **POLS-04**: Compelling copy written throughout — no placeholder text

## v2 Requirements

### Social Proof

- **SOCL-01**: Client testimonials section
- **SOCL-02**: Case study pages
- **SOCL-03**: Client logo strip

### Booking

- **BOOK-01**: Embedded Calendly widget directly on page
- **BOOK-02**: Calendly dark theme matched to site palette

### Content

- **CONT-01**: Blog / content hub
- **CONT-02**: Individual service detail pages

## Out of Scope

| Feature | Reason |
|---------|--------|
| Three.js / WebGL 3D scene | Overkill for v1 — scroll animations deliver premium feel without bundle cost |
| User accounts / login | Not a SaaS product |
| Pricing page | Consultative sales model — no public pricing |
| Live chat widget | Conflicts with "book a call" CTA; adds noise |
| Multi-language | Unnecessary complexity for v1 |
| Blog | Focus on conversion, not content, in v1 |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| FOUND-01 | Phase 1 | Complete |
| FOUND-02 | Phase 1 | Complete |
| FOUND-03 | Phase 1 | Complete |
| FOUND-04 | Phase 2 | Pending |
| SECT-01 | Phase 2 | Pending |
| SECT-02 | Phase 3 | Complete |
| SECT-03 | Phase 3 | Complete |
| SECT-04 | Phase 4 | Complete |
| SECT-05 | Phase 4 | Complete |
| SECT-06 | Phase 4 | Complete |
| ANIM-01 | Phase 2 | Pending |
| ANIM-02 | Phase 3 | Complete |
| ANIM-03 | Phase 3 | Complete |
| ANIM-04 | Phase 3 | Complete |
| ANIM-05 | Phase 2 | Pending |
| CONV-01 | Phase 4 | Complete |
| CONV-02 | Phase 6 | Complete |
| CONV-03 | Phase 2 | Pending |
| POLS-01 | Phase 5 | Pending |
| POLS-02 | Phase 5 | Complete |
| POLS-03 | Phase 5 | Complete |
| POLS-04 | Phase 5 | Pending |

**Coverage:**
- v1 requirements: 22 total
- Mapped to phases: 22
- Unmapped: 0

---
*Requirements defined: 2026-03-23*
*Last updated: 2026-03-23 after roadmap creation*
