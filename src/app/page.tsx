import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Process />

      {/* Section stubs -- Phase 4 */}
      <section id="about" className="min-h-screen flex items-center justify-center">
        <p className="text-muted text-lg">About section — Phase 4</p>
      </section>

      <section id="contact" className="min-h-screen flex items-center justify-center">
        <p className="text-muted text-lg">Contact section — Phase 4</p>
      </section>
    </main>
  );
}
