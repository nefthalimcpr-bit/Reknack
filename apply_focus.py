import re

with open("src/App.tsx", "r") as f:
    content = f.read()

# 1. Clean up duplicate borders
content = content.replace('border-2 border-[var(--border)] border-2 border-[var(--border)]', 'border-2 border-[var(--border)]')

# 2. Fix the rows in Current KPIs and Goals (removing borders to match border-width: 0 and border-style: none)
content = content.replace('border-b border-[var(--border)] pb-2', 'pb-2')
content = content.replace('border-b border-2 border-[var(--border)] pb-2', 'pb-2')

# 3. Change the background of Quarterly Outlook card
# Find: <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-3xl p-6 mt-2 shadow-[0_8px_0_var(--border)]">
# Replace: <div className="bg-[#b9ffe7] border-2 border-[var(--border)] rounded-3xl p-6 mt-2 shadow-[0_8px_0_var(--border)]">
content = content.replace(
    '<div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-3xl p-6 mt-2 shadow-[0_8px_0_var(--border)]">',
    '<div className="bg-[#b9ffe7] border-2 border-[var(--border)] rounded-3xl p-6 mt-2 shadow-[0_8px_0_var(--border)]">'
)

with open("src/App.tsx", "w") as f:
    f.write(content)
print("Changes applied!")
