import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

helper_fn = """function getSeasonalityInfo(month: number) {
  const m = ((month - 1) % 12) + 1; // 1-12
  if (m >= 1 && m <= 3) return { q: "Q1", label: "New Year, New Start" };
  if (m >= 4 && m <= 6) return { q: "Q2", label: "Steady Momentum & Pre-Summer" };
  if (m >= 7 && m <= 9) return { q: "Q3", label: "Summer Slowdown & Back-to-School" };
  return { q: "Q4", label: "Golden Quarter / Holiday Surge" };
}"""

# Inject before `function App()`
content = re.sub(r'export default function App\(\) \{', helper_fn + '\n\nexport default function App() {', content)

with open('src/App.tsx', 'w') as f:
    f.write(content)
