export default function Footer() {
  return (
    <footer className="py-10 md:py-16 border-t border-[var(--bg-warm)]">
      <div className="max-w-2xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div>
            <p className="text-base font-medium text-[var(--text)] mb-1">Boxento</p>
            <p className="text-sm text-[var(--text-muted)]">A speculative vision for personal computing.</p>
          </div>

          <div className="flex gap-6 text-sm">
            <a href="https://github.com/sushaantu/boxento" className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
              GitHub
            </a>
            <a href="https://boxento.app" className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
              Try it
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
