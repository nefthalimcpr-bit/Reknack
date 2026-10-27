import React, { useState } from 'react';
import { ComprehensiveReviewData, MonthlyMetricSnapshot, ActionAuditLog } from '../reviewTypes';
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Layers, 
  AlertCircle, 
  CheckCircle2, 
  Award, 
  Flame, 
  ShieldCheck, 
  Sparkles, 
  BarChart3, 
  ArrowUpRight,
  HelpCircle,
  Clock,
  PieChart
} from 'lucide-react';

interface ReviewDashboardProps {
  data: ComprehensiveReviewData;
  onClose?: () => void;
}

export const ReviewDashboard: React.FC<ReviewDashboardProps> = ({ data, onClose }) => {
  const [selectedMonth, setSelectedMonth] = useState<number>(
    data.snapshots.length > 0 ? data.snapshots[data.snapshots.length - 1].month : 1
  );

  const activeSnapshot: MonthlyMetricSnapshot | undefined =
    data.snapshots.find(s => s.month === selectedMonth) || data.snapshots[data.snapshots.length - 1];
  const activeLogs: ActionAuditLog[] = data.actionLogs.filter(l => l.month === selectedMonth);

  // Safe calculation of metrics
  const totalRev = data.snapshots.reduce((acc, s) => acc + s.grossRevenue, 0);
  const totalCompanyCap = data.snapshots.reduce((acc, s) => acc + s.budgetAddedByCompany, 0);
  const totalReinvested = data.snapshots.reduce((acc, s) => acc + s.budgetGeneratedByRevenue, 0);

  return (
    <div className="w-full mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300 font-sans">
      {/* Header Banner */}
      <div className="p-6 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_8px_0_var(--border)] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 uppercase tracking-wider">
              Management Diagnostic Engine
            </span>
            <span className="text-xs font-mono text-[var(--ink-muted)]">
              {data.snapshots.length} Month{data.snapshots.length !== 1 ? 's' : ''} Audited
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[var(--ink)] font-poppins">
            Managerial Performance & Skill Gap Audit
          </h2>
          <p className="text-xs text-[var(--ink-muted)] mt-1 max-w-2xl">
            Examines historical capital flows, breaks down revenue origins, tracks budget reinvestment dynamics, and diagnoses executive leadership competencies.
          </p>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold bg-[var(--bg)] hover:bg-[var(--surface-muted)] text-[var(--ink)] border-2 border-[var(--border)] rounded-xl transition shadow-xs"
          >
            Close Audit
          </button>
        )}
      </div>

      {/* Month Selector Tabs */}
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl p-3 shadow-[0_6px_0_var(--border)]">
        <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1">
          <div className="flex items-center gap-1.5 min-w-max">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] px-2">
              Timeline:
            </span>
            {data.snapshots.map(s => {
              const isSelected = selectedMonth === s.month;
              return (
                <button
                  key={s.month}
                  onClick={() => setSelectedMonth(s.month)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[var(--ink)] text-white shadow-md'
                      : 'bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)] border border-[var(--border)]'
                  }`}
                >
                  <span>Month {s.month}</span>
                  <span className={`text-xs font-mono ${isSelected ? 'text-[#E0F4ED]' : 'text-[var(--ink-muted)]'}`}>
                    ${s.grossRevenue.toLocaleString()}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-3 text-xs pr-2">
            <span className="text-[var(--ink-muted)]">Cumulative Rev:</span>
            <span className="font-mono font-black text-[var(--accent)]">${totalRev.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Month Deep-Dive Grid */}
      {data.snapshots.length === 0 ? (
        <div className="p-8 bg-[var(--surface)] border-2 border-dashed border-[var(--border)] rounded-2xl text-center space-y-2">
          <Clock size={32} className="mx-auto text-[var(--accent)]" />
          <h3 className="text-base font-extrabold text-[var(--ink)] font-poppins">
            First Operational Cycle Pending
          </h3>
          <p className="text-xs text-[var(--ink-muted)] max-w-md mx-auto leading-relaxed">
            Run your first monthly simulation using the "Run Simulation" button in the right sidebar to generate financial audits, revenue origins, and managerial competency diagnostics.
          </p>
        </div>
      ) : activeSnapshot && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Revenue Origin Breakdown */}
          <div className="bg-[var(--surface)] p-5 rounded-2xl border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#183A27] flex items-center gap-1.5">
                  <DollarSign size={13} />
                  <span>Revenue Origins (M{selectedMonth})</span>
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 font-bold">
                  {Math.round((activeSnapshot.revenueBreakdown.marketingCampaigns / (activeSnapshot.grossRevenue || 1)) * 100)}% Campaign Yield
                </span>
              </div>

              <div className="text-3xl font-black font-poppins text-[var(--ink)] mb-1">
                ${activeSnapshot.grossRevenue.toLocaleString()}
              </div>
              <p className="text-xs text-[var(--ink-muted)] mb-3">Gross realized top-line revenue for this operational cycle</p>

              {/* Breakdown Stack */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center p-2.5 bg-[var(--bg)] border border-[var(--border)] rounded-xl">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#183A27]" />
                    <span className="text-[var(--ink)] font-medium">Baseline Organic:</span>
                  </div>
                  <span className="font-mono font-bold text-[var(--ink)]">
                    ${activeSnapshot.revenueBreakdown.baselineOrganic.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between items-center p-2.5 bg-[var(--bg)] border border-[var(--border)] rounded-xl">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#429E69]" />
                    <span className="text-[var(--ink)] font-medium">Marketing & Sales Campaigns:</span>
                  </div>
                  <span className="font-mono font-bold text-[var(--accent)]">
                    +${activeSnapshot.revenueBreakdown.marketingCampaigns.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between items-center p-2.5 bg-[var(--bg)] border border-[var(--border)] rounded-xl">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2D6A4F]" />
                    <span className="text-[var(--ink)] font-medium">Upsells & Retention:</span>
                  </div>
                  <span className="font-mono font-bold text-[#2D6A4F]">
                    +${activeSnapshot.revenueBreakdown.upsellCrossSell.toLocaleString()}
                  </span>
                </div>

                {activeSnapshot.revenueBreakdown.oneTimeInjections > 0 && (
                  <div className="flex justify-between items-center p-2.5 bg-[#E0F4ED] border border-[#429E69]/30 rounded-xl">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#183A27]" />
                      <span className="text-[#183A27] font-medium">One-Time Capital Injections:</span>
                    </div>
                    <span className="font-mono font-bold text-[#183A27]">
                      +${activeSnapshot.revenueBreakdown.oneTimeInjections.toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Micro Health Indicator */}
            <div className="pt-2 border-t border-[var(--border)] flex justify-between items-center text-xs">
              <span className="text-[var(--ink-muted)]">CAC Efficiency:</span>
              <span className="font-mono font-bold text-[var(--ink)]">${activeSnapshot.cac || 38}/lead</span>
            </div>
          </div>

          {/* Card 2: Budget Liquidity & Reinvestment Dynamics */}
          <div className="bg-[var(--surface)] p-5 rounded-2xl border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#183A27] flex items-center gap-1.5">
                  <TrendingUp size={13} />
                  <span>Budget Liquidity Dynamics</span>
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 font-bold">
                  Reinvestment Engine
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="p-2.5 bg-[var(--bg)] border border-[var(--border)] rounded-xl flex justify-between items-center">
                  <div>
                    <span className="text-[var(--ink)] font-bold block">Starting Liquid Reserves:</span>
                    <span className="text-xs text-[var(--ink-muted)]">Beginning of month balance</span>
                  </div>
                  <span className="font-mono font-bold text-[var(--ink)]">
                    ${activeSnapshot.startingBudget.toLocaleString()}
                  </span>
                </div>

                <div className="p-2.5 bg-[#E0F4ED]/60 border border-[#429E69]/30 rounded-xl flex justify-between items-center">
                  <div>
                    <span className="text-[#183A27] font-bold block">Board / Outside Capital Injections:</span>
                    <span className="text-xs text-[#183A27]/80">Subsidized capital additions</span>
                  </div>
                  <span className="font-mono font-bold text-[#183A27]">
                    +${activeSnapshot.budgetAddedByCompany.toLocaleString()}
                  </span>
                </div>

                <div className="p-2.5 bg-[#E0F4ED] border border-[#429E69]/30 rounded-xl flex justify-between items-center">
                  <div>
                    <span className="text-[#183A27] font-bold block">Reinvested Revenue Budget:</span>
                    <span className="text-xs text-[#183A27]/80">Self-sustaining operating cash flow</span>
                  </div>
                  <span className="font-mono font-bold text-[#183A27]">
                    +${activeSnapshot.budgetGeneratedByRevenue.toLocaleString()}
                  </span>
                </div>

                <div className="p-3 bg-[var(--ink)] text-white rounded-xl flex justify-between items-center mt-2 shadow-xs">
                  <div>
                    <span className="font-bold text-xs block">Ending Liquid Budget:</span>
                    <span className="text-xs text-slate-300">Carried to next turn</span>
                  </div>
                  <span className="text-base font-mono font-black text-[#E0F4ED]">
                    ${activeSnapshot.endingBudget.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Burnout & Stress Gauge */}
            <div className="pt-2 border-t border-[var(--border)] flex justify-between items-center text-xs">
              <span className="text-[var(--ink-muted)] flex items-center gap-1">
                <Flame size={12} className={activeSnapshot.teamBurnout > 65 ? 'text-[#183A27] font-bold' : 'text-[var(--accent)]'} />
                <span>Team Stress / Burnout Index:</span>
              </span>
              <span className="font-mono font-bold text-[#183A27]">
                {activeSnapshot.teamBurnout}% ({activeSnapshot.teamBurnout > 65 ? 'Critical' : 'Healthy'})
              </span>
            </div>
          </div>

          {/* Card 3: Action Audit Log & Observed Trade-offs */}
          <div className="bg-[var(--surface)] p-5 rounded-2xl border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#183A27] flex items-center gap-1.5">
                  <Layers size={13} />
                  <span>Action Audits & Trade-Offs</span>
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 font-bold">
                  {activeLogs.length} Executed
                </span>
              </div>

              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {activeLogs.length === 0 ? (
                  <div className="p-4 bg-[var(--bg)] border border-[var(--border)] rounded-xl text-center">
                    <Clock size={20} className="mx-auto text-[var(--ink-muted)] mb-1" />
                    <p className="text-xs text-[var(--ink-muted)] italic">
                      No standalone tuning actions recorded for Month {selectedMonth}. Focus was on core product baseline delivery.
                    </p>
                  </div>
                ) : (
                  activeLogs.map((log, idx) => (
                    <div key={idx} className="p-2.5 bg-[var(--bg)] rounded-xl border border-[var(--border)] text-xs space-y-1">
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-[var(--ink)]">{log.tacticName || log.label}</span>
                        <div className="flex items-center gap-1.5">
                          {log.alignmentScore && (
                            <span className={`text-xs font-mono font-bold px-1.5 py-0.5 rounded border ${
                              log.alignmentScore.includes('100% Aligned')
                                ? 'bg-[#E0F4ED] text-[#183A27] border-[#429E69]/30'
                                : 'bg-[#E1E7E4] text-[var(--ink-muted)] border-[var(--border)]'
                            }`}>
                              {log.alignmentScore.includes('100% Aligned') ? '★ Aligned (+20%)' : 'Base Rate'}
                            </span>
                          )}
                          <span className="text-xs font-mono font-bold px-1.5 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/20">
                            {log.category}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-[var(--ink-muted)]">
                        <strong className="text-[var(--ink)]">Impact:</strong> {log.actualImpact || log.actualImpactSummary}
                      </p>
                      <div className="text-xs text-[#183A27] bg-[#E0F4ED] p-1.5 rounded-md border border-[#429E69]/20">
                        <strong>Diagnostic:</strong> {log.efficiencyDiagnostic || log.tradeOffObserved}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Category Allocation Ratios */}
            <div className="pt-2 border-t border-[var(--border)]">
              <span className="text-xs font-bold uppercase text-[var(--ink-muted)] block mb-1">
                Resource Allocation Weight (M{selectedMonth}):
              </span>
              <div className="flex h-2 rounded-full overflow-hidden bg-[#E1E7E4]">
                <div
                  style={{ width: `${(activeSnapshot.budgetAllocationRatio.MARKETING || 0.5) * 100}%` }}
                  className="bg-[#183A27]"
                  title="Marketing"
                />
                <div
                  style={{ width: `${(activeSnapshot.budgetAllocationRatio.OPERATIONS || 0.25) * 100}%` }}
                  className="bg-[#429E69]"
                  title="Operations"
                />
                <div
                  style={{ width: `${(activeSnapshot.budgetAllocationRatio.HR || 0.15) * 100}%` }}
                  className="bg-[#2D6A4F]"
                  title="HR"
                />
                <div
                  style={{ width: `${(activeSnapshot.budgetAllocationRatio.STRATEGY || 0.1) * 100}%` }}
                  className="bg-[#E0F4ED]"
                  title="Strategy"
                />
              </div>
              <div className="flex justify-between text-xs font-mono text-[var(--ink-muted)] mt-1">
                <span className="text-[#183A27]">Mkt: {Math.round((activeSnapshot.budgetAllocationRatio.MARKETING || 0.5) * 100)}%</span>
                <span className="text-[#429E69]">Ops: {Math.round((activeSnapshot.budgetAllocationRatio.OPERATIONS || 0.25) * 100)}%</span>
                <span className="text-[#2D6A4F]">HR: {Math.round((activeSnapshot.budgetAllocationRatio.HR || 0.15) * 100)}%</span>
                <span className="text-[#183A27]">Strat: {Math.round((activeSnapshot.budgetAllocationRatio.STRATEGY || 0.1) * 100)}%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Executive Leadership Competencies & Skill Gaps Section */}
      {(() => {
        const topCompetency = data.identifiedSkillGaps.reduce(
          (max, g) => (g.score > max.score ? g : max),
          data.identifiedSkillGaps[0] || { score: 0, competency: '' }
        );
        const hasAnyPoints = data.identifiedSkillGaps.some(g => g.score > 0);

        const getCompetencyIcon = (name: string) => {
          if (name.includes('Budget') || name.includes('Financial')) return DollarSign;
          if (name.includes('Analytical') || name.includes('Prioritization')) return BarChart3;
          if (name.includes('People') || name.includes('Culture')) return Users;
          return Layers;
        };

        return (
          <div className="bg-[var(--surface)] p-6 rounded-2xl border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <Award size={18} className="text-[var(--accent)]" />
                  <h3 className="text-base font-extrabold text-[var(--ink)] font-poppins">
                    Executive Leadership Competencies & Skill Gaps
                  </h3>
                </div>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  Algorithmic diagnosis of decision consistency, budget allocation adaptability, and team sustainability over time.
                </p>
              </div>

              {/* Dominant Strength Indicator (Replaces Old Average) */}
              {hasAnyPoints ? (
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span className="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider flex items-center gap-1">
                    <Sparkles size={13} className="text-[var(--accent)]" />
                    Leading Strength:
                  </span>
                  <span className="text-xs font-black font-mono px-3 py-1 rounded-full bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 uppercase tracking-wide">
                    {topCompetency.competency} · {topCompetency.score} pts
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 uppercase tracking-wide flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#429E69] animate-pulse" />
                    Round 1 Baseline · Awaiting Initial Actions
                  </span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              {data.identifiedSkillGaps.map((gap, idx) => {
                const Icon = getCompetencyIcon(gap.competency);
                const isTop = gap.score >= 75;
                const isMedium = gap.score >= 40 && gap.score < 75;
                const isStarter = gap.score > 0 && gap.score < 40;
                const isEmpty = gap.score === 0;
                const isPrimary = hasAnyPoints && gap.competency === topCompetency.competency && gap.score > 0;

                return (
                  <div
                    key={idx}
                    className={`p-4 bg-[var(--bg)] rounded-xl border-2 transition-all flex flex-col justify-between space-y-3 ${
                      isPrimary 
                        ? 'border-[#429E69] shadow-[0_4px_12px_rgba(66,158,105,0.12)]' 
                        : 'border-[var(--border)] shadow-sm hover:border-[var(--accent)]'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-center mb-2 gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-6 h-6 rounded-lg bg-[#E0F4ED] border border-[#429E69]/30 flex items-center justify-center text-[#183A27] shrink-0">
                            <Icon size={13} />
                          </div>
                          <span className="text-sm font-extrabold text-[var(--ink)] font-poppins truncate">
                            {gap.competency}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {isPrimary && (
                            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-[#183A27] text-white">
                              ★ Strength
                            </span>
                          )}
                          <span
                            className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                              isEmpty
                                ? 'bg-[var(--canvas)] text-[var(--ink-muted)] border-[var(--border)]'
                                : isTop
                                ? 'bg-[#E0F4ED] text-[#183A27] border-[#429E69]/30 font-black'
                                : isMedium
                                ? 'bg-[#F2FBF8] text-[#183A27] border-[#429E69]/20'
                                : 'bg-[#E1E7E4] text-[#183A27] border-[#183A27]/20'
                            }`}
                          >
                            {gap.score} / 100
                          </span>
                        </div>
                      </div>

                      {/* Progress Gauge */}
                      <div className="w-full bg-[var(--surface-muted)] h-2 rounded-full overflow-hidden mb-3 border border-[var(--border)]">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isEmpty
                              ? 'bg-transparent'
                              : isTop
                              ? 'bg-[#429E69]'
                              : isMedium
                              ? 'bg-[#2D6A4F]'
                              : 'bg-[#183A27]'
                          }`}
                          style={{ width: `${gap.score}%` }}
                        />
                      </div>

                      <p className="text-xs text-[var(--ink)] leading-relaxed">
                        <strong className="text-[var(--ink-muted)] text-xs uppercase tracking-wider block mb-0.5">
                          Observed Pattern:
                        </strong>
                        {gap.observedPattern}
                      </p>
                    </div>

                    <div className="p-3 bg-[#E0F4ED] border border-[#429E69]/30 rounded-xl text-xs text-[#183A27]">
                      <div className="flex items-center gap-1.5 font-bold text-[#183A27] mb-0.5">
                        <Sparkles size={12} />
                        <span>Managerial Recommendation:</span>
                      </div>
                      <p className="text-xs leading-relaxed opacity-90">{gap.recommendation}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}
    </div>
  );
};
