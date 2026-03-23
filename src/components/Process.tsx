"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";

interface ProcessStep {
  number: string;
  name: string;
  description: string;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    name: "Discover",
    description:
      "We start by mapping your current workflows, identifying your biggest pain points, and pinpointing the highest-impact automation opportunities in your business.",
  },
  {
    number: "02",
    name: "Design",
    description:
      "We architect the full automation solution — defining every integration, data flow, and handoff point — and deliver a clear implementation roadmap before a single line is written.",
  },
  {
    number: "03",
    name: "Build",
    description:
      "We develop your custom automation with continuous client feedback loops, iterating quickly and testing thoroughly so the final product works exactly as intended from day one.",
  },
  {
    number: "04",
    name: "Launch",
    description:
      "We deploy to production, train your team on the new system, and provide ongoing support and optimization to ensure your automation keeps performing as your business grows.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="py-16 px-6 md:py-20 md:px-8 lg:py-24 bg-[#111111]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow */}
        <AnimatedSection delay={0} direction="up">
          <p className="text-sm font-bold tracking-widest uppercase text-accent-light text-center">
            HOW IT WORKS
          </p>
        </AnimatedSection>

        {/* Section heading */}
        <AnimatedSection delay={0} direction="up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-center mt-4">
            From Discovery to Launch
          </h2>
        </AnimatedSection>

        {/* Subheading */}
        <AnimatedSection delay={0} direction="up">
          <p className="text-base text-muted text-center mt-4 max-w-2xl mx-auto">
            A structured four-step process designed to get your automation live,
            tested, and performing — without surprises.
          </p>
        </AnimatedSection>

        {/* Steps grid with connector lines */}
        <div className="mt-16 relative">
          {/* Horizontal connector line — desktop only, sits behind step numbers */}
          <div className="hidden lg:block absolute top-[1.75rem] left-[12.5%] right-[12.5%] border-t border-border" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <AnimatedSection key={step.name} delay={i * 0.1} direction="up">
                {/* Vertical connector — mobile only, before each step except first */}
                {i > 0 && (
                  <div className="block lg:hidden w-px h-8 bg-border mx-auto mb-8 -mt-8" />
                )}
                <div>
                  {/* Step number — sits above the connector line on desktop */}
                  <p className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#111111] relative z-10 text-sm font-bold tracking-widest uppercase text-accent-light">
                    {step.number}
                  </p>
                  <h3 className="text-xl font-bold text-foreground mt-2">
                    {step.name}
                  </h3>
                  <p className="text-base text-muted mt-2">{step.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
