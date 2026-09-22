import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

# Add a helper function to get Quarter and seasonality
helper_fn = """function getSeasonalityInfo(month: number) {
  const m = ((month - 1) % 12) + 1; // 1-12
  if (m >= 1 && m <= 3) return { q: "Q1", label: "New Year, New Start" };
  if (m >= 4 && m <= 6) return { q: "Q2", label: "Steady Momentum & Pre-Summer" };
  if (m >= 7 && m <= 9) return { q: "Q3", label: "Summer Slowdown & Back-to-School" };
  return { q: "Q4", label: "Golden Quarter / Holiday Surge" };
}"""

content = re.sub(r'const ACTIONS = \[', helper_fn + '\n\nconst ACTIONS = [', content)

# Replace the "Month {gameState.turn}" part
old_month_display = r"""<span className="text-sm font-bold text-blue-400">Month \{gameState.turn\}</span>"""
new_month_display = r"""<span className="text-sm font-bold text-blue-400 group relative">
                Month {gameState.turn} ({getSeasonalityInfo(gameState.turn).q})
                <div className="absolute hidden group-hover:block top-full right-0 mt-1 w-48 p-2 bg-slate-800 border border-slate-700 rounded text-[10px] text-slate-300 z-50">
                  <div className="font-bold text-blue-400 mb-1">{getSeasonalityInfo(gameState.turn).q}: {getSeasonalityInfo(gameState.turn).label}</div>
                  <div>Demand modifiers are active for this quarter based on business type.</div>
                </div>
              </span>"""

content = re.sub(old_month_display, new_month_display, content)

with open('src/App.tsx', 'w') as f:
    f.write(content)
