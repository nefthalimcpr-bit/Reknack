import React, { useState } from 'react';
import {
  X,
  Target,
  TrendingUp,
  Tag,
  BookOpen,
  Award,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Zap,
  Info,
  ExternalLink,
  ShieldAlert,
  Sparkles
} from 'lucide-react';
import {
  ROLE_SPECIALIZATIONS,
  RoleSpecializationId,
  LearningGoal,
  ConceptDefinition
} from '../data/learningPathsData';

interface LearningPathModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeRole: RoleSpecializationId;
  onSelectRole: (role: RoleSpecializationId) => void;
  onNavigateTab: (tabName: string) => void;
  contextStats: {
    activeOffersCount: number;
    hasGuarantees: boolean;
    activeCampaignsCount: number;
    hasOrphanTactics: boolean;
    blendedRoas: number;
    activeWorkflowsCount: number;
    adFatigueMax: number;
    viralKFactor: number;
    ltvCacRatio: number;
    strategicScore: number;
  };
}

export const LearningPathModal: React.FC<LearningPathModalProps> = ({
  isOpen,
  onClose,
  activeRole,
  onSelectRole,
  onNavigateTab,
  contextStats
}) => {
  const [activeTab, setActiveTab] = useState<'goals' | 'concepts'>('goals');
  const [selectedPhaseFilter, setSelectedPhaseFilter] = useState<'all' | '1' | '2' | '3'>('all');

  if (!isOpen) return null;

  const roleConfig = ROLE_SPECIALIZATIONS[activeRole];

  const isGoalCompletedLive = (goal: LearningGoal): boolean => {
    switch (goal.id) {
      case 'pmm_g1':
        return contextStats.activeOffersCount > 0 && contextStats.strategicScore >= 8;
      case 'pmm_g2':
        return contextStats.strategicScore >= 6;
      case 'pmm_g3':
        return contextStats.activeOffersCount > 0;
      case 'pmm_g4':
        return contextStats.activeCampaignsCount > 0 && !contextStats.hasOrphanTactics;
      case 'pmm_g6':
        return contextStats.hasGuarantees;
      case 'pmm_g9':
        return contextStats.strategicScore >= 16;

      case 'dg_g1':
        return contextStats.activeCampaignsCount >= 1 && contextStats.strategicScore >= 10;
      case 'dg_g2':
        return contextStats.activeCampaignsCount >= 1 && !contextStats.hasOrphanTactics;
      case 'dg_g3':
        return contextStats.strategicScore >= 12;
      case 'dg_g4':
        return contextStats.blendedRoas >= 3.0;
      case 'dg_g5':
        return contextStats.strategicScore >= 14;
      case 'dg_g6':
        return contextStats.activeCampaignsCount >= 1;
      case 'dg_g10':
        return true;

      case 'gw_g1':
        return contextStats.adFatigueMax < 30;
      case 'gw_g3':
        return contextStats.viralKFactor >= 0.15;
      case 'gw_g5':
        return contextStats.activeCampaignsCount >= 1;
      case 'gw_g7':
        return contextStats.strategicScore >= 14;
      case 'gw_g8':
        return contextStats.ltvCacRatio >= 3.0;

      default:
        return false;
    }
  };

  const filteredGoals = roleConfig.goals.filter(g => {
    if (selectedPhaseFilter === 'all') return true;
    return g.phase.toString() === selectedPhaseFilter;
  });

  const getRoleIcon = (roleId: RoleSpecializationId) => {
    switch (roleId) {
      case 'pmm':
        return <Tag size={16} />;
      case 'demand_gen':
        return <Target size={16} />;
      case 'growth':
        return <TrendingUp size={16} />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden text-[var(--ink)]"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="p-6 border-b-2 border-[var(--border)] bg-[var(--surface)] shrink-0 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center font-bold">
                  {getRoleIcon(activeRole)}
                </span>
                <h3 className="text-lg font-black font-poppins text-[var(--ink)] tracking-tight">
                  Career Specialization & Learning Curriculum
                </h3>
              </div>
              <p className="text-xs text-[var(--ink-muted)] mt-1">
                Choose your focus track, master foundational marketing concepts, and solve real-world trade-offs across all 9 framework cards.
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl border border-[var(--border)] hover:bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          {/* Role Specialization Selector Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {(Object.keys(ROLE_SPECIALIZATIONS) as RoleSpecializationId[]).map(rId => {
              const r = ROLE_SPECIALIZATIONS[rId];
              const isSelected = activeRole === rId;
              return (
                <button
                  key={rId}
                  onClick={() => onSelectRole(rId)}
                  className={`p-3 rounded-2xl border-2 text-left transition-all flex flex-col justify-between gap-2 ${
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] shadow-xs'
                      : 'border-[var(--border)] bg-[var(--bg)] hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black font-poppins flex items-center gap-1.5 text-[var(--ink)]">
                      {getRoleIcon(rId)}
                      <span>{r.shortTitle}</span>
                    </span>
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                    )}
                  </div>
                  <div className="text-[11px] font-semibold text-[var(--ink)] leading-snug line-clamp-1">
                    {r.title}
                  </div>
                  <div className="text-[10px] text-[var(--ink-muted)] line-clamp-1">
                    {r.primaryBossMetric}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Role Trait & Operational Restraint Banner */}
          <div className="p-3.5 rounded-2xl bg-[var(--bg)] border-2 border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-0.5 max-w-md">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-[var(--ink)]">{roleConfig.title}</span>
                <span className="text-[10px] font-mono text-[var(--ink-muted)]">·</span>
                <span className="text-[10px] text-[var(--ink-muted)]">{roleConfig.coreFocus}</span>
              </div>
              <div className="text-xs text-[var(--ink-muted)] flex items-center gap-3 pt-0.5">
                <span className="text-[#183A27] font-bold flex items-center gap-1">
                  <Sparkles size={11} className="text-[var(--accent)]" />
                  <span>Trait: {roleConfig.passivePerk.name} ({roleConfig.passivePerk.badge})</span>
                </span>
                <span className="text-xs font-mono text-[var(--ink-muted)]">·</span>
                <span className="text-[#2D6A4F] font-bold flex items-center gap-1">
                  <ShieldAlert size={11} className="text-[var(--accent)]" />
                  <span>Liability: {roleConfig.operationalLiability.name}</span>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 p-1 bg-[var(--surface)] border border-[var(--border)] rounded-xl shrink-0">
              <button
                onClick={() => setActiveTab('goals')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === 'goals'
                    ? 'bg-[var(--accent)] text-white shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <Award size={13} />
                <span>Execution Goals ({roleConfig.goals.length})</span>
              </button>
              <button
                onClick={() => setActiveTab('concepts')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === 'concepts'
                    ? 'bg-[var(--accent)] text-white shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <BookOpen size={13} />
                <span>Concept Library ({roleConfig.concepts.length})</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-[var(--surface-muted)]">
          {activeTab === 'goals' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
                <div>
                  <h4 className="text-xs font-extrabold text-[var(--ink)] font-poppins uppercase tracking-wider">
                    Execution Curriculum Roadmap
                  </h4>
                  <p className="text-[11px] text-[var(--ink-muted)]">
                    Phase 1 goals are playable right now across the existing tabs. Phases 2 & 3 introduce advanced in-tab gauges and capstone challenges.
                  </p>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-bold">
                  <span className="text-[var(--ink-muted)] mr-1">Filter Phase:</span>
                  {(['all', '1', '2', '3'] as const).map(p => (
                    <button
                      key={p}
                      onClick={() => setSelectedPhaseFilter(p)}
                      className={`px-2.5 py-1 rounded-lg border transition-all ${
                        selectedPhaseFilter === p
                          ? 'bg-[var(--ink)] text-white border-[var(--ink)] font-black'
                          : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--border)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {p === 'all' ? 'All (10)' : `Phase ${p}`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Goals Cards List */}
              <div className="space-y-3">
                {filteredGoals.map((goal) => {
                  const isDone = isGoalCompletedLive(goal);
                  return (
                    <div
                      key={goal.id}
                      className={`p-4 rounded-2xl border-2 transition-all space-y-2.5 ${
                        isDone
                          ? 'border-emerald-500/40 bg-emerald-500/5'
                          : 'border-[var(--border)] bg-[var(--surface)]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <span className={`w-6 h-6 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                            isDone 
                              ? 'bg-emerald-600 text-white' 
                              : 'bg-[var(--bg)] border border-[var(--border)] text-[var(--ink)]'
                          }`}>
                            {isDone ? <CheckCircle2 size={14} /> : goal.goalNumber}
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <h5 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                                {goal.title}
                              </h5>
                              <span className="text-[10px] font-mono font-bold text-[var(--ink-muted)]">
                                · Phase {goal.phase} {goal.isPhase1Ready ? '(Active Now)' : '(Coming Soon)'}
                              </span>
                            </div>
                            <p className="text-xs text-[var(--ink-muted)] mt-0.5 leading-relaxed">
                              {goal.description}
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            onClose();
                            onNavigateTab(goal.targetTab);
                          }}
                          className="px-3 py-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--surface)] text-[var(--ink)] text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 shadow-2xs"
                        >
                          <span>Go to {goal.targetTab}</span>
                          <ArrowRight size={12} className="text-[var(--accent)]" />
                        </button>
                      </div>

                      {/* Execution Details & Active Restraint */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs pt-1 border-t border-[var(--border)]/60">
                        <div className="p-2 rounded-xl bg-[var(--bg)] border border-[var(--border)]/70">
                          <span className="text-[10px] font-bold uppercase text-[var(--accent)] block tracking-wider mb-0.5">
                            Execution Objective:
                          </span>
                          <p className="text-[11px] text-[var(--ink)] font-medium leading-relaxed">
                            {goal.executionInstruction}
                          </p>
                        </div>
                        <div className="p-2 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30">
                          <span className="text-xs font-bold uppercase text-[#183A27] block tracking-wider mb-0.5 flex items-center gap-1">
                            <AlertTriangle size={11} className="text-[var(--accent)]" />
                            <span>Active Limiting Factor / Restraint:</span>
                          </span>
                          <p className="text-xs text-[#183A27] font-medium leading-relaxed">
                            {goal.restraint}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'concepts' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-extrabold text-[var(--ink)] font-poppins uppercase tracking-wider">
                  Core Concept Knowledge Hub ({roleConfig.shortTitle})
                </h4>
                <p className="text-xs text-[var(--ink-muted)]">
                  Master the essential economic and strategic principles governing this marketing discipline.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {roleConfig.concepts.map((concept: ConceptDefinition) => (
                  <div
                    key={concept.id}
                    className="p-4 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] space-y-2.5 flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black font-poppins text-[var(--ink)]">
                          {concept.term}
                        </span>
                        <span className="text-xs font-mono font-bold text-[var(--accent)]">
                          {concept.relevantTab} Tab
                        </span>
                      </div>

                      {concept.shortFormula && (
                        <div className="px-2.5 py-1 rounded-lg bg-[#E0F4ED] border border-[#429E69]/30 font-mono text-xs text-[#183A27] font-bold">
                          {concept.shortFormula}
                        </div>
                      )}

                      <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                        {concept.definition}
                      </p>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)]/30 text-[11px] space-y-0.5">
                      <span className="font-extrabold text-[var(--accent)] flex items-center gap-1">
                        <Zap size={12} /> Strategic Game Application:
                      </span>
                      <p className="text-[var(--ink)] leading-snug">
                        {concept.practicalInsight}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t-2 border-[var(--border)] bg-[var(--surface)] flex items-center justify-between shrink-0">
          <div className="text-xs text-[var(--ink-muted)] font-medium">
            Active Track: <strong className="text-[var(--ink)]">{roleConfig.title}</strong>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-bold transition-all shadow-xs"
            >
              Continue Simulation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
