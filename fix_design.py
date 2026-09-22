import re

with open("src/index.css", "w") as f:
    f.write("""@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;800&family=Inter:wght@400;500;700&family=Space+Mono&display=swap');
@import "tailwindcss";

:root {
  --bg: #F8FAF9;
  --surface: #FFFFFF;
  --ink: #183A27;
  --accent: #429E69;
  --accent-soft: #C5E7D0;
  --accent-vivid: #61BD72;
  --muted: #8CCFA8;
  --border: rgba(24, 58, 39, 0.1);
  --ink-muted: rgba(24, 58, 39, 0.6);
  --ink-faint: rgba(24, 58, 39, 0.1);
  --primary: #61BD72;
  --tertiary: #C5E7D0;
}

html, body, #root {
  height: 100%;
  margin: 0;
  background-color: var(--bg);
  color: var(--ink);
  font-family: 'Inter', sans-serif;
  overflow: hidden;
}

h1, h2, h3, h4, h5, h6, .font-poppins {
  font-family: 'Poppins', sans-serif;
}

.font-mono-code, .meta-label, .label-meta {
  font-family: 'Space Mono', monospace;
}

.meta-label {
    font-size: 0.7rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--accent);
    font-weight: 700;
    margin-bottom: 8px;
    display: block;
}

.section-title {
    font-size: 1.5rem;
    font-weight: 800;
    margin-bottom: 16px;
    color: var(--ink);
    font-family: 'Poppins', sans-serif;
}

/* Scrollbar */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: var(--muted); }
""")

with open("src/App.tsx", "r") as f:
    content = f.read()

# I will replace the main layout structure
# Find the start of the return statement
start_idx = content.find('return (') + len('return (')
end_idx = content.rfind(');')

main_content = content[start_idx:end_idx]

# Let's write a python script that will just replace the specific sections
