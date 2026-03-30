"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";

interface ProcessStep {
  number: string;
  name: string;
  description: string;
  detail: string;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    name: "Analyse",
    description:
      "Wir erfassen Ihre aktuellen Workflows, identifizieren Ihre größten Engpässe und ermitteln die Automatisierungspotenziale mit dem höchsten Hebel in Ihrem Unternehmen.",
    detail: "ca. 1 Std. Gespräch",
  },
  {
    number: "02",
    name: "Konzept",
    description:
      "Wir entwerfen die vollständige Lösung – definieren jede Integration, jeden Datenfluss und jeden Übergabepunkt – und liefern eine klare Umsetzungs-Roadmap, bevor eine einzige Zeile Code geschrieben wird.",
    detail: "3–5 Tage",
  },
  {
    number: "03",
    name: "Entwicklung",
    description:
      "Wir entwickeln Ihre maßgeschneiderte Automatisierung mit kontinuierlichen Feedback-Schleifen, iterieren schnell und testen gründlich – damit das Endprodukt vom ersten Tag an genau wie gewünscht funktioniert.",
    detail: "1–3 Wochen",
  },
  {
    number: "04",
    name: "Launch",
    description:
      "Wir deployen in die Produktionsumgebung, schulen Ihr Team im neuen System und bieten laufenden Support sowie Optimierung – damit Ihre Automatisierung auch bei wachsendem Unternehmen performt.",
    detail: "Fortlaufend",
  },
];

export function ProcessDe() {
  return (
    <section
      id="process"
      className="py-16 px-6 md:py-20 md:px-8 lg:py-24 bg-[#0d0d0d] relative overflow-hidden"
    >
      {/* Faint vertical grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #a78bfa 0px, #a78bfa 1px, transparent 1px, transparent 25%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">

        <AnimatedSection delay={0} direction="up">
          <p className="text-sm font-bold tracking-widest uppercase text-accent-light text-center">
            SO FUNKTIONIERT ES
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.05} direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-center mt-4">
            Von der Analyse bis zum Launch
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.1} direction="up">
          <p className="text-lg text-muted text-center mt-4 max-w-2xl mx-auto leading-relaxed">
            Ein strukturierter Vier-Schritte-Prozess, der Ihre Automatisierung
            live, getestet und leistungsfähig macht – ohne Überraschungen.
          </p>
        </AnimatedSection>

        <div className="mt-16 relative">
          {/* Gradient connector line — desktop */}
          <div
            className="hidden lg:block absolute top-[1.625rem] left-[12.5%] right-[12.5%] h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, #7c3aed 20%, #a78bfa 50%, #7c3aed 80%, transparent 100%)",
            }}
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <AnimatedSection key={step.name} delay={i * 0.12} direction="up">
                {/* Mobile connector */}
                {i > 0 && (
                  <div
                    className="block lg:hidden w-px h-8 mx-auto mb-8 -mt-8"
                    style={{ background: "linear-gradient(180deg, #7c3aed, #a78bfa)" }}
                    aria-hidden="true"
                  />
                )}

                <div className="group">
                  {/* Numbered badge */}
                  <div
                    className="inline-flex items-center justify-center w-13 h-13 rounded-full relative z-10 text-sm font-bold text-foreground"
                    style={{
                      background: "linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)",
                      boxShadow: "0 0 20px rgba(124,58,237,0.4)",
                    }}
                  >
                    {step.number}
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl font-bold text-foreground">{step.name}</h3>
                      <span className="text-xs font-medium text-accent-light/70 bg-accent/10 border border-accent/20 px-2 py-0.5 rounded-full">
                        {step.detail}
                      </span>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Bottom CTA nudge */}
        <AnimatedSection delay={0.5} direction="up" className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent-light hover:text-foreground transition-colors duration-200"
          >
            Bereit loszulegen? Kostenloses Erstgespräch buchen
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
