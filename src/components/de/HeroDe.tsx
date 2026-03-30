"use client";

import { motion, useReducedMotion } from "motion/react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const integrations = [
  "Make", "n8n", "Zapier", "OpenAI", "Slack", "Notion", "Airtable", "HubSpot",
];

const stats = [
  { value: "50+", label: "Automatisierungen umgesetzt" },
  { value: "10k+", label: "Stunden für Kunden eingespart" },
  { value: "24/7", label: "KI-Systeme im Betrieb" },
];

export function HeroDe() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 md:px-8 pt-16 overflow-hidden"
      aria-label="Hero"
    >
      {/* Dot grid background */}
      <div className="absolute inset-0 bg-dot-grid opacity-40 pointer-events-none" aria-hidden="true" />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(124,58,237,0.22) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Top edge light beam */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, #7c3aed88, transparent)" }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-7 max-w-5xl">

        {/* Eyebrow badge */}
        <AnimatedSection delay={0} direction="up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/40 bg-accent/10 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-light animate-pulse" />
            <p className="text-accent-light text-xs tracking-widest uppercase font-semibold">
              KI-Automatisierungsagentur
            </p>
          </div>
        </AnimatedSection>

        {/* Headline */}
        <AnimatedSection delay={0.12} direction="up">
          <h1 className="text-5xl md:text-6xl lg:text-8xl font-bold leading-[1.05] tracking-tight">
            <span className="gradient-text">Arbeit automatisieren.</span>
            <br />
            <span className="text-foreground">Unternehmen skalieren.</span>
          </h1>
        </AnimatedSection>

        {/* Subheadline */}
        <AnimatedSection delay={0.24} direction="up">
          <p className="text-lg md:text-xl text-muted max-w-2xl leading-relaxed">
            Wir helfen Unternehmern, Routineaufgaben zu eliminieren und schneller
            zu skalieren – mit maßgeschneiderten KI-Workflows, intelligenten
            Chatbots und automatisiertem Reporting. Komplett entwickelt und deployed.
          </p>
        </AnimatedSection>

        {/* CTA buttons */}
        <AnimatedSection delay={0.36} direction="up">
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-accent text-foreground font-bold px-10 py-4 rounded-lg hover:shadow-[0_0_32px_rgba(167,139,250,0.5)] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light active:scale-[0.98]"
            >
              Kostenloses Gespräch buchen
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 border border-border text-foreground font-bold px-10 py-4 rounded-lg hover:border-accent/60 hover:bg-accent/5 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.98]"
            >
              Leistungen entdecken
            </a>
          </div>
        </AnimatedSection>

        {/* Stats row */}
        <AnimatedSection delay={0.48} direction="up" className="w-full mt-4">
          <div className="flex flex-col sm:flex-row justify-center gap-8 sm:gap-16 pt-8 border-t border-border/50">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl md:text-5xl font-bold gradient-text stat-glow tabular-nums">
                  {stat.value}
                </p>
                <p className="text-sm text-muted mt-1 tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Integration pills */}
        <AnimatedSection delay={0.58} direction="up" className="w-full">
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            <span className="text-xs text-muted/60 self-center mr-1 tracking-wide uppercase">Kompatibel mit</span>
            {integrations.map((tool) => (
              <span
                key={tool}
                className="text-xs px-3 py-1 rounded-full border border-border/70 text-muted/70 bg-[#111111] hover:border-accent/50 hover:text-accent-light transition-colors duration-200"
              >
                {tool}
              </span>
            ))}
          </div>
        </AnimatedSection>
      </div>

      {/* Scroll indicator */}
      <AnimatedSection delay={0.7} direction="up" className="absolute bottom-8">
        <motion.div
          animate={shouldReduceMotion ? {} : { y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          aria-hidden="true"
          className="text-muted opacity-40"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </motion.div>
        <span className="sr-only">Nach unten scrollen</span>
      </AnimatedSection>
    </section>
  );
}
