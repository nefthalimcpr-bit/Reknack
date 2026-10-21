import React from 'react';
import { 
  X, 
  Activity, 
  DollarSign, 
  Calendar, 
  ChevronRight, 
  TrendingUp, 
  Play, 
  Layers 
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface MobileKpiDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  gameState: {
    budget: number;
    stress: number;
    turn: number;
    xp: number;
  };
  currentCosts: number;
  isUsingFocusHours: boolean;
  managerAllocatedFocusHours: number;
  cmoAvatarUrl: string;
  trendData: any[];
  MonthlyMetricsTooltip: React.FC<any>;
  seasonalityInfo: { q: string; label: string };
  onSimulate: () => void;
  loading: boolean;
  canSimulate: boolean;
  simError: string | null;
}

export const MobileKpiDrawer: React.FC<MobileKpiDrawerProps> = ({
  isOpen,
  onClose,
  onOpen,
  gameState,
  currentCosts,
  isUsingFocusHours,
  managerAllocatedFocusHours,
  cmoAvatarUrl,
  trendData,
  MonthlyMetricsTooltip,
  seasonalityInfo,
  onSimulate,
  loading,
  canSimulate,
  simError
}) => {
  return (
    <>
      {/* 1. Floating Summary Chip (Visible on mobile/tablet viewports) */}
      <button
        type="button"
        onClick={onOpen}
        aria-label="Open KPI metrics panel"
        className="fixed bottom-16 right-3 sm:right-5 z-30 lg:hidden flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-[var(--surface)]/95 backdrop-blur-md border-2 border-[var(--border)] shadow-[0_4px_16px_rgba(0,0,0,0.18)] hover:border-[#429E69] hover:shadow-lg transition-all group active:scale-95"
      >
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="font-extrabold text-[var(--ink)]">
            ${gameState.budget.toLocaleString()}
          </span>
          <span className="text-[var(--border)]">•</span>
          <span className={`font-bold flex items-center gap-0.5 ${gameState.stress > 70 ? 'text-[#183A27] font-black' : 'text-[#429E69] font-bold'}`}>
            <Activity size={12} /> {gameState.stress}%
          </span>
          <span className="text-[var(--border)]">•</span>
          <span className="font-bold text-[#183A27]">
            M{gameState.turn}
          </span>
        </div>
        <div className="w-5 h-5 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
          <ChevronRight size={13} />
        </div>
      </button>

      {/* 2. Slide-out Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end lg:hidden animate-in fade-in duration-200">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
            onClick={onClose} 
          />

          {/* Drawer Body */}
          <div className="relative w-84 max-w-[88vw] h-full bg-[var(--surface)] border-l-2 border-[var(--border)] shadow-2xl flex flex-col justify-between p-5 overflow-y-auto animate-in slide-in-from-right duration-200 z-10 gap-4">
            <div className="space-y-4">
              {/* Header with Close */}
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
                  Executive KPI Monitor
                </span>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-xl bg-[var(--canvas)] hover:bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* CMO Profile Card */}
              <div className="flex items-center gap-3 bg-[var(--bg)] p-3 rounded-xl border-2 border-[var(--border)]">
                <img 
                  src={cmoAvatarUrl} 
                  alt="Elena Vance" 
                  className="w-10 h-10 rounded-full bg-[var(--accent-soft)] border-2 border-[var(--accent)] object-cover" 
                  referrerPolicy="no-referrer" 
                />
                <div className="flex flex-col">
                  <div className="text-xs font-extrabold text-[var(--ink)] leading-tight">Elena Vance</div>
                  <div className="text-[9px] font-bold uppercase text-[var(--accent)] leading-tight mt-0.5">Chief Marketing Officer</div>
                </div>
              </div>

              {/* KPI Cards Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-xl bg-[var(--accent-soft)] border-b-2 border-[var(--border)]">
                  <span className="text-xs font-bold uppercase text-[var(--accent)] block">Budget</span>
                  <span className="text-base font-extrabold text-[var(--ink)] block leading-tight mt-0.5 font-poppins">
                    ${gameState.budget.toLocaleString()}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-[var(--bg)] border-b-2 border-[var(--border)]">
                  <span className="text-xs font-bold uppercase text-[var(--accent)] block">Capital Cost</span>
                  <span className="text-base font-extrabold text-[var(--ink)] block leading-tight mt-0.5 font-poppins">
                    ${currentCosts.toLocaleString()}
                  </span>
                  <span className="text-xs font-mono text-[#183A27] block mt-0.5 font-semibold">
                    {isUsingFocusHours ? `${managerAllocatedFocusHours}h Focus` : '0h Focus'}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-[var(--bg)] border-b-2 border-[var(--border)]">
                  <span className="text-xs font-bold uppercase text-[var(--accent)] block">Stress Index</span>
                  <span className={`text-base font-extrabold block leading-tight mt-0.5 font-poppins ${gameState.stress > 70 ? 'text-[#183A27] font-black' : 'text-[#429E69] font-bold'}`}>
                    {gameState.stress}%
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-[var(--bg)] border-b-2 border-[var(--border)]">
                  <span className="text-xs font-bold uppercase text-[var(--accent)] block">Turn</span>
                  <span className="text-base font-extrabold text-[var(--ink)] block leading-tight mt-0.5 font-poppins">
                    Month {gameState.turn}
                  </span>
                  <span className="text-xs font-mono text-[var(--ink-muted)] block mt-0.5">
                    {seasonalityInfo.q}
                  </span>
                </div>
              </div>

              {/* Performance Trend Chart */}
              <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl p-3 shadow-xs">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-bold uppercase text-[var(--accent)] block tracking-wider">
                    Performance Trend
                  </span>
                  <div className="flex items-center gap-2 text-[9px] font-bold">
                    <span className="text-[#429E69]">● Rev</span>
                    <span className="text-[#2563EB]">● CVR</span>
                  </div>
                </div>
                
                <div className="h-28 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData} margin={{ top: 6, right: 6, left: -24, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(24, 58, 39, 0.08)" vertical={false} />
                      <XAxis 
                        dataKey="name" 
                        tickLine={false} 
                        axisLine={{ stroke: 'rgba(24, 58, 39, 0.15)' }} 
                        tick={{ fontSize: 9, fill: 'var(--ink-muted)', fontFamily: 'Space Mono, monospace' }}
                      />
                      <YAxis 
                        yAxisId="revenue"
                        orientation="left"
                        tickLine={false}
                        axisLine={false}
                        tick={{ fontSize: 8, fill: 'var(--ink-muted)', fontFamily: 'Space Mono, monospace' }}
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
                        stroke="#429E69" 
                        strokeWidth={2.5} 
                        dot={{ r: 2.5, fill: '#429E69' }} 
                      />
                      <Line 
                        yAxisId="conversionRate"
                        type="monotone" 
                        dataKey="conversionRate" 
                        stroke="#2563EB" 
                        strokeWidth={2} 
                        strokeDasharray="3 3"
                        dot={{ r: 2.5, fill: '#2563EB' }} 
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Quarterly Outlook */}
              <div className="bg-[#b9ffe7] border-2 border-[var(--border)] rounded-2xl p-3.5 shadow-xs">
                <span className="text-[10px] font-bold uppercase text-[var(--accent)]">
                  Quarterly Outlook
                </span>
                <p className="text-[11px] mt-1 leading-snug text-[var(--ink-muted)]">
                  <strong className="text-[var(--ink)]">{seasonalityInfo.q}: {seasonalityInfo.label}</strong>
                  <br />
                  Demand modifiers active for this quarter.
                </p>
              </div>
            </div>

            {/* Run Simulation Button */}
            <div className="pt-2">
              <button 
                onClick={() => {
                  onClose();
                  onSimulate();
                }}
                disabled={loading || !canSimulate}
                className="w-full bg-[var(--accent-vivid)] text-white border-none p-3.5 rounded-xl font-poppins font-extrabold uppercase shadow-[0_4px_0_var(--ink)] transition-transform hover:translate-y-0.5 active:translate-y-1 active:shadow-[0_2px_0_var(--ink)] disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 text-xs"
              >
                {loading ? 'Simulating...' : 'Run Simulation'}
                <Play size={14} className="fill-white" />
              </button>
              {simError && (
                <div className="text-[#183A27] font-bold text-xs p-2 bg-[#E0F4ED] border border-[#429E69]/30 rounded-lg mt-2 text-center">
                  {simError}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
