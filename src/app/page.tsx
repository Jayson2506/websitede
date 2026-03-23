import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Section stubs -- targets for nav smooth scroll links */}
      {/* These will be replaced with real content in Phases 3-4 */}
      <section id="services" className="min-h-screen flex items-center justify-center">
        <p className="text-muted text-lg">Services section — Phase 3</p>
      </section>

      <section id="process" className="min-h-screen flex items-center justify-center">
        <p className="text-muted text-lg">Process section — Phase 3</p>
      </section>

      <section id="about" className="min-h-screen flex items-center justify-center">
        <p className="text-muted text-lg">About section — Phase 4</p>
      </section>

      <section id="contact" className="min-h-screen flex items-center justify-center">
        <p className="text-muted text-lg">Contact section — Phase 4</p>
      </section>
    </main>
  );
}
