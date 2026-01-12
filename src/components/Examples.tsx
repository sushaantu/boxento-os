export default function Examples() {
  return (
    <section className="py-16 md:py-24 bg-[var(--bg-warm)]">
      {/* Centered intro text */}
      <div className="max-w-2xl mx-auto px-6 sm:px-8 mb-16 md:mb-24">
        <p className="text-xl sm:text-2xl md:text-3xl text-[var(--text)] leading-relaxed">
          The same principle applies to everything.
        </p>
      </div>

      {/* Full-width examples grid */}
      <div className="px-4 sm:px-8 md:px-12 lg:px-16">
        <div className="flex flex-wrap items-end justify-center gap-3 sm:gap-4 md:gap-5">

          {/* ROW 1: Icons */}
          {/* Calendar - Icon */}
          <div className="w-[48px] h-[48px] bg-white rounded-xl shadow-lg flex flex-col items-center justify-center">
            <span className="text-[6px] text-red-500 font-semibold">JAN</span>
            <span className="text-base font-bold text-[#1d1d1f]">11</span>
          </div>

          {/* Weather - Icon */}
          <div className="w-[48px] h-[48px] rounded-xl bg-gradient-to-br from-sky-400 to-blue-500 shadow-lg flex items-center justify-center">
            <span className="text-base font-semibold text-white">72°</span>
          </div>

          {/* Music - Icon */}
          <div className="w-[48px] h-[48px] rounded-xl bg-gradient-to-br from-pink-500 to-orange-400 shadow-lg flex items-center justify-center">
            <span className="text-white text-lg">♪</span>
          </div>

          {/* Timer - Icon */}
          <div className="w-[48px] h-[48px] rounded-xl bg-gradient-to-br from-orange-400 to-red-500 shadow-lg flex items-center justify-center">
            <span className="text-white text-xs font-bold">2:45</span>
          </div>

          {/* Activity - Icon */}
          <div className="w-[48px] h-[48px] rounded-xl bg-black shadow-lg flex items-center justify-center">
            <div className="w-7 h-7 rounded-full border-[3px] border-red-500 flex items-center justify-center">
              <div className="w-4 h-4 rounded-full border-[2px] border-green-500 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full border-[1px] border-cyan-400"></div>
              </div>
            </div>
          </div>

          {/* Mail - Icon */}
          <div className="w-[48px] h-[48px] rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg flex items-center justify-center relative">
            <span className="text-white text-lg">✉</span>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[8px] text-white flex items-center justify-center font-bold">3</div>
          </div>

          {/* Clock - Icon */}
          <div className="w-[48px] h-[48px] rounded-xl bg-black shadow-lg flex items-center justify-center">
            <span className="text-white text-sm font-medium">9:41</span>
          </div>

          {/* Maps - Icon */}
          <div className="w-[48px] h-[48px] rounded-xl bg-gradient-to-br from-green-400 to-green-600 shadow-lg flex items-center justify-center overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-green-300 via-green-400 to-blue-400 flex items-center justify-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full border border-white"></div>
            </div>
          </div>

          {/* ROW 2: Small widgets */}
          {/* Calendar - Small */}
          <div className="w-[90px] h-[90px] bg-white rounded-2xl shadow-lg p-2.5 flex flex-col">
            <div className="text-[7px] text-red-500 font-semibold">JANUARY</div>
            <div className="text-xl font-bold text-[#1d1d1f] leading-none">11</div>
            <div className="text-[8px] text-gray-500">Saturday</div>
            <div className="mt-auto text-[7px] text-gray-400">2 events</div>
          </div>

          {/* Weather - Small */}
          <div className="w-[90px] h-[90px] rounded-2xl bg-gradient-to-br from-sky-400 to-blue-500 shadow-lg p-2.5">
            <div className="text-[7px] text-white/80 font-medium">SF</div>
            <div className="text-xl font-semibold text-white">72°</div>
            <div className="text-[8px] text-white/70">Sunny</div>
            <div className="text-[7px] text-white/60 mt-auto">H:78° L:61°</div>
          </div>

          {/* Photos - Small */}
          <div className="w-[90px] h-[90px] rounded-2xl shadow-lg overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-end p-2">
              <span className="text-[7px] text-white/90 font-medium">Recents · 847</span>
            </div>
          </div>

          {/* Battery - Small */}
          <div className="w-[90px] h-[44px] bg-white rounded-xl shadow-lg p-2.5 flex items-center gap-2">
            <div className="flex-1">
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-green-500 rounded-full"></div>
              </div>
            </div>
            <span className="text-[10px] font-semibold text-[#1d1d1f]">80%</span>
          </div>

          {/* Activity - Small */}
          <div className="w-[90px] h-[90px] rounded-2xl bg-black shadow-lg p-2.5 flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-full border-[3px] border-red-500 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-[3px] border-green-500 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full border-[2px] border-cyan-400"></div>
              </div>
            </div>
            <div className="flex gap-2 mt-1.5 text-[7px]">
              <span className="text-red-500">420</span>
              <span className="text-green-500">28</span>
              <span className="text-cyan-400">8</span>
            </div>
          </div>

          {/* Podcasts - Small */}
          <div className="w-[90px] h-[90px] rounded-2xl bg-gradient-to-br from-purple-600 to-purple-800 shadow-lg p-2.5 flex flex-col">
            <div className="w-10 h-10 bg-white/20 rounded-lg mb-1"></div>
            <div className="text-[8px] text-white font-medium truncate">The Daily</div>
            <div className="text-[7px] text-white/60 truncate">NYT</div>
          </div>

          {/* ROW 3: Medium widgets */}
          {/* Calendar - Medium */}
          <div className="w-[150px] h-[150px] bg-white rounded-2xl shadow-lg p-3 flex flex-col">
            <div className="text-[8px] text-red-500 font-semibold">JANUARY</div>
            <div className="text-4xl font-bold text-[#1d1d1f] leading-none">11</div>
            <div className="text-[10px] text-gray-500 mb-2">Saturday</div>
            <div className="mt-auto space-y-1.5">
              <div className="flex items-center gap-1.5">
                <div className="w-[2px] h-4 bg-blue-500 rounded-full"></div>
                <div>
                  <div className="text-[9px] font-medium text-[#1d1d1f]">Team standup</div>
                  <div className="text-[7px] text-gray-500">9:00 AM</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-[2px] h-4 bg-green-500 rounded-full"></div>
                <div>
                  <div className="text-[9px] font-medium text-[#1d1d1f]">Design review</div>
                  <div className="text-[7px] text-gray-500">2:00 PM</div>
                </div>
              </div>
            </div>
          </div>

          {/* Weather - Medium */}
          <div className="w-[150px] h-[150px] rounded-2xl bg-gradient-to-br from-sky-400 to-blue-500 shadow-lg p-3 flex flex-col">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-[8px] text-white/80">SAN FRANCISCO</div>
                <div className="text-3xl font-semibold text-white">72°</div>
              </div>
              <div className="text-xl">☀️</div>
            </div>
            <div className="flex gap-2 text-[8px] text-white/80 mt-0.5">
              <span>H:78°</span>
              <span>L:61°</span>
            </div>
            <div className="flex justify-between text-[7px] text-white/90 border-t border-white/20 pt-2 mt-auto">
              <div className="text-center"><div className="text-white/60">12</div><div>72°</div></div>
              <div className="text-center"><div className="text-white/60">1</div><div>75°</div></div>
              <div className="text-center"><div className="text-white/60">2</div><div>77°</div></div>
              <div className="text-center"><div className="text-white/60">3</div><div>76°</div></div>
            </div>
          </div>

          {/* Music - Medium */}
          <div className="w-[150px] h-[150px] rounded-2xl bg-gradient-to-br from-pink-500 to-orange-400 shadow-lg p-3 flex flex-col items-center">
            <div className="w-16 h-16 bg-white/20 rounded-xl mb-1.5"></div>
            <div className="text-[10px] text-white font-medium text-center">Midnight City</div>
            <div className="text-[8px] text-white/70 text-center mb-1">M83</div>
            <div className="flex items-center gap-2 text-white mt-auto">
              <button className="text-xs opacity-70">⏮</button>
              <button className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-pink-500 text-xs">▶</button>
              <button className="text-xs opacity-70">⏭</button>
            </div>
          </div>

          {/* Notes - Medium */}
          <div className="w-[150px] h-[150px] bg-white rounded-2xl shadow-lg p-3 flex flex-col">
            <div className="text-[9px] font-semibold text-[#1d1d1f] mb-1.5">Shopping List</div>
            <div className="text-[8px] text-gray-600 leading-relaxed space-y-1 flex-1">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded border border-gray-300"></div>
                <span>Milk</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded border border-gray-300"></div>
                <span>Eggs</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded border border-gray-300"></div>
                <span>Bread</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded bg-gray-200 flex items-center justify-center text-[6px]">✓</div>
                <span className="line-through text-gray-400">Butter</span>
              </div>
            </div>
            <div className="text-[6px] text-gray-400 mt-1">3 remaining</div>
          </div>

          {/* Stocks - Medium */}
          <div className="w-[150px] h-[90px] bg-white rounded-2xl shadow-lg p-3 flex flex-col">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-[9px] font-semibold text-[#1d1d1f]">AAPL</div>
                <div className="text-base font-bold text-[#1d1d1f]">$198.45</div>
              </div>
              <div className="text-[9px] text-green-500 font-medium">+2.34%</div>
            </div>
            <div className="mt-auto h-5 flex items-end gap-[2px]">
              {[40, 45, 42, 48, 52, 50, 55, 58, 54, 60, 62, 65].map((h, i) => (
                <div key={i} className="flex-1 bg-green-400 rounded-sm" style={{ height: `${h}%` }}></div>
              ))}
            </div>
          </div>

          {/* Messages - Medium */}
          <div className="w-[150px] h-[90px] bg-white rounded-2xl shadow-lg p-3 flex flex-col">
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-6 h-6 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full"></div>
              <div>
                <div className="text-[9px] font-semibold text-[#1d1d1f]">Sarah</div>
                <div className="text-[7px] text-gray-400">2m ago</div>
              </div>
            </div>
            <p className="text-[8px] text-gray-600 line-clamp-2">Hey! Are we still on for lunch tomorrow? Let me know what time works.</p>
          </div>

          {/* ROW 4: Large widgets / App-like */}
          {/* Calendar - Large */}
          <div className="w-[200px] h-[200px] bg-white rounded-2xl shadow-lg p-4 flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="text-[10px] text-red-500 font-semibold">JANUARY 2026</div>
                <div className="text-5xl font-bold text-[#1d1d1f] leading-none">11</div>
                <div className="text-xs text-gray-500">Saturday</div>
              </div>
            </div>
            <div className="flex-1 space-y-2 mt-2">
              <div className="flex items-center gap-2">
                <div className="w-[3px] h-6 bg-blue-500 rounded-full"></div>
                <div>
                  <div className="text-[10px] font-medium text-[#1d1d1f]">Team standup</div>
                  <div className="text-[8px] text-gray-500">9:00 - 9:30 AM</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-[3px] h-6 bg-green-500 rounded-full"></div>
                <div>
                  <div className="text-[10px] font-medium text-[#1d1d1f]">Design review</div>
                  <div className="text-[8px] text-gray-500">2:00 - 3:00 PM</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-[3px] h-6 bg-purple-500 rounded-full"></div>
                <div>
                  <div className="text-[10px] font-medium text-[#1d1d1f]">Dinner with Alex</div>
                  <div className="text-[8px] text-gray-500">7:00 PM</div>
                </div>
              </div>
            </div>
          </div>

          {/* Weather - Large */}
          <div className="w-[200px] h-[200px] rounded-2xl bg-gradient-to-br from-sky-400 to-blue-500 shadow-lg p-4 flex flex-col">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-[10px] text-white/80">SAN FRANCISCO</div>
                <div className="text-5xl font-semibold text-white">72°</div>
                <div className="text-sm text-white/80">Sunny</div>
              </div>
              <div className="text-3xl">☀️</div>
            </div>
            <div className="flex gap-4 text-[10px] text-white/80 mt-1">
              <span>H:78°</span>
              <span>L:61°</span>
            </div>
            <div className="grid grid-cols-5 gap-1 text-[8px] text-white/90 border-t border-white/20 pt-3 mt-auto">
              {['Now', '1PM', '2PM', '3PM', '4PM'].map((t, i) => (
                <div key={t} className="text-center">
                  <div className="text-white/60">{t}</div>
                  <div className="text-sm my-0.5">{['☀️', '☀️', '⛅', '⛅', '☁️'][i]}</div>
                  <div>{[72, 75, 77, 76, 74][i]}°</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mail - Large */}
          <div className="w-[280px] h-[200px] bg-white rounded-2xl shadow-lg p-4 flex flex-col">
            <div className="flex justify-between items-center mb-3">
              <div className="text-sm font-semibold text-[#1d1d1f]">Inbox</div>
              <div className="text-[10px] text-blue-500">3 unread</div>
            </div>
            <div className="space-y-2 flex-1">
              {[
                { from: 'Alex Chen', subject: 'Project update', time: '10:30 AM', unread: true },
                { from: 'Design Team', subject: 'New mockups ready for review', time: '9:15 AM', unread: true },
                { from: 'GitHub', subject: 'PR #234 merged', time: '8:00 AM', unread: false },
              ].map((email, i) => (
                <div key={i} className={`p-2 rounded-lg ${email.unread ? 'bg-blue-50' : 'bg-gray-50'}`}>
                  <div className="flex justify-between items-center">
                    <span className={`text-[10px] ${email.unread ? 'font-semibold text-[#1d1d1f]' : 'text-gray-600'}`}>{email.from}</span>
                    <span className="text-[8px] text-gray-400">{email.time}</span>
                  </div>
                  <div className={`text-[9px] ${email.unread ? 'text-gray-700' : 'text-gray-500'} truncate`}>{email.subject}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Music - Large */}
          <div className="w-[280px] h-[160px] rounded-2xl bg-gradient-to-br from-pink-500 to-orange-400 shadow-lg p-4 flex gap-4">
            <div className="w-28 h-28 bg-white/20 rounded-xl flex-shrink-0"></div>
            <div className="flex-1 flex flex-col">
              <div className="text-sm text-white font-semibold">Midnight City</div>
              <div className="text-[11px] text-white/70">M83 · Hurry Up, We're Dreaming</div>
              <div className="mt-auto">
                <div className="w-full h-1 bg-white/20 rounded-full mb-1">
                  <div className="w-1/3 h-full bg-white rounded-full"></div>
                </div>
                <div className="flex justify-between text-[8px] text-white/60">
                  <span>1:24</span>
                  <span>4:03</span>
                </div>
              </div>
              <div className="flex items-center justify-center gap-4 text-white mt-2">
                <button className="text-sm opacity-70">⏮</button>
                <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-pink-500">▶</button>
                <button className="text-sm opacity-70">⏭</button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Caption */}
      <div className="max-w-2xl mx-auto px-6 sm:px-8 mt-16 md:mt-24">
        <p className="text-sm text-[var(--text-muted)] text-center">
          Calendar. Weather. Music. Photos. Notes. Stocks. Mail. Messages. Activity.<br />
          Same surfaces, same behavior—just at different sizes.
        </p>
      </div>
    </section>
  )
}
