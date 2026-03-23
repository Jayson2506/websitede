import { AnimatedSection } from "@/components/ui/AnimatedSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Above the fold -- proves dark theme tokens work */}
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <h1 className="text-5xl font-bold text-accent-light">
          Velqor Solutions
        </h1>
        <p className="text-lg text-muted">
          Foundation verified — scroll down to test animation
        </p>
        <div className="w-16 h-px bg-accent mt-8" />
      </div>

      {/* Below the fold -- proves AnimatedSection works */}
      <AnimatedSection className="flex flex-col items-center justify-center h-screen gap-6">
        <h2 className="text-3xl font-semibold">
          This section faded up on scroll
        </h2>
        <p className="text-muted max-w-md text-center">
          If you can see this with a smooth fade-up animation, AnimatedSection is working correctly.
        </p>
      </AnimatedSection>

      {/* Staggered animation test */}
      <div className="flex flex-col items-center justify-center min-h-screen gap-8 py-20">
        <AnimatedSection delay={0}>
          <p className="text-xl text-accent-light">First item (no delay)</p>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <p className="text-xl text-accent">Second item (0.2s delay)</p>
        </AnimatedSection>
        <AnimatedSection delay={0.4}>
          <p className="text-xl text-foreground">Third item (0.4s delay)</p>
        </AnimatedSection>
      </div>
    </main>
  );
}
