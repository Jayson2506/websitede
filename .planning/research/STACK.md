# Stack Research — Velqor Solutions Website

## Recommended Stack (2025)

### Core Framework
| Package | Version | Rationale | Confidence |
|---------|---------|-----------|------------|
| `next` | 15.x | App Router, RSC, excellent SEO via SSG, best-in-class DX | High |
| `react` | 19.x | Pairs with Next 15, concurrent features | High |
| `typescript` | 5.x | Type safety, better DX, industry standard | High |

### Styling
| Package | Version | Rationale | Confidence |
|---------|---------|-----------|------------|
| `tailwindcss` | 4.x | Utility-first, dark mode trivial, pairs perfectly with component-based Next.js | High |
| `clsx` + `tailwind-merge` | latest | Conditional class merging for animated components | High |

### Animation
| Package | Version | Rationale | Confidence |
|---------|---------|-----------|------------|
| `framer-motion` | 11.x | Best-in-class React animation — scroll triggers via `useInView` + `whileInView`, spring physics, GPU-accelerated | High |
| `@radix-ui/react-*` | latest | Accessible primitives for any interactive components (modals, menus) | Medium |

### Fonts & Icons
| Package | Version | Rationale | Confidence |
|---------|---------|-----------|------------|
| `next/font` (built-in) | — | Zero layout shift, self-hosted, use Geist or Inter for clean dark UI | High |
| `lucide-react` | latest | Clean SVG icons, tree-shakeable | High |

### Form / CTA
| Package | Version | Rationale | Confidence |
|---------|---------|-----------|------------|
| `react-hook-form` | 7.x | Lightweight form handling for contact/booking forms | High |
| `zod` | 3.x | Schema validation for form inputs | High |
| Calendly embed | — | Easiest "book a call" integration — just embed widget | High |

### SEO & Meta
| Package | Version | Rationale | Confidence |
|---------|---------|-----------|------------|
| Next.js Metadata API (built-in) | — | App Router metadata, OG images, sitemap — no extra package needed | High |

---

## What NOT to Use

| Option | Why Not |
|--------|---------|
| Three.js / React Three Fiber | Overkill for scroll animations — massive bundle, accessibility issues |
| GSAP | Great library but Framer Motion is more React-native; GSAP better for complex timelines |
| CSS Modules | Tailwind supersedes this for component styling |
| Redux / Zustand | No complex state needed for a marketing site |
| Gatsby | Next.js 15 is strictly better for this use case |

---

## Suggested `package.json` Scripts

```json
{
  "dev": "next dev --turbopack",
  "build": "next build",
  "start": "next start",
  "lint": "next lint"
}
```

---

## Notes
- Use Next.js App Router (not Pages Router) — better for modern patterns
- Tailwind v4 uses CSS-first config (`@import "tailwindcss"`) — no tailwind.config.js needed
- Framer Motion `whileInView` + `viewport={{ once: true }}` is the go-to pattern for scroll reveals
- Dark mode: use CSS variables for colors (e.g., `--background: #0a0a0a`) for consistency
