import { HeroDe } from "@/components/de/HeroDe";
import { ResultsDe } from "@/components/de/ResultsDe";
import { ServicesDe } from "@/components/de/ServicesDe";
import { ProcessDe } from "@/components/de/ProcessDe";
import { AboutDe } from "@/components/de/AboutDe";
import { FinalCTADe } from "@/components/de/FinalCTADe";
import { ContactFormDe } from "@/components/de/ContactFormDe";
import { FooterDe } from "@/components/de/FooterDe";

export default function HomeDe() {
  return (
    <>
      <main>
        <HeroDe />
        <ResultsDe />
        <ServicesDe />
        <ProcessDe />
        <AboutDe />
        <FinalCTADe />
        <ContactFormDe />
      </main>
      <FooterDe />
    </>
  );
}
