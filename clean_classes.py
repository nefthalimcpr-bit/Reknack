import re

with open("src/App.tsx", "r") as f:
    content = f.read()

content = content.replace('shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] rounded-2xl shadow-[0_8px_0_var(--border)]', 'shadow-[0_8px_0_var(--border)] rounded-2xl')
content = content.replace('border-2 border-[var(--border)] border-2 border-[var(--border)]', 'border-2 border-[var(--border)]')

with open("src/App.tsx", "w") as f:
    f.write(content)
print("Cleaned!")
