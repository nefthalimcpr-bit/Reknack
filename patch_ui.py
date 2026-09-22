import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

new_feedback_section = """                  </div>

                  {/* Customer Feedback */}
                  {lastResult.simulation_results.customer_feedback_samples && lastResult.simulation_results.customer_feedback_samples.length > 0 && (
                    <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
                      <div className="bg-white/5 border-b border-white/10 px-5 py-4">
                        <h3 className="text-[11px] font-bold text-blue-400 uppercase tracking-widest">Customer Insights & State Transitions</h3>
                      </div>
                      <div className="divide-y divide-white/5 p-2">
                        {lastResult.simulation_results.customer_feedback_samples.map((feedback, idx) => (
                          <div key={idx} className="flex items-start gap-3 p-4 bg-black/20 rounded-xl border border-transparent hover:border-white/5 hover:bg-black/40 transition-colors m-2">
                            <div className={`w-8 h-8 rounded-full flex-shrink-0 border flex items-center justify-center text-[10px] font-bold ${
                              feedback.action_taken.toLowerCase().includes('bought') || feedback.action_taken.toLowerCase().includes('positive') || feedback.action_taken.toLowerCase().includes('satisfied')
                                ? 'bg-emerald-900/40 border-emerald-500/50 text-emerald-400'
                                : feedback.action_taken.toLowerCase().includes('churn') || feedback.action_taken.toLowerCase().includes('negative')
                                ? 'bg-rose-900/40 border-rose-500/50 text-rose-400'
                                : 'bg-slate-800 border-blue-500/50 text-slate-300'
                            }`}>
                              {feedback.avatar.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className={`text-[10px] font-bold ${
                                  feedback.action_taken.toLowerCase().includes('bought') || feedback.action_taken.toLowerCase().includes('positive') || feedback.action_taken.toLowerCase().includes('satisfied')
                                    ? 'text-emerald-400'
                                    : feedback.action_taken.toLowerCase().includes('churn') || feedback.action_taken.toLowerCase().includes('negative')
                                    ? 'text-rose-400'
                                    : 'text-blue-400'
                                }`}>{feedback.avatar}</span>
                                <span className="text-[10px] text-slate-500">&bull;</span>
                                <span className="text-[10px] text-slate-400 uppercase tracking-wide">{feedback.segment}</span>
                                <span className="text-[10px] text-slate-500">&bull;</span>
                                <span className="text-[10px] text-slate-500 uppercase tracking-wide">{feedback.action_taken}</span>
                              </div>
                              <p className="text-[11px] text-slate-400 leading-tight italic">"{feedback.reasoning}"</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>"""

content = re.sub(r'                  </div>\n                </motion.div>', new_feedback_section, content)

with open('src/App.tsx', 'w') as f:
    f.write(content)
