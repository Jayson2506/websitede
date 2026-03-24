"use client";

import { motion, useReducedMotion } from "motion/react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function HeroDe() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 md:px-8 pt-16"
      aria-label="Hero"
    >
      {/* Radial glow background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, #7c3aed33 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Content stack */}
      <div className="relative z-10 flex flex-col items-center gap-8 max-w-4xl">
        {/* Eyebrow */}
        <AnimatedSection delay={0} direction="up">
          <p className="text-accent-light text-sm tracking-widest uppercase">
            KI-AUTOMATISIERUNGSAGENTUR
          </p>
        </AnimatedSection>

        {/* Headline */}
        <AnimatedSection delay={0.15} direction="up">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-foreground leading-tight">
            Automatisiere die Arbeit.
            <br />
            Skaliere das Unternehmen.
          </h1>
        </AnimatedSection>

        {/* Subheadline */}
        <AnimatedSection delay={0.3} direction="up">
          <p className="text-base text-muted max-w-2xl mt-6">
            Wir helfen Unternehmern, Routineaufgaben zu eliminieren und schneller
            zu skalieren – mit maßgeschneiderten KI-Workflows, intelligenten
            Chatbots und automatisiertem Reporting.
          </p>
        </AnimatedSection>

        {/* CTA Button */}
        <AnimatedSection delay={0.45} direction="up">
          <a
            href="#contact"
            className="inline-block bg-accent text-foreground font-bold px-8 py-4 rounded-lg hover:shadow-[0_0_24px_rgba(167,139,250,0.4)] transition-shadow duration-300 mt-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light active:scale-[0.98]"
          >
            Gespräch buchen
          </a>
        </AnimatedSection>
      </div>

      {/* Scroll indicator */}
      <AnimatedSection delay={0.6} direction="up" className="absolute bottom-8">
        <motion.div
          animate={shouldReduceMotion ? {} : { y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          aria-hidden="true"
          className="text-muted opacity-60"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </motion.div>
        <span className="sr-only">Nach unten scrollen</span>
      </AnimatedSection>
    </section>
  );
}
