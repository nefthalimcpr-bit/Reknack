import re

with open("src/App.tsx", "r") as f:
    content = f.read()

# We need to replace the entire <div className="flex flex-col h-screen w-full ...">...</div> block
# Since it contains the entire app, we can use regex or string replace.

# We will locate the return ( ... ); of the App component.
start_str = 'return (\n    <div className="flex flex-col h-screen w-full bg-[var(--bg)] text-[var(--ink)] font-sans overflow-hidden">'
end_str = '        </div>\n      </main>\n    </div>\n  );'

if start_str not in content:
    print("Cannot find start_str!")
    
start_idx = content.find(start_str)
end_idx = content.find(end_str) + len(end_str)

inner_content = content[start_idx:end_idx]

# Replace header and main wrapper
new_layout = """return (
    <div className="grid grid-cols-[240px_1fr_320px] h-screen w-full bg-[var(--bg)] text-[var(--ink)] font-sans">
      
      {/* Sidebar Navigation */}
      <aside className="bg-[var(--surface)] border-r-2 border-[var(--border)] flex flex-col justify-between p-6 overflow-y-auto">
        <div className="flex flex-col">
          <div className="pb-8">
            <div className="bg-[var(--ink)] text-white px-2 py-1 rounded-md font-poppins font-extrabold italic text-xl inline-block">REKNACK</div>
            <p className="text-[0.65rem] font-extrabold opacity-60 mt-1 tracking-wider uppercase">MARKETING SIM V2.4</p>
          </div>
          <nav className="flex flex-col gap-2">
            {TABS.map(tab => {
              const isActive = activeTab === tab;
              const hasWarning = tab === 'Review' && (currentHours > MAX_HOURS || currentHours < MAX_HOURS * 0.7);
              return (
                <button 
                  key={tab} 
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-[0.85rem] transition-all relative ${
                    isActive 
                      ? 'bg-[var(--accent)] text-white shadow-[0_4px_12px_rgba(66,158,105,0.3)]' 
                      : 'text-[var(--ink)] hover:bg-[var(--accent-soft)]'
                  }`}
                >
                  {tab}
                  {hasWarning && <span className="w-2 h-2 rounded-full bg-[#FFD93D] animate-pulse ml-auto"></span>}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="pt-4">
          <div className="text-[0.7rem] font-bold uppercase text-[var(--accent)]">Experience Level {Math.floor(gameState.xp / 1000) + 1}</div>
          <div className="h-2.5 bg-[var(--border)] rounded-full mt-3 relative overflow-hidden">
            <div className="absolute h-full bg-[var(--accent-vivid)] left-0 top-0 transition-all duration-500" style={{ width: `${Math.min(100, ((gameState.xp % 1000) / 1000) * 100)}%` }}></div>
          </div>
          <div className="text-[0.6rem] mt-1 font-bold">{gameState.xp % 1000} / 1000 XP</div>
        </div>
      </aside>

      {/* Main Feed */}
      <main className="overflow-y-auto p-10 bg-[radial-gradient(circle_at_top_right,var(--accent-soft)_0%,transparent_40%)] relative">
"""

# Find the start of the sections: 
section_start = inner_content.find('{/* BUSINESS TAB */}')
section_end = inner_content.find('</section>') # Old closing

new_layout += inner_content[section_start:section_end] + """
      </main>

      {/* KPI Panel */}
      <aside className="bg-[var(--surface)] border-l-2 border-[var(--border)] p-6 flex flex-col gap-5 overflow-y-auto">
        <div className="flex items-center gap-3 bg-[var(--bg)] p-4 rounded-xl border-2 border-[var(--border)]">
          <img src={cmoAvatarUrl} alt="Elena Vance" className="w-12 h-12 rounded-full bg-[var(--accent-soft)] border-2 border-[var(--accent)] object-cover" referrerPolicy="no-referrer" />
          <div className="flex flex-col">
            <div className="text-[0.85rem] font-extrabold text-[var(--ink)] leading-tight">Elena Vance</div>
            <div className="text-[0.6rem] font-bold uppercase text-[var(--accent)] leading-tight mt-1">Chief Marketing Officer</div>
          </div>
        </div>

        <div className="grid gap-3">
          <div className="p-4 rounded-2xl bg-[var(--accent-soft)] border-b-4 border-[var(--border)]">
            <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)] block">Budget</span>
            <span className="text-[1.4rem] font-extrabold text-[var(--ink)] block leading-none mt-1 font-poppins">${gameState.budget.toLocaleString()}</span>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg)] border-b-4 border-[var(--border)]">
            <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)] block">Stress Index</span>
            <span className={`text-[1.4rem] font-extrabold block leading-none mt-1 font-poppins ${gameState.stress > 70 ? 'text-rose-500' : 'text-[var(--ink)]'}`}>{gameState.stress}%</span>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg)] border-b-4 border-[var(--border)] relative group">
            <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)] block">Turn</span>
            <span className="text-[1.4rem] font-extrabold text-[var(--ink)] block leading-none mt-1 font-poppins">Month {gameState.turn} ({getSeasonalityInfo(gameState.turn).q})</span>
          </div>
        </div>

        <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-3xl p-6 mt-2 shadow-[0_8px_0_var(--border)]">
          <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)]">Quarterly Outlook</span>
          <p className="text-[0.75rem] mt-2 leading-relaxed text-[var(--ink-muted)]">
            <span className="font-bold text-[var(--ink)]">{getSeasonalityInfo(gameState.turn).q}: {getSeasonalityInfo(gameState.turn).label}</span><br/>
            Demand modifiers are active for this quarter based on business type.
          </p>
        </div>

        <button 
          onClick={handleSimulate}
          disabled={loading || !canSimulate}
          className="mt-auto bg-[var(--accent-vivid)] text-white border-none p-5 rounded-2xl font-poppins font-extrabold uppercase shadow-[0_6px_0_var(--ink)] transition-transform hover:translate-y-1 active:translate-y-2 active:shadow-[0_2px_0_var(--ink)] hover:shadow-[0_4px_0_var(--ink)] disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
        >
          {loading ? 'Simulating...' : 'Run Simulation'}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
        </button>
        {simError && <div className="text-rose-500 font-bold text-xs p-2 bg-rose-100 rounded-lg mt-2">{simError}</div>}
      </aside>
    </div>
  );"""

content = content[:start_idx] + new_layout + content[end_idx:]

# Now apply variation 2 styling to the tab contents.
# 1. Backgrounds
content = content.replace('bg-[var(--surface)] border-[3px] border-[var(--ink)]', 'bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)]')
content = content.replace('shadow-[4px_4px_0_var(--ink)]', 'shadow-[0_8px_0_var(--border)]')
content = content.replace('border-[3px] border-[var(--ink)]', 'border-2 border-[var(--border)]')
content = content.replace('border-2 border-[var(--ink)]', 'border-2 border-[var(--border)]')
content = content.replace('border-[var(--ink)]', 'border-[var(--border)]')
content = content.replace('bg-[var(--tertiary)]', 'bg-[var(--accent-soft)]')
content = content.replace('text-[var(--primary)]', 'text-[var(--accent-vivid)]')
content = content.replace('bg-[var(--primary)] text-[var(--ink)]', 'bg-[var(--accent-soft)] text-[var(--ink)]')
content = content.replace('bg-[var(--primary)]', 'bg-[var(--accent-vivid)]')

# Some specific elements inside the tabs
content = content.replace('className="input-box"', 'className="text-input"')
content = content.replace('className="label-meta"', 'className="meta-label"')
content = content.replace('className="label-meta ', 'className="meta-label ')

with open("src/App.tsx", "w") as f:
    f.write(content)
print("done")
