"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function AboutDe() {
  return (
    <section id="about" className="py-16 px-6 md:py-24 md:px-8 bg-[#111111]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto">
          {/* Eyebrow */}
          <AnimatedSection delay={0} direction="up">
            <p className="text-sm font-bold tracking-widest uppercase text-accent-light text-center">
              UNSERE MISSION
            </p>
          </AnimatedSection>

          {/* Heading */}
          <AnimatedSection delay={0} direction="up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground text-center mt-4">
              Repetitive Arbeit durch intelligente Automatisierung eliminieren
            </h2>
          </AnimatedSection>

          {/* Paragraph 1 */}
          <AnimatedSection delay={0.15} direction="up">
            <p className="text-base text-muted text-center mt-4">
              Jedes Unternehmen erreicht irgendwann eine Grenze, an der Wachstum
              kein Strategieproblem mehr ist, sondern ein Zeitproblem. Talentierte
              Mitarbeiter verbringen ihre Tage mit manuellen Aufgaben – Daten
              zwischen Tools kopieren, immer die gleichen Berichte erstellen,
              immer die gleichen Fragen beantworten – statt mit der Arbeit, die
              das Unternehmen wirklich voranbringt. Wir sind überzeugt, dass
              dieses Problem lösbar ist.
            </p>
          </AnimatedSection>

          {/* Paragraph 2 */}
          <AnimatedSection delay={0.3} direction="up">
            <p className="text-base text-muted text-center mt-4">
              Velqor entwickelt maßgeschneiderte KI-Workflows, intelligente
              Chatbots und automatisierte Reporting-Systeme, die direkt in die
              bestehenden Abläufe Ihres Unternehmens integriert werden. Wir
              verkaufen keine Software – wir entwerfen und deployen Systeme, die
              Ihrem Team seine Zeit zurückgeben und Ihrem Unternehmen ermöglichen
              zu skalieren, ohne zusätzliches Personal einzustellen.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
