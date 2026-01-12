import { useState } from 'react'

type Size = 'icon' | 'small' | 'medium' | 'large' | 'full'

const sizes: { key: Size; gridSize: string }[] = [
  { key: 'icon', gridSize: '1x1' },
  { key: 'small', gridSize: '2x2' },
  { key: 'medium', gridSize: '4x4' },
  { key: 'large', gridSize: '6x6' },
  { key: 'full', gridSize: '8x8' },
]

export default function InteractiveDemo() {
  const [currentSize, setCurrentSize] = useState<Size>('medium')
  const isFullSize = currentSize === 'full'

  return (
    <section id="demo" className="py-16 md:py-24">
      {/* Centered intro */}
      <div className="max-w-2xl mx-auto px-6 sm:px-8 mb-12 md:mb-16">
        <p className="text-xl sm:text-2xl md:text-3xl text-[var(--text)] leading-relaxed">
          Try it yourself.
        </p>
      </div>

      {/* Full-width demo area */}
      <div className="px-4 sm:px-8 md:px-12 lg:px-16">
        {/* Size selector */}
        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-8 sm:mb-10">
        {sizes.map((size) => (
          <button
            key={size.key}
            onClick={() => setCurrentSize(size.key)}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm transition-all ${
              currentSize === size.key
                ? 'bg-[var(--text)] text-[var(--bg)]'
                : 'bg-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            {size.gridSize}
          </button>
        ))}
      </div>

        {/* Demo widget */}
        <div className="flex justify-center mb-8 sm:mb-10">
          {isFullSize ? (
            <div className="w-full max-w-4xl transition-all duration-500 ease-out">
              <div className="bg-gradient-to-br from-pink-500 to-orange-400 rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden h-[320px] sm:h-[400px] md:h-[480px]">
                <MusicFull />
              </div>
            </div>
          ) : (
            <div
              className="transition-all duration-500 ease-out"
              style={{
                width: getWidth(currentSize),
                height: getHeight(currentSize),
              }}
            >
              <MusicDemo size={currentSize} />
            </div>
          )}
        </div>
      </div>

      {/* Centered caption */}
      <div className="max-w-2xl mx-auto px-6 sm:px-8 mt-12 md:mt-16">
        <p className="text-sm text-[var(--text-muted)] text-center">
          {isFullSize
            ? "At full size, it's a complete music player. Same component, same code."
            : "Same music player. The interface reveals more as you give it space."
          }
        </p>
      </div>
    </section>
  )
}

function getWidth(size: Size): number {
  switch (size) {
    case 'icon': return 56
    case 'small': return 120
    case 'medium': return 200
    case 'large': return 300
    case 'full': return 0
  }
}

function getHeight(size: Size): number {
  switch (size) {
    case 'icon': return 56
    case 'small': return 120
    case 'medium': return 200
    case 'large': return 300
    case 'full': return 0
  }
}

function MusicDemo({ size }: { size: Size }) {
  const baseClasses = "w-full h-full rounded-2xl bg-gradient-to-br from-pink-500 to-orange-400 shadow-xl overflow-hidden"

  if (size === 'icon') {
    return (
      <div className={`${baseClasses} flex items-center justify-center`}>
        <div className="text-white text-2xl">▶</div>
      </div>
    )
  }

  if (size === 'small') {
    return (
      <div className={`${baseClasses} p-3 flex flex-col`}>
        <div className="w-12 h-12 bg-white/20 rounded-lg mb-2"></div>
        <div className="text-[10px] text-white font-medium truncate">Midnight City</div>
        <div className="text-[9px] text-white/70 truncate">M83</div>
      </div>
    )
  }

  if (size === 'medium') {
    return (
      <div className={`${baseClasses} p-4 flex flex-col items-center`}>
        <div className="w-24 h-24 bg-white/20 rounded-xl mb-3"></div>
        <div className="text-sm text-white font-medium text-center">Midnight City</div>
        <div className="text-xs text-white/70 text-center mb-3">M83</div>
        <div className="flex items-center gap-4 text-white">
          <button className="text-lg">⏮</button>
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-pink-500 text-lg">▶</button>
          <button className="text-lg">⏭</button>
        </div>
      </div>
    )
  }

  // Large
  return (
    <div className={`${baseClasses} p-4 flex gap-4`}>
      <div className="w-32 h-32 bg-white/20 rounded-xl flex-shrink-0"></div>
      <div className="flex-1 flex flex-col">
        <div className="text-base text-white font-medium">Midnight City</div>
        <div className="text-sm text-white/70 mb-2">M83 · Hurry Up, We're Dreaming</div>
        <div className="w-full h-1 bg-white/20 rounded-full mb-2">
          <div className="w-1/3 h-full bg-white rounded-full"></div>
        </div>
        <div className="flex justify-between text-[10px] text-white/60 mb-3">
          <span>1:24</span>
          <span>4:03</span>
        </div>
        <div className="flex items-center justify-center gap-6 text-white mt-auto">
          <button className="text-white/70">⏮</button>
          <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-purple-600 text-xl">▶</button>
          <button className="text-white/70">⏭</button>
        </div>
      </div>
    </div>
  )
}

function MusicFull() {
  const queue = [
    { title: 'Midnight City', artist: 'M83', duration: '4:03', playing: true },
    { title: 'Intro', artist: 'The xx', duration: '2:07', playing: false },
    { title: 'Somebody Else', artist: 'The 1975', duration: '5:43', playing: false },
    { title: 'Electric Feel', artist: 'MGMT', duration: '3:49', playing: false },
    { title: 'Youth', artist: 'Daughter', duration: '4:13', playing: false },
  ]

  return (
    <div className="w-full h-full flex flex-col md:flex-row">
      {/* Now Playing */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-8 md:p-12">
        <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 bg-white/20 rounded-2xl mb-4 sm:mb-6"></div>
        <div className="text-lg sm:text-xl md:text-2xl text-white font-medium text-center">Midnight City</div>
        <div className="text-sm sm:text-base text-white/70 text-center mb-4 sm:mb-6">M83 · Hurry Up, We're Dreaming</div>

        {/* Progress */}
        <div className="w-full max-w-xs sm:max-w-sm">
          <div className="w-full h-1 bg-white/20 rounded-full mb-2">
            <div className="w-1/3 h-full bg-white rounded-full"></div>
          </div>
          <div className="flex justify-between text-xs text-white/60">
            <span>1:24</span>
            <span>4:03</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-6 sm:gap-8 mt-4 sm:mt-6 text-white">
          <button className="text-white/70 hover:text-white text-lg">🔀</button>
          <button className="text-xl sm:text-2xl">⏮</button>
          <button className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-full flex items-center justify-center text-pink-500 text-2xl sm:text-3xl shadow-lg">▶</button>
          <button className="text-xl sm:text-2xl">⏭</button>
          <button className="text-white/70 hover:text-white text-lg">🔁</button>
        </div>
      </div>

      {/* Queue - hidden on small screens */}
      <div className="w-full md:w-72 lg:w-80 bg-black/20 p-4 sm:p-6 hidden sm:block">
        <div className="text-sm font-medium text-white mb-4">Up Next</div>
        <div className="space-y-2">
          {queue.map((track, i) => (
            <div key={i} className={`flex items-center gap-3 p-2 rounded-lg ${track.playing ? 'bg-white/10' : 'hover:bg-white/5'}`}>
              <div className="w-10 h-10 bg-white/20 rounded flex-shrink-0"></div>
              <div className="flex-1 min-w-0">
                <div className={`text-sm truncate ${track.playing ? 'text-white font-medium' : 'text-white/80'}`}>{track.title}</div>
                <div className="text-xs text-white/50 truncate">{track.artist}</div>
              </div>
              <div className="text-xs text-white/40">{track.duration}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
