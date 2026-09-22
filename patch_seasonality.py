import re

with open('server.ts', 'r') as f:
    content = f.read()

new_section = r"""4. Seasonality & Market Demand Drivers
The simulation engine applies real-world quarterly demand modifiers depending on whether the product is Direct-to-Consumer (D2C) Retail or B2B / Professional Services. Note: The game uses a turn-based system where 1 Turn = 1 Month. Q1 = Turns 1-3, Q2 = Turns 4-6, Q3 = Turns 7-9, Q4 = Turns 10-12.

[Base Demand] × [Quarterly Seasonality Modifier] × [Content Engagement Index] = [Active Monthly Market Size]

Q1 (Jan-Mar / Turns 1-3): "New Year, New Start"
- D2C Retail: Post-holiday slump (-15% volume). High demand for fitness, organization, and self-improvement.
- B2B / Services: Peak budget allocation (+25% volume). High demand for new tools and annual contracts.

Q2 (Apr-Jun / Turns 4-6): "Steady Momentum & Pre-Summer"
- D2C Retail: Moderate growth (+10% volume). Spring sales, outdoor gear, lifestyle upgrades.
- B2B / Services: Mid-year evaluations; steady contract renewals (+5% volume).

Q3 (Jul-Sep / Turns 7-9): "Summer Slowdown & Back-to-School"
- D2C Retail: Mixed demand. High surge in Back-to-School / Fall drops (+20%); slump in general retail (-10%).
- B2B / Services: Summer holiday lull (-20% deal velocity). Extended consideration cycles.

Q4 (Oct-Dec / Turns 10-12): "Golden Quarter / Holiday Surge"
- D2C Retail: Peak Q4 surge (+50% to +100% ad costs and buyer demand). BFCM (Black Friday Cyber Monday) dominance.
- B2B / Services: End-of-year budget drain (+30% close rate on remaining fiscal budgets).

### CORE ENGINE LAWS & CMO ROLE"""

# Replace the "### CORE ENGINE LAWS & CMO ROLE" heading to inject our new section right before it
content = re.sub(r'### CORE ENGINE LAWS & CMO ROLE', new_section, content)

with open('server.ts', 'w') as f:
    f.write(content)
