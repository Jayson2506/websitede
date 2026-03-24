export function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6 md:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-xl font-bold text-foreground">Velqor</p>

        <nav aria-label="Footer navigation" className="mt-6 flex flex-wrap justify-center gap-6">
          <a href="/#services" className="text-sm text-muted hover:text-foreground transition-colors duration-200">
            Services
          </a>
          <a href="/#process" className="text-sm text-muted hover:text-foreground transition-colors duration-200">
            Process
          </a>
          <a href="/#about" className="text-sm text-muted hover:text-foreground transition-colors duration-200">
            About
          </a>
          <a href="/#contact" className="text-sm text-muted hover:text-foreground transition-colors duration-200">
            Contact
          </a>
        </nav>

        <p className="text-sm text-muted mt-4">&copy; 2026 Velqor Solutions. All rights reserved.</p>
      </div>
    </footer>
  );
}
