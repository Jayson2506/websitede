# Features Research — AI Agency Marketing Website

## Table Stakes (must have or visitors leave)

| Feature | Complexity | Notes |
|---------|-----------|-------|
| Clear hero headline + subheadline | Low | Must communicate value prop in <5 seconds |
| Primary CTA (Book a Call) | Low | Above the fold + repeated throughout |
| Services section | Medium | What you do, for whom, what outcome |
| Mobile responsive | Medium | 60%+ traffic is mobile |
| Fast load time (<3s) | Medium | Dark sites with animations can be heavy — optimize |
| Contact/booking mechanism | Low | Calendly embed is fastest path |
| About/credibility section | Low | Who is Velqor, why trust them |
| Navigation | Low | Sticky nav with smooth scroll to sections |

## Differentiators (competitive advantage for Velqor)

| Feature | Complexity | Notes |
|---------|-----------|-------|
| Scroll-triggered reveal animations | Medium | Creates premium, cinematic feel |
| Dark futuristic aesthetic | Medium | Stands out from generic light B2B sites |
| Service-specific copy | Low | Specific to Workflow Automation, Chatbots, Data — not generic "AI" |
| Process/How-it-works section | Low | Reduces sales friction, shows competence |
| Social proof (future) | High | Testimonials, logos — add after first clients |

## Anti-Features (deliberately NOT building in v1)

| Feature | Why Not |
|---------|---------|
| Blog / content hub | Distraction from conversion goal; add later |
| Pricing page | Consultative sales = no public pricing |
| Case studies | No client history yet |
| Live chat widget | Noisy, conflicts with "book a call" CTA |
| User accounts/login | Not a SaaS |
| Multi-language | Unnecessary complexity for v1 |

## Feature Dependencies

```
Hero CTA → Booking mechanism (Calendly)
Services section → Accurate copy per service
About section → Founder story / credibility
Navigation → Smooth scroll anchors on all sections
Animations → Framer Motion whileInView pattern
```

## Conversion-First Priorities

1. **Hero** — hook them in 5 seconds
2. **Services** — confirm you solve their problem
3. **About** — build trust
4. **CTA** — ask for the call (multiple touch points)
