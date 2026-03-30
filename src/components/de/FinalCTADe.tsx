"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function FinalCTADe() {
  return (
    <section className="relative py-16 px-6 md:py-24 md:px-8 overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(124,58,237,0.18) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Animated gradient border card */}
        <AnimatedSection delay={0} direction="up">
          <div className="glow-border-animated rounded-2xl px-8 py-14 md:px-16 md:py-16 text-center relative overflow-hidden">
            {/* Inner top shimmer */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px pointer-events-none"
              style={{ background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.6), transparent)" }}
              aria-hidden="true"
            />

            <AnimatedSection delay={0.1} direction="up">
              <p className="text-xs font-bold tracking-widest uppercase text-accent-light mb-4">
                BEREIT ZU SKALIEREN?
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.15} direction="up">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                <span className="text-foreground">Hören Sie auf, Zeit</span>
                <br />
                <span className="gradient-text">gegen Umsatz zu tauschen.</span>
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.25} direction="up">
              <p className="text-lg text-muted max-w-xl mx-auto mt-5 leading-relaxed">
                Buchen Sie ein kostenloses 30-minütiges Erstgespräch. Wir analysieren
                Ihre größte Automatisierungsmöglichkeit und zeigen Ihnen genau, wie
                Sie sie lösen können – ohne Verkaufsdruck.
              </p>
            </AnimatedSection>

            {/* Trust signals */}
            <AnimatedSection delay={0.35} direction="up">
              <div className="flex flex-wrap justify-center gap-6 mt-6 text-sm text-muted/60">
                <span className="flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  Kostenloses, unverbindliches Gespräch
                </span>
                <span className="flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  Antwort innerhalb von 24 Stunden
                </span>
                <span className="flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  100% maßgeschneidert – keine Vorlagen
                </span>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.45} direction="up">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-accent text-foreground font-bold px-12 py-4 rounded-lg hover:shadow-[0_0_40px_rgba(167,139,250,0.55)] transition-all duration-300 mt-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light active:scale-[0.98] text-lg"
              >
                Kostenloses Gespräch buchen
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </AnimatedSection>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
