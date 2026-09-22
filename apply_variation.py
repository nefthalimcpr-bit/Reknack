import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

# Replace Backgrounds
content = content.replace('bg-[#0a0a0c]', 'bg-[var(--bg)]')
content = content.replace('bg-[radial-gradient(circle_at_50%_0%,rgba(30,58,138,0.15)_0%,rgba(0,0,0,0)_50%)]', 'bg-[var(--bg)]')
content = content.replace('bg-white/2', 'bg-[var(--surface)]')
content = content.replace('bg-white/5', 'bg-[var(--surface)]')
content = content.replace('bg-white/10', 'bg-[var(--tertiary)]')
content = content.replace('bg-black/40', 'bg-[var(--surface)]')
content = content.replace('bg-black/20', 'bg-[var(--surface)]')
content = content.replace('bg-black/60', 'bg-[var(--surface)]')
content = content.replace('bg-slate-800', 'bg-[var(--surface)]')

# Replace Borders
content = re.sub(r'border-white/5|border-white/10|border-white/20|border-slate-700', 'border-[3px] border-[var(--ink)]', content)

# Replace Texts
content = re.sub(r'text-slate-100|text-slate-200|text-slate-300|text-white', 'text-[var(--ink)]', content)
content = re.sub(r'text-slate-400|text-slate-500', 'text-[var(--ink-muted)]', content)
content = re.sub(r'text-blue-300|text-blue-400|text-indigo-400', 'text-[var(--accent)]', content)
content = re.sub(r'text-blue-500|text-blue-600', 'text-[var(--primary)]', content)
content = re.sub(r'text-emerald-300|text-emerald-400|text-emerald-500', 'text-[var(--primary)]', content)

# Replace Background colors for active/highlight elements
content = re.sub(r'bg-blue-600/20|bg-blue-900/10|bg-blue-900/20', 'bg-[var(--accent)] text-[var(--surface)]', content)
content = re.sub(r'bg-blue-500/20|bg-emerald-900/20|bg-emerald-900/40|bg-amber-500/20|bg-rose-900/40', 'bg-[var(--tertiary)] text-[var(--ink)]', content)

content = re.sub(r'bg-blue-500|bg-blue-600', 'bg-[var(--primary)] text-[var(--ink)]', content)
content = re.sub(r'bg-emerald-500', 'bg-[var(--primary)] text-[var(--ink)]', content)

# Replace Gradients
content = re.sub(r'bg-gradient-to-br from-blue-600 to-indigo-700', 'bg-[var(--primary)] border-[3px] border-[var(--ink)] shadow-[4px_4px_0_var(--ink)]', content)
content = re.sub(r'text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-200', 'text-[var(--ink)]', content)

# Add shadows to cards
content = content.replace('shadow-[0_4px_20px_rgba(0,0,0,0.4)]', 'border-b-[3px] border-[var(--ink)]')
content = content.replace('shadow-lg shadow-blue-500/20', '')
content = content.replace('shadow-[0_0_10px_rgba(37,99,235,0.2)]', 'shadow-[4px_4px_0_var(--ink)]')
content = content.replace('shadow-[0_0_10px_rgba(37,99,235,0.4)]', 'shadow-[4px_4px_0_var(--ink)]')
content = content.replace('shadow-[0_0_15px_rgba(37,99,235,0.5)]', 'shadow-[6px_6px_0_var(--ink)]')
content = content.replace('shadow-[0_0_8px_rgba(59,130,246,0.8)]', '')

# Replace some structural borders and rounded
content = content.replace('border ', 'border-[3px] border-[var(--ink)] ')
content = content.replace('rounded-xl', 'rounded-2xl shadow-[4px_4px_0_var(--ink)]')
content = content.replace('rounded-lg', 'rounded-xl')

with open('src/App.tsx', 'w') as f:
    f.write(content)
print("Replaced!")
