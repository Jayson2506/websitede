"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function FinalCTADe() {
  return (
    <section className="relative py-16 px-6 md:py-24 md:px-8">
      {/* Radial glow overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, #7c3aed33 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        {/* Headline */}
        <AnimatedSection delay={0} direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Hör auf, Stunden mit manueller Arbeit zu verlieren.
          </h2>
        </AnimatedSection>

        {/* Subline */}
        <AnimatedSection delay={0.15} direction="up">
          <p className="text-base text-muted max-w-2xl mx-auto mt-4">
            Lass uns die Systeme entwickeln, die den Aufwand eliminieren und dein
            Unternehmen skalieren. Buche jetzt ein kostenloses Erstgespräch.
          </p>
        </AnimatedSection>

        {/* CTA Button */}
        <AnimatedSection delay={0.3} direction="up">
          <a
            href="#contact"
            className="inline-block bg-accent text-foreground font-bold px-8 py-4 rounded-lg hover:shadow-[0_0_24px_rgba(167,139,250,0.4)] transition-shadow duration-300 mt-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light active:scale-[0.98]"
          >
            Gespräch buchen
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
