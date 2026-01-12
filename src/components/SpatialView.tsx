export default function SpatialView() {
  return (
    <section className="py-16 md:py-24 overflow-hidden">
      {/* Centered intro */}
      <div className="max-w-2xl mx-auto px-6 sm:px-8 mb-12 md:mb-16">
        <p className="text-xl sm:text-2xl md:text-3xl text-[var(--text)] leading-relaxed">
          Your space, your arrangement.
        </p>
      </div>

      {/* Spatial room mockup */}
      <div className="px-4 sm:px-8 md:px-12 lg:px-16">
        <div
          className="relative w-full max-w-5xl mx-auto h-[400px] sm:h-[500px] md:h-[600px] rounded-3xl overflow-hidden"
          style={{
            backgroundImage: 'url(/room-bg-warm.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Floating widgets with shadows */}

          {/* Calendar - main, on the wall */}
          <div
            className="absolute left-[15%] top-[20%] transform -rotate-1"
            style={{ perspective: '1000px' }}
          >
            <div
              className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-3 sm:p-4 md:p-5 w-[140px] sm:w-[180px] md:w-[220px]"
              style={{
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)',
                transform: 'rotateY(-2deg)'
              }}
            >
              <div className="text-[10px] sm:text-xs text-red-500 font-semibold mb-1 sm:mb-2">APRIL</div>
              <div className="grid grid-cols-7 gap-0.5 sm:gap-1 text-[6px] sm:text-[8px] md:text-[10px] text-center">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                  <div key={i} className="text-gray-400 font-medium">{d}</div>
                ))}
                {[...Array(30)].map((_, i) => (
                  <div
                    key={i}
                    className={`py-0.5 sm:py-1 rounded-full ${i === 0 ? 'bg-red-500 text-white' : 'text-gray-700'}`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
            {/* Grab bar */}
            <div className="w-12 sm:w-16 h-1.5 bg-white/80 rounded-full mx-auto mt-2 shadow-lg"></div>
          </div>

          {/* Clock - small, floating right */}
          <div
            className="absolute right-[20%] top-[15%] transform rotate-2"
          >
            <div
              className="bg-black rounded-xl sm:rounded-2xl shadow-2xl p-3 sm:p-4 w-[70px] sm:w-[90px] md:w-[100px] text-center"
              style={{
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
              }}
            >
              <div className="text-lg sm:text-xl md:text-2xl font-light text-white">9:41</div>
              <div className="text-[8px] sm:text-[10px] text-white/50">AM</div>
            </div>
          </div>

          {/* Weather - medium, lower left */}
          <div
            className="absolute left-[8%] sm:left-[12%] bottom-[25%] transform rotate-1"
          >
            <div
              className="bg-gradient-to-br from-sky-400 to-blue-500 rounded-xl sm:rounded-2xl shadow-2xl p-2.5 sm:p-3 md:p-4 w-[90px] sm:w-[110px] md:w-[130px]"
              style={{
                boxShadow: '0 25px 50px -12px rgba(56,189,248,0.3)',
              }}
            >
              <div className="text-[8px] sm:text-[10px] text-white/80">San Francisco</div>
              <div className="text-xl sm:text-2xl md:text-3xl font-semibold text-white">72°</div>
              <div className="text-[8px] sm:text-[10px] text-white/70">Sunny</div>
            </div>
          </div>

          {/* Music - playing, center-right */}
          <div
            className="absolute right-[10%] sm:right-[15%] top-[45%] transform -rotate-1"
          >
            <div
              className="bg-gradient-to-br from-pink-500 to-orange-400 rounded-xl sm:rounded-2xl shadow-2xl p-2.5 sm:p-3 w-[100px] sm:w-[130px] md:w-[150px]"
              style={{
                boxShadow: '0 25px 50px -12px rgba(236,72,153,0.3)',
              }}
            >
              <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/20 rounded-lg"></div>
                <div className="flex-1 min-w-0">
                  <div className="text-[8px] sm:text-[10px] text-white font-medium truncate">Midnight City</div>
                  <div className="text-[7px] sm:text-[8px] text-white/70 truncate">M83</div>
                </div>
              </div>
              <div className="w-full h-0.5 sm:h-1 bg-white/20 rounded-full">
                <div className="w-1/3 h-full bg-white rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Notes - small, floating */}
          <div
            className="absolute left-[40%] top-[60%] transform rotate-3 hidden sm:block"
          >
            <div
              className="bg-yellow-100 rounded-xl shadow-2xl p-3 w-[100px] md:w-[120px]"
              style={{
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)',
              }}
            >
              <div className="text-[9px] md:text-[10px] font-medium text-yellow-900 mb-1">Shopping</div>
              <div className="text-[7px] md:text-[8px] text-yellow-800/70 space-y-0.5">
                <div>Milk</div>
                <div>Eggs</div>
                <div>Bread</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Caption */}
      <div className="max-w-2xl mx-auto px-6 sm:px-8 mt-12 md:mt-16">
        <p className="text-sm text-[var(--text-muted)] text-center">
          Pin a calendar to your wall. Float a music player by your desk. Expand a video to fill your view.
        </p>
      </div>
    </section>
  )
}
