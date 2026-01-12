export default function Principles() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-2xl mx-auto px-6 sm:px-8">
        <p className="text-xl sm:text-2xl md:text-3xl text-[var(--text)] leading-relaxed mb-8 md:mb-10">
          We're building this in public.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <a
            href="https://github.com/sushaantu/boxento"
            className="inline-flex items-center justify-center px-6 py-3 bg-[var(--text)] text-[var(--bg)] text-sm font-medium hover:opacity-80 transition-opacity rounded-lg"
          >
            View on GitHub
          </a>
          <a
            href="https://boxento.app"
            className="inline-flex items-center justify-center px-6 py-3 border border-[var(--text)] text-[var(--text)] text-sm font-medium hover:bg-[var(--text)] hover:text-[var(--bg)] transition-colors rounded-lg"
          >
            Try Boxento
          </a>
        </div>
      </div>
    </section>
  )
}
