export default function Hero() {
  return (
    <section className="min-h-[70vh] sm:min-h-[75vh] md:min-h-[80vh] flex flex-col items-center justify-center px-4 sm:px-8 py-16 sm:py-20 text-center">
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-[var(--text)] tracking-tight mb-8 sm:mb-12">
        Boxento
      </h1>
      <div className="text-[var(--text-light)] text-lg mb-12">↓</div>
    </section>
  )
}
