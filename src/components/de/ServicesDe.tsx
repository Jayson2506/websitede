"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

function GearIcon({ className }: { className?: string }) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function ChatBubbleIcon({ className }: { className?: string }) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <line x1="9" y1="9" x2="15" y2="9" />
      <line x1="9" y1="13" x2="12" y2="13" />
    </svg>
  );
}

function BarChartIcon({ className }: { className?: string }) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="12" width="4" height="9" rx="1" />
      <rect x="10" y="7" width="4" height="14" rx="1" />
      <rect x="17" y="3" width="4" height="18" rx="1" />
    </svg>
  );
}

interface ServiceCard {
  icon: ReactNode;
  title: string;
  description: string;
}

const services: ServiceCard[] = [
  {
    icon: <GearIcon className="text-accent-light" />,
    title: "Workflow-Automatisierung",
    description:
      "Wir eliminieren die repetitiven manuellen Aufgaben, die Ihr Team Zeit kosten – indem wir Ihre Tools verbinden, Aktionen automatisch auslösen und die Engpässe beseitigen, die Ihr Unternehmen bremsen. Befreien Sie Ihre Mitarbeiter für die Arbeit, die wirklich vorwärts bewegt.",
  },
  {
    icon: <ChatBubbleIcon className="text-accent-light" />,
    title: "KI-Chatbots & Agenten",
    description:
      "Wir entwickeln intelligente KI-Agenten, die Kundenanfragen bearbeiten, Leads qualifizieren, Anfragen weiterleiten und Probleme lösen – 24 Stunden am Tag, ohne Warteschlange. Ob kundenseitig oder intern: Ihr KI-Agent ist immer verfügbar und immer präzise.",
  },
  {
    icon: <BarChartIcon className="text-accent-light" />,
    title: "Daten & Reporting",
    description:
      "Wir ersetzen Ihre manuellen Tabellenkalkulationen durch automatisierte Dashboards und Echtzeit-Datenpipelines, die aus allen Systemen in Ihrem Stack ziehen. Erhalten Sie die Einblicke, die Sie benötigen, ohne den wöchentlichen Reporting-Aufwand – präzise, aktuell und immer bereit.",
  },
];

export function ServicesDe() {
  return (
    <section
      id="services"
      className="py-16 px-6 md:py-20 md:px-8 lg:py-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow */}
        <AnimatedSection delay={0} direction="up">
          <p className="text-sm font-bold tracking-widest uppercase text-accent-light text-center">
            UNSERE LEISTUNGEN
          </p>
        </AnimatedSection>

        {/* Section heading */}
        <AnimatedSection delay={0} direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-center mt-4">
            Was wir entwickeln
          </h2>
        </AnimatedSection>

        {/* Subheading */}
        <AnimatedSection delay={0} direction="up">
          <p className="text-base text-muted text-center mt-4 max-w-2xl mx-auto">
            Wir entwerfen und liefern KI-gestützte Systeme, die manuelle Arbeit
            eliminieren, Fehler reduzieren und Ihrem Unternehmen helfen zu
            skalieren.
          </p>
        </AnimatedSection>

        {/* Card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {services.map((card, i) => (
            <AnimatedSection key={card.title} delay={i * 0.1} direction="up">
              <div
                className={cn(
                  "bg-[#1a1a1a] border border-border rounded-xl p-6",
                  "hover:-translate-y-1 hover:border-accent",
                  "hover:shadow-[0_8px_24px_rgba(124,58,237,0.15)]",
                  "transition-all duration-300"
                )}
              >
                {card.icon}
                <h3 className="text-xl font-bold text-foreground mt-4">
                  {card.title}
                </h3>
                <p className="text-base text-muted mt-2">{card.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
