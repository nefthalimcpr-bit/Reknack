with open("src/App.tsx", "r") as f:
    content = f.read()

# 1. Change section overflow-hidden to overflow-y-auto
content = content.replace(
    '<section className="bg-[var(--surface)] border-[3px] border-[var(--ink)] rounded-3xl flex flex-col overflow-hidden shadow-[8px_8px_0_var(--tertiary)]">',
    '<section className="bg-[var(--surface)] border-[3px] border-[var(--ink)] rounded-3xl flex flex-col overflow-y-auto shadow-[8px_8px_0_var(--tertiary)] relative p-4">'
)

# 2. Extract the Review Tab and CMO Briefing from the old file.
# Actually, I can just write the string for the Review tab manually, it's not that big.
review_tab = """
              {/* REVIEW TAB */}
              {activeTab === 'Review' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="bg-[var(--surface)] border-[3px] border-[var(--ink)] rounded-[20px] p-6 shadow-[4px_4px_0_var(--ink)]">
                    <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest mb-4">Resource Verification</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="label-meta mb-2">Focus Hours</div>
                        <div className="text-[1.75rem] font-poppins font-extrabold text-[var(--primary)]">{currentHours} / {maxAvailableHours}</div>
                      </div>
                      <div>
                        <div className="label-meta mb-2">Capital Cost</div>
                        <div className="text-[1.75rem] font-poppins font-extrabold text-[var(--accent)]">${currentCosts}</div>
                      </div>
                    </div>
                  </div>

                  {lastResult && (
                    <div className="space-y-6">
                      <div className="bg-[var(--surface)] border-[3px] border-[var(--ink)] rounded-[20px] p-6 shadow-[4px_4px_0_var(--ink)]">
                        <h4 className="text-[10px] uppercase font-bold text-[var(--ink-muted)] mb-2 tracking-widest">CMO Briefing</h4>
                        <div className="bg-[var(--bg)] rounded-xl p-4 border-[3px] border-[var(--ink)] shadow-[4px_4px_0_var(--ink)]">
                          <p className="text-sm text-[var(--ink)] font-bold mb-2">{lastResult.cmo_briefing.monthly_goal}</p>
                          <p className="text-sm text-[var(--ink)] leading-relaxed mb-4">{lastResult.cmo_briefing.feedback_and_encouragement}</p>
                          <div className="bg-[var(--tertiary)] p-3 rounded-lg border-2 border-[var(--ink)] text-sm text-[var(--ink)]">
                            <span className="font-bold">Strategic Insight: </span>
                            {lastResult.cmo_briefing.strategic_insight}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
"""

# Let's use regex to replace from Review Tab to the end of the section 
import re

pattern = r"\{\/\* REVIEW TAB \*\/\}.*?<\/section>"
# Wait, I don't have </section> yet at that point, the original file has:
#               {/* REVIEW TAB */}
# ... up to line 1154 which I replaced with </section>

content = re.sub(r"\{\/\* REVIEW TAB \*\/\}.*?<\/section>", review_tab, content, flags=re.DOTALL)

with open("src/App.tsx", "w") as f:
    f.write(content)
print("done")
