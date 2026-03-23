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
    title: "Workflow Automation",
    description:
      "We eliminate the repetitive manual work that drains your team's time — connecting your tools, triggering actions automatically, and removing the bottlenecks that slow your business down. Free your people to focus on the work that actually moves the business forward.",
  },
  {
    icon: <ChatBubbleIcon className="text-accent-light" />,
    title: "AI Chatbots & Agents",
    description:
      "We build intelligent AI agents that handle customer inquiries, qualify leads, route requests, and resolve issues — 24 hours a day, without a support queue. Whether customer-facing or internal, your AI agent is always on and always accurate.",
  },
  {
    icon: <BarChartIcon className="text-accent-light" />,
    title: "Data & Reporting",
    description:
      "We replace your manual spreadsheet work with automated dashboards and real-time data pipelines that pull from every system in your stack. Get the insights you need without the weekly reporting grind — accurate, up-to-date, and always ready.",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="py-16 px-6 md:py-20 md:px-8 lg:py-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow */}
        <AnimatedSection delay={0} direction="up">
          <p className="text-sm font-bold tracking-widest uppercase text-accent-light text-center">
            OUR SERVICES
          </p>
        </AnimatedSection>

        {/* Section heading */}
        <AnimatedSection delay={0} direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-center mt-4">
            What We Build
          </h2>
        </AnimatedSection>

        {/* Subheading */}
        <AnimatedSection delay={0} direction="up">
          <p className="text-base text-muted text-center mt-4 max-w-2xl mx-auto">
            We design and deliver AI-powered systems that eliminate manual work,
            reduce errors, and help your business scale.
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
