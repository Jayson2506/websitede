import { Hero } from "@/components/Hero";
import { Results } from "@/components/Results";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { FinalCTA } from "@/components/FinalCTA";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Results />
        <Services />
        <Process />
        <About />
        <FinalCTA />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
