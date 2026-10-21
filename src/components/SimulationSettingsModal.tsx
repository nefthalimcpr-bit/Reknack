import React from 'react';
import {
  X,
  Settings,
  Sparkles,
  Award,
  CheckCircle2,
  Lock,
  ArrowRight,
  TrendingUp,
  Tag,
  Target,
  Clock,
  BookOpen,
  AlertTriangle,
  Info
} from 'lucide-react';
import {
  ROLE_SPECIALIZATIONS,
  RoleSpecializationId,
  LearningGoal
} from '../data/learningPathsData';

export interface GoalProgressInfo {
  simulationsCompleted: number;
  requiredSimulations: number;
  isCompleted: boolean;
  conditionMet: boolean;
}

interface SimulationSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  // Mode Setting
  isSimplifiedMode: boolean;
  onToggleSimplifiedMode: () => void;
  // Career Specialization
  activeRole: RoleSpecializationId;
  onSelectRole: (role: RoleSpecializationId) => void;
  // Active Learning Goal
  activeLearningGoalId: string;
  onSelectActiveGoal: (goalId: string) => void;
  goalProgressMap: Record<string, GoalProgressInfo>;
  onNavigateTab: (tabName: string) => void;
  onOpenCurriculum: () => void;
}

export const SimulationSettingsModal: React.FC<SimulationSettingsModalProps> = ({
  isOpen,
  onClose,
  isSimplifiedMode,
  onToggleSimplifiedMode,
  activeRole,
  onSelectRole,
  activeLearningGoalId,
  onSelectActiveGoal,
  goalProgressMap,
  onNavigateTab,
  onOpenCurriculum
}) => {
  if (!isOpen) return null;

  const currentRoleConfig = ROLE_SPECIALIZATIONS[activeRole];
  const phase1Goals = currentRoleConfig.goals.filter(g => g.phase === 1 && g.isPhase1Ready);

  const activeGoal = currentRoleConfig.goals.find(g => g.id === activeLearningGoalId) || phase1Goals[0];
  const activeGoalProgress = goalProgressMap[activeGoal?.id || ''] || {
    simulationsCompleted: 0,
    requiredSimulations: activeGoal?.requiredSimulations || 8,
    isCompleted: false,
    conditionMet: false
  };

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
      <div 
        className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden text-[var(--ink)]"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="p-6 border-b-2 border-[var(--border)] bg-[var(--surface)] shrink-0 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center font-bold">
              <Settings size={20} />
            </div>
            <div>
              <h2 className="text-lg font-black font-poppins text-[var(--ink)] tracking-tight">
                Simulation Configurations
              </h2>
              <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                Manage operational difficulty, career specialization track, and deliberate learning goal focus.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl border border-[var(--border)] hover:bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
            aria-label="Close settings"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-[var(--surface-muted)]">
          {/* SECTION 1: SIMULATION OPERATIONAL MODE */}
          <div className="p-5 rounded-2xl bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_4px_0_var(--border)] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-[var(--accent)] flex items-center gap-1.5">
                <Sparkles size={14} />
                <span>Simulation Operational Mode</span>
              </span>
              <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                isSimplifiedMode ? 'bg-emerald-500/15 text-emerald-800 border border-emerald-500/30' : 'bg-slate-200 text-slate-700'
              }`}>
                {isSimplifiedMode ? 'Simplified (Focused)' : 'Standard (Advanced)'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  if (!isSimplifiedMode) onToggleSimplifiedMode();
                }}
                className={`p-3.5 rounded-xl border-2 text-left transition-all ${
                  isSimplifiedMode
                    ? 'border-emerald-600 bg-emerald-500/10 shadow-xs'
                    : 'border-[var(--border)] bg-[var(--bg)] hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-black font-poppins text-[var(--ink)]">
                    Simplified Mode
                  </span>
                  {isSimplifiedMode && <CheckCircle2 size={16} className="text-emerald-600" />}
                </div>
                <p className="text-[11px] text-[var(--ink-muted)] leading-relaxed">
                  Focus on 1 learning goal at a time (6–12 simulations), 1 active offer, 1 target audience generation, 1 campaign, and core marketing staff.
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (isSimplifiedMode) onToggleSimplifiedMode();
                }}
                className={`p-3.5 rounded-xl border-2 text-left transition-all ${
                  !isSimplifiedMode
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] shadow-xs'
                    : 'border-[var(--border)] bg-[var(--bg)] hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-black font-poppins text-[var(--ink)]">
                    Standard Mode
                  </span>
                  {!isSimplifiedMode && <CheckCircle2 size={16} className="text-[var(--accent)]" />}
                </div>
                <p className="text-[11px] text-[var(--ink-muted)] leading-relaxed">
                  Full sandbox autonomy: multi-goal tracking, multi-offer catalog management, all 5 audience generations, and engineering/HR departments unlocked.
                </p>
              </button>
            </div>
          </div>

          {/* SECTION 2: CAREER SPECIALIZATION */}
          <div className="p-5 rounded-2xl bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_4px_0_var(--border)] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-[var(--accent)] flex items-center gap-1.5">
                <Award size={14} />
                <span>Career Specialization</span>
              </span>
              <button
                onClick={() => {
                  onClose();
                  onOpenCurriculum();
                }}
                className="text-[11px] text-[var(--accent)] font-bold hover:underline flex items-center gap-1"
              >
                <BookOpen size={12} />
                <span>View Full Curriculum & Concepts</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(Object.keys(ROLE_SPECIALIZATIONS) as RoleSpecializationId[]).map(rId => {
                const r = ROLE_SPECIALIZATIONS[rId];
                const isSelected = activeRole === rId;
                return (
                  <button
                    key={rId}
                    type="button"
                    onClick={() => onSelectRole(rId)}
                    className={`p-3 rounded-xl border-2 text-left transition-all flex flex-col justify-between gap-1.5 ${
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
                      {isSelected && <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />}
                    </div>
                    <div className="text-[11px] font-bold text-[var(--ink)] line-clamp-1">
                      {r.title}
                    </div>
                    <div className="text-[10px] text-emerald-700 font-semibold line-clamp-1">
                      ★ {r.passivePerk.name}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quiet role summary banner */}
            <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div>
                <span className="font-extrabold text-[var(--ink)]">{currentRoleConfig.title}: </span>
                <span className="text-[var(--ink-muted)]">{currentRoleConfig.coreFocus}</span>
              </div>
              <span className="text-xs font-mono font-bold text-[#183A27] bg-[#E0F4ED] px-2 py-0.5 rounded border border-[#429E69]/30 shrink-0">
                Liability: {currentRoleConfig.operationalLiability.name}
              </span>
            </div>
          </div>

          {/* SECTION 3: ACTIVE LEARNING GOAL PURSUIT (Phase 1 Initial Skills) */}
          <div className="p-5 rounded-2xl bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_4px_0_var(--border)] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-[var(--accent)] flex items-center gap-1.5">
                  <Target size={14} />
                  <span>Active Learning Goal (Phase 1 Initial Skills)</span>
                </span>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  {isSimplifiedMode
                    ? 'In Simplified Mode, you pursue 1 goal at a time. Each goal requires 6–12 deliberate simulation cycles to complete.'
                    : 'Select a primary learning goal to calibrate your monthly simulation focus.'}
                </p>
              </div>

              {isSimplifiedMode && !activeGoalProgress.isCompleted && (
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 shrink-0 flex items-center gap-1">
                  <Lock size={10} /> 1 Goal Lock Active
                </span>
              )}
            </div>

            {/* Active Goal Highlight Card */}
            {activeGoal && (
              <div className="p-4 rounded-xl bg-[var(--bg)] border-2 border-[var(--accent)]/50 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-[var(--accent)] text-white font-mono font-bold text-xs flex items-center justify-center">
                      {activeGoal.goalNumber}
                    </span>
                    <div>
                      <h4 className="text-xs font-black font-poppins text-[var(--ink)]">
                        {activeGoal.title}
                      </h4>
                      <span className="text-[10px] text-[var(--ink-muted)] font-mono">
                        Concept: {activeGoal.conceptTerm} · Target: {activeGoal.targetTab} Tab
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <button
                      onClick={() => {
                        onClose();
                        onNavigateTab(activeGoal.targetTab);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[var(--surface)] hover:bg-[var(--accent-soft)] border border-[var(--border)] text-[11px] font-bold text-[var(--ink)] transition-all flex items-center gap-1 shadow-2xs"
                    >
                      <span>Go to {activeGoal.targetTab}</span>
                      <ArrowRight size={11} className="text-[var(--accent)]" />
                    </button>
                  </div>
                </div>

                <p className="text-[11px] text-[var(--ink-muted)] leading-relaxed">
                  {activeGoal.description}
                </p>

                {/* 6-12 Simulation Cycle Progress & Tied Business Condition */}
                <div className="space-y-2 pt-2 border-t border-[var(--border)]">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-[var(--ink-muted)] flex items-center gap-1">
                      <Clock size={11} />
                      <span>Simulations Run: {activeGoalProgress.simulationsCompleted} / {activeGoal.requiredSimulations || 8} cycles</span>
                    </span>
                    <span className={`font-mono font-bold ${
                      activeGoalProgress.isCompleted ? 'text-[#183A27]' : 'text-[var(--accent)]'
                    }`}>
                      {activeGoalProgress.isCompleted
                        ? '✓ Goal Completed'
                        : `${Math.min(100, Math.round((activeGoalProgress.simulationsCompleted / (activeGoal.requiredSimulations || 8)) * 100))}% Cycles`}
                    </span>
                  </div>

                  <div className="h-2 bg-[#E1E7E4] rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 ${
                        activeGoalProgress.isCompleted ? 'bg-[#183A27]' : 'bg-[var(--accent)]'
                      }`}
                      style={{
                        width: `${Math.min(100, (activeGoalProgress.simulationsCompleted / (activeGoal.requiredSimulations || 8)) * 100)}%`
                      }}
                    />
                  </div>

                  {/* Tied Business Goal Condition */}
                  <div className="p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--accent)] flex items-center gap-1">
                        <Target size={11} /> Tied Business Condition:
                      </span>
                      <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                        activeGoalProgress.conditionMet 
                          ? 'bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30' 
                          : 'bg-[#F2FBF8] text-[#2D6A4F] border border-[#E1E7E4]'
                      }`}>
                        {activeGoalProgress.conditionMet ? (
                          <>
                            <CheckCircle2 size={10} className="text-[var(--accent)]" />
                            <span>Condition Satisfied</span>
                          </>
                        ) : (
                          <>
                            <Clock size={10} className="text-[#2D6A4F]" />
                            <span>Condition Pending</span>
                          </>
                        )}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--ink)] leading-snug">
                      {activeGoal.executionInstruction}
                    </p>
                  </div>
                </div>

                {/* Completion Status / Next Goal Alert */}
                {activeGoalProgress.isCompleted ? (
                  <div className="p-2.5 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 text-xs text-[#183A27] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-[var(--accent)] shrink-0" />
                      <span className="font-semibold text-xs">
                        Goal Completed! You fulfilled the {activeGoal.requiredSimulations || 8} simulations and satisfied the tied business condition. You may now choose a different Phase 1 learning goal below or continue this focus.
                      </span>
                    </div>
                  </div>
                ) : activeGoalProgress.simulationsCompleted >= (activeGoal.requiredSimulations || 8) && !activeGoalProgress.conditionMet ? (
                  <div className="p-2.5 rounded-xl bg-[#E0F4ED] border border-[#429E69]/40 text-xs text-[#183A27] flex items-center gap-2">
                    <AlertTriangle size={16} className="text-[var(--accent)] shrink-0" />
                    <span className="font-semibold text-xs">
                      Required simulations reached ({activeGoalProgress.simulationsCompleted}/{activeGoal.requiredSimulations || 8}), but the tied business goal is not complete! Keep the same goal until the business condition is satisfied.
                    </span>
                  </div>
                ) : isSimplifiedMode ? (
                  <div className="p-2.5 rounded-xl bg-[#F2FBF8] border border-[#E1E7E4] text-xs text-[var(--ink-muted)] flex items-center gap-2">
                    <Lock size={13} className="text-[var(--accent)] shrink-0" />
                    <span>
                      In Simplified Mode, you pursue only 1 goal at a time (takes 6–12 simulations + tied business goal completion). Once completed, you can choose a different learning goal.
                    </span>
                  </div>
                ) : null}
              </div>
            )}

            {/* List of Available Phase 1 Goals for this role */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block">
                Available Phase 1 Learning Goals for {currentRoleConfig.shortTitle}:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {phase1Goals.map(goal => {
                  const isCurrent = goal.id === activeLearningGoalId;
                  const progress = goalProgressMap[goal.id] || {
                    simulationsCompleted: 0,
                    requiredSimulations: goal.requiredSimulations || 8,
                    isCompleted: false,
                    conditionMet: false
                  };
                  // In simplified mode, can only switch if current goal is completed, or if selecting current
                  const canSwitch = !isSimplifiedMode || activeGoalProgress.isCompleted || isCurrent;

                  return (
                    <button
                      key={goal.id}
                      type="button"
                      disabled={!canSwitch && !isCurrent}
                      onClick={() => onSelectActiveGoal(goal.id)}
                      className={`p-3 rounded-xl border-2 text-left transition-all flex flex-col justify-between gap-1.5 ${
                        isCurrent
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)]/60 shadow-xs'
                          : canSwitch
                            ? 'border-[var(--border)] bg-[var(--surface)] hover:border-slate-300'
                            : 'border-[var(--border)] bg-slate-100/60 opacity-60 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-extrabold text-[var(--ink)] line-clamp-1">
                          {goal.goalNumber}. {goal.title}
                        </span>
                        {progress.isCompleted ? (
                          <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                        ) : isCurrent ? (
                          <span className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0" />
                        ) : !canSwitch ? (
                          <Lock size={12} className="text-slate-400 shrink-0" />
                        ) : null}
                      </div>

                      <div className="flex items-center justify-between text-[9px] text-[var(--ink-muted)] font-mono">
                        <span>Requires {goal.requiredSimulations || 8} turns</span>
                        <span>{progress.simulationsCompleted}/{goal.requiredSimulations || 8} turns</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t-2 border-[var(--border)] bg-[var(--surface)] flex items-center justify-between shrink-0">
          <div className="text-xs text-[var(--ink-muted)]">
            Active: <strong className="text-[var(--ink)]">{currentRoleConfig.title}</strong> · {isSimplifiedMode ? 'Simplified (1 Goal)' : 'Standard'}
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-bold transition-all shadow-xs"
          >
            Save & Continue
          </button>
        </div>
      </div>
    </div>
  );
};
