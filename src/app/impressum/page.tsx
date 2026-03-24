import { FooterDe } from "@/components/de/FooterDe";

export default function Impressum() {
  return (
    <>
      <main className="pt-32 pb-24 px-6 md:px-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground">Impressum</h1>

          {/* Angaben gemäß § 5 TMG */}
          <section className="mt-10">
            <h2 className="text-sm font-bold tracking-widest uppercase text-accent-light">
              Angaben gemäß § 5 TMG
            </h2>
            <div className="mt-4 text-base text-muted space-y-1">
              <p>Velqor Solutions</p>
              <p>Beethovenstraße 10</p>
              <p>22083 Hamburg</p>
              <p>Deutschland</p>
            </div>
          </section>

          {/* Kontakt */}
          <section className="mt-10">
            <h2 className="text-sm font-bold tracking-widest uppercase text-accent-light">
              Kontakt
            </h2>
            <div className="mt-4 text-base text-muted space-y-1">
              <p>
                E-Mail:{" "}
                <a
                  href="mailto:velqor-solutions@gmail.com"
                  className="text-foreground hover:text-accent-light transition-colors"
                >
                  velqor-solutions@gmail.com
                </a>
              </p>
            </div>
          </section>

          {/* Unternehmensangaben — Platzhalter */}
          <section className="mt-10">
            <h2 className="text-sm font-bold tracking-widest uppercase text-accent-light">
              Unternehmensangaben
            </h2>
            <div className="mt-4 text-base text-muted space-y-1">
              <p>Rechtsform: [z.B. GmbH, UG, Einzelunternehmen]</p>
              <p>Geschäftsführer: [Name eintragen]</p>
              <p>Registergericht: [z.B. Amtsgericht Hamburg]</p>
              <p>Registernummer: [z.B. HRB 12345]</p>
            </div>
          </section>

          {/* Umsatzsteuer-ID — Platzhalter */}
          <section className="mt-10">
            <h2 className="text-sm font-bold tracking-widest uppercase text-accent-light">
              Umsatzsteuer-ID
            </h2>
            <div className="mt-4 text-base text-muted">
              <p>
                Umsatzsteuer-Identifikationsnummer gemäß § 27a
                Umsatzsteuergesetz: [USt-IdNr. eintragen]
              </p>
            </div>
          </section>

          {/* Verantwortlich für den Inhalt */}
          <section className="mt-10">
            <h2 className="text-sm font-bold tracking-widest uppercase text-accent-light">
              Verantwortlich für den Inhalt gemäß § 55 Abs. 2 RStV
            </h2>
            <div className="mt-4 text-base text-muted space-y-1">
              <p>[Name eintragen]</p>
              <p>Beethovenstraße 10</p>
              <p>22083 Hamburg</p>
            </div>
          </section>

          {/* Haftungsausschluss */}
          <section className="mt-10">
            <h2 className="text-sm font-bold tracking-widest uppercase text-accent-light">
              Haftungsausschluss
            </h2>
            <div className="mt-4 text-base text-muted space-y-4">
              <p>
                Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt.
                Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte
                können wir jedoch keine Gewähr übernehmen.
              </p>
              <p>
                Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene
                Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
                verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
                Diensteanbieter jedoch nicht verpflichtet, übermittelte oder
                gespeicherte fremde Informationen zu überwachen oder nach
                Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
                hinweisen.
              </p>
            </div>
          </section>
        </div>
      </main>
      <FooterDe />
    </>
  );
}
