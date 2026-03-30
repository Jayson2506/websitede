"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";

const pillars = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Maßgeschneidert, nicht von der Stange",
    body: "Jedes System, das wir entwickeln, wird speziell für Ihren Stack, Ihre Workflows und Ihr Geschäftsmodell konzipiert.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Schnelle Umsetzung",
    body: "Wir arbeiten zügig – die meisten Kunden haben ihre erste Automatisierung innerhalb von zwei Wochen nach dem Start live.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    title: "Ergebnisorientiert",
    body: "Wir messen Erfolg in zurückgewonnenen Stunden, eliminierten Fehlern und ermöglichtem Umsatz – nicht in ausgelieferten Features.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Wir schulen Ihr Team",
    body: "Jede Übergabe beinhaltet ein vollständiges Training, damit Ihr Team das System eigenständig bedienen und erweitern kann.",
  },
];

export function AboutDe() {
  return (
    <section id="about" className="py-16 px-6 md:py-24 md:px-8 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 100% 50%, rgba(124,58,237,0.08) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left — copy */}
          <div>
            <AnimatedSection delay={0} direction="up">
              <p className="text-sm font-bold tracking-widest uppercase text-accent-light">
                UNSERE MISSION
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.1} direction="up">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 leading-tight">
                Wir entwickeln die Systeme, die{" "}
                <span className="gradient-text">Ihrem Team seine Zeit zurückgeben.</span>
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.2} direction="up">
              <p className="text-base text-muted mt-6 leading-relaxed">
                Jedes Unternehmen erreicht irgendwann eine Grenze, an der Wachstum
                kein Strategieproblem mehr ist, sondern ein Zeitproblem. Talentierte
                Mitarbeiter verbringen ihre Tage mit manuellen Aufgaben – Daten
                zwischen Tools kopieren, immer die gleichen Berichte erstellen,
                immer die gleichen Fragen beantworten – statt mit der Arbeit, die
                das Unternehmen wirklich voranbringt.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3} direction="up">
              <p className="text-base text-muted mt-4 leading-relaxed">
                Velqor entwickelt maßgeschneiderte KI-Workflows, intelligente
                Chatbots und automatisierte Reporting-Systeme, die direkt in die
                bestehenden Abläufe Ihres Unternehmens integriert werden. Wir
                verkaufen keine Software – wir entwerfen und deployen Systeme,
                damit Ihr Unternehmen skalieren kann, ohne zusätzliches Personal einzustellen.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.4} direction="up">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 mt-8 bg-accent text-foreground font-bold px-8 py-3.5 rounded-lg hover:shadow-[0_0_28px_rgba(167,139,250,0.45)] transition-all duration-300 active:scale-[0.98]"
              >
                Gespräch starten
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </AnimatedSection>
          </div>

          {/* Right — pillars grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pillars.map((p, i) => (
              <AnimatedSection key={p.title} delay={0.1 + i * 0.1} direction="left">
                <div className="flex flex-col gap-3 p-6 rounded-xl border border-border/60 bg-[#111111] hover:border-accent/40 hover:bg-[#131313] transition-all duration-300 group">
                  <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent-light group-hover:shadow-[0_0_16px_rgba(124,58,237,0.3)] transition-all duration-300">
                    {p.icon}
                  </div>
                  <p className="text-sm font-bold text-foreground">{p.title}</p>
                  <p className="text-sm text-muted leading-relaxed">{p.body}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
