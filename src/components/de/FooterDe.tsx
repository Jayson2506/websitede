export function FooterDe() {
  return (
    <footer className="border-t border-border py-12 px-6 md:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-xl font-bold text-foreground">Velqor</p>

        <nav aria-label="Footer-Navigation" className="mt-6 flex flex-wrap justify-center gap-6">
          <a href="/de#services" className="text-sm text-muted hover:text-foreground transition-colors duration-200">
            Leistungen
          </a>
          <a href="/de#process" className="text-sm text-muted hover:text-foreground transition-colors duration-200">
            Prozess
          </a>
          <a href="/de#about" className="text-sm text-muted hover:text-foreground transition-colors duration-200">
            Über uns
          </a>
          <a href="/de#contact" className="text-sm text-muted hover:text-foreground transition-colors duration-200">
            Kontakt
          </a>
          <a href="/impressum" className="text-sm text-muted hover:text-foreground transition-colors duration-200">
            Impressum
          </a>
        </nav>

        <p className="text-sm text-muted mt-4">&copy; 2026 Velqor Solutions. Alle Rechte vorbehalten.</p>
      </div>
    </footer>
  );
}
