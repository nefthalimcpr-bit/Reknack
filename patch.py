import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

# Replace handleSimulate
new_handleSimulate = """  const handleSimulate = async () => {
    setLoading(true);
    setSimError(null);
    try {
      const allAvailableActions = [...ACTIONS, ...gameState.advancedActions];
      const payload = {
        turn: gameState.turn,
        victoryPoints: gameState.victoryPoints,
        stress: gameState.stress,
        businessPrompt,
        stats: effectiveStats,
        team: gameState.hiredTeam.map(id => TEAM_MEMBERS.find(t => t.id === id)?.name),
        activeOffers: catalog.filter(c => c.isActive),
        goals: gameState.goals,
        actions: selectedActions.map(id => allAvailableActions.find(a => a.id === id)?.name),
        tools: selectedTools.map(id => TOOLS.find(t => t.id === id)?.name),
        segments: selectedSegments.map(id => SEGMENTS.find(s => s.id === id)?.name),
        wellnessLevel,
        wellnessCost,
        resources: { hours: currentHours, budget: currentCosts }
      };

      const response = await fetch('/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      
      if (!response.ok) throw new Error('Simulation failed');
      const data: import('./types').SimulationResults = await response.json();
      
      if (data.execution_status && !data.execution_status.success) {
        setSimError(data.execution_status.error_message || 'Execution rejected.');
        setLoading(false);
        return;
      }

      setLastResult(data);
      setWellnessLevel(0);
      
      setTrendData(prev => {
        const newData = [...prev, {
          name: `M${gameState.turn}`,
          revenue: data.simulation_results.metrics.total_revenue,
          conversionRate: Number((data.simulation_results.metrics.conversion_rate * 100).toFixed(1))
        }];
        return newData.slice(-5);
      });
      
      setGameState(prev => {
        const statPointsEarned = data.simulation_results.gamification.stat_points_available || 0;
        
        return {
          ...prev,
          budget: data.simulation_results.resource_state.remaining_budget,
          stress: Math.max(0, Math.min(100, data.simulation_results.resource_state.stress_index)),
          xp: prev.xp + data.simulation_results.gamification.xp_earned,
          turn: prev.turn + 1,
          unallocatedStats: prev.unallocatedStats + statPointsEarned,
          kpis: {
            ...prev.kpis,
            revenue: data.simulation_results.metrics.total_revenue,
            mqls: data.simulation_results.metrics.leads_generated,
          }
        };
      });
    } catch (error) {
      console.error(error);
      setSimError('Simulation failed: AI Rate Limit or Backend Error. Please try again in 30 seconds.');
    } finally {
      setLoading(false);
    }
  };"""

content = re.sub(r'  const handleSimulate = async \(\) => \{.*?    \} finally \{\n      setLoading\(false\);\n    \}\n  \};', new_handleSimulate, content, flags=re.DOTALL)


# Replace Review Tab Rendering
new_review_tab = """                  {/* Metrics */}
                  <div className="relative bg-slate-900/40 rounded-3xl border border-white/5 p-6">
                    <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                      <div className="absolute top-0 left-0 w-full h-full opacity-20" style={{ backgroundImage: 'radial-gradient(#3b82f6 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>
                    </div>
                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-[0.2em] mb-6 relative z-10 text-center">Market Reaction Metrics</h3>
                    
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 relative z-20">
                      <div className="bg-black/40 p-4 rounded-2xl border border-white/5 flex flex-col items-center text-center relative group">
                        <div className="flex items-center gap-1.5 cursor-help">
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Revenue</p>
                          <div className="w-3.5 h-3.5 rounded-full border border-slate-600 text-slate-400 flex items-center justify-center text-[9px]">?</div>
                        </div>
                        <p className="text-2xl font-light text-emerald-400 mt-1">${lastResult.simulation_results.metrics.total_revenue.toLocaleString()}</p>
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 p-2.5 bg-slate-800 text-slate-300 text-[11px] leading-relaxed rounded-xl border border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-2xl z-50">
                          Total income generated this turn.
                        </div>
                      </div>
                      
                      <div className="bg-black/40 p-4 rounded-2xl border border-white/5 flex flex-col items-center text-center relative group">
                        <div className="flex items-center gap-1.5 cursor-help">
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Leads Gen</p>
                          <div className="w-3.5 h-3.5 rounded-full border border-slate-600 text-slate-400 flex items-center justify-center text-[9px]">?</div>
                        </div>
                        <p className="text-2xl font-light text-blue-400 mt-1">{lastResult.simulation_results.metrics.leads_generated.toLocaleString()}</p>
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 p-2.5 bg-slate-800 text-slate-300 text-[11px] leading-relaxed rounded-xl border border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-2xl z-50">
                          Marketing Qualified Leads acquired this turn.
                        </div>
                      </div>
                      
                      <div className="bg-black/40 p-4 rounded-2xl border border-white/5 flex flex-col items-center text-center relative group">
                        <div className="flex items-center gap-1.5 cursor-help">
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Conv. Rate</p>
                          <div className="w-3.5 h-3.5 rounded-full border border-slate-600 text-slate-400 flex items-center justify-center text-[9px]">?</div>
                        </div>
                        <p className="text-2xl font-light text-indigo-400 mt-1">{(lastResult.simulation_results.metrics.conversion_rate * 100).toFixed(1)}%</p>
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 p-2.5 bg-slate-800 text-slate-300 text-[11px] leading-relaxed rounded-xl border border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-2xl z-50">
                          The percentage of leads that converted into paying customers.
                        </div>
                      </div>
                      
                      <div className="bg-black/40 p-4 rounded-2xl border border-white/5 flex flex-col items-center text-center relative group">
                        <div className="flex items-center gap-1.5 cursor-help">
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">CAC</p>
                          <div className="w-3.5 h-3.5 rounded-full border border-slate-600 text-slate-400 flex items-center justify-center text-[9px]">?</div>
                        </div>
                        <p className="text-2xl font-light text-amber-400 mt-1">${lastResult.simulation_results.metrics.customer_acquisition_cost.toFixed(2)}</p>
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 p-2.5 bg-slate-800 text-slate-300 text-[11px] leading-relaxed rounded-xl border border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-2xl z-50">
                          Customer Acquisition Cost.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CMO Briefing */}
                  <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
                    <div className="bg-indigo-950/40 border-b border-white/10 px-6 py-4 flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-500/50 flex items-center justify-center text-indigo-300 font-bold text-lg">
                          EV
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-white">{lastResult.cmo_briefing.from}</h3>
                          <p className="text-[10px] text-indigo-300 uppercase tracking-wider">{lastResult.cmo_briefing.channel}</p>
                        </div>
                      </div>
                      <div className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/70 font-medium">
                        {lastResult.cmo_briefing.subject_or_header}
                      </div>
                    </div>
                    
                    <div className="p-6 space-y-6">
                      <div>
                        <h4 className="text-[10px] uppercase font-bold text-slate-500 mb-2 tracking-widest">Monthly Goal & Priority</h4>
                        <div className="bg-black/30 rounded-xl p-4 border border-white/5">
                          <p className="text-sm text-slate-300 font-medium mb-2">{lastResult.cmo_briefing.monthly_goal}</p>
                          <p className="text-xs text-slate-400 italic">Priority: {lastResult.cmo_briefing.target_priority}</p>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-[10px] uppercase font-bold text-slate-500 mb-2 tracking-widest">Feedback & Strategic Insight</h4>
                        <div className="bg-black/30 rounded-xl p-4 border border-white/5 space-y-4">
                          <p className="text-sm text-slate-300 leading-relaxed">{lastResult.cmo_briefing.feedback_and_encouragement}</p>
                          <div className="h-px w-full bg-white/5" />
                          <p className="text-sm text-indigo-200 leading-relaxed"><span className="font-bold text-indigo-400 mr-2">Insight:</span>{lastResult.cmo_briefing.strategic_insight}</p>
                        </div>
                      </div>

                      <div className="bg-indigo-900/20 border border-indigo-500/30 rounded-xl p-5 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />
                        <h4 className="text-[10px] uppercase font-bold text-indigo-400 mb-2 tracking-widest flex items-center gap-2">
                          <Brain size={14} /> Active Recall Challenge
                        </h4>
                        <p className="text-sm text-indigo-100 leading-relaxed">
                          {lastResult.cmo_briefing.active_recall_challenge}
                        </p>
                        
                        <div className="mt-4 pt-4 border-t border-indigo-500/20">
                           <button onClick={() => {
                             // Handle active recall logic here
                             setGameState(prev => ({
                               ...prev,
                               unallocatedStats: prev.unallocatedStats + 1
                             }));
                             alert("Challenge Complete! +1 Stat Point Awarded.");
                           }} className="bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold py-2 px-4 rounded-lg transition-colors">
                             Complete Challenge (+1 Stat Point)
                           </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
"""

content = re.sub(r'                  \{\/\* Metrics \*\/}.*?  \);\n\}', new_review_tab, content, flags=re.DOTALL)

with open('src/App.tsx', 'w') as f:
    f.write(content)

