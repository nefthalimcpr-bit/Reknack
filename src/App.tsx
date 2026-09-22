import React, { useState, useMemo } from 'react';
import { Brain, CircleDollarSign, Clock, TrendingUp, Zap, Target, Lock, Unlock, Heart, AlertCircle } from 'lucide-react';
import { SimulationResults, GameState, CatalogItem } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { ACTIONS, TOOLS, SEGMENTS, TEAM_MEMBERS } from './data';
import { getFeedbackResolution } from './utils';
import { ComposedChart, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

import cmoAvatarUrl from './assets/images/cmo_avatar.jpg';
import teammate1Url from './assets/images/teammate_1.jpg';
import teammate2Url from './assets/images/teammate_2.jpg';
import advertisingIconUrl from './assets/images/advertising_icon.jpg';
import { GrowthAnalyticsEngine } from './components/GrowthAnalyticsEngine';
import { OnePageMarketingFramework } from './components/OnePageMarketingFramework';

const TABS = ['One-Page Framework', 'Analytics & Sandbox', 'Business', 'Stats', 'Team', 'Catalog', 'Profiles', 'Actions', 'Tools', 'Review'];
const MAX_HOURS = 160;

function getSeasonalityInfo(month: number) {
  const m = ((month - 1) % 12) + 1; // 1-12
  if (m >= 1 && m <= 3) return { q: "Q1", label: "New Year, New Start" };
  if (m >= 4 && m <= 6) return { q: "Q2", label: "Steady Momentum & Pre-Summer" };
  if (m >= 7 && m <= 9) return { q: "Q3", label: "Summer Slowdown & Back-to-School" };
  return { q: "Q4", label: "Golden Quarter / Holiday Surge" };
}

interface MonthlyMetricsTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    dataKey: string;
    color?: string;
    payload: {
      name: string;
      revenue: number;
      conversionRate: number;
      [key: string]: any;
    };
  }>;
  label?: string | number;
}

function MonthlyMetricsTooltip({ active, payload, label }: MonthlyMetricsTooltipProps) {
  if (!active || !payload || !payload.length) {
    return null;
  }

  const rowData = (payload[0]?.payload || {}) as { name?: string; revenue?: number; conversionRate?: number };
  const monthName = label ?? rowData.name;
  const revenue = rowData.revenue ?? payload.find(p => p.dataKey === 'revenue')?.value ?? 0;
  const conversionRate = rowData.conversionRate ?? payload.find(p => p.dataKey === 'conversionRate')?.value ?? 0;

  return (
    <div className="bg-[var(--surface)] p-3.5 rounded-2xl border-2 border-[var(--border)] shadow-[0_12px_24px_rgba(24,58,39,0.15)] min-w-[210px] pointer-events-none z-50">
      <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-[var(--border)]">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] font-poppins">
          Monthly Data Point
        </span>
        <span className="font-mono text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--ink)]">
          {monthName}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#429E69] ring-2 ring-[#429E69]/20 inline-block"></span>
            <span className="text-xs font-semibold text-[var(--ink)]">Revenue</span>
          </div>
          <span className="font-mono text-xs font-extrabold text-[#183A27]">
            ${Number(revenue).toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] ring-2 ring-[#2563EB]/20 inline-block"></span>
            <span className="text-xs font-semibold text-[var(--ink)]">Conversion Rate</span>
          </div>
          <span className="font-mono text-xs font-extrabold text-[#2563EB]">
            {Number(conversionRate).toFixed(1)}%
          </span>
        </div>
      </div>

      <div className="mt-2.5 pt-2 border-t border-[var(--border)] flex items-center justify-between text-[9px] text-[var(--ink-muted)]">
        <span>Timeline Milestone</span>
        <span className="font-bold text-[var(--accent)]">● Verified</span>
      </div>
    </div>
  );
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>({ 
    budget: 15000, xp: 0, turn: 1, stress: 15, unlockedTools: [],
    insightLevels: { gen_z: 1, millennials: 1, gen_x: 1, boomers: 1, b2b: 1 },
    goals: { oneMonth: null, threeMonth: null },
    kpis: { revenue: 0, mqls: 0, satisfaction: 0 },
    victoryPoints: 0,
    toolTiers: {},
    toolDiscounts: [],
    hiredTeam: [],
    freelanceHours: 0,
    advancedActions: [],
    unallocatedStats: 0
  });
  const [activeTab, setActiveTab] = useState('One-Page Framework');
  const [loading, setLoading] = useState(false);
  const [simError, setSimError] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<SimulationResults | null>(null);

  const [trendData, setTrendData] = useState([
    { name: 'M-4', revenue: 4200, conversionRate: 1.8 },
    { name: 'M-3', revenue: 5100, conversionRate: 2.1 },
    { name: 'M-2', revenue: 7800, conversionRate: 3.2 },
    { name: 'M-1', revenue: 9500, conversionRate: 3.8 },
    { name: 'M0', revenue: 12000, conversionRate: 4.5 },
  ]);

  // Form States
  const [businessPrompt, setBusinessPrompt] = useState('A B2B SaaS platform designed to help remote teams collaborate on design projects seamlessly.');
  const [stats, setStats] = useState({ strategy: 2, technical: 1, creativity: 1, persuasion: 1 });
  const [catalog, setCatalog] = useState<CatalogItem[]>([
    { 
      id: '1', name: 'Pro Subscription', price: 49, description: 'All-in-one workspace with unlimited projects.', type: 'core', seasonality: 'Steady year-round', promoBudget: 0, isActive: true,
      demandCurve: [70, 75, 80, 85, 80, 75, 70, 75, 80, 90, 95, 85],
      improvements: [
        { id: 'q1', name: 'UI/UX Overhaul', cost: 1000, isUnlocked: false, desc: 'Increases base conversion rate.' },
        { id: 'q2', name: 'Faster Onboarding', cost: 500, isUnlocked: false, desc: 'Reduces early churn.' }
      ],
      promotions: [
        { id: 'p1', type: 'discount', name: '20% Off Annual', cost: 0, isActive: false, desc: 'Converts monthly users to annual.' }
      ]
    },
    { 
      id: '2', name: 'Enterprise Setup', price: 999, description: 'Done-for-you migration and training.', type: 'core', seasonality: 'High in Q1 & Q3', promoBudget: 0, isActive: false,
      demandCurve: [95, 90, 80, 60, 50, 60, 85, 95, 100, 70, 60, 80],
      improvements: [],
      promotions: [
        { id: 'p2', type: 'event', name: 'Free Live Demo', cost: 200, isActive: false, desc: 'Boosts B2B leads.' }
      ]
    },
    { 
      id: '3', name: 'Priority Support', price: 19, description: '24/7 Slack connect', type: 'addon', seasonality: 'Steady year-round', promoBudget: 0, isActive: false,
      demandCurve: [50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50],
      improvements: [],
      promotions: []
    }
  ]);
  
  const [newOffer, setNewOffer] = useState<Partial<CatalogItem>>({
    name: '', price: 0, description: '', type: 'core', seasonality: '', promoBudget: 0, demandCurve: [50,50,50,50,50,50,50,50,50,50,50,50], improvements: [], promotions: []
  });
  
  // Selection States
  const [selectedActions, setSelectedActions] = useState<string[]>([]);
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [selectedSegments, setSelectedSegments] = useState<string[]>([]);
  const [wellnessLevel, setWellnessLevel] = useState<number>(0);

  const teamSize = 1 + gameState.hiredTeam.length;
  const wellnessCost = wellnessLevel * 10 * teamSize;

  // Calculated Resources
  const effectiveStats = useMemo(() => {
    const base = { ...stats };
    gameState.hiredTeam.forEach(tId => {
      const member = TEAM_MEMBERS.find(m => m.id === tId);
      if (member && member.stats) {
        Object.entries(member.stats).forEach(([k, v]) => {
          base[k as keyof typeof base] += v;
        });
      }
    });
    return base;
  }, [stats, gameState.hiredTeam]);

  const currentCosts = useMemo(() => {
    let cost = 0;
    
    // Add promo budgets of active catalog items
    catalog.filter(c => c.isActive).forEach(c => {
      cost += (c.promoBudget || 0);
    });
    
    // Add team member costs
    gameState.hiredTeam.forEach(tId => {
      const member = TEAM_MEMBERS.find(m => m.id === tId);
      if (member) {
        cost += member.cost;
      }
    });
    
    // Calculate tools cost with discounts
    selectedTools.forEach(tId => {
      const tool = TOOLS.find(x => x.id === tId);
      if (tool) {
        const isDiscounted = gameState.toolDiscounts.includes(tId);
        cost += isDiscounted ? Math.floor(tool.cost * 0.5) : tool.cost;
      }
    });
    
    // Calculate actions cost including advanced actions
    const allAvailableActions = [...ACTIONS, ...gameState.advancedActions];
    selectedActions.forEach(aId => {
      const action = allAvailableActions.find(x => x.id === aId);
      if (action) {
        cost += action.cost;
      }
    });
    
    return cost;
  }, [selectedActions, selectedTools, gameState.toolDiscounts, gameState.advancedActions, catalog, gameState.hiredTeam]);

  const currentHours = useMemo(() => {
    let hrs = 0;
    const allAvailableActions = [...ACTIONS, ...gameState.advancedActions];
    
    selectedActions.forEach(aId => {
      const action = allAvailableActions.find(x => x.id === aId);
      if (!action) return;
      
      let baseHrs = action.baseHours;
      const appliedTools = selectedTools.map(tId => TOOLS.find(x => x.id === tId)!).filter(t => t.reduces.includes(aId));
      let reduction = 1;
      
      appliedTools.forEach(t => {
        const tier = gameState.toolTiers[t.id] || 1;
        const actualReduction = tier > 1 ? Math.min(0.9, t.hoursReduction * 1.5) : t.hoursReduction;
        reduction *= (1 - actualReduction);
      });
      
      hrs += Math.round(baseHrs * reduction);
    });
    
    hrs += wellnessCost;
    return hrs;
  }, [selectedActions, selectedTools, gameState.toolTiers, gameState.advancedActions, wellnessCost]);

  const maxAvailableHours = MAX_HOURS + gameState.freelanceHours + gameState.hiredTeam.reduce((acc, tId) => {
    return acc + (TEAM_MEMBERS.find(m => m.id === tId)?.hoursProvided || 0);
  }, 0);
  const canSimulate = businessPrompt.length > 10 && currentHours <= maxAvailableHours && gameState.budget >= currentCosts && selectedSegments.length > 0;

  const updateStat = (key: keyof typeof stats) => {
    if (gameState.unallocatedStats <= 0) return;
    if (stats[key] >= 20) return;
    setStats(prev => ({ ...prev, [key]: prev[key] + 1 }));
    setGameState(prev => ({ ...prev, unallocatedStats: prev.unallocatedStats - 1 }));
  };

  const handleSimulate = async () => {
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
  };

  const toggleSelection = (id: string, list: string[], setList: (v: string[]) => void) => {
    if (list.includes(id)) {
      setList(list.filter(x => x !== id));
    } else {
      setList([...list, id]);
    }
  };

  return (
    <div className="grid grid-cols-[240px_1fr_320px] h-screen w-full bg-[var(--bg)] text-[var(--ink)] font-sans">
      
      {/* Sidebar Navigation */}
      <aside className="bg-[var(--surface)] border-r-2 border-[var(--border)] flex flex-col justify-between p-6 overflow-y-auto">
        <div className="flex flex-col">
          <div className="pb-8">
            <div className="bg-[var(--ink)] text-white px-2 py-1 rounded-md font-poppins font-extrabold italic text-xl inline-block">REKNACK</div>
            <p className="text-[0.65rem] font-extrabold opacity-60 mt-1 tracking-wider uppercase">MARKETING SIM V2.4</p>
          </div>
          <nav className="flex flex-col gap-2">
            {TABS.map(tab => {
              const isActive = activeTab === tab;
              const hasWarning = tab === 'Review' && (currentHours > MAX_HOURS || currentHours < MAX_HOURS * 0.7);
              return (
                <button 
                  key={tab} 
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-[0.85rem] transition-all relative ${
                    isActive 
                      ? 'bg-[var(--accent)] text-white shadow-[0_4px_12px_rgba(66,158,105,0.3)]' 
                      : 'text-[var(--ink)] hover:bg-[var(--accent-soft)]'
                  }`}
                >
                  {tab}
                  {hasWarning && <span className="w-2 h-2 rounded-full bg-[#FFD93D] animate-pulse ml-auto"></span>}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="pt-4">
          <div className="text-[0.7rem] font-bold uppercase text-[var(--accent)]">Experience Level {Math.floor(gameState.xp / 1000) + 1}</div>
          <div className="h-2.5 bg-[var(--border)] rounded-full mt-3 relative overflow-hidden">
            <div className="absolute h-full bg-[var(--accent-vivid)] left-0 top-0 transition-all duration-500" style={{ width: `${Math.min(100, ((gameState.xp % 1000) / 1000) * 100)}%` }}></div>
          </div>
          <div className="text-[0.6rem] mt-1 font-bold">{gameState.xp % 1000} / 1000 XP</div>
        </div>
      </aside>

      {/* Main Feed */}
      <main className="overflow-y-auto p-10 bg-[radial-gradient(circle_at_top_right,var(--accent-soft)_0%,transparent_40%)] relative">
        {/* ONE-PAGE MARKETING FRAMEWORK TAB */}
        {activeTab === 'One-Page Framework' && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <OnePageMarketingFramework
              gameState={gameState}
              stats={stats}
              effectiveStats={effectiveStats}
              catalog={catalog}
              selectedActions={selectedActions}
              setSelectedActions={setSelectedActions}
              selectedTools={selectedTools}
              setSelectedTools={setSelectedTools}
              businessPrompt={businessPrompt}
              onNavigateTab={(tabName) => setActiveTab(tabName)}
            />
          </div>
        )}

        {/* ALL-IN-ONE GROWTH ANALYTICS & SANDBOX SIMULATION ENGINE */}
        {activeTab === 'Analytics & Sandbox' && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <GrowthAnalyticsEngine />
          </div>
        )}

        {/* BUSINESS TAB */}
        {activeTab === 'Business' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest flex items-center gap-2">
                      <Target size={16} /> Business Context
                    </h3>
                    <p className="text-xs text-[var(--ink-muted)]">Define the core business you are running in this simulation. The AI engine will adjust market responses based on this product/service.</p>
                    <textarea 
                      className="w-full h-32 bg-[var(--surface)] rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] text-[var(--ink)] text-sm p-4 focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
                      value={businessPrompt}
                      onChange={e => setBusinessPrompt(e.target.value)}
                      placeholder="e.g. A B2B SaaS platform for remote teams..."
                    />
                  </div>

                  {/* KPIs & Goals */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-2xl p-4">
                      <h4 className="text-xs font-bold text-[var(--ink)] uppercase mb-3 tracking-wider">Current KPIs (Month {gameState.turn - 1})</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center pb-2">
                          <span className="text-[10px] text-[var(--ink-muted)] uppercase font-bold">Revenue</span>
                          <span className="text-xs font-bold text-[var(--accent-vivid)]">${gameState.kpis.revenue.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center pb-2">
                          <span className="text-[10px] text-[var(--ink-muted)] uppercase font-bold">MQLs Generated</span>
                          <span className="text-xs font-bold text-[var(--accent)]">{gameState.kpis.mqls}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] text-[var(--ink-muted)] uppercase font-bold">Satisfaction Score</span>
                          <span className="text-xs font-bold text-amber-400">{gameState.kpis.satisfaction}/100</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-2xl p-4">
                      <h4 className="text-xs font-bold text-[var(--ink)] uppercase mb-3 tracking-wider">Active Goals</h4>
                      {gameState.turn <= 3 ? (
                        <div className="text-[11px] text-[var(--ink-muted)] italic flex items-center h-full pb-4">
                          Exploration Phase: No active goals for the first 3 months. Focus on finding product-market fit. Goals will be generated at the end of Month 3.
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="border-b border-2 border-[var(--border)] pb-3">
                            <div className="text-[10px] text-[var(--accent-vivid)] font-bold uppercase mb-1 tracking-wider">1-Month Target (M{gameState.turn})</div>
                            <div className="text-[10px] text-[var(--ink-muted)] mb-1">
                              Revenue: <span className="text-[var(--accent-vivid)] font-bold">${gameState.goals.oneMonth?.revenue.toLocaleString() || '0'}</span> | 
                              MQLs: <span className="text-[var(--accent)] font-bold ml-1">{gameState.goals.oneMonth?.mqls || '0'}</span>
                            </div>
                            <div className="text-[10px] text-[var(--ink-muted)] italic">{gameState.goals.oneMonth?.description}</div>
                          </div>
                          <div>
                            <div className="text-[10px] text-[var(--accent)] font-bold uppercase mb-1 tracking-wider">3-Month Target</div>
                            <div className="text-[10px] text-[var(--ink-muted)] mb-1">
                              Revenue: <span className="text-[var(--accent-vivid)] font-bold">${gameState.goals.threeMonth?.revenue.toLocaleString() || '0'}</span> | 
                              MQLs: <span className="text-[var(--accent)] font-bold ml-1">{gameState.goals.threeMonth?.mqls || '0'}</span>
                            </div>
                            <div className="text-[10px] text-[var(--ink-muted)] italic">{gameState.goals.threeMonth?.description}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Revenue & Conversion Rate Line Chart */}
                  <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-2xl p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <h4 className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider">Revenue & Conversion Trajectory</h4>
                        <p className="text-[11px] text-[var(--ink-muted)] mt-0.5">Hover over any point along the line to inspect specific monthly figures</p>
                      </div>
                      <div className="flex items-center gap-4 text-xs font-semibold">
                        <span className="flex items-center gap-1.5 text-[var(--ink)]">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#429E69]"></span> Revenue ($)
                        </span>
                        <span className="flex items-center gap-1.5 text-[var(--ink)]">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]"></span> Conversion Rate (%)
                        </span>
                      </div>
                    </div>
                    <div className="h-44 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={trendData} margin={{ top: 10, right: 15, left: -10, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(24, 58, 39, 0.08)" vertical={false} />
                          <XAxis 
                            dataKey="name" 
                            tickLine={false} 
                            axisLine={{ stroke: 'rgba(24, 58, 39, 0.15)' }} 
                            tick={{ fontSize: 11, fill: 'var(--ink-muted)', fontFamily: 'Space Mono, monospace' }}
                          />
                          <YAxis 
                            yAxisId="revenue"
                            orientation="left"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 10, fill: 'var(--ink-muted)', fontFamily: 'Space Mono, monospace' }}
                            tickFormatter={(v) => `$${v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}`}
                          />
                          <YAxis 
                            yAxisId="conversionRate"
                            orientation="right"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 10, fill: '#2563EB', fontFamily: 'Space Mono, monospace' }}
                            tickFormatter={(v) => `${v}%`}
                          />
                          <Tooltip 
                            content={<MonthlyMetricsTooltip />} 
                            cursor={{ stroke: 'rgba(24, 58, 39, 0.2)', strokeWidth: 1.5, strokeDasharray: '3 3' }}
                          />
                          <Line 
                            yAxisId="revenue"
                            type="monotone" 
                            dataKey="revenue" 
                            name="Revenue"
                            stroke="#429E69" 
                            strokeWidth={3} 
                            dot={{ r: 4, fill: '#429E69', strokeWidth: 2, stroke: '#FFFFFF' }} 
                            activeDot={{ r: 7, fill: '#429E69', stroke: '#FFFFFF', strokeWidth: 2.5 }} 
                          />
                          <Line 
                            yAxisId="conversionRate"
                            type="monotone" 
                            dataKey="conversionRate" 
                            name="Conversion Rate"
                            stroke="#2563EB" 
                            strokeWidth={2.5} 
                            strokeDasharray="5 3"
                            dot={{ r: 4, fill: '#2563EB', strokeWidth: 2, stroke: '#FFFFFF' }} 
                            activeDot={{ r: 7, fill: '#2563EB', stroke: '#FFFFFF', strokeWidth: 2.5 }} 
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              )}

              {/* STATS TAB */}
              {activeTab === 'Stats' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest">Founder Stats</h3>
                      <p className="text-xs text-[var(--ink-muted)] mt-1 max-w-sm">Earn unallocated points by achieving goals and active recall prompts. Max 20 points per base stat. Hire team members for temporary bonus stats.</p>
                    </div>
                    <div className="text-xs font-bold text-[var(--ink-muted)] bg-[var(--surface)] px-3 py-1.5 rounded-xl border-2 border-[var(--border)]">
                      Unallocated: <span className="text-[var(--accent)] font-black">{gameState.unallocatedStats}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mt-4">
                    {Object.entries(stats).map(([k, v]) => {
                      const key = k as keyof typeof stats;
                      const val = v as number;
                      const descriptions: Record<string, string> = {
                        strategy: 'Market research, funnel design, pricing models, positioning.',
                        technical: 'Tag management, CRM setup, landing page development, analytics tracking.',
                        creativity: 'Copywriting, video production, graphic assets, angle hooks.',
                        persuasion: 'Sales scripts, email copy resonance, offer packaging, negotiation.'
                      };
                      const bonus = (effectiveStats[key] || 0) - val;
                      return (
                      <div key={key} className="flex items-center justify-between p-4 bg-[var(--surface)] rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] relative overflow-hidden">
                        {val >= 20 && <div className="absolute inset-0 bg-[var(--accent-soft)] text-[var(--ink)]/5 pointer-events-none" />}
                        <div>
                          <span className="text-xs font-bold uppercase text-[var(--ink)] block mb-1">
                            {key} {bonus > 0 && <span className="text-[var(--accent-vivid)] ml-2">+{bonus} Bonus</span>}
                          </span>
                          <span className="text-[10px] text-[var(--ink-muted)] block max-w-[200px]">{descriptions[key as keyof typeof descriptions]}</span>
                        </div>
                        <div className="flex items-center gap-4 relative z-10">
                          <div className="flex flex-col items-center min-w-[3rem]">
                            <span className={`text-sm font-bold text-center ${val >= 20 ? 'text-[var(--accent)]' : 'text-[var(--accent)]'}`}>
                              {val + bonus}
                              {val >= 20 && <span className="text-[9px] block text-[var(--accent-vivid)] mt-0.5">MAX</span>}
                            </span>
                            {bonus > 0 && <span className="text-[9px] text-[var(--ink-muted)] block">Base: {val}</span>}
                          </div>
                          <button 
                            onClick={() => updateStat(key as any)} 
                            disabled={gameState.unallocatedStats <= 0 || val >= 20}
                            className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${gameState.unallocatedStats > 0 && val < 20 ? 'bg-[var(--accent-soft)] text-[var(--ink)] hover:bg-[var(--accent-soft)] text-[var(--ink)] text-[var(--ink)] shadow-[0_8px_0_var(--border)]' : 'bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] text-slate-600 cursor-not-allowed'}`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    )})}
                  </div>
                </div>
              )}

              {/* TEAM TAB */}
              {activeTab === 'Team' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div>
                    <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest">Collaborators & Freelancers</h3>
                    <p className="text-xs text-[var(--ink-muted)] mt-1">Hire specialists to increase your bandwidth and unlock complex marketing actions. Costs are recurring per turn.</p>
                  </div>
                  
                  <div className="space-y-3 mt-4">
                    {TEAM_MEMBERS.map((member, memberIndex) => {
                      const isHired = gameState.hiredTeam.includes(member.id);
                      const avatarUrl = (member.id === 'tm_vid_creator' || member.id === 'tm_copywriter') ? teammate1Url : teammate2Url;
                      return (
                        <div key={member.id} className={`p-4 rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] transition-all ${isHired ? 'bg-[var(--accent-soft)] text-[var(--ink)] border-emerald-500/50' : 'bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)]'}`}>
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-3">
                              <img src={avatarUrl} alt={member.name} className="w-10 h-10 rounded-full object-cover border-2 border-[var(--border)]" referrerPolicy="no-referrer" />
                              <div>
                                <h4 className={`text-sm font-bold ${isHired ? 'text-[var(--accent-vivid)]' : 'text-[var(--ink)]'}`}>{member.name}</h4>
                                <span className="text-[10px] text-[var(--ink-muted)] font-bold block mt-1">${member.cost} / mo • Provides +{member.hoursProvided} Hours</span>
                              </div>
                            </div>
                            <button
                              onClick={() => {
                                setGameState(prev => ({
                                  ...prev,
                                  hiredTeam: isHired ? prev.hiredTeam.filter(id => id !== member.id) : [...prev.hiredTeam, member.id]
                                }));
                              }}
                              className={`px-3 py-1 text-[10px] font-bold uppercase rounded-xl border-2 border-[var(--border)] transition-all ${isHired ? 'bg-[var(--accent-soft)] text-[var(--ink)] text-[var(--ink)] border-emerald-400' : 'bg-[var(--surface)] text-[var(--ink-muted)] border-2 border-[var(--border)] hover:bg-[var(--accent-soft)]'}`}
                            >
                              {isHired ? 'Hired' : 'Hire'}
                            </button>
                          </div>
                          <p className={`${memberIndex === 0 ? 'text-[14px]' : 'text-xs'} text-[var(--ink-muted)] mb-3`}>{member.desc}</p>
                          <div className="flex gap-2">
                            {Object.entries(member.stats).map(([stat, val], statIndex) => {
                              const isFirstBadgeInFirstCard = memberIndex === 0 && statIndex === 0;
                              return (
                                <span 
                                  key={stat} 
                                  className={`text-[9px] uppercase px-2 py-1 rounded font-bold tracking-wider bg-[var(--accent-soft)] text-[var(--ink)] text-[var(--accent)] border-2 ${
                                    isFirstBadgeInFirstCard 
                                      ? 'border-[#031f0a]' 
                                      : 'border-[var(--border)] border-blue-500/30'
                                  }`}
                                >
                                  +{val} {stat}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  <div className="bg-[var(--surface)] p-4 rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] mt-6">
                    <h4 className="text-xs font-bold text-[var(--ink)] uppercase mb-3 flex items-center gap-2">
                      <Heart size={14} className="text-rose-400" /> Team Wellness
                    </h4>
                    <p className="text-[10px] text-[var(--ink-muted)] mb-4">
                      Allocate focus hours to team wellness to reduce the Stress Index. Costs scale with team size ({teamSize} members).
                    </p>
                    <div className="flex items-center justify-between bg-[var(--surface)] p-3 rounded-xl border-2 border-[var(--border)]">
                      <div>
                        <span className="text-xs font-bold text-[var(--accent-vivid)] block mb-1">Wellness Initiatives: {wellnessLevel}</span>
                        <span className="text-[10px] text-[var(--ink-muted)]">
                          Cost: <span className="text-rose-400">{wellnessCost} hrs</span> • Est. Relief: <span className="text-[var(--accent-vivid)]">-{wellnessLevel * 15} Stress</span>
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setWellnessLevel(Math.max(0, wellnessLevel - 1))}
                          className="w-8 h-8 rounded-xl bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] flex items-center justify-center hover:bg-[var(--accent-soft)] transition-colors"
                        >-</button>
                        <button 
                          onClick={() => setWellnessLevel(wellnessLevel + 1)}
                          className="w-8 h-8 rounded-xl bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] flex items-center justify-center hover:bg-[var(--accent-soft)] transition-colors"
                        >+</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* CATALOG TAB */}
              {activeTab === 'Catalog' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div>
                    <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest">Product Catalog</h3>
                    <p className="text-xs text-[var(--ink-muted)] mt-1">Select active offers, set promotion budgets, and leverage cross-sells to maximize revenue.</p>
                  </div>
                  
                  <div className="space-y-3">
                    {catalog.map((item, itemIdx) => (
                      <div key={item.id} className={`p-4 rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] transition-all ${item.isActive ? 'bg-[var(--accent-soft)] text-[var(--ink)] border-emerald-500/50' : 'bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)]'}`}>
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 
                                style={itemIdx === 0 ? { color: '#183a27' } : undefined}
                                className={`text-sm font-bold ${item.isActive ? 'text-[var(--accent-vivid)]' : 'text-[var(--ink)]'}`}
                              >
                                {item.name}
                              </h4>
                              <span className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-bold tracking-wider ${item.type === 'core' ? 'bg-[var(--accent-soft)] text-[var(--ink)] text-[var(--accent)]' : 'bg-[var(--accent-soft)] text-[var(--ink)] text-amber-400'}`}>
                                {item.type}
                              </span>
                            </div>
                            <span className="text-[10px] text-[var(--ink-muted)] font-bold block mt-1">{item.seasonality}</span>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <button
                              onClick={() => setCatalog(catalog.map(c => c.id === item.id ? { ...c, isActive: !c.isActive } : c))}
                              style={itemIdx === 0 ? { backgroundColor: '#2563eb', color: '#ffffff', borderStyle: 'solid', borderColor: '#000000' } : undefined}
                              className={`px-3 py-1 text-[10px] font-bold uppercase rounded-xl border-2 border-[var(--border)] transition-all ${item.isActive ? 'bg-[var(--accent-soft)] text-[var(--ink)] text-[var(--ink)] border-emerald-400' : 'bg-[var(--surface)] text-[var(--ink-muted)] border-2 border-[var(--border)] hover:bg-[var(--accent-soft)]'}`}
                            >
                              {item.isActive ? 'Active' : 'Inactive'}
                            </button>
                            <div className="flex items-center gap-2">
                              <span 
                                style={itemIdx === 0 ? { fontSize: '16px' } : undefined}
                                className="text-[10px] text-[var(--ink-muted)] font-bold uppercase"
                              >
                                Price $
                              </span>
                              <input 
                                type="number" 
                                style={itemIdx === 0 ? { fontSize: '16px', lineHeight: '18px', fontWeight: 'bold' } : undefined}
                                className="bg-[var(--surface)] rounded border-2 border-[var(--border)] text-[var(--ink)] text-xs p-1 w-16 text-right focus:outline-none focus:border-blue-500/50"
                                value={item.price}
                                onChange={e => setCatalog(catalog.map(c => c.id === item.id ? { ...c, price: parseInt(e.target.value) || 0 } : c))}
                              />
                            </div>
                          </div>
                        </div>
                        <p className="text-xs text-[var(--ink-muted)] mb-3">{item.description}</p>
                        
                        <div className="mb-4">
                          <h5 className="text-[10px] font-bold text-[var(--ink-muted)] uppercase mb-2">Market Demand Projection (12 Mo)</h5>
                          <div className="h-16 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                              <LineChart data={item.demandCurve.map((val, idx) => ({ month: idx + 1, demand: val }))}>
                                <Tooltip 
                                  content={({ active, payload, label }) => {
                                    if (active && payload && payload.length) {
                                      return (
                                        <div className="bg-[var(--surface)] p-2 rounded-xl border-2 border-[var(--border)] shadow-md text-[10px] font-sans">
                                          <span className="font-bold text-[var(--ink)]">Month {label}: </span>
                                          <span className="text-[var(--accent)] font-mono font-bold">{payload[0].value}% Demand</span>
                                        </div>
                                      );
                                    }
                                    return null;
                                  }}
                                />
                                <Line type="monotone" dataKey="demand" stroke={item.isActive ? '#34d399' : '#64748b'} strokeWidth={2} dot={false} />
                              </LineChart>
                            </ResponsiveContainer>
                          </div>
                        </div>

                        {item.improvements && item.improvements.length > 0 && (
                          <div className="mb-4 space-y-2">
                            <h5 className="text-[10px] font-bold text-[var(--ink-muted)] uppercase">Quality Improvements</h5>
                            {item.improvements.map((imp, impIdx) => (
                              <div 
                                key={imp.id} 
                                style={itemIdx === 0 && impIdx === 0 ? { borderRadius: '10px' } : undefined}
                                className="flex justify-between items-center bg-[var(--surface)] p-2 rounded border-2 border-[var(--border)]"
                              >
                                <div>
                                  <span 
                                    style={itemIdx === 0 && impIdx === 0 ? { fontSize: '12px', fontFamily: 'Verdana' } : undefined}
                                    className={`text-[10px] font-bold ${imp.isUnlocked ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'}`}
                                  >
                                    {imp.name}
                                  </span>
                                  <span 
                                    style={itemIdx === 0 && impIdx === 0 ? { fontSize: '10px' } : undefined}
                                    className="text-[9px] text-[var(--ink-muted)] block"
                                  >
                                    {imp.desc}
                                  </span>
                                </div>
                                <button
                                  disabled={imp.isUnlocked || gameState.budget < imp.cost}
                                  onClick={() => {
                                    setGameState(prev => ({ ...prev, budget: prev.budget - imp.cost }));
                                    setCatalog(catalog.map(c => c.id === item.id ? {
                                      ...c,
                                      improvements: c.improvements.map(i => i.id === imp.id ? { ...i, isUnlocked: true } : i)
                                    } : c));
                                  }}
                                  style={itemIdx === 0 && impIdx === 0 ? { fontStyle: 'italic', fontWeight: 'bold', fontFamily: 'Poppins' } : undefined}
                                  className={`px-2 py-1 text-[9px] font-bold uppercase rounded border-2 border-[var(--border)] transition-all ${imp.isUnlocked ? 'bg-[var(--accent-soft)] text-[var(--ink)] text-[var(--accent)] border-blue-500/30' : 'bg-[var(--surface)] text-[var(--ink-muted)] border-2 border-[var(--border)] hover:bg-[var(--accent-soft)]'}`}
                                >
                                  {imp.isUnlocked ? 'Unlocked' : `Unlock ($${imp.cost})`}
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        {item.promotions && item.promotions.length > 0 && (
                          <div className="mb-4 space-y-2">
                            <h5 className="text-[10px] font-bold text-[var(--ink-muted)] uppercase">Promotions & Offers</h5>
                            {item.promotions.map(promo => (
                              <div key={promo.id} className="flex justify-between items-center bg-[var(--surface)] p-2 rounded border-2 border-[var(--border)]">
                                <div>
                                  <span className={`text-[10px] font-bold ${promo.isActive ? 'text-amber-400' : 'text-[var(--ink-muted)]'}`}>{promo.name}</span>
                                  <span className="text-[9px] text-[var(--ink-muted)] block">{promo.desc}</span>
                                </div>
                                <button
                                  onClick={() => {
                                    setCatalog(catalog.map(c => c.id === item.id ? {
                                      ...c,
                                      promotions: c.promotions.map(p => p.id === promo.id ? { ...p, isActive: !p.isActive } : p)
                                    } : c));
                                  }}
                                  className={`px-2 py-1 text-[9px] font-bold uppercase rounded border-2 border-[var(--border)] transition-all ${promo.isActive ? 'bg-[var(--accent-soft)] text-[var(--ink)] text-amber-400 border-amber-500/30' : 'bg-[var(--surface)] text-[var(--ink-muted)] border-2 border-[var(--border)] hover:bg-[var(--accent-soft)]'}`}
                                >
                                  {promo.isActive ? 'Active' : `Activate ($${promo.cost}/mo)`}
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {item.isActive && (
                          <div 
                            style={itemIdx === 0 ? { borderStyle: 'none' } : undefined}
                            className="pt-3 border-t border-2 border-[var(--border)] flex items-center justify-between"
                          >
                            <label 
                              style={itemIdx === 0 ? { fontSize: '16px' } : undefined}
                              className="text-[10px] font-bold text-[var(--ink-muted)] uppercase"
                            >
                              Promo Budget / Mo ($)
                            </label>
                            <input 
                              type="number" 
                              style={itemIdx === 0 ? { lineHeight: '18px', fontSize: '16px', fontWeight: 'bold', fontStyle: 'normal' } : undefined}
                              className="bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--accent-vivid)] text-sm p-1.5 w-24 text-right focus:outline-none focus:border-blue-500/50"
                              value={item.promoBudget}
                              onChange={e => setCatalog(catalog.map(c => c.id === item.id ? { ...c, promoBudget: parseInt(e.target.value) || 0 } : c))}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="bg-[var(--surface)] p-4 rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] mt-6">
                    <h4 className="text-xs font-bold text-[var(--ink)] uppercase mb-3">Add New Offer</h4>
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div>
                        <input 
                          type="text" placeholder="Name" 
                          className="w-full bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--ink)] text-xs p-2 focus:outline-none focus:border-blue-500/50"
                          value={newOffer.name} onChange={e => setNewOffer({...newOffer, name: e.target.value})}
                        />
                      </div>
                      <div>
                        <input 
                          type="number" placeholder="Price" 
                          className="w-full bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--ink)] text-xs p-2 focus:outline-none focus:border-blue-500/50"
                          value={newOffer.price || ''} onChange={e => setNewOffer({...newOffer, price: parseInt(e.target.value)})}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <select 
                        className="w-full bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--ink)] text-xs p-2 focus:outline-none focus:border-blue-500/50"
                        value={newOffer.type} onChange={e => setNewOffer({...newOffer, type: e.target.value as 'core'|'addon'})}
                      >
                        <option value="core">Core Product</option>
                        <option value="addon">Add-on / Upsell</option>
                      </select>
                      <input 
                        type="text" placeholder="Seasonality (e.g. Peak in Q2)" 
                        className="w-full bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--ink)] text-xs p-2 focus:outline-none focus:border-blue-500/50"
                        value={newOffer.seasonality} onChange={e => setNewOffer({...newOffer, seasonality: e.target.value})}
                      />
                    </div>
                    <div className="mb-3">
                      <input 
                        type="text" placeholder="Description" 
                        className="w-full bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--ink)] text-xs p-2 focus:outline-none focus:border-blue-500/50"
                        value={newOffer.description} onChange={e => setNewOffer({...newOffer, description: e.target.value})}
                      />
                    </div>
                    <button
                      onClick={() => {
                        if (newOffer.name && newOffer.price) {
                          setCatalog([...catalog, { ...newOffer, id: Date.now().toString(), isActive: true, promoBudget: 0 } as CatalogItem]);
                          setNewOffer({ name: '', price: 0, description: '', type: 'core', seasonality: '', promoBudget: 0 });
                        }
                      }}
                      className="w-full bg-[var(--accent)] text-[var(--surface)] hover:bg-[var(--accent-soft)] text-[var(--ink)]/40 border-2 border-[var(--border)] border-blue-500/50 text-[var(--accent)] font-bold text-xs uppercase py-2 rounded-xl transition-colors"
                    >
                      Create Offer
                    </button>
                  </div>
                </div>
              )}

              {/* PROFILES TAB */}
              {activeTab === 'Profiles' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest">Client Profiles & Insights</h3>
                  <p className="text-xs text-[var(--ink-muted)]">Select segments to target. Successfully servicing a segment unlocks deeper behavioral and seasonal insights.</p>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {SEGMENTS.map((item, itemIdx) => {
                      const isSelected = selectedSegments.includes(item.id);
                      const currentLevel = gameState.insightLevels[item.id] || 1;
                      const isFirstSegment = itemIdx === 0;
                      
                      return (
                        <div 
                          key={item.id} 
                          onClick={() => toggleSelection(item.id, selectedSegments, setSelectedSegments)}
                          className={`p-5 rounded-2xl border-2 border-[var(--border)] cursor-pointer transition-all ${isSelected ? 'bg-[var(--accent)] text-[var(--surface)] border-blue-500/50' : 'bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] hover:border-2 border-[var(--border)]'}`}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h4 className={`text-sm font-bold uppercase ${isFirstSegment ? 'text-[#183a27]' : isSelected ? 'text-[var(--accent)]' : 'text-[var(--ink)]'}`}>{item.name}</h4>
                              <p className={`text-[11px] mt-1 ${isFirstSegment ? 'text-[#183a27] text-[14px]' : 'text-[var(--ink-muted)]'}`}>{item.desc}</p>
                            </div>
                            <div className="flex items-center gap-1 bg-[var(--surface)] px-2 py-1 rounded-md border-2 border-[var(--border)]">
                              <span className="text-[10px] text-[var(--ink-muted)] font-bold uppercase">Insight LVL</span>
                              <span className="text-[10px] text-[var(--accent)] font-black">{currentLevel}</span>
                            </div>
                          </div>
                          
                          <div className={`mt-4 space-y-2 pt-3 ${isFirstSegment ? 'border-0 border-none' : 'border-t border-2 border-[var(--border)]'}`}>
                            {[1, 2, 3].map(level => {
                              const isUnlocked = currentLevel >= level;
                              if (isFirstSegment && level === 2) {
                                return (
                                  <div key={level} className="bg-[#b9ffe7] p-1 rounded-xl">
                                    <div className="p-2.5 rounded-xl flex gap-3 items-start bg-[#9ee3bc] border border-[#183a27]">
                                      {isUnlocked ? <Unlock size={14} className="text-[#183a27] mt-0.5 shrink-0" /> : <Lock size={14} className="text-[#183a27] mt-0.5 shrink-0" />}
                                      <div className="flex flex-col">
                                        <span className="text-[9px] font-bold uppercase tracking-wider mb-0.5 text-[#183a27]">
                                          Channel Response
                                        </span>
                                        <span className="text-[11px] leading-relaxed text-[#183a27]">
                                          {isUnlocked ? (item as any).insights[level] : 'Service this segment effectively to uncover deeper insights.'}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                );
                              }
                              if (isFirstSegment && level === 1) {
                                return (
                                  <div key={level} className={`p-2.5 rounded-xl flex gap-3 items-start border-2 border-[#d4dae7] ${isUnlocked ? 'bg-[var(--accent)] text-[var(--surface)]' : 'bg-[var(--surface)] opacity-40'}`}>
                                    {isUnlocked ? <Unlock size={14} className="text-[#ffffff] mt-0.5 shrink-0" /> : <Lock size={14} className="text-[#ffffff] mt-0.5 shrink-0" />}
                                    <div className="flex flex-col">
                                      <span className="text-[9px] font-bold uppercase tracking-wider mb-0.5 text-[#183a27]">
                                        Core Behavior
                                      </span>
                                      <p className="text-[11px] leading-relaxed text-[#183a27]">
                                        {isUnlocked ? (item as any).insights[level] : 'Service this segment effectively to uncover deeper insights.'}
                                      </p>
                                    </div>
                                  </div>
                                );
                              }
                              return (
                                <div key={level} className={`p-2.5 rounded-xl flex gap-3 items-start ${isUnlocked ? 'bg-[var(--accent)] text-[var(--surface)] border-2 border-[var(--border)] border-blue-500/20' : 'bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] opacity-40'}`}>
                                  {isUnlocked ? <Unlock size={14} className="text-[var(--accent)] mt-0.5 shrink-0" /> : <Lock size={14} className="text-[var(--ink-muted)] mt-0.5 shrink-0" />}
                                  <div className="flex flex-col">
                                    <span className={`text-[9px] font-bold uppercase tracking-wider mb-0.5 ${isUnlocked ? 'text-[var(--accent)]/70' : 'text-[var(--ink-muted)]'}`}>
                                      {level === 1 ? 'Core Behavior' : level === 2 ? 'Channel Response' : 'Seasonality & Mastery'}
                                    </span>
                                    <span className={`text-[11px] leading-relaxed ${isUnlocked ? 'text-blue-100' : 'text-[var(--ink-muted)]'}`}>
                                      {isUnlocked ? (item as any).insights[level] : 'Service this segment effectively to uncover deeper insights.'}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ACTIONS TAB */}
              {activeTab === 'Actions' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest flex items-center gap-2">
                        <Zap size={16} /> Core Actions
                      </h3>
                      <p className="text-xs text-[var(--ink-muted)] mt-1">Select functional marketing tasks to execute this month.</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-3">
                    {[...ACTIONS, ...gameState.advancedActions].map(item => {
                      const reqStats = (item as any).reqStats || {};
                      const missingStats = Object.entries(reqStats).map(([stat, reqValue]) => {
                        const current = effectiveStats[stat as keyof typeof effectiveStats] || 0;
                        if (current < (reqValue as number)) {
                          return `${stat.toUpperCase()} (${current}/${reqValue})`;
                        }
                        return null;
                      }).filter(Boolean);
                      
                      const isLocked = missingStats.length > 0;
                      const isSelected = selectedActions.includes(item.id);
                      const isAdvanced = gameState.advancedActions.some(a => a.id === item.id);
                      return (
                        <div 
                          key={item.id} 
                          onClick={() => {
                            if (!isLocked) {
                              toggleSelection(item.id, selectedActions, setSelectedActions);
                            }
                          }}
                          className={`p-4 rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] transition-all ${isLocked ? 'opacity-50 cursor-not-allowed bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)]' : isSelected ? 'bg-emerald-600/20 border-emerald-500/50 cursor-pointer' : 'bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] hover:border-2 border-[var(--border)] cursor-pointer'}`}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h4 className={`text-xs font-bold uppercase ${isLocked ? 'text-[var(--ink-muted)]' : isSelected ? 'text-[var(--accent-vivid)]' : 'text-[var(--ink)]'} flex items-center gap-2`}>
                              {item.id === 'act_organic_social' && <img src={advertisingIconUrl} alt="Ad icon" className="w-4 h-4 rounded-full object-cover" />}
                              {isLocked && <Lock size={12} />} {item.name} {isAdvanced && <span className="ml-2 bg-[var(--accent-soft)] text-[var(--ink)] text-amber-400 px-1.5 py-0.5 rounded text-[8px]">PRO</span>}
                            </h4>
                            <span className={`text-[10px] font-bold ${isLocked ? 'text-slate-600' : 'text-[var(--accent-vivid)]'}`}>${item.cost}/mo</span>
                          </div>
                          <p className="text-[11px] text-[var(--ink-muted)]">{item.desc}</p>
                          
                          {isLocked ? (
                            <div className="mt-3">
                              <span className="text-[9px] font-bold text-rose-400 uppercase tracking-wider block mb-1">Requires higher stats:</span>
                              <div className="flex gap-2 flex-wrap">
                                {missingStats.map((miss, idx) => (
                                  <span key={idx} className="bg-rose-500/10 text-rose-400 border-2 border-[var(--border)] border-rose-500/20 px-1.5 py-0.5 rounded text-[8px] font-bold">
                                    {miss}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <p className="text-[10px] text-[var(--ink-muted)] mt-3 font-bold uppercase tracking-wider">Takes {item.baseHours} hours/mo</p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TOOLS TAB */}
              {activeTab === 'Tools' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest">Efficiency Tools</h3>
                  <p className="text-xs text-[var(--ink-muted)]">Equip tools to boost asset quality and reduce execution hours for specific actions.</p>
                  
                  <div className="grid grid-cols-1 gap-3">
                    {TOOLS.map(item => {
                      const isSelected = selectedTools.includes(item.id);
                      return (
                        <div 
                          key={item.id} 
                          onClick={() => toggleSelection(item.id, selectedTools, setSelectedTools)}
                          className={`p-4 rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] cursor-pointer transition-all ${isSelected ? 'bg-indigo-600/20 border-indigo-500/50' : 'bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] hover:border-2 border-[var(--border)]'}`}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h4 className={`text-xs font-bold uppercase ${isSelected ? 'text-[var(--accent)]' : 'text-[var(--ink)]'}`}>{item.name}</h4>
                            <span className="text-[10px] text-[var(--accent-vivid)] font-bold">${item.cost}/mo</span>
                          </div>
                          <p className="text-[11px] text-[var(--ink-muted)]">{item.desc}</p>
                          <p className="text-[10px] text-[var(--accent)] mt-3 font-bold uppercase tracking-wider flex gap-2">
                            <span>Saves {item.hoursReduction * 100}% Time</span>
                            <span className="text-slate-600">|</span>
                            <span>Boosts Quality</span>
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              
              {/* REVIEW TAB */}
              {activeTab === 'Review' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-[20px] p-6 shadow-[0_8px_0_var(--border)]">
                    <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest mb-4">Resource Verification</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="meta-label mb-2">Focus Hours</div>
                        <div className="text-[1.75rem] font-poppins font-extrabold text-[var(--accent-vivid)]">{currentHours} / {maxAvailableHours}</div>
                      </div>
                      <div>
                        <div className="meta-label mb-2">Capital Cost</div>
                        <div className="text-[1.75rem] font-poppins font-extrabold text-[var(--accent)]">${currentCosts}</div>
                      </div>
                    </div>
                  </div>

                  {lastResult && (
                    <div className="space-y-6">
                      <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-[20px] p-6 shadow-[0_8px_0_var(--border)]">
                        <h4 className="text-[10px] uppercase font-bold text-[var(--ink-muted)] mb-2 tracking-widest">CMO Briefing</h4>
                        <div className="bg-[var(--bg)] rounded-xl p-4 border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)]">
                          <p className="text-sm text-[var(--ink)] font-bold mb-2">{lastResult.cmo_briefing.monthly_goal}</p>
                          <p className="text-sm text-[var(--ink)] leading-relaxed mb-4">{lastResult.cmo_briefing.feedback_and_encouragement}</p>
                          <div className="bg-[var(--accent-soft)] p-3 rounded-lg border-2 border-[var(--border)] text-sm text-[var(--ink)]">
                            <span className="font-bold">Strategic Insight: </span>
                            {lastResult.cmo_briefing.strategic_insight}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            
      </main>

      {/* KPI Panel */}
      <aside className="bg-[var(--surface)] border-l-2 border-[var(--border)] p-6 flex flex-col gap-5 overflow-y-auto">
        <div className="flex items-center gap-3 bg-[var(--bg)] p-4 rounded-xl border-2 border-[var(--border)]">
          <img src={cmoAvatarUrl} alt="Elena Vance" className="w-12 h-12 rounded-full bg-[var(--accent-soft)] border-2 border-[var(--accent)] object-cover" referrerPolicy="no-referrer" />
          <div className="flex flex-col">
            <div className="text-[0.85rem] font-extrabold text-[var(--ink)] leading-tight">Elena Vance</div>
            <div className="text-[0.6rem] font-bold uppercase text-[var(--accent)] leading-tight mt-1">Chief Marketing Officer</div>
          </div>
        </div>

        <div className="grid gap-3">
          <div className="p-4 rounded-2xl bg-[var(--accent-soft)] border-b-4 border-[var(--border)]">
            <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)] block">Budget</span>
            <span className="text-[1.4rem] font-extrabold text-[var(--ink)] block leading-none mt-1 font-poppins">${gameState.budget.toLocaleString()}</span>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg)] border-b-4 border-[var(--border)]">
            <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)] block">Stress Index</span>
            <span className={`text-[1.4rem] font-extrabold block leading-none mt-1 font-poppins ${gameState.stress > 70 ? 'text-rose-500' : 'text-[var(--ink)]'}`}>{gameState.stress}%</span>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg)] border-b-4 border-[var(--border)] relative group">
            <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)] block">Turn</span>
            <span className="text-[1.4rem] font-extrabold text-[var(--ink)] block leading-none mt-1 font-poppins">Month {gameState.turn} ({getSeasonalityInfo(gameState.turn).q})</span>
          </div>
        </div>

        {/* Growth & Performance Trend Line Chart with Custom Tooltip */}
        <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-3xl p-4 shadow-[0_8px_0_var(--border)]">
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)] block tracking-wider">Performance Trend</span>
              <span className="text-[10px] text-[var(--ink-muted)] font-mono">Monthly Metrics</span>
            </div>
            <div className="flex items-center gap-2.5 text-[10px] font-bold">
              <span className="flex items-center gap-1 text-[#429E69]">
                <span className="w-2 h-2 rounded-full bg-[#429E69]"></span> Rev
              </span>
              <span className="flex items-center gap-1 text-[#2563EB]">
                <span className="w-2 h-2 rounded-full bg-[#2563EB]"></span> CVR
              </span>
            </div>
          </div>
          
          <div className="h-32 w-full mt-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(24, 58, 39, 0.08)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  tickLine={false} 
                  axisLine={{ stroke: 'rgba(24, 58, 39, 0.15)' }} 
                  tick={{ fontSize: 10, fill: 'var(--ink-muted)', fontFamily: 'Space Mono, monospace' }}
                />
                <YAxis 
                  yAxisId="revenue"
                  orientation="left"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 9, fill: 'var(--ink-muted)', fontFamily: 'Space Mono, monospace' }}
                  tickFormatter={(v) => `$${v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}`}
                />
                <YAxis 
                  yAxisId="conversionRate"
                  orientation="right"
                  hide={true}
                />
                <Tooltip 
                  content={<MonthlyMetricsTooltip />} 
                  cursor={{ stroke: 'rgba(24, 58, 39, 0.2)', strokeWidth: 1.5, strokeDasharray: '3 3' }}
                />
                <Line 
                  yAxisId="revenue"
                  type="monotone" 
                  dataKey="revenue" 
                  name="Revenue"
                  stroke="#429E69" 
                  strokeWidth={3} 
                  dot={{ r: 3.5, fill: '#429E69', strokeWidth: 1.5, stroke: '#FFFFFF' }} 
                  activeDot={{ r: 6, fill: '#429E69', stroke: '#FFFFFF', strokeWidth: 2 }} 
                />
                <Line 
                  yAxisId="conversionRate"
                  type="monotone" 
                  dataKey="conversionRate" 
                  name="Conversion Rate"
                  stroke="#2563EB" 
                  strokeWidth={2} 
                  strokeDasharray="4 3"
                  dot={{ r: 3.5, fill: '#2563EB', strokeWidth: 1.5, stroke: '#FFFFFF' }} 
                  activeDot={{ r: 6, fill: '#2563EB', stroke: '#FFFFFF', strokeWidth: 2 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#b9ffe7] border-2 border-[var(--border)] rounded-3xl p-6 mt-2 shadow-[0_8px_0_var(--border)]">
          <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)]">Quarterly Outlook</span>
          <p className="text-[0.75rem] mt-2 leading-relaxed text-[var(--ink-muted)]">
            <span className="font-bold text-[var(--ink)]">{getSeasonalityInfo(gameState.turn).q}: {getSeasonalityInfo(gameState.turn).label}</span><br/>
            Demand modifiers are active for this quarter based on business type.
          </p>
        </div>

        <button 
          onClick={handleSimulate}
          disabled={loading || !canSimulate}
          className="mt-auto bg-[var(--accent-vivid)] text-white border-none p-5 rounded-2xl font-poppins font-extrabold uppercase shadow-[0_6px_0_var(--ink)] transition-transform hover:translate-y-1 active:translate-y-2 active:shadow-[0_2px_0_var(--ink)] hover:shadow-[0_4px_0_var(--ink)] disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
        >
          {loading ? 'Simulating...' : 'Run Simulation'}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
        </button>
        {simError && <div className="text-rose-500 font-bold text-xs p-2 bg-rose-100 rounded-lg mt-2">{simError}</div>}
      </aside>
    </div>
  );
}

