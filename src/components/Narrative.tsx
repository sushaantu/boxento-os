export default function Narrative() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-2xl mx-auto px-6 sm:px-8">
        {/* Tagline */}
        <p className="text-xl sm:text-2xl md:text-3xl text-[var(--text)] leading-relaxed mb-20 md:mb-32">
          Boxento is a speculative reimagining of personal computing where icons, widgets, and apps are the same thing—just at different sizes.
        </p>

        {/* The Problem */}
        <div className="mb-20 md:mb-32">
          <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed mb-6">
            Today, your calendar exists as three separate things: an icon that shows the date, a widget that shows an event or two, and an app with the full interface. Three interactions. Three mental models.
          </p>
          <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
            The genie effect in macOS exists precisely because icons and apps are disconnected—it tries to create a visual bridge between two fundamentally separate things.
          </p>
        </div>

        {/* The Alternative */}
        <p className="text-xl sm:text-2xl md:text-3xl text-[var(--text)] leading-relaxed mb-8 md:mb-10">
          What if they weren't separate? What if the same surface simply revealed more as you gave it space?
        </p>

        <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed mb-20 md:mb-32">
          This idea isn't new—it's called{' '}
          <a
            href="https://github.com/prathyvsh/semantic-zoom"
            className="text-[var(--text)] underline underline-offset-2 hover:no-underline"
          >
            semantic zoom
          </a>
          . Information reveals progressively as you zoom in.{' '}
          <a
            href="https://alexanderobenauer.com/labnotes/038/"
            className="text-[var(--text)] underline underline-offset-2 hover:no-underline"
          >
            Alexander Obenauer's explorations
          </a>
          {' '}show this applied to email, fitness tracking, and personal data. Boxento extends the principle to operating system design—unifying icons, widgets, and apps into a single continuous surface.
        </p>

        {/* Spatial Computing */}
        <p className="text-xl sm:text-2xl md:text-3xl text-[var(--text)] leading-relaxed mb-8 md:mb-10">
          This becomes powerful in spatial computing.
        </p>

        <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed mb-6">
          Tap an icon. Pinch to resize it. Pin it in your space—on a wall, floating beside you, wherever feels right. A music player might live as a small control near your desk. A video expands to fill your view. The same surface, shaped by gesture, placed in physical space. No app switching. No window management. Just surfaces that grow and shrink as you need them.
        </p>

        <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed mb-6">
          And when you move between devices—watch, phone, glasses, display—you don't relearn anything. The same interaction model works everywhere. Resize to reveal more. That's it.
        </p>

        <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed mb-20 md:mb-32">
          An operating system has to work for everything you do in a day. Calendar, mail, music, maps, messages, camera, notes, browser, files, settings—every app becomes a surface that scales. Not a collection of separate tools, but one coherent system.
        </p>

        {/* Principles - 2x2 grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 md:gap-12">
          <div>
            <h3 className="text-sm font-semibold text-[var(--text)] mb-2 uppercase tracking-wide">Unified</h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              One surface. Your calendar as an icon, widget, or full app is the same thing—just at different sizes.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[var(--text)] mb-2 uppercase tracking-wide">Fluid</h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Drag the corner to resize. The interface adapts continuously, not in discrete jumps between "modes."
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[var(--text)] mb-2 uppercase tracking-wide">Progressive</h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Information density is your choice. A glance shows what matters. More space reveals more detail.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[var(--text)] mb-2 uppercase tracking-wide">Spatial</h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Pin surfaces anywhere in your environment. A clock on the wall, notes beside your workspace, video filling your view.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
