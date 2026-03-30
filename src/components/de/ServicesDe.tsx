"use client";

import { motion, useReducedMotion } from "motion/react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

interface ServiceCard {
  icon: React.ReactNode;
  title: string;
  outcome: string;
  description: string;
}

function GearIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function ChatBubbleIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <line x1="9" y1="9" x2="15" y2="9" />
      <line x1="9" y1="13" x2="12" y2="13" />
    </svg>
  );
}

function BarChartIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="12" width="4" height="9" rx="1" />
      <rect x="10" y="7" width="4" height="14" rx="1" />
      <rect x="17" y="3" width="4" height="18" rx="1" />
    </svg>
  );
}

const services: ServiceCard[] = [
  {
    icon: <GearIcon />,
    title: "Workflow-Automatisierung",
    outcome: "20+ Stunden pro Woche einsparen",
    description:
      "Wir eliminieren die repetitiven manuellen Aufgaben, die Ihr Team Zeit kosten – indem wir Ihre Tools verbinden, Aktionen automatisch auslösen und die Engpässe beseitigen, die Ihr Unternehmen bremsen. Befreien Sie Ihr Team für die Arbeit, die wirklich voranbringt.",
  },
  {
    icon: <ChatBubbleIcon />,
    title: "KI-Chatbots & Agenten",
    outcome: "3× schnellere Kundenreaktion",
    description:
      "Wir entwickeln intelligente KI-Agenten, die Kundenanfragen bearbeiten, Leads qualifizieren, Anfragen weiterleiten und Probleme lösen – 24 Stunden am Tag, ohne Warteschlange. Ob kundenseitig oder intern: Ihr KI-Agent ist stets verfügbar und präzise.",
  },
  {
    icon: <BarChartIcon />,
    title: "Daten & Reporting",
    outcome: "Echtzeit-Dashboards, kein manueller Aufwand",
    description:
      "Wir ersetzen Ihre manuellen Tabellenkalkulationen durch automatisierte Dashboards und Echtzeit-Datenpipelines, die Daten aus allen Systemen Ihres Stacks ziehen. Erhalten Sie die Einblicke, die Sie benötigen – präzise, aktuell und immer verfügbar.",
  },
];

function Card({ card, index }: { card: ServiceCard; index: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatedSection delay={index * 0.12} direction="up">
      <motion.div
        whileHover={shouldReduceMotion ? {} : {
          rotateX: -4,
          rotateY: 4,
          scale: 1.02,
          transition: { duration: 0.2 },
        }}
        style={{ transformStyle: "preserve-3d", perspective: 800 }}
        className="relative bg-[#111111] border border-border rounded-2xl p-8 h-full flex flex-col gap-5 group cursor-default hover:border-accent/50 hover:shadow-[0_12px_40px_rgba(124,58,237,0.18)] transition-all duration-300 overflow-hidden"
      >
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Icon badge */}
        <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent-light group-hover:bg-accent/20 group-hover:border-accent/40 group-hover:shadow-[0_0_20px_rgba(124,58,237,0.3)] transition-all duration-300">
          {card.icon}
        </div>

        <div className="flex flex-col gap-2 flex-1">
          <h3 className="text-xl font-bold text-foreground">{card.title}</h3>

          {/* Outcome badge */}
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-light bg-accent/10 border border-accent/20 px-2.5 py-1 rounded-full w-fit">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {card.outcome}
          </span>

          <p className="text-sm text-muted leading-relaxed mt-1">{card.description}</p>
        </div>

        {/* CTA link */}
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-light/80 hover:text-accent-light transition-colors duration-200 group/link mt-auto"
        >
          Jetzt starten
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="translate-x-0 group-hover/link:translate-x-1 transition-transform duration-200" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </motion.div>
    </AnimatedSection>
  );
}

export function ServicesDe() {
  return (
    <section id="services" className="py-16 px-6 md:py-20 md:px-8 lg:py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">

        <AnimatedSection delay={0} direction="up">
          <p className="text-sm font-bold tracking-widest uppercase text-accent-light text-center">
            UNSERE LEISTUNGEN
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.05} direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-center mt-4">
            Was wir entwickeln
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.1} direction="up">
          <p className="text-lg text-muted text-center mt-4 max-w-2xl mx-auto leading-relaxed">
            Wir entwerfen und deployen KI-gestützte Systeme, die manuelle Arbeit eliminieren,
            Fehler reduzieren und Ihrem Unternehmen ermöglichen zu skalieren – ohne zusätzliches Personal.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {services.map((card, i) => (
            <Card key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
