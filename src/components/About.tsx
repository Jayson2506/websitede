"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function About() {
  return (
    <section id="about" className="py-16 px-6 md:py-24 md:px-8 bg-[#111111]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto">
          {/* Eyebrow */}
          <AnimatedSection delay={0} direction="up">
            <p className="text-sm font-bold tracking-widest uppercase text-accent-light text-center">
              OUR MISSION
            </p>
          </AnimatedSection>

          {/* Heading */}
          <AnimatedSection delay={0} direction="up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground text-center mt-4">
              Eliminating Repetitive Work Through Intelligent Automation
            </h2>
          </AnimatedSection>

          {/* Paragraph 1 */}
          <AnimatedSection delay={0.15} direction="up">
            <p className="text-base text-muted text-center mt-4">
              Every business reaches a ceiling where growth stops being a
              strategy problem and becomes a time problem. Talented people spend
              their days on manual tasks — copying data between tools, generating
              the same reports, answering the same questions — instead of the
              work that actually moves the business forward. We believe that&apos;s
              a solvable problem.
            </p>
          </AnimatedSection>

          {/* Paragraph 2 */}
          <AnimatedSection delay={0.3} direction="up">
            <p className="text-base text-muted text-center mt-4">
              Velqor builds custom AI workflows, intelligent chatbots, and
              automated reporting systems that integrate directly into how your
              business already operates. We don&apos;t sell software — we design and
              deploy systems that give your team their time back and let your
              business scale without adding headcount.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
