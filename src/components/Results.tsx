"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const results = [
  {
    metric: "80%",
    label: "Average Time Saved",
    detail: "on manual, recurring tasks",
  },
  {
    metric: "3×",
    label: "Faster Lead Response",
    detail: "with AI chatbots & agents",
  },
  {
    metric: "100%",
    label: "Custom-Built",
    detail: "no off-the-shelf templates",
  },
  {
    metric: "<2wk",
    label: "First Automation Live",
    detail: "from discovery to deployment",
  },
];

const tools = [
  { name: "Make", category: "Automation" },
  { name: "n8n", category: "Automation" },
  { name: "Zapier", category: "Automation" },
  { name: "OpenAI", category: "AI" },
  { name: "Anthropic", category: "AI" },
  { name: "Slack", category: "Comms" },
  { name: "Notion", category: "Productivity" },
  { name: "Airtable", category: "Data" },
  { name: "HubSpot", category: "CRM" },
  { name: "Google Sheets", category: "Data" },
  { name: "Stripe", category: "Payments" },
  { name: "WhatsApp", category: "Comms" },
];

function StatCard({ metric, label, detail, index }: typeof results[0] & { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="relative flex flex-col items-center text-center p-8 rounded-2xl border border-border/60 bg-[#111111] overflow-hidden group hover:border-accent/40 transition-colors duration-300"
    >
      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.12) 0%, transparent 70%)" }} />

      <p className="text-5xl md:text-6xl font-bold gradient-text stat-glow tabular-nums">
        {metric}
      </p>
      <p className="text-base font-semibold text-foreground mt-3">{label}</p>
      <p className="text-sm text-muted mt-1">{detail}</p>
    </motion.div>
  );
}

export function Results() {
  return (
    <section className="py-16 px-6 md:py-20 md:px-8 lg:py-24 relative overflow-hidden">
      {/* Faint horizontal lines for depth */}
      <div className="absolute inset-0 pointer-events-none opacity-20" aria-hidden="true"
        style={{ backgroundImage: "repeating-linear-gradient(0deg, #262626 0px, #262626 1px, transparent 1px, transparent 80px)" }} />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Eyebrow */}
        <AnimatedSection delay={0} direction="up">
          <p className="text-sm font-bold tracking-widest uppercase text-accent-light text-center">
            REAL RESULTS
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.05} direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-center mt-4">
            Numbers That Speak for Themselves
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.1} direction="up">
          <p className="text-lg text-muted text-center mt-4 max-w-2xl mx-auto leading-relaxed">
            Our automations aren&apos;t just built — they deliver measurable, lasting impact from day one.
          </p>
        </AnimatedSection>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {results.map((r, i) => (
            <StatCard key={r.label} {...r} index={i} />
          ))}
        </div>

        {/* Tool integration strip */}
        <AnimatedSection delay={0.2} direction="up" className="mt-16">
          <p className="text-xs text-muted/50 text-center uppercase tracking-widest mb-6">
            Integrates with the tools your business already uses
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-border/60 bg-[#111111] hover:border-accent/50 hover:bg-accent/5 transition-all duration-200 group"
              >
                <span className="text-sm font-medium text-muted group-hover:text-foreground transition-colors duration-200">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
